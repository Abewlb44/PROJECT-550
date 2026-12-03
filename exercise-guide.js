// Lightweight, offline exercise illustrations and coaching cues for PROJECT 550.
const EXERCISE_GUIDES = {
  "Competition squat": ["Barbell squat","Brace before you descend; keep the whole foot planted; drive up while knees track over toes."],
  "2-second paused squat": ["Paused barbell squat","Stay tight at the bottom for a full two-count; keep balance over mid-foot; stand without bouncing."],
  "Competition bench": ["Barbell bench press","Set your shoulder blades; keep feet planted; touch the lower chest and press back over the shoulders."],
  "2-second paused bench": ["Paused bench press","Keep the bar motionless on the chest for two seconds; maintain upper-back tension; press without lifting your hips."],
  "Close-grip bench": ["Close-grip bench press","Use a grip just inside your usual bench grip; keep wrists stacked; tuck elbows comfortably as you lower."],
  "Competition deadlift": ["Conventional deadlift","Bring the bar over mid-foot; brace and push the floor away; finish tall without leaning back."],
  "Paused deadlift": ["Paused deadlift","Pause just below the knees; keep the bar close; maintain lat tension and a steady back position."],
  "Bulgarian split squat": ["Bulgarian split squat","Use a stable rear-foot support; lower under control; keep the front knee tracking in line with the toes."],
  "Leg extension": ["Leg extension","Align the machine pivot with your knee; extend smoothly; lower slowly without letting the stack slam."],
  "Cable triceps pushdown": ["Cable triceps pushdown","Pin elbows beside your ribs; extend fully without swinging; return under control."],
  "Weighted ab wheel": ["Weighted ab-wheel rollout","Brace as if taking a punch; reach only as far as you can keep your ribs down; pull back with your trunk."],
  "Weighted pull-ups": ["Weighted pull-up","Start from a controlled hang; drive elbows down; avoid kicking or craning your neck over the bar."],
  "Chest-supported row": ["Chest-supported row","Keep your chest against the pad; pull elbows toward your hips; pause briefly without shrugging."],
  "Seated hamstring curl": ["Seated hamstring curl","Set the knee joint to the machine pivot; curl smoothly; control the return to a full stretch."],
  "Back extensions": ["Back extension","Hinge at the hips; keep your spine neutral; finish when your body is in a straight line."],
  "Hammer curls": ["Hammer curl","Keep palms facing inward; pin upper arms near your sides; lower slowly without swinging."],
  "Overhead press": ["Standing overhead press","Squeeze glutes and brace; press the bar close to your face; finish with the bar stacked over mid-foot."],
  "Incline dumbbell press": ["Incline dumbbell press","Set the bench to a modest incline; lower with forearms vertical; press without clashing the dumbbells."],
  "Weighted dips": ["Weighted dip","Keep shoulders controlled; lower only through a comfortable range; press up without shrugging."],
  "Cable lateral raises": ["Cable lateral raise","Lead with elbows; raise to about shoulder height; keep torso still and lower slowly."],
  "Face pulls": ["Face pull","Pull the rope toward eye level; separate the hands; keep shoulders down and control the return."],
  "Leg press": ["Leg press","Keep hips and lower back against the pad; lower until just before your pelvis rolls; drive through the whole foot."],
  "Lying hamstring curl": ["Lying hamstring curl","Keep hips against the bench; curl heels toward your glutes; lower slowly without arching your back."],
  "Weighted hanging leg raise": ["Hanging leg raise","Start from a still hang; curl your pelvis up rather than swinging; lower under control."],
  "Barbell hip thrust": ["Barbell hip thrust","Set the bar over the hip crease; keep ribs down; finish by squeezing glutes, not arching your lower back."],
  "Lat pulldown": ["Lat pulldown","Lean back only slightly; pull elbows toward your sides; control the bar to the top."],
  "Weighted plank (seconds)": ["Weighted plank","Keep elbows under shoulders; brace glutes and abs; maintain a straight line without sagging."],
  "Weighted chin-ups": ["Weighted chin-up","Use a supinated grip; pull elbows down; keep legs quiet and lower to a controlled hang."],
  "Seated cable row": ["Seated cable row","Sit tall with a braced trunk; pull handle toward your lower ribs; avoid rocking backward."],
  "Overhead triceps extension": ["Overhead triceps extension","Keep upper arms steady overhead; bend elbows to lower; extend smoothly without flaring ribs."],
  "Dumbbell lateral raises": ["Dumbbell lateral raise","Keep a soft bend in elbows; raise in a slight forward arc; stop around shoulder height."],
  "Reverse pec deck": ["Reverse pec deck","Set handles around shoulder height; sweep arms outward; avoid shrugging or using momentum."],
  "EZ-bar curls": ["EZ-bar curl","Keep elbows close to your sides; curl without swinging; lower through a controlled range."]
};
function exerciseGuide(name) {
  const exact = EXERCISE_GUIDES[name];
  if (exact) return exact;
  if (/squat|split squat|leg press/i.test(name)) return ["Squat pattern","Brace your trunk; keep the whole foot grounded; let knees track in line with toes."];
  if (/deadlift|hip thrust|extension/i.test(name)) return ["Hip hinge","Keep the load close; move from the hips with a braced trunk; finish without overextending."];
  if (/bench|press|dip/i.test(name)) return ["Pressing movement","Set a stable base; keep wrists stacked; use a controlled range and smooth press."];
  if (/row|pull|chin|pulldown/i.test(name)) return ["Pulling movement","Keep your trunk steady; lead with elbows; control the return rather than dropping the load."];
  if (/curl/i.test(name)) return ["Curl variation","Keep the upper arm stable; move through a comfortable range; lower slowly."];
  return ["Controlled strength movement","Set a stable position; brace before each rep; use a controlled range without momentum."];
}
function exerciseVisual(name) {
  const kind = /squat|split squat|leg press/i.test(name) ? "squat" :
    /deadlift|hip thrust|back extension/i.test(name) ? "hinge" :
    /bench|press|dip/i.test(name) ? "press" :
    /row|pull|chin|pulldown|face pull/i.test(name) ? "pull" :
    /curl|extension/i.test(name) ? "curl" : "core";
  const focus = {
    squat:"QUADRICEPS · GLUTES", hinge:"POSTERIOR CHAIN · GLUTES",
    press:"PECTORALS · TRICEPS", pull:"BACK · BICEPS",
    curl:"BICEPS · FOREARMS", core:"ABDOMINALS · OBLIQUES"
  }[kind];
  const active = {
    squat:["thigh","glute"], hinge:["back","ham"], press:["chest","tri"],
    pull:["back","bi"], curl:["bi","fore"], core:["abs","oblique"]
  }[kind];
  const muscle=(id,d)=>'<path class="muscle '+(active.includes(id)?'hot':'')+'" d="'+d+'"/>';
  function figure(x,back=false) {
    const torso = back
      ? '<path class="body" d="M-15 -4 Q-22 0 -21 17 L-17 37 Q-13 44 -10 45 L-8 26 L0 31 L8 26 L10 45 Q14 43 17 37 L21 17 Q22 0 15 -4 Q8 -9 0 -8 Q-8 -9 -15 -4Z"/>'
      : '<path class="body" d="M-15 -4 Q-22 0 -21 17 L-17 37 Q-13 44 -10 45 L-8 26 L0 31 L8 26 L10 45 Q14 43 17 37 L21 17 Q22 0 15 -4 Q8 -9 0 -8 Q-8 -9 -15 -4Z"/>';
    const arms='<path class="limb" d="M-17 1 Q-25 4 -27 16 L-30 34 Q-30 39 -26 39 Q-23 39 -22 34 L-18 19 L-12 10Z M17 1 Q25 4 27 16 L30 34 Q30 39 26 39 Q23 39 22 34 L18 19 L12 10Z"/>';
    const legs='<path class="limb" d="M-10 40 Q-15 52 -14 67 L-12 86 Q-12 91 -7 91 Q-3 90 -4 85 L-3 66 L0 47 L3 66 L4 85 Q3 90 7 91 Q12 91 12 86 L14 67 Q15 52 10 40Z"/>';
    let muscles='';
    if(back){
      muscles+=muscle('back','M-14 0 Q-8 -5 0 -3 Q8 -5 14 0 L10 14 L3 20 L0 15 L-3 20 L-10 14Z');
      muscles+=muscle('back','M-9 20 Q-5 18 0 22 Q5 18 9 20 L7 36 L0 40 L-7 36Z');
      muscles+=muscle('glute','M-10 39 Q-5 35 0 40 Q5 35 10 39 L8 50 Q0 54 -8 50Z');
      muscles+=muscle('ham','M-12 52 Q-7 50 -5 55 L-6 78 L-11 83 L-13 67Z M12 52 Q7 50 5 55 L6 78 L11 83 L13 67Z');
    } else {
      muscles+=muscle('chest','M-15 2 Q-8 -3 0 3 Q8 -3 15 2 L12 14 Q5 18 0 13 Q-5 18 -12 14Z');
      muscles+=muscle('abs','M-7 16 L7 16 L6 34 Q0 38 -6 34Z');
      muscles+=muscle('oblique','M-15 15 L-9 17 L-8 34 L-13 30Z M15 15 L9 17 L8 34 L13 30Z');
      muscles+=muscle('bi','M-23 12 Q-27 17 -25 26 L-21 29 L-18 17Z M23 12 Q27 17 25 26 L21 29 L18 17Z');
      muscles+=muscle('tri','M-28 20 L-25 22 L-24 32 L-28 34Z M28 20 L25 22 L24 32 L28 34Z');
      muscles+=muscle('fore','M-28 31 L-23 32 L-24 38 L-28 38Z M28 31 L23 32 L24 38 L28 38Z');
      muscles+=muscle('thigh','M-12 49 Q-7 46 -4 53 L-5 74 L-11 78 L-14 64Z M12 49 Q7 46 4 53 L5 74 L11 78 L14 64Z');
    }
    return '<g transform="translate('+x+' 0)"><circle class="skin" cx="0" cy="-18" r="8"/>'+arms+torso+legs+muscles+'<path class="detail" d="M0 -9V-5 M0 18V34 M-8 48L-6 65 M8 48L6 65"/></g>';
  }
  return '<div class="exercise-art" role="img" aria-label="Stylised anatomical muscle map for '+kind+' exercises"><svg viewBox="0 0 250 142" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="anatomySkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d5dbe0"/><stop offset="1" stop-color="#77818d"/></linearGradient></defs><style>.body,.limb{fill:url(#anatomySkin);stroke:#e1e6eb;stroke-width:1.1;stroke-linejoin:round}.skin{fill:#b9c2cb;stroke:#e1e6eb;stroke-width:1}.muscle{fill:#65717e;stroke:#303944;stroke-width:.6;opacity:.92}.muscle.hot{fill:#e5fc79;stroke:#b5d34d}.detail{fill:none;stroke:#596471;stroke-width:.8;opacity:.8}.tag{font:7px system-ui;fill:#a9b0ba;letter-spacing:1px}.focus{font:7px system-ui;fill:#e5fc79;letter-spacing:.7px}</style><path d="M12 119H238" stroke="#48515d" stroke-width="1"/>'+figure(76,false)+figure(174,true)+'<text class="tag" x="76" y="132" text-anchor="middle">FRONT</text><text class="tag" x="174" y="132" text-anchor="middle">BACK</text><text class="focus" x="125" y="10" text-anchor="middle">'+focus+'</text></svg></div>';
}
