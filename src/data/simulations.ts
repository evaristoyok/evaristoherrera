export const CAN_MAX_ID = 0x7ff;
export function validCanId(id:number){return Number.isInteger(id)&&id>=0&&id<=CAN_MAX_ID;}
export function arbitration(a:number,b:number){if(!validCanId(a)||!validCanId(b))throw new RangeError('Expected an 11-bit CAN identifier');return a===b?0:a<b?1:2;}
export function bits(id:number){return id.toString(2).padStart(11,'0').split('');}
export function schedule(jobs:number,workers:number,duration:number){
  if(!Number.isInteger(jobs)||!Number.isInteger(workers)||jobs<1||workers<1||duration<=0)throw new RangeError('Positive jobs, workers and duration required');
  const lanes=Array.from({length:workers},()=>[] as {id:number;start:number;end:number}[]);
  for(let i=0;i<jobs;i++){const lane=lanes[i%workers],start=lane.length*duration;lane.push({id:i+1,start,end:start+duration});}
  return {lanes,total:Math.ceil(jobs/workers)*duration};
}
