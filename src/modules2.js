const {T,U,OL,P,TIP,W,EX,CHK,H}=require("./modules1.js").h;
module.exports=[
{id:"M5",title:"Basic Care and Comfort",area:"BCC",weight:"6–12%",
objectives:["Prevent the complications of immobility","Teach crutches, canes and walkers","Match diets to conditions","Manage tubes and elimination safely"],
lessons:[
{t:"5.1 Immobility and skin",k:["Mobility and immobility","Skin integrity"],html:
U(["Turn at least every 2 hours in bed. Shift weight often in a chair.","Keep the head of the bed at 30° or lower when safe, to cut shear. Tube-fed clients need 30–45°.","Float the heels. No donut cushions. <b>Never massage red skin over bone.</b>","Braden score of <b>18 or lower</b> means risk. Lower is worse."])+
T(["Pressure injury","Looks like"],[["Stage 1","Intact skin, redness that doesn’t blanch"],["Stage 2","Partial thickness: shallow pink wound or blister"],["Stage 3","Full thickness, fat visible"],["Stage 4","Bone, tendon or muscle visible"],["Unstageable","Base covered by slough or eschar"],["Deep tissue injury","Purple or maroon area"]])+
P("On darker skin, look for changes in <b>temperature, firmness and color</b> compared with nearby skin, because blanching may be hard to see.")},
{t:"5.2 Crutches, canes and walkers",k:["Assistive devices"],html:
U(["<b>Crutches:</b> 2–3 finger widths below the armpit, elbows bent about 30°, weight on the <b>hands</b>.","<b>Stairs:</b> “Up with the good, down with the bad.” The crutches move with the bad leg.","<b>Cane:</b> hold it on the <b>strong</b> side. Move the cane and weak leg together, then the strong leg. (<b>C</b>ane <b>O</b>pposite <b>A</b>ffected <b>L</b>eg: COAL.)","<b>Walker:</b> move the walker, then the weak leg, then the strong leg. Don’t pull up on it to stand."])+
T(["Gait","Used when"],[["4-point","Weight on both legs, poor balance"],["3-point","No weight on one leg"],["2-point","Partial weight on both legs, better balance"],["Swing-through","Strong arms, both legs weak"]])},
{t:"5.3 Traction, casts and hip precautions",k:["Orthopedic devices"],html:
W("<b>Compartment syndrome:</b> pain out of proportion, pain with passive stretch and numbness come early. Pallor and lost pulse come late. Keep the limb at <b>heart level</b>, loosen what you can and call at once. Don’t elevate it above the heart.")+
U(["<b>Traction:</b> weights hang free. Never lift or remove them without an order. Keep body alignment.","<b>Cast:</b> handle wet plaster with palms, elevate for the first 24–48 hours, nothing inside it. A hot spot or bad smell suggests infection.","<b>Posterior hip replacement:</b> don’t bend past 90°, don’t cross legs, don’t turn the leg inward. Sudden pain with a short, turned leg suggests dislocation.","<b>Fat embolism</b> (12–72 hours after a long-bone fracture): trouble breathing, confusion, tiny red spots on the chest."])},
{t:"5.4 Nutrition and therapeutic diets",k:["Nutrition and oral hydration"],html:
T(["Condition","Diet"],[
["Heart failure","Limit sodium. Fluid limit if ordered. Weigh daily"],
["Chronic kidney disease","Limit sodium, potassium, phosphorus. Protein depends on dialysis: more is needed <b>on</b> dialysis"],
["Cirrhosis","Low sodium with ascites. Enough protein. No alcohol"],
["Celiac disease","No wheat, barley or rye. Rice and corn are fine"],
["Acute diverticulitis","Clear liquids or low fiber; high fiber after it heals"],
["Dumping syndrome","Small meals, more protein, few simple sugars, <b>no fluids with meals</b>, lie down after eating"],
["Gout","Limit organ meats, shellfish, alcohol"],
["Calcium kidney stones","Lots of fluid, less sodium, <b>normal</b> dietary calcium"],
["PKU","Limit phenylalanine; no aspartame"],
["Warfarin","Steady vitamin K intake, not zero"]])+
P("<b>Dysphagia:</b> upright 90°, chin tuck if advised, small bites, thickened liquids as ordered, check for pocketed food, stay upright 30–60 minutes.")},
{t:"5.5 Tube feeding",k:["Tube feedings"],html:
OL(["Confirm placement by <b>X-ray</b> before first use.","Before each use, check the external length and aspirate pH (1–5.5 suggests stomach). <b>Listening for air is not reliable.</b>","Raise the head of the bed 30–45°, and keep it there for 30–60 minutes after a bolus.","Flush with water before, between and after medicines. Give each medicine separately.","Watch for diarrhea, distention, vomiting and high sodium."])+
W("Coughing, a drop in SpO₂ or vomiting during feeding: <b>stop the feeding</b> first.")},
{t:"5.6 Elimination",k:["Elimination"],html:
U(["<b>Urine output:</b> at least 0.5 mL/kg/hr, or about 30 mL/hr in an adult.","<b>Prevent catheter infection:</b> avoid the catheter, keep the bag below the bladder and off the floor, keep the system closed, clean with soap and water, remove early.","<b>Enema:</b> left side-lying. If cramping starts, lower or clamp the bag for a moment.","<b>Continuous bladder irrigation:</b> aim for light pink. Bright red with clots means speed up as ordered and check for blockage. True urine = total out − irrigant in."])+
T(["Stoma or stool","Meaning"],[["Pink to red, moist","Healthy"],["Dusky, blue or black","Poor blood flow: call now"],["Ileostomy output","Liquid. Watch for dehydration"],["Sigmoid colostomy output","Formed"]])},
{t:"5.7 Pain, sleep and comfort",k:["Nonpharmacological comfort","Rest and sleep"],html:
U(["Pain is what the client says it is. Use a scale that fits: 0–10, faces, FLACC (young children), PAINAD (advanced dementia).","Heat relaxes muscle. Cold reduces swelling. Limit either to about 15–20 minutes. Avoid heat on new injuries or numb skin.","Sleep: steady schedule, dark quiet room, no caffeine late in the day, cluster care.","<b>Herbals before surgery:</b> garlic, ginkgo and ginseng can raise bleeding risk. St. John’s wort interacts with many drugs, including SSRIs, warfarin and birth control."])},
{t:"5.8 Postmortem care",k:["Personal hygiene","End-of-life care"],html:
U(["Confirm death has been pronounced. Check for organ donation, autopsy or coroner rules <b>before removing tubes</b>.","Ask the family about cultural or religious wishes, and offer time.","Raise the head slightly, close the eyes, place dentures, clean and cover the body.","Identify and tag the body and list belongings."])},],
review:["COAL: cane opposite affected leg.","Up with the good, down with the bad.","Pain out of proportion: compartment syndrome.","X-ray confirms first tube placement.","Healthy stoma is pink to red and moist."],
traps:["Don’t elevate a limb with compartment syndrome above the heart.","People on warfarin keep vitamin K steady. They don’t cut it out.","Air bolus with a stethoscope is not a safe placement check."]},

{id:"M6",title:"Pharmacological and Parenteral Therapies",area:"PPT",weight:"13–19%",
objectives:["Calculate doses and drip rates","Know what to check before high-risk drugs","Match overdoses to antidotes","Manage transfusions, central lines and TPN"],
lessons:[
{t:"6.1 Safe administration",k:["Medication administration"],html:
P("<b>Rights:</b> client, drug, dose, route, time, documentation, reason, response, and the right to refuse. Check allergies every time.")+
U(["<b>Don’t crush</b> extended-release, enteric-coated or sublingual tablets.","<b>High-alert drugs</b> (insulin, heparin, opioids, IV potassium, chemotherapy) often need an independent double check.","<b>Reconcile medications</b> at admission, transfer and discharge.","<b>IM sites:</b> ventrogluteal is preferred for adults. Vastus lateralis for infants.","<b>Mixing insulins:</b> air into NPH, air into regular, draw regular (clear), then NPH (cloudy). Never mix glargine or detemir.","<b>Ear drops:</b> under age 3, pull down and back. Age 3 and over, pull up and back. Warm to room temperature.","<b>Eye drops:</b> into the lower lid pocket, then press the inner corner for about a minute."])},
{t:"6.2 Dosage calculation",k:["Dosage calculations"],html:
T(["Need","Formula"],[
["Tablets or mL","(Ordered ÷ On hand) × Quantity"],
["mL/hr","Total mL ÷ hours"],
["gtt/min","(mL × drop factor) ÷ minutes"],
["Weight-based drip, mL/hr","(mcg/kg/min × kg × 60) ÷ (mcg per mL)"]])+
P("1 kg = 2.2 lb · 1 g = 1,000 mg · 1 mg = 1,000 mcg · 1 tsp = 5 mL · 1 tbsp = 15 mL · 1 oz = 30 mL")+
EX("<b>Example.</b> Dopamine 5 mcg/kg/min for an 80 kg client. The bag is 400 mg in 250 mL, which is 1,600 mcg/mL.<br>(5 × 80 × 60) ÷ 1,600 = <b>15 mL/hr</b>.")+
TIP("Convert units first. Round only at the end, the way the question tells you. Then ask whether the answer makes sense: 20 tablets never does.")},
{t:"6.3 Heart and blood pressure drugs",k:["Expected actions","Adverse effects"],html:
T(["Drug","Check or watch","Teach"],[
["ACE inhibitors (-pril)","Potassium, creatinine, cough. <b>Angioedema is an emergency</b>","Not in pregnancy. Rise slowly"],
["ARBs (-sartan)","Potassium","Not in pregnancy. Less cough"],
["Beta blockers (-lol)","Hold for low heart rate or BP as ordered. Caution in asthma. Hides low-sugar signs","Don’t stop suddenly"],
["Calcium channel blockers","BP, ankle swelling. Diltiazem and verapamil slow the heart","Avoid grapefruit with many"],
["Digoxin","Apical pulse 1 full minute. Hold under 60 in adults. Low potassium raises toxicity","Report nausea, yellow-green halos"],
["Loop diuretics (furosemide)","Low potassium, hearing with fast IV push","Take in the morning"],
["Spironolactone","<b>High</b> potassium","Avoid salt substitutes"],
["Nitroglycerin","BP. No PDE-5 inhibitors (sildenafil)","Sit down. <b>Call 911 if pain isn’t better 5 minutes after one tablet</b>. Keep in the dark bottle"],
["Statins","Muscle pain, liver tests","Not in most pregnancies. Report dark urine"],
["Amiodarone","Lungs, thyroid, liver, eyes","Use sunscreen"]])},
{t:"6.4 Anticoagulants",k:["High-risk medications"],html:
T(["Drug","Monitor","Reverse with"],[
["Heparin","aPTT or anti-Xa. Platelets: a drop of 50% suggests HIT","Protamine sulfate"],
["Enoxaparin","Platelets, kidney function. Don’t expel the air bubble or rub the site","Protamine (partial)"],
["Warfarin","INR, goal usually <b>2–3</b>","Vitamin K; prothrombin complex for major bleeding"],
["Dabigatran","Bleeding, kidney function","Idarucizumab"],
["Apixaban, rivaroxaban","Bleeding, kidney function","Andexanet where available, or prothrombin complex"]])+
P("Heparin and warfarin overlap because warfarin takes days to work. Teach a soft toothbrush, electric razor, no NSAIDs, and to report black stools or a head injury.")},
{t:"6.5 Diabetes drugs",k:["Medication administration"],html:
T(["Insulin","Starts","Peaks","Lasts"],[
["Rapid: lispro, aspart","About 15 min","1–2 hr","3–5 hr"],
["Short: regular (<b>IV-safe</b>)","30 min","2–4 hr","5–8 hr"],
["Intermediate: NPH","1–2 hr","4–12 hr","12–18 hr"],
["Long: glargine, detemir","1–2 hr","None or little","Up to 24 hr"]])+
P("<b>Low sugar is most likely at the peak.</b> For glucose under 70 in an awake client, give 15 g of fast carbohydrate and recheck in 15 minutes. If the client can’t swallow, give IV dextrose or glucagon.")+
U(["<b>Metformin:</b> hold around IV contrast when kidney function is reduced. Rare lactic acidosis.","<b>SGLT2 inhibitors (-gliflozin):</b> genital infections, dehydration, ketoacidosis even with near-normal sugar.","<b>GLP-1 agonists (-glutide):</b> nausea, pancreatitis. Avoid with a history of medullary thyroid cancer. Tell the surgical team.","<b>Sulfonylureas:</b> low sugar, so take with food."])},
{t:"6.6 Antibiotics and other high-yield drugs",k:["Adverse effects"],html:
T(["Drug","Key point"],[
["Vancomycin","Infuse over at least 60 minutes. Flushing means slow it down. Kidneys, hearing"],
["Gentamicin","Kidneys and hearing. Troughs"],
["Tetracyclines","No dairy or antacids together. Sunburn. Avoid in pregnancy and under 8"],
["Fluoroquinolones","Tendon rupture, long QT"],
["Metronidazole","Avoid alcohol. Metallic taste"],
["Rifampin","Orange body fluids. Weakens birth control pills"],
["Isoniazid","Liver, nerve tingling. Give vitamin B6"],
["Ethambutol","Eye exams"],
["Phenytoin","Level 10–20 mcg/mL. Gum overgrowth. IV with <b>saline only</b>, slowly"],
["Levothyroxine","Empty stomach, morning, same time. For life"],
["Prednisone","High sugar, infection. <b>Never stop suddenly</b>"],
["Albuterol, then steroid inhaler","Bronchodilator first. Rinse mouth after the steroid"],
["Bisphosphonates","Full glass of water, upright for 30 minutes"],
["Methotrexate","Usually <b>once a week</b> for arthritis. Never in pregnancy"]])},
{t:"6.7 Antidotes",k:["High-risk medications"],html:
T(["Problem","Antidote"],[["Opioids","Naloxone"],["Benzodiazepines","Flumazenil (seizure risk)"],["Acetaminophen","Acetylcysteine"],["Heparin","Protamine sulfate"],["Warfarin","Vitamin K"],["Magnesium","Calcium gluconate"],["Digoxin","Digoxin immune Fab"],["Beta blockers","Glucagon"],["Iron","Deferoxamine"],["Lead","Succimer, others"],["Cholinergic crisis, organophosphates","Atropine"],["Anticholinergic toxicity","Physostigmine"],["Cyanide","Hydroxocobalamin"],["Local anesthetic toxicity","Lipid emulsion"]])},
{t:"6.8 Pain medicine",k:["Pharmacological pain management","Controlled substances"],html:
U(["Before an opioid: check sedation and breathing. <b>Sedation comes before slow breathing.</b>","Hold and call for a respiratory rate under 12 or a client who is hard to wake, following the order’s limits.","<b>PCA:</b> only the client presses the button.","Prevent constipation from the first day.","<b>Acetaminophen:</b> no more than 4 g a day from all sources in healthy adults, and less with liver disease.","<b>NSAIDs:</b> stomach bleeding, kidneys, blood pressure. No aspirin for children with viral illness (Reye syndrome).","<b>Fentanyl patch:</b> no heat over it, remove the old one, fold and discard it safely.","Witness any controlled-substance waste."])},
{t:"6.9 Blood transfusion",k:["Blood and blood products"],html:
OL(["Check the order, consent, type and crossmatch, and IV access (usually 18–20 gauge in adults).","Take baseline vital signs. Prime with <b>normal saline only</b>.","Two qualified staff verify the client and the unit at the bedside.","Start within <b>30 minutes</b> of getting the blood. Run it slowly at first.","<b>Stay for the first 15 minutes.</b> Repeat vital signs.","Finish within <b>4 hours</b>."])+
W("<b>Reaction:</b> 1) Stop the transfusion. 2) Keep the vein open with saline through <b>new</b> tubing. 3) Assess vital signs. 4) Notify the provider and blood bank. 5) Send the bag and tubing back. 6) Collect blood and urine samples.")+
T(["Reaction","Clues"],[["Acute hemolytic","Back or flank pain, fever, low BP, dark urine"],["Febrile","Fever, chills"],["Allergic","Hives, itching; wheezing if severe"],["Circulatory overload","Trouble breathing, high BP, crackles"],["TRALI","Trouble breathing, low BP and low oxygen within 6 hours"]])},
{t:"6.10 IV therapy, central lines and TPN",k:["Parenteral and intravenous therapies","Central venous access devices","Total parenteral nutrition"],html:
T(["Problem","Looks like","Do"],[
["Infiltration","Cool, pale, swollen","Stop, remove, elevate"],
["Phlebitis","Warm, red, painful streak","Stop, remove, warm compress"],
["Extravasation (vesicant)","Pain, blisters","<b>Stop, leave the catheter in,</b> aspirate, give the antidote"],
["Air embolism","Sudden breathlessness, chest pain","Clamp, <b>left side with head down</b>, oxygen, call"]])+
T(["Fluid","Type","Use and caution"],[["0.9% NaCl, LR","Isotonic","Volume loss. LR has potassium"],["0.45% NaCl","Hypotonic","Cell dehydration. Avoid with raised ICP"],["3% NaCl, D10W","Hypertonic","Severe low sodium or low sugar. Watch closely"]])+
U(["<b>IV potassium is never pushed.</b> Usual maximum is 10 mEq/hr through a peripheral line. Confirm urine output first.","<b>Central line:</b> scrub the hub, 10 mL syringe or larger, sterile dressing change, X-ray before first use.","<b>TPN:</b> check glucose often, use a filter and its own line, change tubing every 24 hours. <b>If the next bag is late, hang D10W.</b> Never speed up to catch up."])}],
review:["Potassium is never given IV push.","Nitroglycerin: call 911 if no better 5 minutes after the first tablet.","Digoxin plus low potassium is toxic.","Transfusion: saline only, stay 15 minutes, done in 4 hours.","TPN runs out: D10W."],
traps:["Regular insulin is the usual IV insulin for infusions. NPH and glargine are never given IV.","Spironolactone raises potassium. Furosemide lowers it.","For a vesicant leak, don’t pull the catheter first."]},

{id:"M7",title:"Reduction of Risk Potential",area:"RRP",weight:"9–15%",
objectives:["Recognize dangerous lab values","Interpret blood gases in three steps","Prevent complications of tests and surgery"],
lessons:[
{t:"7.1 Lab values to know",k:["Laboratory values"],html:
P("Ranges vary by lab. NCLEX questions usually give you values that are clearly normal or clearly abnormal.")+
T(["Test","Typical adult range","Think"],[
["Sodium","135–145 mEq/L","Confusion, seizures"],
["Potassium","3.5–5.0 mEq/L","<b>Heart rhythm</b>"],
["Calcium","8.6–10.2 mg/dL","Muscles, tetany"],
["Magnesium","1.7–2.2 mg/dL","Reflexes, rhythm"],
["Phosphorus","2.5–4.5 mg/dL","Opposite of calcium"],
["BUN","About 7–20 mg/dL","Kidneys, hydration"],
["Creatinine","About 0.6–1.3 mg/dL","Kidneys"],
["Fasting glucose","70–99 mg/dL","Under 70 is low"],
["A1C","Under 5.7%; diabetes 6.5% or more","About 3 months"],
["Hemoglobin","Women 12–16, men 14–18 g/dL","Under 7: transfusion often considered"],
["Hematocrit","Women 37–47%, men 42–52%","High in dehydration"],
["WBC","5,000–10,000/mm³","Neutrophils under 500: severe risk"],
["Platelets","150,000–400,000/mm³","Under 50,000 bleeding precautions; under 20,000 spontaneous bleeding"],
["INR","0.8–1.2; 2–3 on warfarin","Bleeding"],
["aPTT","30–40 sec; about 1.5–2.5 times that on heparin","Bleeding"],
["Lactate","Under 2 mmol/L","Sepsis, shock"],
["Albumin","3.5–5.0 g/dL","Nutrition, swelling"]])+
H("Drug levels")+P("Digoxin 0.5–2 ng/mL (lower targets in heart failure) · Lithium 0.6–1.2 mEq/L · Phenytoin 10–20 mcg/mL · Magnesium for preeclampsia about 4–7 mEq/L")},
{t:"7.2 Blood gases in three steps",k:["Laboratory values"],html:
P("<b>Normal:</b> pH 7.35–7.45 · PaCO₂ 35–45 mm Hg · HCO₃ 22–26 mEq/L · PaO₂ 80–100 mm Hg")+
OL(["<b>pH:</b> under 7.35 is acid, over 7.45 is alkaline.","<b>Who matches?</b> CO₂ moving opposite to pH means respiratory. HCO₃ moving the same way as pH means metabolic. (<b>ROME:</b> Respiratory Opposite, Metabolic Equal.)","<b>Compensation:</b> if the other value is also abnormal, it’s partial while pH is abnormal, and full once pH is normal."])+
EX("pH 7.30, PaCO₂ 52, HCO₃ 25 → acid, CO₂ high (opposite), HCO₃ normal → <b>uncompensated respiratory acidosis</b>.")+
T(["Imbalance","Common causes"],[["Respiratory acidosis","Opioids, COPD, airway blocked"],["Respiratory alkalosis","Anxiety, pain, early PE, early sepsis"],["Metabolic acidosis","DKA, diarrhea, kidney failure, lactic acid"],["Metabolic alkalosis","Vomiting, NG suction, diuretics"]])},
{t:"7.3 Before and after common tests",k:["Diagnostic tests","Complications of procedures"],html:
T(["Test","Key nursing care"],[
["CT with contrast","Allergy history, kidney function, metformin plan, fluids after"],
["MRI","No metal. Ask about implants, pacemaker, pregnancy, claustrophobia"],
["Cardiac catheterization","Check pulses below the site. Flat and leg straight for femoral access. <b>Bleeding: press just above the puncture site</b>"],
["Lumbar puncture","<b>Check for raised ICP first.</b> Curled on the side. Lie flat after as ordered. Headache is common"],
["Thoracentesis","Sitting, leaning forward. Watch for pneumothorax after"],
["Paracentesis","Empty the bladder first. Watch for low BP"],
["Liver biopsy","Check clotting. Lie on the <b>right side</b> after"],
["Bronchoscopy, upper endoscopy","NPO before. <b>NPO after until the gag reflex returns</b>"],
["Colonoscopy","Bowel prep. Report hard belly, fever or heavy bleeding"],
["EEG","Clean hair, no caffeine, sleep limits as ordered"],
["24-hour urine","Throw away the first void, then save everything, including the last"],
["Sputum","Early morning, before eating"],
["Blood cultures","<b>Before antibiotics</b>, two sites"]])},
{t:"7.4 Before surgery and sedation",k:["Preoperative care","Moderate sedation"],html:
U(["Usual fasting: <b>2 hours</b> for clear liquids, <b>6 hours</b> for a light meal, longer for fatty food.","Verify consent, ID band, allergies (<b>latex</b>: ask about banana, avocado, kiwi), site marking and last anticoagulant.","Remove dentures, jewelry and polish as policy says. Void. Then sedate.","<b>Time-out</b> just before the incision: right client, site and procedure.","<b>Moderate sedation:</b> a dedicated nurse watches airway, SpO₂, capnography, BP and level of consciousness, with reversal drugs ready.","<b>Malignant hyperthermia:</b> stiff jaw, rising CO₂, fast heart, late fever. Stop the trigger, give <b>dantrolene</b>, cool the client. Ask about family history."])},
{t:"7.5 After surgery",k:["Postoperative complications"],html:
T(["When","Watch for","Prevent or act"],[
["First hours","Airway, bleeding, shock","Airway first. Check under the client for blood"],
["Days 1–2","Atelectasis","Incentive spirometer, cough, walk"],
["Days 2–5","Pneumonia, urinary infection, ileus","Mobility, remove catheter, wait for bowel function"],
["Days 3–7","Clot, wound infection","Leg devices, walking, blood thinners. Don’t massage the calf"],
["Days 5–10","<b>Dehiscence, evisceration</b>","See below"]])+
W("<b>Evisceration:</b> stay and call for help, low Fowler’s with knees bent, cover with <b>sterile saline-soaked dressings</b>, NPO, prepare for surgery. Don’t push organs back.")+
P("<b>Early shock signs:</b> restlessness, fast heart rate, narrowing pulse pressure, low urine output. Falling blood pressure comes <b>late</b>.")},
{t:"7.6 After thyroid surgery and other specific risks",k:["System-specific assessments"],html:
U(["<b>Thyroidectomy:</b> airway kit, suction and calcium at the bedside. Watch for stridor, bleeding behind the neck, and <b>low calcium</b> (tingling lips, Chvostek, Trousseau).","<b>Tonsillectomy:</b> frequent swallowing means bleeding. No straws, no red drinks.","<b>Carotid surgery:</b> neuro checks, neck swelling, BP control.","<b>AV fistula:</b> feel a thrill, hear a bruit. No BP, needles or tight clothing on that arm.","<b>Mastectomy:</b> no BP or needles on the affected side as advised. Elevate the arm.","<b>Craniotomy:</b> head midline at 30°. Clear drainage that tests positive for glucose or beta-2 transferrin may be CSF."])},
{t:"7.7 Tubes and lines you insert",k:["Gastrointestinal tubes","Urinary catheters","Venous return devices"],html:
U(["<b>NG tube:</b> measure nose to earlobe to xiphoid. High Fowler’s. Chin to chest and sip once past the throat. <b>Coughing or can’t speak: pull back.</b>","<b>Urinary catheter:</b> sterile technique. Advance after urine flows before filling the balloon. In the wrong opening: leave it as a marker and use a new one.","<b>Peripheral IV:</b> start low on the arm. Avoid the side of a fistula, mastectomy or stroke weakness.","<b>Compression devices:</b> check skin and pulses. Don’t apply to a leg with a known clot."])}],
review:["Potassium: heart. Sodium: brain. Calcium: muscles.","ROME for blood gases.","Falling BP is a late shock sign.","Liver biopsy: right side after.","Cultures before antibiotics."],
traps:["Don’t give fluids after endoscopy until the gag reflex returns.","Raised ICP makes lumbar puncture dangerous.","Restlessness after surgery is not just anxiety."]},

{id:"M8",title:"Physiological Adaptation",area:"PA",weight:"11–17%",
objectives:["Treat life-threatening emergencies in the right order","Recognize fluid and electrolyte problems","Identify key heart rhythms","Manage chest tubes, ventilators and dialysis"],
lessons:[
{t:"8.1 Electrolyte emergencies",k:["Fluid and electrolyte imbalances"],html:
T(["Imbalance","Signs","Care"],[
["Low sodium","Confusion, headache, seizures","Seizure precautions, fluid limits, 3% saline slowly. <b>Too fast damages the brain</b>"],
["High sodium","Thirst, dry, restless","Water or hypotonic fluid, slowly"],
["Low potassium","Weakness, cramps, <b>flat T, U wave</b>","Replace. Check magnesium. Never IV push"],
["High potassium","Weakness, <b>tall peaked T, wide QRS</b>","IV calcium protects the heart, insulin with dextrose shifts it, then binders, diuretics or dialysis remove it"],
["Low calcium","Tingling, Chvostek, Trousseau, tetany","Calcium, seizure precautions"],
["High calcium","Weakness, constipation, stones, confusion","Fluids, activity"],
["Low magnesium","Brisk reflexes, torsades","Magnesium"],
["High magnesium","Lost reflexes, slow breathing","Stop magnesium, calcium gluconate"]])+
P("<b>Fluid overload:</b> weight gain, crackles, full neck veins, bounding pulse. <b>Dehydration:</b> weight loss, fast weak pulse, dry mouth, dark urine. <b>1 kg (2.2 lb) is about 1 liter.</b> Daily weight is the best measure.")},
{t:"8.2 Heart rhythms",k:["Hemodynamics","Telemetry"],html:
T(["Rhythm","Looks like","Do"],[
["Sinus bradycardia","Under 60, regular","Treat only if symptoms: atropine, pacing"],
["Atrial fibrillation","Irregularly irregular, no P waves","Rate control, blood thinner. Stroke risk"],
["SVT","Fast, narrow, regular, often 150 or more","Vagal maneuvers, adenosine rapid push, cardioversion if unstable"],
["Ventricular tachycardia <b>with</b> a pulse","Wide, fast","Stable: amiodarone. Unstable: synchronized cardioversion"],
["VT <b>without</b> a pulse, or V-fib","Wide fast, or chaotic","<b>CPR and defibrillate</b>, epinephrine"],
["Asystole, PEA","Flat, or a rhythm with no pulse","<b>CPR and epinephrine. No shock</b>"],
["Third-degree block","P waves and QRS unrelated","Pacing"],
["Torsades","Twisting QRS","Magnesium; defibrillate if pulseless"]])+
TIP("<b>Look at the client, not just the monitor.</b> A flat line on someone who is talking is a loose lead.")},
{t:"8.3 CPR and choking (2025 AHA update)",k:["Medical emergencies"],html:
U(["Rate 100–120 a minute. Adult depth at least 2 inches (5 cm). Let the chest recoil. Limit pauses.","Adults: 30:2. Children and infants: 30:2 with one rescuer, 15:2 with two healthcare rescuers.","With an advanced airway in an adult, give 1 breath every 6 seconds without stopping compressions.","Use the AED as soon as it arrives."])+
W("<b>Changed in October 2025:</b> for a conscious choking <b>adult or child</b>, alternate <b>5 back blows and 5 abdominal thrusts</b>. For an <b>infant</b>, alternate <b>5 back blows and 5 chest thrusts</b> with the heel of one hand. If the person becomes unresponsive, start CPR. Older review books may show thrusts only.")+
P("<b>Suspected opioid overdose:</b> support breathing and give naloxone. In cardiac arrest, high-quality CPR with breaths comes first.")},
{t:"8.4 Heart attack, heart failure and shock",k:["Hemodynamics","Illness management"],html:
P("<b>Chest pain:</b> 12-lead ECG within <b>10 minutes</b>, aspirin to chew, oxygen <b>only if SpO₂ is under 90%</b>, nitroglycerin, troponin. ST elevation means the artery must be opened fast (goal 90 minutes or less). Women, older adults and people with diabetes may have only fatigue, nausea or breathlessness.")+
T(["Left heart failure (lungs)","Right heart failure (body)"],[["Crackles, breathless lying flat, pink frothy sputum","Leg swelling, full neck veins, large liver, weight gain"]])+
P("Report weight gain of about 2–3 lb in a day or 5 lb in a week. For acute pulmonary edema, sit upright with legs down, oxygen, IV diuretic.")+
T(["Shock","Clue","First treatment"],[
["Hypovolemic","Bleeding, burns","Stop the loss, fluids, blood"],
["Cardiogenic","After a heart attack, wet lungs","Help the pump; <b>careful</b> with fluids"],
["Septic","Infection, warm then cold","Lactate, cultures, antibiotics, 30 mL/kg fluids, norepinephrine to MAP 65"],
["Anaphylactic","Hives, wheeze, swelling","<b>IM epinephrine in the outer thigh, first</b>"],
["Neurogenic","Spinal injury: low BP, <b>slow</b> heart, warm skin","Fluids, vasopressors, atropine"]])},
{t:"8.5 Breathing problems",k:["Impaired ventilation and oxygenation","Ventilators"],html:
U(["<b>COPD:</b> target SpO₂ usually 88–92%. Pursed-lip breathing, tripod position. Don’t withhold oxygen from someone who is hypoxic.","<b>Asthma:</b> a wheeze that <b>goes silent</b> is worse, not better.","<b>Tension pneumothorax:</b> trachea shifts away, no breath sounds on one side, low BP. Needle decompression.","<b>Pulmonary embolism:</b> sudden breathlessness, chest pain, fast heart. Sit up, oxygen, call.","<b>Suctioning:</b> pre-oxygenate, no suction going in, 10–15 seconds or less coming out."])+
T(["Ventilator alarm","Think"],[["<b>High</b> pressure","Obstruction: secretions, kink, biting, coughing, pneumothorax"],["<b>Low</b> pressure","Leak or disconnection"]])+
P("If you can’t fix it quickly and the client is struggling, <b>disconnect and use a bag-valve mask</b>. Prevent pneumonia with head up 30–45°, mouth care and daily sedation breaks.")+
H("Chest tubes")+U(["Gentle rise and fall in the water seal is expected. It stops when the lung is up or the tube is blocked.","<b>Constant</b> bubbling in the water seal is an air leak.","Report more than about 100 mL/hr of bright red drainage.","Tube pulled out: cover with sterile dressing taped on <b>three sides</b>. Tube disconnected from the drain: put the end in sterile water. Don’t clamp routinely or strip the tube."])},
{t:"8.6 Brain and nerves",k:["Increased intracranial pressure","Seizures"],html:
P("<b>Stroke:</b> BE-FAST (Balance, Eyes, Face, Arm, Speech, Time). Find the <b>last known well</b> time. Check glucose. CT without contrast first. IV clot-dissolving medicine is usually given within <b>4.5 hours</b>. NPO until a swallow screen.")+
P("<b>Rising ICP:</b> a change in consciousness is the earliest sign. <b>Cushing’s triad</b> (high systolic with wide pulse pressure, slow heart, irregular breathing) is late.")+
U(["Head midline, bed at 30°, quiet room, avoid coughing, straining and hip bending. Mannitol or hypertonic saline.","<b>Glasgow Coma Scale:</b> 15 is best, 3 is lowest, 8 or less often needs airway protection.","<b>Status epilepticus:</b> 5 minutes or more. Airway, then IV lorazepam.","<b>Autonomic dysreflexia</b> (injury at T6 or above): pounding headache, very high BP, slow heart. <b>Sit up first, loosen clothing, then check the bladder and bowel.</b>","<b>Myasthenia gravis:</b> weaker with use. Give pyridostigmine on time, before meals. Watch breathing.","<b>Guillain-Barré:</b> weakness that climbs. Watch vital capacity.","<b>Meningitis:</b> stiff neck, light hurts, fever. Droplet precautions until bacterial disease is ruled out or treated for 24 hours."])},
{t:"8.7 Hormone emergencies",k:["Illness management"],html:
T(["","DKA","HHS"],[["Who","Usually type 1","Usually type 2, older"],["Speed","Hours to days","Days to weeks"],["Glucose","Often over 200","Over 600"],["Ketones, acid","Yes. Deep fast breathing, fruity breath","Little or none"],["Main danger","Acidosis, potassium","Severe dehydration"]])+
P("<b>DKA order of care:</b> fluids, check potassium, insulin infusion, then add dextrose when glucose falls below <b>250</b>. If potassium is <b>under 3.5</b>, replace it <b>before</b> insulin, because insulin pushes it lower (2024 consensus report).")+
T(["Condition","Signs","Care"],[
["SIADH","Low sodium, little urine, weight gain","Fluid limits, seizure precautions"],
["Diabetes insipidus","Lots of dilute urine, high sodium","Fluids, desmopressin"],
["Addisonian crisis","Low BP, low sodium, high potassium","IV hydrocortisone, fluids"],
["Cushing syndrome","Moon face, high sugar, thin skin","Infection and fall risk"],
["Thyroid storm","High fever, very fast heart, agitation","Beta blocker, PTU or methimazole, cooling. No aspirin"],
["Myxedema coma","Cold, slow, sleepy","Airway, IV levothyroxine, warm slowly"]])},
{t:"8.8 Kidney, liver, gut and burns",k:["Dialysis","Alterations in body systems"],html:
U(["<b>Hemodialysis:</b> weigh before and after. Hold many BP drugs and dialyzable drugs before. Headache, confusion or seizure in early sessions suggests disequilibrium: slow it.","<b>Peritoneal dialysis:</b> <b>cloudy fluid means peritonitis.</b> Poor drainage: check for kinks and constipation, and turn the client.","<b>Cirrhosis:</b> lactulose lowers ammonia. The goal is 2–3 soft stools a day and clearer thinking.","<b>Bleeding varices:</b> airway first, IV access, octreotide, endoscopy.","<b>Pancreatitis:</b> severe upper belly pain through to the back, high lipase. Fluids, pain relief, watch calcium.","<b>Appendicitis:</b> pain that <b>suddenly stops</b> may mean rupture. No heat, no laxatives.","<b>Bowel obstruction:</b> NPO, NG tube, fluids."])+
H("Burns")+
P("Airway first: singed nose hair, hoarseness or soot means early intubation may be needed. <b>Rule of nines (adult):</b> head 9%, each arm 9%, each leg 18%, front 18%, back 18%, perineum 1%.")+
P("<b>Parkland:</b> 4 mL × kg × % burned (partial and full thickness only). Give <b>half in the first 8 hours from the time of the burn</b>, the rest over 16. Many burn programs now start adults at 2 mL. Use the formula the question gives and adjust to urine output.")},
{t:"8.9 Children, blood and immune system",k:["Pediatric illness","Hemostasis","Infectious disease"],html:
U(["<b>Epiglottitis:</b> drooling, tripod, muffled voice. <b>Don’t look in the throat.</b> Keep calm, get airway help.","<b>Croup:</b> barking cough. Cool air, steroid, nebulized epinephrine.","<b>Pyloric stenosis:</b> projectile vomiting, olive-shaped lump. <b>Intussusception:</b> cramps, currant-jelly stool.","<b>Tetralogy of Fallot spell:</b> knees to chest first.","<b>Kawasaki disease:</b> IVIG and aspirin. Watch the coronary arteries.","<b>Sickle cell crisis:</b> fluids, oxygen if hypoxic, opioid pain relief. No cold packs.","<b>DIC:</b> clotting and bleeding together. Treat the cause.","<b>Tumor lysis syndrome:</b> high potassium, phosphorus and uric acid, low calcium. Fluids, allopurinol or rasburicase.","<b>Superior vena cava syndrome:</b> swollen face and neck. Sit up, protect airway.","<b>HIV:</b> treatment every day, for life. An undetectable viral load prevents sexual transmission."])}],
review:["High potassium: calcium protects, insulin shifts, dialysis removes.","Shock V-fib and pulseless VT. Not asystole or PEA.","Anaphylaxis: IM epinephrine first.","Constant water-seal bubbling: air leak.","Autonomic dysreflexia: sit up first."],
traps:["Silent chest in asthma is an emergency.","Cushing’s triad is late, not early.","Low pressure alarm means a leak. High pressure means a block."]}
];
