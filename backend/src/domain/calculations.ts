// Functional paradigm: pure, deterministic calculations.
export const estimateWaitMinutes=(peopleAhead:number,cycleMinutes:number):number=>Math.max(0,peopleAhead)*Math.max(0,cycleMinutes);
export const utilizationPercent=(used:number,available:number):number=>available<=0?0:Math.min(100,Math.max(0,used/available*100));
export const filterByStatus=<T extends {status:string}>(items:T[],status:string):T[]=>status==='All'?[...items]:items.filter(x=>x.status===status);
