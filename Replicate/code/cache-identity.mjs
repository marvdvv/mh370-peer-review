export function makeCacheIdentity(item,options,manifest,revision){return {coreRevision:revision,item:{id:item.id,lat:item.lat,lon:item.lon,discovered:item.discovered,datePrecision:item.datePrecision,assumedDiscovery:Boolean(item.assumedDiscovery)},archive:{id:manifest.id,sha256:manifest.sha256,windArchiveSha256:manifest.windArchiveSha256},options:{...options}};}
// Saved output is reusable only for the exact inputs and current solver revision.
export function cacheMatches(result,item,options,manifest,revision){
 const key=result.cacheIdentity;
 if(!key||result.coreRevision!==revision||key.coreRevision!==revision)return false;
 if(key.item.id!==item.id||key.item.lat!==item.lat||key.item.lon!==item.lon||key.item.discovered!==item.discovered||key.item.datePrecision!==item.datePrecision||Boolean(key.item.assumedDiscovery)!==Boolean(item.assumedDiscovery))return false;
 if(key.archive.id!==manifest.id||!manifest.sha256||key.archive.sha256!==manifest.sha256)return false;
 if((key.archive.windArchiveSha256??null)!==(manifest.windArchiveSha256??null))return false;
 const fields=['days','spacingHours','starts','window','stepHours','maxSnapKm','leewayPercent','leewayMode','leewayAngle','endOfDiscoveryDay','refinementMode','refinementToleranceKm','maxRefinementLevels','convergenceCheck','numericalToleranceKm','targetTime','refinementExperiment'];
 return fields.every(k=>(key.options[k]??null)===(options[k]??null));
}
