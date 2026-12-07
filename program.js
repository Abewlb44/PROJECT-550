// Each prescription is [sets,reps,kg]; multiple groups represent top singles and backoffs.
const B1=[[4,6,85],[4,6,87.5],[4,6,90],[3,5,72.5],[4,5,92.5],[4,4,95],[4,4,97.5],[3,4,75],[3,3,100],[3,3,102.5],[3,2,100],[2,2,80]];
const B2=[[5,5,90],[5,5,92.5],[5,4,97.5],[3,3,80],[5,3,102.5],[5,3,105],[4,2,110],[3,3,85],[[1,1,115],[3,2,105]],[[1,1,120],[3,2,107.5]],[[1,1,122.5],[2,2,105]],null];
const B3=[[4,5,80],[4,5,82.5],[4,4,85],[2,5,70],[4,4,87.5],[4,3,90],[3,3,95],[2,3,75],[3,3,90],[3,2,95],[2,2,85],null];
const B4=[[4,6,80],[4,6,82.5],[4,5,85],null,[4,5,85],[4,4,90],[3,4,92.5],null,[3,3,85],[2,3,85],null,null];
const S1=[[5,5,120],[5,5,125],[5,4,132.5],[3,3,100],[5,3,137.5],[5,3,142.5],[4,2,147.5],[3,3,105],[[1,1,152.5],[3,3,137.5]],[[1,1,160],[3,2,145]],[[1,1,165],[2,2,140]],[2,2,105]];
const S2=[[4,6,112.5],[4,6,115],[4,5,120],[3,4,95],[4,5,125],[4,4,130],[4,3,135],[3,3,100],[3,3,130],[3,2,135],[2,2,120],null];
const S3=[[3,3,97.5],[3,3,102.5],[3,3,107.5],null,[3,3,110],[3,3,112.5],[3,2,117.5],null,[2,2,105],[2,2,105],null,null];
const D1=[[4,4,157.5],[4,4,165],[4,3,175],[3,3,125],[4,3,180],[4,3,185],[4,2,192.5],[3,3,135],[[1,1,200],[3,2,180]],[[1,1,210],[2,2,187.5]],[[1,1,215],[2,1,185]],[2,1,135]];
const D2=[[3,4,137.5],[3,4,145],[3,3,152.5],null,[3,3,157.5],[3,3,162.5],[3,2,170],null,[3,2,157.5],[2,2,150],null,null];
const titles=['Heavy squat + volume bench','Heavy deadlift','Heavy bench','Volume squat + paused bench','Secondary deadlift + squat','Bench + upper body','Rest'];
const mainDays=[[['Competition squat',S1],['Competition bench',B1]],[['Competition deadlift',D1]],[['Competition bench',B2]],[['Competition squat',S2],['2-second paused bench',B3]],[['Paused deadlift',D2],['2-second paused squat',S3]],[['Close-grip bench',B4]],[]];
const accessories=[[['Bulgarian split squat',3,8],['Leg extension',3,12],['Cable triceps pushdown',3,12],['Weighted ab wheel',3,10]],[['Weighted pull-ups',4,6],['Chest-supported row',4,8],['Seated hamstring curl',3,12],['Back extensions',2,12,7],['Hammer curls',3,10]],[['Overhead press',3,6],['Incline dumbbell press',3,8],['Weighted dips',3,8],['Cable lateral raises',3,15],['Face pulls',3,15]],[['Leg press',3,10],['Lying hamstring curl',3,12],['Weighted hanging leg raise',3,12]],[['Barbell hip thrust',3,8],['Lat pulldown',3,10],['Weighted plank (seconds)',3,45]],[['Weighted chin-ups',3,8],['Seated cable row',3,10],['Overhead triceps extension',3,12],['Dumbbell lateral raises',4,15],['Reverse pec deck',3,15],['EZ-bar curls',3,10]],[]];
function legacyTargetRPE(w){return [3,7].includes(w)?6:w>=4?8.5:8}
function legacyWorkout(w,d){if(w===11&&d===5)return [['Competition squat',[[1,1,155],[1,1,170],[1,1,180]]],['Competition bench',[[1,1,115],[1,1,127.5],[1,1,135]]],['Competition deadlift',[[1,1,205],[1,1,222.5],[1,1,235]]]].map(([name,g])=>({name,main:true,sets:g.map(x=>({reps:x[1],kg:x[2]}))}));let a=mainDays[d].flatMap(([name,p])=>{let g=p[w];if(!g)return [];if(typeof g[0]==='number')g=[g];return [{name,main:true,sets:g.flatMap(([n,reps,kg])=>Array.from({length:n},()=>({reps,kg})))}]});if(!a.length||w===11)return a;let factor=[3,7,8,9].includes(w)?.5:w===10?.25:1;return a.concat(accessories[d].map(([name,n,reps,rpe])=>({name,main:false,rpe:rpe||8,sets:Array.from({length:Math.max(1,Math.floor(n*factor))},()=>({reps,kg:''}))})));}

