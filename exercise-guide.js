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
  let kind = /squat|split squat|leg press/i.test(name) ? "squat" :
    /deadlift|hip thrust|back extension/i.test(name) ? "hinge" :
    /bench|press|dip/i.test(name) ? "press" :
    /row|pull|chin|pulldown|face pull/i.test(name) ? "pull" :
    /curl|extension/i.test(name) ? "curl" : "core";
  const poses = {
    squat: [[54,30,76,48,55,78],[54,48,77,65,55,78]],
    hinge: [[54,30,76,48,55,78],[70,48,90,58,55,78]],
    press: [[54,45,77,48,55,78],[54,30,77,34,55,78]],
    pull: [[54,30,76,48,55,78],[54,45,76,60,55,78]],
    curl: [[54,30,76,48,55,78],[54,39,76,53,55,78]],
    core: [[54,30,76,48,55,78],[62,40,82,56,55,78]]
  };
  const p=poses[kind];
  const figure=(v)=>'<circle cx="'+v[0]+'" cy="'+(v[1]-10)+'" r="5" fill="#e5fc79"/><path d="M'+v[0]+' '+v[1]+' L'+v[2]+' '+v[3]+' L'+v[4]+' '+v[5]+' M'+v[2]+' '+v[3]+' L'+(v[2]-10)+' '+(v[3]+12)+' M'+v[4]+' '+v[5]+' L'+(v[4]-9)+' 91 M'+v[4]+' '+v[5]+' L'+(v[4]+9)+' 91" stroke="#f4f5f6" stroke-width="4" stroke-linecap="round" fill="none"/>';
  return '<div class="exercise-art" role="img" aria-label="'+kind+' movement illustration"><svg viewBox="0 0 220 104" xmlns="http://www.w3.org/2000/svg"><path d="M8 92H212" stroke="#555e69" stroke-width="2"/><g transform="translate(0 0)">'+figure(p[0])+'</g><g transform="translate(110 0)">'+figure(p[1])+'</g><path d="M99 18h18m-5-5 5 5-5 5" stroke="#e5fc79" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="54" y="102" fill="#a9b0ba" font-size="8" text-anchor="middle">START</text><text x="164" y="102" fill="#a9b0ba" font-size="8" text-anchor="middle">MOVE</text></svg></div>';
}