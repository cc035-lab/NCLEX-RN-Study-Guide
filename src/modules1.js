const T=(h,rows)=>`<div class="scroll"><table class="tbl"><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table></div>`;
const U=a=>`<ul class="tight">${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const OL=a=>`<ol class="tight steps">${a.map(x=>`<li>${x}</li>`).join("")}</ol>`;
const P=s=>`<p>${s}</p>`,TIP=s=>`<div class="tip">${s}</div>`,W=s=>`<div class="warn">${s}</div>`,EX=s=>`<div class="ex">${s}</div>`;
const CHK=(q,a)=>`<details class="chk"><summary>Check yourself: ${q}</summary><p>${a}</p></details>`;
const H=s=>`<h4>${s}</h4>`;
module.exports.h={T,U,OL,P,TIP,W,EX,CHK,H};
module.exports.modules=[
{id:"M0",title:"Clinical judgment and test strategy",area:"NCJ",weight:"18 case-study items on every exam, plus stand-alone items",
objectives:["Name the six clinical judgment steps in order","Pick the priority client with a repeatable method","Use the scoring rules to decide when to guess"],
lessons:[
{t:"0.1 The six steps of clinical judgment",k:["Clinical judgment"],html:
P("Every exam has <b>three case studies of six questions</b>. Each question tests one step, always in this order. Knowing which step you are on tells you what kind of answer is wanted.")+
T(["Step","Ask yourself","Common mistake"],[
["1. Recognize cues","Which findings matter right now?","Choosing every abnormal value, including the expected ones"],
["2. Analyze cues","What do these findings mean together?","Reading each finding alone"],
["3. Prioritize hypotheses","Which problem is most urgent or most likely?","Picking the diagnosis that is true but not urgent"],
["4. Generate solutions","What outcomes and interventions fit?","Choosing something harmful for this client"],
["5. Take action","What do I do first?","Choosing a good action that can wait"],
["6. Evaluate outcomes","Did it work?","Calling a trend “better” when only one value moved"]])+
EX("<b>Worked example.</b> A client two days after hip surgery has new shortness of breath, HR 122 and SpO₂ 87%.<br><b>Cues:</b> sudden dyspnea, tachycardia, hypoxemia, recent surgery. <b>Analysis:</b> poor gas exchange with a clot risk. <b>Priority:</b> pulmonary embolism. <b>Solutions:</b> oxygen, upright position, rapid evaluation. <b>Action:</b> raise the head of the bed and apply oxygen, then call. <b>Evaluate:</b> SpO₂ rises and work of breathing falls.")},
{t:"0.2 Who do I see first?",k:["Establishing priorities"],html:
P("Use the same filters in the same order each time. Stop at the first one that separates the clients.")+
OL(["<b>Airway, breathing, circulation.</b> Is anyone losing one of these now? In cardiac arrest and massive bleeding, circulation comes first.","<b>Unstable before stable.</b> New, sudden, changing or worsening beats chronic.","<b>Unexpected before expected.</b> Pain after surgery is expected. Agitation after brain surgery is not.","<b>Acute before chronic.</b>","<b>Actual before potential</b>, unless the potential problem is deadly and close.","<b>Physical needs before psychosocial needs</b>, except when there is a safety risk such as suicide."])+
TIP("Restlessness, agitation or new confusion is <b>hypoxia or rising intracranial pressure</b> until proven otherwise.")+
CHK("A client with COPD has SpO₂ 90%. A client 6 hours after thyroidectomy has a new hoarse, crowing voice. Who is first?","The thyroidectomy client. SpO₂ of 90% is often within the ordered target in COPD. Stridor after thyroid surgery means the airway may be closing.")},
{t:"0.3 Assess first, or act first?",k:["Nursing process"],html:
U(["<b>Assess first</b> when the question gives too little information to act safely, or an option is an assessment that would change what you do.","<b>Act first</b> when the assessment is already in the question and shows danger. If SpO₂ is 82%, don’t choose “check the SpO₂”.","<b>Do something you can do now</b> before calling the provider, unless nothing at the bedside would help.","<b>Stop the harm first.</b> Stop the infusion, the transfusion or the oxytocin before anything else."])+
W("“Call the provider” is right when you have already assessed, have done what is within nursing scope, and the client still needs a new order.")},
{t:"0.4 Question types and how they are scored",k:["Scoring"],html:
P("NCSBN uses three partial-credit methods. The wording of the question tells you which one is likely. NCSBN does not publish a list matching each question type to a method, so treat the examples as a guide.")+
T(["Method","How it works","Usually seen when","Should you guess?"],[
["Plus/minus","+1 for each right choice, −1 for each wrong one, never below 0","You may pick any number (select all that apply, highlight)","Only pick what you would defend. Wild picks cost points."],
["Zero/one","+1 for each right choice, nothing lost for wrong ones","You must pick a set number, or one per row","Always fill every slot."],
["Rationale","Points only when linked parts are both right","“At risk for ___ because of ___”","Settle the pair together, not one blank at a time."],
["Right or wrong","One point or none","One best answer","Always answer. You can’t skip."]])+
TIP("In <b>select all that apply</b>, treat each option as its own true-or-false question. There may be one correct answer, or all of them may be.")},
{t:"0.5 Reading traps",k:["Test strategy"],html:
U(["<b>“Needs further teaching”</b> means find the wrong statement.","<b>First, priority, best, most important:</b> several options may be correct. Rank them.","<b>Absolute words</b> such as always, never and only are often wrong, but not automatically.","<b>If two options say the same thing,</b> neither is likely to be the single answer.","<b>If one option includes the others,</b> consider it closely.","<b>Answer for the textbook hospital:</b> you have the time, staff and supplies. Don’t answer from a short-staffed shift.","<b>No age given</b> means the client is an adult."])}],
review:["Six steps: recognize, analyze, prioritize, generate, act, evaluate.","ABC, unstable, unexpected, acute, actual.","New confusion or restlessness: check oxygen first.","Exam length tells you nothing about passing or failing."],
traps:["You can’t go back. Once you press Next, the answer is final.","Seeing a similar question twice does not mean you missed the first one.","A hard question may be one of the 15 unscored ones. Let it go."]},

{id:"M1",title:"Management of Care",area:"MOC",weight:"15–21% (largest category)",
objectives:["Delegate safely to LPN/VNs and assistive personnel","Protect client rights, consent and privacy","Give and receive a safe handoff"],
lessons:[
{t:"1.1 Delegation: who can do what",k:["Assignment, delegation and supervision"],html:
P("The RN keeps the parts of care that need nursing judgment. A useful rule is that an RN never delegates what they <b>E.A.T.</b>: <b>evaluate, assess, teach</b> (first-time teaching).")+
T(["Role","Usually can","Usually can’t"],[
["RN","Initial assessment, care planning, first teaching, evaluation, unstable clients, blood transfusion, IV push and high-risk drips","—"],
["LPN/VN","Stable clients with predictable outcomes, most oral, IM and subcutaneous medications, sterile dressing changes, urinary catheters, tube feedings, data collection, <b>reinforcing</b> teaching","Initial assessment, first teaching, care plans, unstable clients. IV medication rules vary by state."],
["Assistive personnel (UAP)","Bathing, feeding clients with no swallowing risk, walking stable clients, routine vital signs, intake and output, positioning, simple specimens","Assess, teach, give medications, judge findings, feed clients at risk of aspiration"]])+
P("<b>Five rights:</b> right task, right circumstances, right person, right direction and communication, right supervision and evaluation.")+
EX("<b>Good direction:</b> “Please check Mr. Lee’s blood pressure at 0900 and tell me right away if the top number is under 100.” It says what, who, when and what to report.")+
W("State law and facility policy decide the details. On the exam, choose the most conservative split.")},
{t:"1.2 Assigning clients to staff",k:["Assignment, delegation and supervision"],html:
U(["<b>Float nurse or new graduate:</b> give the most stable client whose care is like their usual work.","<b>Pregnant nurse:</b> avoid clients with internal radiation, CMV shedding or hazardous drugs, following facility policy.","<b>Nurse without immunity:</b> no clients with measles, varicella or disseminated shingles.","<b>Don’t pair</b> an infectious client with an immunosuppressed or fresh surgical client, for one nurse or in one room."])+
CHK("Which client goes to a float nurse from the postpartum unit: new chest tube, day-2 abdominal hysterectomy, new tracheostomy, or titrating heparin?","The day-2 hysterectomy. It is stable and close to the nurse’s usual work with abdominal surgery and fundal or incision checks.")},
{t:"1.3 Informed consent",k:["Informed consent"],html:
P("<b>The provider doing the procedure explains it.</b> That covers the risks, benefits and alternatives. The <b>nurse witnesses</b> that the right person signed, freely, and seems to understand.")+
U(["If the client has questions about risks or seems confused, <b>stop and call the provider</b>. Don’t explain the procedure yourself.","Get consent before sedating medication.","The client can withdraw consent at any time.","Use a <b>qualified medical interpreter</b>, not a family member.","In a true emergency when the client can’t consent and no surrogate is available, consent is implied.","Emancipated minors can consent. State law also lets many minors consent to some care, such as STI treatment."])},
{t:"1.4 Advance directives and end-of-life orders",k:["Advance directives"],html:
T(["Document","What it does"],[
["Living will","States treatments the client does or doesn’t want if they can’t speak for themselves"],
["Health care proxy or durable power of attorney for health care","Names the person who decides <b>only when the client can’t</b>"],
["DNR order","A provider’s order: no CPR. It does <b>not</b> mean no treatment"],
["POLST or MOLST","Portable medical orders for people who are seriously ill"]])+
TIP("While the client has decision-making capacity, <b>the client decides</b>, even if family or the proxy disagrees.")},
{t:"1.5 Privacy and confidentiality",k:["Confidentiality and information security"],html:
U(["Share information only with people involved in the client’s care, or people the client allows.","Never post about clients online, even without a name or in a private group.","Look up only the charts you need for your work.","Log off, turn screens away and don’t discuss clients in elevators.","If you see a coworker breach privacy, <b>stop it in the moment</b>, then report it as policy says."])},
{t:"1.6 Mandatory reporting and legal terms",k:["Legal rights and responsibilities"],html:
P("Report <b>suspected</b> child abuse, elder abuse and abuse of dependent adults. You need reasonable suspicion, not proof. Certain infections, gunshot wounds and similar injuries are also reported under state law.")+
T(["Term","Example"],[
["Negligence or malpractice","Failing to act as a prudent nurse would, causing harm"],
["Assault","Threatening to give an injection the client refused"],
["Battery","Giving it anyway"],
["False imprisonment","Restraining without justification, or blocking a competent client from leaving"],
["Defamation","False statements: slander is spoken, libel is written"]])+
P("<b>Leaving against medical advice:</b> tell the provider, explain the risks, ask the client to sign the form, and document. If they won’t sign, document that. Don’t hold them.")},
{t:"1.7 Handoff, orders and documentation",k:["Continuity of care","Information technology"],html:
P("<b>SBAR:</b> Situation, Background, Assessment, Recommendation.")+
EX("“Dr. Ruiz, this is Ana, RN on 4 West. <b>S:</b> Mrs. Cole’s blood pressure is 84/50, down from 126/78. <b>B:</b> She is 6 hours after a bowel resection. <b>A:</b> Her heart rate is 124, her belly is firm and her dressing is soaked. I think she is bleeding. <b>R:</b> I need you at the bedside, and I’d like orders for a CBC, type and crossmatch, and fluids.”")+
U(["<b>Phone orders:</b> write it down, read it back, get confirmation. Use them only when the provider can’t enter the order.","<b>Unclear or unsafe order:</b> hold it and call the prescriber. If it is still unsafe, use the <b>chain of command</b>.","<b>Document</b> facts, times, quotes and what you did. No opinions. Never chart ahead.","<b>Avoid error-prone abbreviations:</b> U, IU, QD, QOD, MS, trailing zeros (1.0), missing leading zeros (.5)."])},
{t:"1.8 Ethics, quality and the wider team",k:["Ethical practice","Performance improvement","Referrals"],html:
T(["Principle","Meaning"],[["Autonomy","The client’s right to choose"],["Beneficence","Do good"],["Nonmaleficence","Do no harm"],["Justice","Fair treatment and fair use of resources"],["Fidelity","Keep promises"],["Veracity","Tell the truth"]])+
T(["Need","Refer to"],[["Walking, strength, stairs","Physical therapy"],["Dressing, eating, bathing tools","Occupational therapy"],["Swallowing or speech","Speech-language pathology"],["Money, housing, placement","Social work or case management"],["Breathing treatments, ventilators","Respiratory therapy"],["Advance-care conflict","Ethics committee"]])+
P("<b>Quality improvement</b> asks whether the process is working, not who to blame. Plan-Do-Study-Act is a common cycle. A <b>root cause analysis</b> follows a serious event.")}],
review:["RN keeps assessment, teaching and evaluation.","Provider explains the procedure. Nurse witnesses the signature.","Suspicion is enough to report abuse.","DNR does not mean do not treat.","Interpreter, not family."],
traps:["An LPN/VN can reinforce teaching but not start it.","A UAP can take vital signs on a stable client, but the RN judges what they mean.","Don’t mention an incident report in the medical record. Chart the facts of the event."]},

{id:"M2",title:"Safety and Infection Prevention and Control",area:"SIC",weight:"10–16%",
objectives:["Match infections to the right precautions","Put on and remove PPE in order","Use restraints legally and safely","Triage a disaster"],
lessons:[
{t:"2.1 Precautions by infection",k:["Transmission-based precautions"],html:
P("<b>Standard precautions</b> apply to every client. Add the precautions below when the infection is known or suspected. Pairings follow CDC’s isolation guideline, Appendix A.")+
T(["Type","What you need","Examples"],[
["<b>Airborne</b>","Negative-pressure room, door closed, fit-tested N95 or higher. Client wears a surgical mask outside the room.","Tuberculosis, measles, varicella*, disseminated shingles*"],
["<b>Droplet</b>","Surgical mask, private room or cohort. Client wears a mask outside the room.","Meningococcal disease, pertussis, mumps, rubella, influenza, mycoplasma pneumonia, pharyngeal diphtheria, parvovirus B19 in some clients"],
["<b>Contact</b>","Gown and gloves, dedicated equipment","MRSA and other resistant organisms, C. difficile†, norovirus†, rotavirus, scabies, impetigo, RSV in infants and young children, major draining wounds"]])+
P("* Varicella and disseminated shingles need <b>airborne plus contact</b>. Localized shingles in a client with normal immunity needs standard precautions with the lesions covered.<br>† Wash with <b>soap and water</b>. Alcohol gel does not kill C. difficile spores. Clean the room with a sporicidal product.")+
TIP("<b>Airborne memory aid: “My Chicken Hez TB.”</b> Measles, chickenpox, herpes zoster (disseminated), tuberculosis.")+
U(["Meningococcal disease: droplet until <b>24 hours</b> after effective treatment starts.","Measles: airborne until <b>4 days</b> after the rash starts, longer if immunocompromised.","Mumps: droplet until <b>5 days</b> after swelling starts."])},
{t:"2.2 PPE order and hand hygiene",k:["Standard precautions","Surgical asepsis"],html:
T(["Putting on","Taking off"],[["1. Gown","1. Gloves"],["2. Mask or respirator","2. Goggles or face shield"],["3. Goggles or face shield","3. Gown"],["4. Gloves","4. Mask or respirator (last, after leaving the room)"]])+
P("Clean your hands before putting on PPE and after removing it, and whenever they become contaminated between steps.")+
H("Sterile field rules")+U(["Keep it in view and above the waist.","The outer 1 inch (2.5 cm) is not sterile.","Wet means contaminated.","Open the flap farthest from you first.","If you are unsure whether something is sterile, it isn’t."])},
{t:"2.3 Protecting clients with weak immune systems",k:["Immunocompromised clients"],html:
P("For severe neutropenia, focus on hand hygiene, a private room and early detection.")+
U(["<b>A fever of 100.4 °F (38 °C) or higher may be the only sign of infection. Report it at once.</b>","No sick visitors. No live vaccines.","No rectal temperatures, suppositories or enemas.","Limit fresh flowers, standing water and undercooked food as policy says.","Follow facility policy on diet. Many no longer require a strict “neutropenic diet”."])},
{t:"2.4 Falls, seizures and restraints",k:["Accident and injury prevention","Restraints"],html:
H("Falls")+U(["Bed low and locked, call light in reach, non-slip footwear, clear path, night light.","Offer the toilet on a schedule.","Four raised side rails used to keep someone in bed can count as a restraint."])+
H("Seizure precautions")+U(["Suction and oxygen ready, rails padded, IV access as ordered.","During: lower to the floor, turn to the side, protect the head, time it. <b>Nothing in the mouth. Don’t restrain.</b>","After: check airway and breathing, keep side-lying, assess for injury, reorient."])+
H("Restraints")+
U(["Last resort, after less restrictive steps fail. Never for convenience or punishment.","Never a standing or PRN order.","For violent or self-destructive behavior, federal hospital rules limit each order to <b>4 hours for adults, 2 hours for ages 9–17, and 1 hour under age 9</b>, renewable for up to 24 hours. A face-to-face evaluation is due within 1 hour.","Tie to the <b>bed frame</b>, not the rails, with a quick-release knot. Two fingers should fit underneath.","Check circulation, skin, needs and readiness for release on the schedule policy sets."])},
{t:"2.5 Fire, disaster triage and evacuation",k:["Emergency response","Security plan"],html:
P("<b>RACE:</b> Rescue, Alarm, Contain, Extinguish. <b>PASS:</b> Pull, Aim, Squeeze, Sweep.")+
T(["Tag","Meaning","Example"],[
["<b>Red</b> – immediate","Life-threatening but survivable with quick care","Airway problem, tension pneumothorax, severe bleeding"],
["<b>Yellow</b> – delayed","Serious, can wait a while","Open fracture with good pulses"],
["<b>Green</b> – minor","Walking wounded","Small cuts, sprains"],
["<b>Black</b> – expectant","Dead or not expected to survive with the resources available","Not breathing after the airway is opened"]])+
P("In a disaster you do the <b>most good for the most people</b>. That is different from daily triage, where the sickest client always goes first.")+
P("<b>To free beds,</b> discharge the most stable clients. <b>To evacuate,</b> move people in immediate danger first, then those who can walk, then those who need help, unless your facility’s plan says otherwise.")},
{t:"2.6 Radiation, chemotherapy and sharps",k:["Hazardous and infectious materials"],html:
U(["<b>Internal radiation:</b> time, distance, shielding. Private room, cluster care, wear a dosimeter, limit visits (often 30 minutes a day at 6 feet). No pregnant visitors or children.","<b>Implant falls out:</b> never touch it with your hands. Use long-handled forceps, place it in the lead container, and call radiation safety.","<b>Hazardous drugs:</b> chemotherapy-rated gloves and gown. Body fluids are usually treated as hazardous for about 48 hours.","<b>Sharps:</b> never recap a used needle. Discard at the point of use.","<b>Needlestick:</b> wash with soap and water, report at once, get evaluated. HIV post-exposure medicine works best started within hours."])},
{t:"2.7 Medication and event safety",k:["Reporting of incidents","Safe use of equipment"],html:
U(["Use <b>two identifiers</b>, such as name and date of birth. Never the room number.","<b>After an error:</b> assess the client first, then notify the provider, then document the facts, then complete the event report.","Report near misses too.","Remove broken equipment from use, tag it and report it.","<b>Impaired coworker:</b> protect clients first, then report to the supervisor. Don’t confront alone and don’t cover for them."])},
{t:"2.8 Home and child safety",k:["Home safety"],html:
U(["<b>Infants:</b> on their back, on a firm flat surface, alone, with no blankets, pillows or toys.","<b>Car seats:</b> rear-facing as long as possible, up to the seat’s height or weight limit. Back seat until age 13.","<b>Poisoning:</b> call Poison Control, 1-800-222-1222. Don’t induce vomiting.","<b>Older adults:</b> remove throw rugs, add grab bars, improve lighting, review medications.","<b>Home oxygen:</b> no smoking or open flame, and keep it away from heat sources."])}],
review:["Airborne: TB, measles, varicella, disseminated zoster.","C. diff: contact precautions, soap and water.","On: gown, mask, goggles, gloves. Off: gloves, goggles, gown, mask.","Restraint orders are never PRN.","After an error, assess the client first."],
traps:["Droplet needs a surgical mask, not an N95.","Alcohol gel is wrong for C. difficile.","Localized shingles in a healthy client is not airborne."]},

{id:"M3",title:"Health Promotion and Maintenance",area:"HPM",weight:"6–12%",
objectives:["Spot danger signs in pregnancy, labor and postpartum","Match development to age","Teach screening and prevention"],
lessons:[
{t:"3.1 Prenatal care",k:["Ante-, intra- and postpartum care"],html:
P("<b>Naegele’s rule:</b> first day of the last period, minus 3 months, plus 7 days, and adjust the year.")+
EX("Last period June 10, 2026 → March 17, 2027.")+
P("<b>GTPAL:</b> Gravida (pregnancies), Term births (37 weeks on), Preterm births (20 to 36 6/7), Abortions (before 20 weeks), Living children. Twins count as <b>one</b> pregnancy and one birth.")+
U(["<b>Folic acid:</b> at least 400 mcg a day before and during early pregnancy.","<b>Fundal height</b> in cm roughly equals weeks from about 20 to 36 weeks.","<b>Glucose screening</b> at 24–28 weeks.","<b>Rh-negative:</b> Rh immune globulin at about 28 weeks, and within 72 hours after birth if the baby is Rh-positive.","<b>Group B strep</b> screening at 36 0/7 to 37 6/7 weeks.","<b>Avoid:</b> alcohol, tobacco, live vaccines (MMR, varicella), raw or high-mercury fish, unpasteurized cheese, cat litter."])+
W("<b>Report now:</b> vaginal bleeding, gush of fluid, severe headache, vision changes, upper belly pain, face or hand swelling, fever, less fetal movement, regular contractions before 37 weeks.")},
{t:"3.2 Labor and fetal monitoring",k:["Ante-, intra- and postpartum care"],html:
P("Normal fetal heart rate: <b>110–160 beats/min</b> with moderate variability (6–25).")+
T(["Pattern","Cause","Do this"],[
["<b>V</b>ariable decelerations","<b>C</b>ord compression","Change position first. Check for cord prolapse."],
["<b>E</b>arly decelerations","<b>H</b>ead compression","Keep watching. Expected."],
["<b>A</b>ccelerations","<b>O</b>kay","Reassuring"],
["<b>L</b>ate decelerations","<b>P</b>lacental insufficiency","Turn to the side, stop oxytocin, IV fluid bolus, notify the provider"]])+
P("Older materials add oxygen by mask for late decelerations. Current practice favors oxygen when the mother is hypoxic. Position change and stopping oxytocin still come first.")+
W("<b>Prolapsed cord:</b> call for help, push the presenting part off the cord with a gloved hand and keep it there, place in knee-chest or Trendelenburg, and prepare for emergency cesarean. Don’t push the cord back.")+
T(["","Placenta previa","Abruptio placentae"],[["Pain","Painless","Painful, rigid abdomen"],["Blood","Bright red","Dark red, may be hidden"],["Key point","<b>No vaginal exams</b>","Watch for shock and DIC"]])},
{t:"3.3 Preeclampsia and magnesium",k:["Complications of pregnancy"],html:
P("<b>Preeclampsia:</b> blood pressure of 140/90 or higher after 20 weeks, with protein in the urine or signs of organ damage. <b>Severe</b> features include 160/110 or higher, headache, vision changes, upper right belly pain and low platelets.")+
P("<b>Magnesium sulfate prevents seizures.</b> It isn’t given mainly to lower blood pressure.")+
W("<b>Toxicity:</b> lost deep tendon reflexes (early), respirations under 12, urine output under 30 mL/hr, drowsiness. <b>Stop the infusion and give calcium gluconate</b> as ordered.")+
P("<b>HELLP:</b> Hemolysis, Elevated Liver enzymes, Low Platelets. The cure for preeclampsia is birth, but it can still appear postpartum.")},
{t:"3.4 Postpartum and newborn",k:["Newborn care"],html:
P("<b>BUBBLE-HE:</b> Breasts, Uterus, Bladder, Bowel, Lochia, Episiotomy or incision, Homans or legs, Emotions.")+
U(["<b>Boggy uterus:</b> massage the fundus first. <b>Boggy and pushed to one side:</b> full bladder, so help the client void.","<b>Lochia:</b> rubra (days 1–3), serosa (4–10), alba (10 on). Soaking a pad in 15 minutes to an hour is an emergency.","<b>Postpartum hemorrhage:</b> 1,000 mL or more, or any bleeding with signs of low volume. Methylergonovine is avoided with high blood pressure. Carboprost is avoided with asthma.","<b>Postpartum blues</b> pass within about 2 weeks. Longer or heavier symptoms suggest depression. Hallucinations or thoughts of harming the baby are an emergency."])+
T(["Newborn","Expected","Report"],[
["Heart rate","110–160","Under 100 or over 180 at rest"],
["Respirations","30–60, irregular","Grunting, flaring, retractions, over 60"],
["Temperature","97.7–99.5 °F (36.5–37.5 °C)","Low temperature may mean infection"],
["Glucose","Above about 40–45 mg/dL","Jittery, weak cry, poor feeding"],
["Color","Blue hands and feet for 24–48 hours","Blue lips or trunk; jaundice in the first 24 hours"],
["Stool","Meconium within 24–48 hours","None by 48 hours"]])+
P("<b>Apgar</b> at 1 and 5 minutes: heart rate, breathing, tone, reflex, color, each scored 0–2. Scores of 7–10 are reassuring.")},
{t:"3.5 Growth and development",k:["Developmental stages"],html:
T(["Age","Milestones","Erikson","Play and approach"],[
["Infant, 0–1","Smiles by 2 mo, rolls by 6 mo, sits by 9 mo, pulls up and uses a pincer grasp by 12 mo","Trust vs. mistrust","Solitary play; keep parent close"],
["Toddler, 1–3","Walks by 18 mo, two-word phrases by 24 mo","Autonomy vs. shame","Parallel play; offer two choices"],
["Preschool, 3–6","Imaginative, fears body harm","Initiative vs. guilt","Associative play; let them handle equipment"],
["School age, 6–12","Rules, concrete thinking","Industry vs. inferiority","Cooperative play; diagrams and models"],
["Adolescent, 12–18","Body image, peers, abstract thinking","Identity vs. role confusion","Privacy; time without parents"],
["Young adult","Relationships","Intimacy vs. isolation","—"],
["Middle adult","Work, family, giving back","Generativity vs. stagnation","—"],
["Older adult","Looking back","Integrity vs. despair","Extra time; reminiscence"]])+
TIP("Milestone ages follow CDC’s “by this age most children” approach. Losing a skill once learned is <b>always</b> a concern. Birth weight doubles by about 5–6 months and triples by 12 months.")},
{t:"3.6 Screening and vaccines",k:["Health screening","Disease prevention"],html:
T(["Screening","Average-risk adults (USPSTF)"],[
["Breast cancer","Mammogram every 2 years, ages 40–74"],
["Cervical cancer","From 21; Pap every 3 years in the 20s; HPV-based options from 30 to 65"],
["Colorectal cancer","Ages 45–75"],
["Lung cancer","Yearly low-dose CT, ages 50–80, with 20 pack-years and smoking now or within 15 years"],
["Osteoporosis","Women 65 and over"],
["Abdominal aortic aneurysm","One ultrasound, men 65–75 who ever smoked"]])+
H("Vaccine principles that don’t change")+
U(["<b>Live vaccines</b> (MMR, varicella, nasal flu, rotavirus) are avoided with severe immune compromise. MMR, varicella and nasal flu vaccines are avoided in pregnancy.","A mild cold or low fever is <b>not</b> a reason to delay. A severe allergic reaction to an earlier dose is.","Tdap is given in <b>each</b> pregnancy, ideally at 27–36 weeks.","Keep epinephrine ready."])+
W("<b>The childhood schedule is in dispute.</b> CDC changed it in January 2026. A court order has put those changes on hold, and the AAP publishes its own schedule. Check the current schedule before you teach a family. For the exam, learn the principles above.")},
{t:"3.7 Teaching that sticks",k:["Readiness to learn","Self-care"],html:
U(["Assess first: readiness, language, literacy, vision, hearing, pain and anxiety.","Use plain words, short sessions and the most important point first.","Use <b>teach-back</b>: “Show me how you’ll draw up your insulin.”","Don’t accept a nod or “I understand” as proof.","Sudden pain, sedation or high anxiety means teach later."])}],
review:["Late decels: turn, stop oxytocin, fluids, call.","Boggy fundus: massage. Displaced fundus: empty the bladder.","Magnesium toxicity: stop it, give calcium gluconate.","No vaginal exam with painless bleeding.","Teach-back proves learning."],
traps:["Early decelerations need no action.","Jaundice in the first 24 hours is never normal.","Naegele: subtract 3 months, add 7 days."]},

{id:"M4",title:"Psychosocial Integrity",area:"PSY",weight:"6–12%",
objectives:["Choose therapeutic responses","Keep clients safe in crisis and withdrawal","Recognize dangerous drug reactions in mental health care"],
lessons:[
{t:"4.1 Therapeutic communication",k:["Therapeutic communication"],html:
T(["Choose","Avoid"],[
["Open questions: “Tell me more about that.”","“Why did you…?”"],
["Reflecting: “You sound frightened.”","False comfort: “Everything will be fine.”"],
["Silence and presence","Changing the subject"],
["Clarifying: “What do you mean by ‘done’?”","Giving advice: “If I were you…”"],
["Naming what you see: “You’re pacing.”","“I know exactly how you feel.”"]])+
TIP("The right answer usually keeps the focus on the <b>client’s feelings</b> and keeps them talking.")},
{t:"4.2 Suicide risk and crisis",k:["Crisis intervention"],html:
P("<b>Ask directly.</b> Asking about suicide does not plant the idea. Ask about thoughts, a plan, access to means and intent.")+
U(["Higher risk: a specific plan, access to means, past attempts, recent loss, substance use, giving things away.","<b>Sudden calm or energy</b> after deep depression can mean a decision has been made. Risk can also rise early in antidepressant treatment.","High risk means <b>continuous one-to-one observation</b> and a room cleared of hazards. Don’t leave the client alone or promise secrecy.","In the U.S., anyone can call or text <b>988</b>."])},
{t:"4.3 Mood, thought and anxiety disorders",k:["Mental health concepts"],html:
T(["Condition","Nursing focus"],[
["Major depression","Safety, short simple tasks, sit with the client, encourage food and rest"],
["Mania","Low stimulation, firm calm limits, high-calorie finger foods, rest, one-to-one activities"],
["Schizophrenia","Ask what the voices say, especially <b>commands to harm</b>. State your reality without arguing"],
["Panic attack","Stay with the client, short sentences, slow breathing. No teaching now"],
["OCD","Allow time for rituals at first, then limit slowly. Don’t interrupt suddenly"],
["PTSD","Safety, grounding, let them share at their own pace"],
["Borderline personality","Consistent limits, one plan for all staff, watch for splitting"],
["Eating disorders","Medical stability first: heart rhythm and electrolytes. Watch for refeeding syndrome"]])+
EX("Client: “The voices say I’m evil.” Best reply: “I don’t hear the voices, but I can see they frighten you. What are they telling you?”")},
{t:"4.4 Substance use and withdrawal",k:["Substance use disorder"],html:
T(["Substance","Too much","Withdrawal","Key care"],[
["Alcohol","Slow breathing, stupor","6–24 hr: tremor, sweating. Seizures at about 6–48 hr. <b>Delirium tremens at 48–96 hr</b>","CIWA scoring, benzodiazepines, thiamine, seizure and fall precautions"],
["Benzodiazepines","Sedation, slow breathing","Anxiety, seizures","Slow taper. Never stop suddenly"],
["Opioids","Pinpoint pupils, slow breathing, coma","Yawning, runny nose, cramps, large pupils. Miserable, rarely fatal in adults","Naloxone and breathing support; methadone or buprenorphine"],
["Stimulants","High BP, fast heart, large pupils, chest pain","Fatigue, low mood","Calm room, monitor heart, suicide risk in the crash"]])+
W("<b>Alcohol and benzodiazepine withdrawal can kill.</b> Naloxone can wear off before the opioid does, so keep watching breathing.")},
{t:"4.5 Dangerous reactions to psychiatric medicines",k:["Psychotropic medication safety"],html:
T(["","Serotonin syndrome","Neuroleptic malignant syndrome"],[
["Cause","SSRIs, MAOIs, some opioids and triptans, often combined","Antipsychotics"],
["Timing","Within hours","Over days"],
["Muscles","Twitching, brisk reflexes, clonus","<b>Lead-pipe rigidity</b>"],
["Shared signs","Fever, sweating, confusion, fast heart","Fever, sweating, confusion, fast heart"],
["Do","Stop the drug, support, benzodiazepines","Stop the drug, cool, ICU care, dantrolene or bromocriptine"]])+
U(["<b>Lithium:</b> target about 0.6–1.2 mEq/L. Above 1.5 is toxic: vomiting, coarse tremor, unsteadiness, confusion. Keep salt and fluids steady. Avoid NSAIDs.","<b>MAOIs:</b> no aged cheese, cured meats, or tap beer (hypertensive crisis).","<b>Clozapine:</b> watch the neutrophil count. Report fever or sore throat. Severe constipation also matters.","<b>Acute dystonia</b> (neck or jaw spasm): benztropine or diphenhydramine.","<b>SSRIs</b> take about 4–6 weeks for full effect."])},
{t:"4.6 Abuse, violence and safety",k:["Abuse or neglect","Potential for violence"],html:
U(["Interview the client <b>alone</b>.","Clues: injuries that don’t match the story, different healing stages, delayed care, a partner who answers for the client.","The most dangerous time for a person in an abusive relationship is often <b>when leaving</b>. Help with a safety plan. Don’t insist they leave.","<b>Escalating client:</b> calm voice, simple choices, space, a clear exit for you, and call for help early. Remove other clients from the area."])},
{t:"4.7 Dementia, delirium and grief",k:["Sensory and cognitive alterations","Grief and loss"],html:
T(["","Delirium","Dementia"],[["Onset","Hours to days","Months to years"],["Course","Comes and goes","Slowly worse"],["Attention","Poor","Fairly normal early on"],["Reversible?","Usually. <b>Find the cause</b>","Usually not"]])+
P("In older adults, sudden confusion is often infection, low oxygen, a medicine, dehydration or urinary retention.")+
P("For moderate to severe dementia, <b>validate and redirect</b> rather than correct again and again. Keep routines. Use one-step directions.")+
P("Grief has no fixed order or timetable. Be present, use the person’s name, and support cultural and spiritual practices the client tells you about. Don’t assume them.")},
{t:"4.8 Defense mechanisms",k:["Coping mechanisms"],html:
T(["Mechanism","Example"],[["Denial","“The test must be wrong.”"],["Displacement","Angry at the boss, yells at a child"],["Projection","A jealous person calls their partner jealous"],["Rationalization","“I drink because my job is stressful.”"],["Regression","A toilet-trained child wets the bed after a sibling is born"],["Reaction formation","Being overly kind to someone they dislike"],["Sublimation","Turning anger into exercise (healthy)"],["Repression","Not remembering a trauma (unconscious)"]])}],
review:["Feelings first, no “why”.","Ask directly about suicide.","Alcohol withdrawal can kill; DTs peak at 48–96 hours.","Rigid and hot on an antipsychotic: NMS.","Sudden confusion is delirium until shown otherwise."],
traps:["Sudden cheerfulness in depression is a warning sign.","Don’t argue with a delusion, and don’t agree with it.","Panic is the wrong time to teach."]}
];
