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
const EXERCISE_IMAGES = {
  "Overhead press": "../standing-barbell-overhead-press.png",
  "Incline dumbbell press": "../incline-dumbbell-press.png",
  "Weighted dips": "../weighted-dips.png",
  "Seated hamstring curl": "../seated-hamstring-curl.png",
  "Lying hamstring curl": "../lying-hamstring-curl.png",
  "Leg press": "../leg-press.png",
  "Back extensions": "../back-extensions.png",
  "Chest-supported row": "../chest-supported-row.png",
  "Lat pulldown": "../lat-pulldown.png",
  "Weighted chin-ups": "../weighted-chin-ups.png",
  "Seated cable row": "../seated-cable-row.png",
  "Cable lateral raises": "../cable-lateral-raises.png",
  "Dumbbell lateral raises": "../dumbbell-lateral-raises.png",
  "Face pulls": "../face-pulls.png",
  "Reverse pec deck": "../reverse-pec-deck.png",
  "Hammer curls": "../hammer-curls.png",
  "Overhead triceps extension": "../overhead-triceps-extension.png",
  "EZ-bar curls": "../ez-bar-curls.png",
  "Cable triceps pushdown": "../cable-triceps-pushdown.png",
  "Close-grip bench": "../close-grip-bench.png",
  "Competition deadlift": "../competition-deadlift.png",
  "Leg extension": "../leg-extension.png",
  "Paused deadlift": "../paused-deadlift.png",
  "Weighted ab wheel": "../weighted-ab-wheel.png",
  "Bulgarian split squat": "Bulgarian Split Squat Form Guide.png",
  "Competition squat": "Barbell Squat Muscle Activation Comparison.png",
  "2-second paused squat": "Barbell Squat Muscle Activation Comparison.png",
  "Competition bench": "bench-press.png",
  "2-second paused bench": "bench-press.png",
  "Barbell hip thrust": "barbell-hip-thrust.png",
  "Weighted hanging leg raise": "weighted-hanging-leg-raise.png",
  "Weighted plank (seconds)": "weighted-plank.png",
  "Weighted pull-ups": "weighted-pull-ups.png"
};
function exerciseVisual(name) {
 const image=EXERCISE_IMAGES[name];
 if(image) return '<div class="exercise-art"><img src="./illustrations/'+image+'" alt="Exercise demonstration" style="display:block;width:100%;height:auto;object-fit:contain"/></div>';

 const n=name.toLowerCase(), group=/squat|split squat|leg press|leg extension/.test(n)?"legs":/hamstring curl/.test(n)?"hamstrings":/deadlift|hip thrust|back extension/.test(n)?"hinge":/bench|dip/.test(n)?"chest":/overhead press|lateral raise/.test(n)?"shoulders":/triceps|pushdown/.test(n)?"triceps":/row|pulldown|pull-up|chin-up|face pull|reverse pec/.test(n)?"back":/curl/.test(n)?"biceps":"core";
 const labels={legs:"QUADRICEPS · GLUTES",hamstrings:"HAMSTRINGS",hinge:"GLUTES · HAMSTRINGS · BACK",chest:"PECTORALS · TRICEPS",shoulders:"DELTOIDS",triceps:"TRICEPS",back:"BACK · BICEPS",biceps:"BICEPS",core:"ABDOMINAL WALL"};
 const front=new Set(({legs:["quads","glutes"],hamstrings:[],hinge:["glutes"],chest:["pecs","triceps"],shoulders:["delts"],triceps:["triceps"],back:["biceps"],biceps:["biceps"],core:["abs","obliques"]})[group]);
 const rear=new Set(({legs:["glutes"],hamstrings:["hamstrings"],hinge:["glutes","hamstrings","erectors"],chest:["triceps"],shoulders:["rearDelts"],triceps:["triceps"],back:["lats","upperBack"],biceps:[],core:["erectors"]})[group]);
 const secondary={legs:["hamstrings","abs"],hamstrings:["glutes"],hinge:["quads","lats"],chest:["delts"],shoulders:["triceps"],triceps:["delts"],back:["rearDelts","biceps"],biceps:[],core:["erectors"]}[group];
 const p=(id,d,s)=>'<path class="muscle '+(s.has(id)?"hot":secondary.includes(id)?"secondary":"")+'" d="'+d+'"/>';
 function fig(x,back,s){
  const skin='<path class="skin" d="M-12 -7 Q-19 -3 -18 13 L-15 35 L-9 42 L-7 25 L0 29 L7 25 L9 42 L15 35 L18 13 Q19 -3 12 -7Z"/><path class="skin" d="M-15 -2 Q-22 1 -24 14 L-28 31 Q-28 36 -24 36 Q-21 36 -20 31 L-16 16 L-10 6 M15 -2 Q22 1 24 14 L28 31 Q28 36 24 36 Q21 36 20 31 L16 16 L10 6 M-8 39 Q-13 50 -12 65 L-10 84 Q-9 89 -5 89 Q-2 89 -3 84 L-2 65 L0 46 L2 65 L3 84 Q2 89 5 89 Q9 89 10 84 L12 65 Q13 50 8 39Z"/>';let m="";
  if(!back){m+=p("pecs","M-12 0 Q-6 -5 0 1 Q6 -5 12 0 L10 12 Q4 16 0 11 Q-4 16 -10 12Z",s)+p("abs","M-6 14 L6 14 L5 32 Q0 35 -5 32Z",s)+p("obliques","M-14 13 L-8 15 L-7 31 L-12 28Z M14 13 L8 15 L7 31 L12 28Z",s)+p("delts","M-17 -2 Q-22 0 -20 9 L-15 12 L-12 3Z M17 -2 Q22 0 20 9 L15 12 L12 3Z",s)+p("biceps","M-22 10 Q-25 16 -22 25 L-19 27 L-17 13Z M22 10 Q25 16 22 25 L19 27 L17 13Z",s)+p("triceps","M-25 18 L-21 19 L-20 29 L-24 32Z M25 18 L21 19 L20 29 L24 32Z",s)+p("quads","M-10 45 Q-6 42 -3 49 L-4 72 L-10 77 L-13 62Z M10 45 Q6 42 3 49 L4 72 L10 77 L13 62Z",s)}
  else{m+=p("lats","M-13 1 Q-8 -4 0 -1 Q8 -4 13 1 L10 23 L4 28 L0 19 L-4 28 L-10 23Z",s)+p("upperBack","M-8 -4 Q0 -8 8 -4 L6 10 L0 15 L-6 10Z",s)+p("erectors","M-3 15 L3 15 L4 38 L0 41 L-4 38Z",s)+p("rearDelts","M-17 -2 Q-22 0 -20 9 L-15 12 L-12 3Z M17 -2 Q22 0 20 9 L15 12 L12 3Z",s)+p("glutes","M-9 39 Q-5 35 0 40 Q5 35 9 39 L8 51 Q0 55 -8 51Z",s)+p("hamstrings","M-11 52 Q-6 50 -4 56 L-5 77 L-10 81 L-13 65Z M11 52 Q6 50 4 56 L5 77 L10 81 L13 65Z",s)+p("triceps","M-25 9 L-21 11 L-20 23 L-24 26Z M25 9 L21 11 L20 23 L24 26Z",s)}
  return '<g transform="translate('+x+' 29)"><circle class="skin" cx="0" cy="-17" r="7"/>'+skin+m+'</g>';
 }
 return '<div class="exercise-art" role="img" aria-label="Simplified front and back muscle-group guide; highlighted regions are primary targets"><svg viewBox="0 0 250 150" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="anatomySkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d5dbe0"/><stop offset="1" stop-color="#77818d"/></linearGradient></defs><style>.skin{fill:url(#anatomySkin);stroke:#e1e6eb;stroke-width:1.1;stroke-linejoin:round}.muscle{fill:#65717e;stroke:#303944;stroke-width:.6;opacity:.94}.muscle.hot{fill:#e65a55;stroke:#a92d32}.muscle.secondary{fill:#c88a51;stroke:#995c35}.tag{font:7px system-ui;fill:#a9b0ba;letter-spacing:1px}.focus{font:7px system-ui;fill:#e5fc79;letter-spacing:.5px}</style><path d="M12 119H238" stroke="#48515d"/>'+fig(76,false,front)+fig(174,true,rear)+'<text class="tag" x="76" y="132" text-anchor="middle">FRONT</text><text class="tag" x="174" y="132" text-anchor="middle">BACK</text><text class="focus" x="125" y="10" text-anchor="middle">'+labels[group]+'</text></svg></div>';
}
