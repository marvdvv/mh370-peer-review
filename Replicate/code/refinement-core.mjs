// Automatic deterministic step refinement. No forcing, starts or release times are altered.
import {haversine,runEnsemble} from './drift-core.mjs';
export function compareRecordedPaths(a,b){
 if(a.status!=='complete'||b.status!=='complete')return null;
 const aa=a.points||[],bb=b.points||[];
 if(aa.length<2||bb.length!==aa.length||a.endTime!==b.endTime)return null;
 let maxKm=0,square=0;
 for(let i=0;i<aa.length;i++){
  if(aa[i][2]!==bb[i][2]||!Number.isFinite(aa[i][2]))return null;
  const d=haversine(aa[i],bb[i]);if(!Number.isFinite(d))return null;
  maxKm=Math.max(maxKm,d);square+=d*d;
 }
 if(aa.at(-1)[2]!==a.endTime)return null;
 return {maxKm,rmsKm:Math.sqrt(square/aa.length),sharedPoints:aa.length,cadenceHours:48};
}
export function refineTrajectory(field,start,release,target,options={}){
 const base=options.stepHours??.25,tolerance=options.refinementToleranceKm??1,maxLevels=options.maxRefinementLevels??9,minLevels=5;
 if(!Number.isFinite(base)||base<=0||!Number.isFinite(tolerance)||tolerance<=0||!Number.isInteger(maxLevels)||maxLevels<minLevels||maxLevels>14)throw new Error('Invalid refinement step, tolerance or level limit');
 const verified=Object.create(field),rawStep=field.step;
 // Each weighted RK4 endpoint must itself be in the available forcing domain.
 verified.step=function(lat,lon,time,dt){const p=rawStep.call(this,lat,lon,time,dt);return p&&this.sample(p[0],p[1],time+dt)?p:null};
 const runs=[],steps=[],endpointDifferencesKm=[],pathMaxDifferencesKm=[],sharedPointCounts=[],returnHistory=[];let passed=false,forwardReturnCheck=null;
 for(let level=0;level<maxLevels;level++){
  const stepHours=base/2**level,run=verified.integrate(start,release,target,stepHours);runs.push(run);steps.push(stepHours);
  if(level){const previous=runs[level-1],comparison=compareRecordedPaths(previous,run);endpointDifferencesKm.push(previous.status==='complete'&&run.status==='complete'?haversine(previous.end,run.end):null);pathMaxDifferencesKm.push(comparison?.maxKm??null);sharedPointCounts.push(comparison?.sharedPoints??0);}
  passed=runs.length>=4&&runs.slice(-4).every(r=>r.status==='complete')&&endpointDifferencesKm.slice(-3).every(d=>Number.isFinite(d)&&d< tolerance)&&pathMaxDifferencesKm.slice(-3).every(d=>Number.isFinite(d)&&d<tolerance)&&Boolean(field.sample(run.end[0],run.end[1],target));
  forwardReturnCheck=null;
  if(level+1>=minLevels&&passed){
   const back=verified.integrate({lat:run.end[0],lon:run.end[1]},target,release,stepHours);
   const error=back.status==='complete'?haversine(back.end,[start.lat,start.lon]):null;
   const sampleable=back.status==='complete'&&Boolean(field.sample(back.end[0],back.end[1],release));
   forwardReturnCheck={attempted:true,status:back.status,returnErrorKm:error,toleranceKm:tolerance,endpointSampleable:sampleable,passed:sampleable&&Number.isFinite(error)&&error<=tolerance,stepHours,criterion:'Completed sampleable forward-after-back return with separation at or below tolerance.'};
   returnHistory.push(forwardReturnCheck);
  }
  if(level+1>=minLevels&&((passed&&forwardReturnCheck?.passed)||run.status!=='complete'))break;
 }
 const finest=runs.at(-1);
 return {...finest,status:finest.status==='complete'&&!passed?'refinement-limit':finest.status,trajectoryStepHours:steps.at(-1),forwardReturnCheck,returnHistory,returnFlag:passed&&!forwardReturnCheck?.passed?(forwardReturnCheck?.status==='complete'?'return-separation':'return-stopped'):null,numericalCheck:{method:'progressive-full-path',passed,stepsHours:steps,toleranceKm:tolerance,endpointDifferencesKm,pathMaxDifferencesKm,sharedPointCounts,statuses:runs.map(r=>r.status),endpoints:runs.map(r=>r.end),endTimes:runs.map(r=>r.endTime),targetSampleable:finest.status==='complete'&&Boolean(field.sample(...finest.end,target)),criterion:'Three successive endpoint and shared-48-hour trajectory comparisons below tolerance; all four runs complete; target sampleable.',maxRefinementLevels:maxLevels}};
}
export function runRefinedEnsemble(field,item,options={}){
 const runtime=Object.create(field);runtime.integrateChecked=(seed,release,target)=>refineTrajectory(field,seed,release,target,options);
 const result=runEnsemble(runtime,item,{...options,convergenceCheck:true});
 return {...result,engineVersion:6,numericalStatus:'automatic-path-refinement',computeEngine:'javascript-progressive-rk4',forwardReturnSummary:{passed:result.tracks.filter(t=>t.status==='complete'&&t.forwardReturnCheck?.passed).length,flagged:result.tracks.filter(t=>t.status==='complete'&&!t.forwardReturnCheck?.passed).length},refinementProvenance:{method:'progressive-full-path',baseStepHours:options.stepHours??.25,toleranceKm:options.refinementToleranceKm??1,maxLevels:options.maxRefinementLevels??9,weightedEndpointsValidated:true,comparisonCadenceHours:48,forwardReplay:true,retryReturnFlags:true}};
}