/* Revision 2: preserve legacy weeks and reduce fatigue. */
const revisedAccessories=[
 [['Machine chest press',2,10,7],['Leg extension',2,10,7],['Cable crunch',3,10,7]],
 [['Barbell Romanian deadlift',2,8,6],['Chest-supported row',3,8,7],['Seated hamstring curl',2,10,7],['Hammer curls',2,10,7]],
 [['Incline dumbbell press',2,8,7],['Cable lateral raises',2,12,7],['Cable triceps pushdown',2,12,7]],
 [['Leg press',2,10,7],['Lat pulldown',3,10,7],['Machine adduction',2,12,7]],
 [['Barbell hip thrust',2,8,7],['Lying hamstring curl',2,10,7],['Weighted plank (seconds)',2,45,7]],
 [['Seated cable row',3,10,7],['Overhead triceps extension',2,10,7],['Reverse pec deck',2,12,7],['EZ-bar curls',2,10,7]],[]
];
const revSquat=[[130,110,3,5],[135,115,3,5],[140,117.5,3,5],null,[140,125,3,4],[145,130,3,3],[150,135,3,3],null,[152.5,137.5,3,3],[160,145,3,2],[165,140,2,2]];
const revBench=[[100,87.5,3,5],[102.5,90,3,5],[105,92.5,3,4],null,[107.5,97.5,3,4],[110,100,3,3],[112.5,102.5,3,3],null,[115,105,3,2],[120,107.5,3,2],[122.5,105,2,2]];
const revDead=[[170,145,3,4],[175,150,3,4],[180,155,3,3],null,[185,165,3,3],[190,170,3,3],[195,177.5,3,2],null,[200,180,3,2],[210,187.5,2,2],[215,185,2,1]];
const revVolumeSquat=[100,105,110,95,115,120,125,100,125,130,115];
const revTempo=[90,95,100,null,102.5,105,107.5,null,100,100,null];
const revVolumeBench=[82.5,85,87.5,72.5,90,92.5,95,75,95,97.5,90];
function revisionStart(){
 if(typeof state==='undefined')return 12;
 if(Number.isInteger(state.programRevisionStart)&&state.programRevisionStart>=0&&state.programRevisionStart<=12)return state.programRevisionStart;
 const weeks=Object.keys(state.logs||{}).map(k=>Number(k.split('-')[0])).filter(n=>Number.isInteger(n)&&n>=0&&n<12);
 state.programRevisionStart=weeks.length?Math.min(12,Math.max(...weeks,Number.isInteger(state.w)?state.w:0)+1):0;
 return state.programRevisionStart;
}
function targetRPE(w){return w<revisionStart()?legacyTargetRPE(w):[3,7].includes(w)?6:w<3?7:w<8?8:8.5}
function revisedWorkout(w,d){
 if(w===11)return legacyWorkout(w,d);
 const deload=[3,7].includes(w), cap=targetRPE(w);
 const main=(name,groups,rpe=cap)=>({name,main:true,rpe,sets:groups.flatMap(([n,reps,kg])=>Array.from({length:n},()=>({reps,kg})))});
 const top=(name,row)=>main(name,[[1,1,row[0]],[row[2],row[3],row[1]]]);
 const simple=(name,n,reps,kg,rpe=cap)=>main(name,[[n,reps,kg]],rpe);
 let a=[];
 if(d===0){
  a.push(deload?simple('Competition squat',3,3,S1[w][2]):top('Competition squat',revSquat[w]));
  a.push(simple('Competition bench',deload?2:3,w<4?5:w<8?4:3,revVolumeBench[w],Math.min(cap,7)));
 }else if(d===1){
  a.push(deload?simple('Competition deadlift',3,3,D1[w][2]):top('Competition deadlift',revDead[w]));
 }else if(d===2){
  a.push(deload?simple('Competition bench',3,3,B2[w][2]):top('Competition bench',revBench[w]));
 }else if(d===3){
  a.push(simple('Competition squat',deload?2:3,w<3?6:w<7?4:3,revVolumeSquat[w],Math.min(cap,7)));
  const p=B3[w];if(p)a.push(simple('2-second paused bench',Math.min(p[0],3),p[1],p[2],Math.min(cap,7)));
 }else if(d===4){
  const p=D2[w];if(p)a.push(simple('Paused deadlift',Math.min(p[0],3),p[1],p[2],Math.min(cap,7)));
  if(revTempo[w])a.push(simple('3-second tempo squat',2,3,revTempo[w],Math.min(cap,6.5)));
 }else if(d===5){
  const p=B4[w];if(p)a.push(simple('Close-grip bench',Math.min(p[0],3),p[1],p[2],Math.min(cap,7)));
 }
 if(!a.length)return a;
 const factor=deload||w===8||w===9?.5:w===10?0:1;
 return a.concat(factor?revisedAccessories[d].map(([name,n,reps,rpe])=>({name,main:false,rpe:Math.min(rpe,cap),sets:Array.from({length:Math.max(1,Math.floor(n*factor))},()=>({reps,kg:''}))})):[]);
}
function workout(w,d){return w<revisionStart()?legacyWorkout(w,d):revisedWorkout(w,d);}
