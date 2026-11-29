import fs from 'node:fs';
import path from 'node:path';
import { countConsecutiveQualifyingRolling5SessionWindows } from './swing_tier_policy.ts';
import { nsePipeline } from '../../server/nsePipeline.ts';
const root = process.cwd();
const sessionsDir = path.join(root, 'data/cache/bhavcopy-200d/sessions');
const calendar = JSON.parse(fs.readFileSync(path.join(root, 'data/inputs/nse_trading_calendar.json'), 'utf8'));
const status = JSON.parse(fs.readFileSync(path.join(root, 'data/cache/bhavcopy-200d/status.json'), 'utf8'));
function iso(name: string): string | null { const m=name.match(/^sec_bhavdata_full_(\d{2})(\d{2})(\d{4})\.csv$/); return m ? m[3]+'-'+m[2]+'-'+m[1] : null; }
function addDays(s: string,n: number): string { const d=new Date(s+'T00:00:00Z'); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); }
function isSession(s: string): boolean { const y=calendar.years[s.slice(0,4)]; if(!y) throw new Error('Missing NSE calendar year '+s.slice(0,4)); if(y.special_sessions && y.special_sessions[s]) return true; const day=new Date(s+'T00:00:00Z').getUTCDay(); return day!==0 && day!==6 && !(y.holidays||[]).includes(s); }
function readEq(file: string): Map<string, number | null> { const lines=fs.readFileSync(file,'utf8').trim().split(/\r?\n/); const h=lines[0].split(',').map(x=>x.trim().toUpperCase()); const si=h.indexOf('SYMBOL'), ri=h.indexOf('SERIES'), di=h.indexOf('DELIV_PER'); if(si<0||ri<0||di<0) throw new Error('Bhavcopy schema invalid: '+file); const map=new Map<string, number | null>(); for(const line of lines.slice(1)){ const c=line.split(','); if(c[ri].trim()!=='EQ') continue; const sym=c[si].trim(); const raw=c[di].trim(); const parsed=raw===''||raw==='-'?null:Number(raw); const v=parsed!==null&&Number.isFinite(parsed)&&parsed>=0&&parsed<=100?parsed:null; map.set(sym,v); } return map; }
if(status.status!=='READY'||status.expectedSessions!==200||status.availableSessions!==200||(status.missingSessions||[]).length) throw new Error('200-session official NSE cache is not complete/READY');
const files=fs.readdirSync(sessionsDir).map(name=>({name,date:iso(name)})).filter((x): x is {name: string; date: string} => x.date !== null).sort((a,b)=>a.date.localeCompare(b.date));
const latest=files[files.length-1].date; if(latest!==status.latestCachedSession) throw new Error('Latest session filename and cache status disagree');
const start=addDays(latest,-29); const dates=[]; for(let d=start;d<=latest;d=addDays(d,1)) if(isSession(d)) dates.push(d);
if(dates.length < 5) throw new Error('Official NSE calendar provides fewer than five sessions in the 30-day window: '+dates.length);
const fileMap=new Map(files.map(x=>[x.date,path.join(sessionsDir,x.name)])); const missing=dates.filter(d=>!fileMap.has(d)); if(missing.length) throw new Error('Missing expected NSE sessions: '+missing.join(','));
const maps=dates.map(d=>{ const file=fileMap.get(d); if(!file) throw new Error('Missing cached file for '+d); return readEq(file); }); const universe=Array.from(maps[maps.length-1]!.keys());
let complete=0,incomplete=0,invalid=0,a=0,b=0,both=0,either=0,neither=0;
const expectedCategories = new Map<string, string>();
for(const sym of universe){ const values: Array<number | null> = maps.map(m=>m.has(sym)?(m.get(sym) ?? null):null); const valid=values.filter(v=>v!==null).length; if(valid===dates.length) complete++; else incomplete++; invalid+=dates.length-valid; const pa=countConsecutiveQualifyingRolling5SessionWindows(values,60)>=5; const pb=values.filter(v=>v!==null&&v>=60&&v<=100).length>=5; const category=pa&&pb?'A_AND_B':pa?'A_ONLY':pb?'B_ONLY':'NONE'; expectedCategories.set(sym,category); if(pa)a++; if(pb)b++; if(pa&&pb)both++; if(pa||pb)either++; else neither++; }
const engineRows = nsePipeline.getAllScreenerRows();
const engineBySymbol = new Map(engineRows.map(row => [row.symbol, row]));
let parityChecked = 0;
let missingEngineRows = 0;
const deliveryParityMismatches: Array<{symbol:string;cache:string;scanner:string}> = [];
for (const [symbol, expectedCategory] of expectedCategories) {
  const engineRow = engineBySymbol.get(symbol);
  if (!engineRow) { missingEngineRows++; continue; }
  parityChecked++;
  if (engineRow.deliveryCategory !== expectedCategory) {
    deliveryParityMismatches.push({symbol,cache:expectedCategory,scanner:engineRow.deliveryCategory});
  }
}
if (!parityChecked) throw new Error('No latest EQ symbols could be compared against scanner delivery categories');
if (deliveryParityMismatches.length) {
  throw new Error('Cached NSE Delivery A/B differs from scanner for ' +
    deliveryParityMismatches.length + ' symbols: ' +
    deliveryParityMismatches.slice(0,10).map(x=>x.symbol+'(cache='+x.cache+',scanner='+x.scanner+')').join(', '));
}
const engineLatest = nsePipeline.getLatestSessionRefIso();
if (engineLatest !== latest) throw new Error('Scanner engine latest session ' + engineLatest + ' differs from cached delivery validation ' + latest);
const tier1 = engineRows.filter(r => r.swingTier === 'TIER_1_READY').length;
const tier2 = engineRows.filter(r => r.swingTier === 'TIER_2_ACCUMULATION').length;
const tier3 = engineRows.filter(r => r.swingTier === 'TIER_3_RVOL_WATCH').length;
const tieredRows = engineRows.filter(r => r.swingTier !== 'NONE');
const validDeliveryCategories = new Set(['A_AND_B','A_ONLY','B_ONLY']);
const tierDeliveryViolations = tieredRows.filter(r => !validDeliveryCategories.has(r.deliveryCategory));
if (tierDeliveryViolations.length) throw new Error('Tier assigned without Delivery A/B: ' + tierDeliveryViolations.slice(0,10).map(r => r.symbol).join(','));
const provisionalRows = engineRows.filter(r => r.deliveryStatus === 'IPO_PROVISIONAL');
const provisionalTierViolations = provisionalRows.filter(r => r.swingTier !== 'NONE');
if (provisionalTierViolations.length) throw new Error('IPO provisional status incorrectly received a normal tier: ' + provisionalTierViolations.map(r => r.symbol).join(','));
const liveSnapshot = nsePipeline.getT1T2SnapshotForDate(latest).map(r => r.symbol).sort();
const liveExpected = engineRows.filter(r => r.swingTier === 'TIER_1_READY' || r.swingTier === 'TIER_2_ACCUMULATION').map(r => r.symbol).sort();
if (JSON.stringify(liveSnapshot) !== JSON.stringify(liveExpected)) throw new Error('Latest-date T1/T2 snapshot does not match live screener rows');
const priorDate = dates[dates.length - 2];
const historicalSnapshot = nsePipeline.getT1T2SnapshotForDate(priorDate);
const historicalTierCounts = { tier1: historicalSnapshot.filter(r => r.swingTier === 'TIER_1_READY').length, tier2: historicalSnapshot.filter(r => r.swingTier === 'TIER_2_ACCUMULATION').length };
console.log(JSON.stringify({result:'PASS',source:'Committed official NSE sec_bhavdata_full EQ Bhavcopy cache',latestSession:latest,window:{startDate:start,endDate:latest,calendarDays:30,expectedSessions:dates.length,sessionsChecked:maps.length,missingSessions:missing},universe:{latestSessionEqSymbols:universe.length,complete30DayHistory:complete,incompleteHistory:incomplete,invalidOrMissingObservations:invalid},scannerEngine:{latestSession:engineLatest,rows:engineRows.length,deliveryParityChecked:parityChecked,deliveryParityMismatches:deliveryParityMismatches.length,eqSymbolsWithoutScannerRow:missingEngineRows,tier1,tier2,tier3,deliveryTierViolations:tierDeliveryViolations.length,ipoProvisionalRows:provisionalRows.length,ipoProvisionalWithTier:provisionalTierViolations.length,latestT1T2SnapshotMatchesLive:true,historicalSnapshotDate:priorDate,historicalSnapshotT1T2:historicalTierCounts},deliveryGate:{thresholdPct:60,cycleA:'5 consecutive qualifying rolling 5-session windows',cycleB:'at least 5 valid individual sessions at >=60%',cycleAPass:a,cycleBPass:b,bothPass:both,eitherPass:either,neitherPass:neither},note:'Validates cached delivery A/B only; not EMA/RVOL/price-action tier classification.'},null,2));
