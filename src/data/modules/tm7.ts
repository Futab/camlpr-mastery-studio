import type { StudyModule } from "@/types/portal";

export const TM7_MODULE: StudyModule = {
  id: "tm-7",
  code: "TM-7",
  discipline: "transfusion",
  order: 7,
  title: "Blood Donation, CBS 2026 Components, Storage, Irradiation & QC",
  subtitle:
    "CBS 7-day pathogen-reduced platelets, CSA Z902 irradiated RBCs (14d post-irr / 28d from collection), plasma/cryo storage.",
  status: "ready",
  releasePhase: 5,
  estimatedMinutes: 90,
  dacumDomains: ["PT", "ER", "QA", "SF"],
  dacumSummary:
    "PT-2, PT-29, PT-30, PT-40 · ER-1, ER-2 · QA-3, QA-4, QA-5, QA-8, QA-9 · SF-3, SF-6, SF-14 (Feb 2025 CAMLPR Transfusion DACUM)",
  audioUrl: "/audio/tm-7.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title: "The Donor Security Gate: CBS 2026 Screening, Canadian Hb & Deferrals",
      startSec: 0,
      analogyId: "tm7-a1",
      treeId: "tm7-tree-1",
      summary:
        "CBS 2026 gender-neutral sexual behaviour screening, Dec 2023 UK/France/Ireland vCJD lift, Canadian Hb cutoffs (≥125 g/L female / ≥130 g/L male) and intervals (84d / 56d), temporary vs. indefinite deferrals, NAT + serology testing, and autologous vs. directed donations.",
    },
    {
      index: 1,
      title: "Cold-Chain Kitchen Vault: Centrifugation, SAGM RBCs & The Storage Lesion",
      startSec: 260,
      analogyId: "tm7-a2",
      treeId: "tm7-tree-2",
      summary:
        "Light/heavy spins vs. CBS buffy-coat pooling, sterile connecting device (closed vs. 24h open system), CPD/CPDA-1/SAGM 42-day RBCs (1–6°C storage, 1–10°C shipping, 30-min return rule), and RBC storage lesion biochemistry.",
    },
    {
      index: 2,
      title: "Special RBC Modifications: Leukoreduction, Washing, Freezing & CSA Z902 Irradiation",
      startSec: 520,
      analogyId: "tm7-a2",
      treeId: "tm7-tree-1",
      summary:
        "Universal pre-storage leukoreduction (<5 × 10⁶ WBCs preventing FNHTR/HLA/CMV — NOT TA-GVHD!), washed RBCs (24h, IgA deficiency), frozen glycerolized RBCs (≤−65°C, 10 yrs), and the strict CSA Z902 14d post-irradiation / 28d collection cap.",
    },
    {
      index: 3,
      title: "CBS 2026 Pathogen-Reduced Platelets: 7-Day Agitation, pH QC & No Extra Irradiation",
      startSec: 780,
      analogyId: "tm7-a3",
      treeId: "tm7-tree-2",
      summary:
        "CBS 100% transition to INTERCEPT (amotosalen + UVA) pathogen-reduced platelets: 7-day shelf life at 20–24°C with continuous gentle agitation, pH ≥6.2 and swirling QC, refrigeration damage, and why extra gamma irradiation is unnecessary.",
    },
    {
      index: 4,
      title: "Frozen Plasma, Cryoprecipitate Traps, Fibrinogen Concentrate, PCC & Receiving QC",
      startSec: 1040,
      analogyId: "tm7-a3",
      treeId: "tm7-tree-2",
      summary:
        "Male-predominant Frozen Plasma (≤−18°C 1 yr; thaw 30–37°C → 1–6°C 24h / 5d; Universal AB), Cryoprecipitate (Fibrinogen ≥150 mg, Factor VIII ≥80 IU, vWF, XIII; thawed 20–24°C 4–6h — NEVER refrigerate!), 2026 Fibrinogen Concentrate & 4-Factor PCC, and DACUM receiving QC.",
    },
    {
      index: 5,
      title: "5-Question CAMLPR Rapid-Fire Components, Irradiation & Cold-Chain Drill",
      startSec: 1300,
      analogyId: "tm7-a2",
      treeId: "tm7-tree-2",
      summary:
        "Five high-yield oral bench scenarios testing CSA Z902 irradiated RBC expiry math, CBS 7-day INTERCEPT platelets, thawed cryoprecipitate temperature traps, Canadian female donor intervals, and RBC cold-chain return decisions.",
    },
  ],
  podcastTranscript: [
    // CHAPTER 0: The Donor Security Gate: CBS 2026 Screening, Canadian Hb & Deferrals (Turns 1-10)
    {
      id: "tm7-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Transfusion Medicine Module Seven! Today we walk the complete journey of a Canadian blood unit, from the moment a generous donor steps through the Canadian Blood Services clinic doors to centrifugation, cold-chain storage, special modifications, irradiation, and hospital bench quality control. Picture every donor clinic as a two-way airport security gate!",
    },
    {
      id: "tm7-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "A two-way security gate makes total sense, Dr. Maya! One side protects the volunteer donor from anemia or fainting, and the other side protects the hospital recipient from infections or unsafe blood components. Let us start with the physical gatekeepers. What are the core Canadian Blood Services donor thresholds we must memorize?",
    },
    {
      id: "tm7-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Lock in the Canadian S I numbers right away, Sam! Allogeneic whole blood donors in Canada must be at least seventeen years old with no strict upper age limit if healthy, weigh at least fifty kilograms, and pass an abbreviated physical exam checking temperature, pulse, blood pressure, and clean venipuncture arms free of lesions.",
    },
    {
      id: "tm7-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And watch out for hemoglobin and donation intervals! Older American textbooks like Harmening list twelve point five grams per deciliter and fifty-six days for everyone. How does Canadian Blood Services differ on hemoglobin cutoffs and spacing between whole blood donations?",
    },
    {
      id: "tm7-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Huge exam distinction! In Canadian S I units, female whole blood donors need a hemoglobin of at least one hundred twenty-five grams per liter and wait eighty-four days, or twelve weeks, between donations to protect iron stores. Male donors need at least one hundred thirty grams per liter and wait fifty-six days, or eight weeks!",
    },
    {
      id: "tm7-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "One hundred twenty-five and eighty-four days for females, one hundred thirty and fifty-six days for males! Now hit us with the big twenty twenty-six Canada Updates on donor screening questionnaires. I know two legacy deferrals from my old study notes have completely changed at Canadian Blood Services!",
    },
    {
      id: "tm7-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "You spotted both major Canadian updates! First, Canadian Blood Services replaced the legacy men-who-have-sex-with-men time deferral with gender-neutral sexual behaviour-based screening for every donor, asking all donors identical questions about new or multiple sexual partners and anal sex in the past three months. Second, in December twenty twenty-three, Canada lifted the legacy United Kingdom, France, and Ireland variant Creutzfeldt-Jakob disease travel deferrals!",
    },
    {
      id: "tm7-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "That saves us from falling for outdated twenty-twelve review keys! What about everyday temporary deferrals versus permanent or indefinite deferrals? For example, tattoos, dental visits, live vaccines, aspirin, and travel to malaria regions?",
    },
    {
      id: "tm7-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "In Canada, tattoos and body piercings carry a three-month deferral. Routine dental cleanings wait twenty-four hours while extractions or root canals wait seventy-two hours to prevent transient bacteremia. Live attenuated vaccines like measles, mumps, rubella, or varicella defer for four weeks, aspirin defers forty-eight hours only if the donor is the sole source of platelets, and short malaria travel defers three months while living there six months or more defers three years!",
    },
    {
      id: "tm7-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And indefinite deferrals apply to confirmed positive H I V, hepatitis C, hepatitis B surface antigen, H T L V, Chagas disease, babesiosis, non-prescribed injection drug use, and human pituitary growth hormone! Before leaving the gate, what infectious disease tests does Canadian Blood Services run on every donation, and how do autologous and directed units differ?",
    },

    // CHAPTER 1: Cold-Chain Kitchen Vault: Centrifugation, SAGM RBCs & The Storage Lesion (Turns 11-20)
    {
      id: "tm7-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Every Canadian donation gets both serology and nucleic acid testing, or N A T, to close the early window period! Testing covers H I V one and two, hepatitis C, hepatitis B surface antigen, core antibody, and N A T, H T L V one and two, West Nile virus N A T, syphilis, and risk-based Chagas testing, alongside A B O, Rh, and antibody screening.",
    },
    {
      id: "tm7-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And for special collections: autologous donors bank their own blood before elective surgery with a relaxed hemoglobin threshold of one hundred ten grams per liter and at least seventy-two hours before surgery, and unused autologous units are always discarded, never crossed into general inventory! Meanwhile, directed units from blood relatives need full testing AND mandatory irradiation!",
    },
    {
      id: "tm7-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Brilliant summary! Now step inside our second analogy: the Cold-Chain Kitchen Vault. Once whole blood arrives at the Canadian Blood Services production center, how do we spin one bag into red cells, plasma, and platelets without letting a single germ inside?",
    },
    {
      id: "tm7-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Traditional textbooks teach a light spin first to harvest platelet-rich plasma off the red cells, followed by a heavy spin to separate platelet concentrate from plasma. Does Canadian Blood Services use that exact method, or do they use buffy-coat production?",
    },
    {
      id: "tm7-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Great catch! Canadian Blood Services primarily uses the top-and-bottom buffy-coat method: a heavy spin pushes plasma up top, packed red cells to the bottom, and platelets plus white cells into the middle buffy-coat layer, where four A B O-identical buffy coats are pooled to make an adult platelet dose! And whenever tubing is joined with a Sterile Connecting Device, it stays a closed system!",
    },
    {
      id: "tm7-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Whereas if anyone breaks that sterile seal in an open system, red blood cell expiry plunges right down to twenty-four hours at one to six degrees Celsius, and open platelets or cryoprecipitate drop to four hours at room temperature! Now review the red cell anticoagulant and additive clocks for us!",
    },
    {
      id: "tm7-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Think of preservatives as pantry freshness packs! Citrate chelates calcium to stop clotting, phosphate buffers p H, and dextrose fuels red cell glycolysis. Plain C P D or C P two D lasts twenty-one days. Adding adenine in C P D A one boosts A T P synthesis to reach thirty-five days. And Canadian S A G M additive solution, containing saline, adenine, glucose, and membrane-protecting mannitol, stretches red cell shelf life to forty-two days!",
    },
    {
      id: "tm7-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Forty-two days for S A G M red blood cells! Let us lock down the exact cold-chain numbers because Transfusion one hundred Question fifty tested this directly: routine red cell storage is one to six degrees Celsius, while shipping and transport limits are one to ten degrees Celsius!",
    },
    {
      id: "tm7-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exactly! And remember the thirty-minute out-of-fridge rule on the hospital bench: if an issued red cell unit comes back unspiked within thirty minutes, stayed at or below ten degrees Celsius, and looks completely normal with an intact seal, it can return to inventory. Beyond thirty minutes or above ten degrees Celsius, quarantine and do not reissue!",
    },
    {
      id: "tm7-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now let us unpack the red cell storage lesion over those forty-two days in the fridge! As cells sit cold at one to six degrees Celsius, what drops down and what creeps upward inside the bag?",
    },

    // CHAPTER 2: Special RBC Modifications: Leukoreduction, Washing, Freezing & CSA Z902 Irradiation (Turns 21-30)
    {
      id: "tm7-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Picture stored red cells like runners resting in a cold locker room: four good things fall while four wastes climb! Down go A T P, two three D P G, p H, and glucose. Up climb plasma potassium, ammonia, lactate, and free hemoglobin! Because low two three D P G shifts the oxygen dissociation curve to the left, stored red cells cling tighter to oxygen until levels recover roughly twenty-four hours post-transfusion!",
    },
    {
      id: "tm7-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And the potassium leaks out because cold temperatures slow down the membrane sodium-potassium A T P ase pump! Plus every licensed preservative system must achieve at least seventy-five percent red cell survival in circulation twenty-four hours after transfusion. Now let us tackle the four big special red cell modifications: leukoreduction, washing, freezing, and irradiation!",
    },
    {
      id: "tm7-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "First up is universal pre-storage leukoreduction, standard across all Canadian Blood Services cellular products since nineteen ninety-nine! Inline filtration strips donor white cells down to fewer than five million leukocytes per unit. Name the three major complications that pre-storage leukoreduction prevents, and the one deadly reaction it does NOT prevent!",
    },
    {
      id: "tm7-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Leukoreduction prevents febrile non-hemolytic transfusion reactions caused by white cell cytokines, prevents H L A alloimmunization that triggers platelet refractoriness, and prevents cytomegalovirus transmission since C M V hides inside leukocytes! What it does NOT prevent is transfusion-associated graft-versus-host disease, because even tiny numbers of viable donor T lymphocytes can still engraft!",
    },
    {
      id: "tm7-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Gold star answer, Sam! Next modification: saline-washed red blood cells. Washing strips away over ninety-eight percent of donor plasma proteins, making it the lifesaver for I g A-deficient patients carrying anti-I g A who suffer anaphylactic reactions, or patients with severe recurrent allergic reactions. Because washing opens the system, washed red cells expire in twenty-four hours at one to six degrees Celsius!",
    },
    {
      id: "tm7-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And what about frozen red blood cells stored in the Canadian Blood Services Rare Blood Program, like Bombay O h or U-negative units? We add forty percent glycerol cryoprotectant to stop ice crystals from shredding membranes, freeze at minus sixty-five degrees Celsius or colder for up to ten years, and once thawed and deglycerolized in an open system, they also expire in twenty-four hours at one to six degrees Celsius!",
    },
    {
      id: "tm7-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now spotlight the single biggest Canada-versus-United-States exam rule in this entire module: gamma or X-ray irradiation under C S A Z nine oh two! Irradiation delivers twenty-five gray to the center of the bag and at least fifteen gray everywhere else, cross-linking donor T-lymphocyte D N A so they can never divide and trigger fatal transfusion-associated graft-versus-host disease!",
    },
    {
      id: "tm7-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Let us nail the indications first! Who needs irradiated red blood cells? Hematopoietic stem cell transplant recipients, severe congenital T-cell immunodeficiencies like S C I D or DiGeorge, Hodgkin lymphoma, patients on purine analogues like fludarabine, intrauterine transfusions and affected neonates, H L A-matched components, and ALL directed donations from blood relatives! Notice from Transfusion one hundred Question twenty-four that a routine immunocompetent sickle cell crisis patient does NOT need irradiated blood!",
    },
    {
      id: "tm7-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now listen carefully to the Canadian C S A Z nine oh two expiry clock! Because irradiation damages red cell membranes and speeds up potassium leakage, Canadian standards are much stricter than the older American twenty-eight-days-post-irradiation rule in Harmening. In Canada, irradiated red blood cells expire fourteen days after irradiation OR twenty-eight days from original collection, WHICHEVER COMES FIRST!",
    },
    {
      id: "tm7-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Fourteen days post-irradiation OR twenty-eight days from collection, whichever comes first! Let me test that math live: if I irradiate a fresh Day Four unit today, four plus fourteen equals Day Eighteen, which is under twenty-eight, so it gets fourteen days. If I irradiate a Day Twenty unit today, twenty plus fourteen would hit Day Thirty-Four, which breaks the twenty-eight-day ceiling, so it expires on Day Twenty-Eight, giving only eight days left!",
    },

    // CHAPTER 3: CBS 2026 Pathogen-Reduced Platelets: 7-Day Agitation, pH QC & No Extra Irradiation (Turns 31-40)
    {
      id: "tm7-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Flawless math, Sam! And one pediatric bonus: for intrauterine or large-volume neonatal transfusions, we irradiate fresh units within twenty-four hours of infusion or wash them to prevent dangerous hyperkalemia! Now let us cross over to our third analogy: the Live Bakery Counter for platelets, the Deep Freezer for plasma, and the Countertop Glue Pot for cryoprecipitate!",
    },
    {
      id: "tm7-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "I love the Live Bakery Counter image for platelets because platelets are metabolically active living fragments that literally breathe! Wait: older textbooks like Harmening teach a five-day shelf life for platelets because room-temperature storage invites deadly bacterial growth. What changed across Canada by twenty twenty-six?",
    },
    {
      id: "tm7-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Massive twenty twenty-six Canadian Blood Services milestone! Canadian Blood Services transitioned one hundred percent of its platelet supply to INTERCEPT Pathogen-Reduced platelets suspended in platelet additive solution and plasma. During manufacturing, amotosalen, a psoralen compound, slips inside any bacterial, viral, parasitic, or donor white-cell nucleic acid, and U V A illumination locks irreversible cross-links so nothing with D N A or R N A can replicate!",
    },
    {
      id: "tm7-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Wait a second! Because platelets have no nucleus and no nuclear D N A, amotosalen plus U V A leaves platelet clotting function intact while wiping out bacteria AND donor T lymphocytes! Tell me the two huge practical payoffs of Canadian Blood Services pathogen-reduced platelets for the C A M L P R exam!",
    },
    {
      id: "tm7-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Payoff number one: shelf life expands from five days to seven days at twenty to twenty-four degrees Celsius with continuous gentle agitation! Payoff number two, and this is a massive Canadian exam favorite: INTERCEPT pathogen-reduced platelets require NO additional gamma or X-ray irradiation to prevent transfusion-associated graft-versus-host disease because amotosalen and U V A have already inactivated donor T cells!",
    },
    {
      id: "tm7-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Whoa, circle that in red highlighter! So if an oncology stem-cell transplant patient orders irradiated red cells and irradiated platelets in Canada today, the red cells get gamma-irradiated under the fourteen-day and twenty-eight-day C S A Z nine oh two rule, while the Canadian Blood Services pathogen-reduced platelets are already T-cell inactivated and do NOT need extra gamma irradiation!",
    },
    {
      id: "tm7-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "You nailed it! Now let us drill the bench storage and quality control physics of platelets. Why MUST platelets sit at twenty to twenty-four degrees Celsius on a flatbed or circular agitator, and what happens if a busy technologist accidentally sticks a platelet bag into the one to six degree Celsius blood bank refrigerator?",
    },
    {
      id: "tm7-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Two distinct disasters! First, chilling platelets at one to six degrees Celsius triggers irreversible disc-to-sphere shape changes so liver macrophages clear them almost immediately after transfusion, ruining survival! Second, stopping gentle agitation starves platelets of oxygen across the gas-permeable plastic bag, forcing anaerobic glycolysis and a lactic acid surge that crashes p H below the quality control limit of six point two!",
    },
    {
      id: "tm7-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Spot on! Every bench M L T also performs a quick visual swirling check before issuing platelets. Healthy discoid platelets scatter light into a silky ribbon swirl when you hold the bag up to light. If swirling disappears, clumps appear, or p H falls below six point two, quarantine and discard immediately!",
    },
    {
      id: "tm7-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And quick compatibility tip for platelets: plasma-compatible A B O platelets are preferred to avoid passive hemolysis from high-titer anti-A or anti-B, and if an Rh-negative female of childbearing potential up to age forty-five must receive Rh-positive platelets, the physician considers Rh immune globulin because small traces of red cells can sensitize her to D antigen!",
    },

    // CHAPTER 4: Frozen Plasma, Cryoprecipitate Traps, Fibrinogen Concentrate, PCC & Receiving QC (Turns 41-50)
    {
      id: "tm7-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Brilliant clinical tie-in! Now open the Deep Freezer Vault for Frozen Plasma and Cryoprecipitate. Canadian Blood Services supplies Frozen Plasma frozen within twenty-four hours of collection, containing therapeutic levels of both stable and labile coagulation factors five and eight. Why does Canadian Blood Services manufacture transfusable plasma predominantly from male donors?",
    },
    {
      id: "tm7-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "To slash the risk of transfusion-related acute lung injury, or T R A L I! Previously pregnant female donors are far more likely to carry anti-H L A or anti-neutrophil antibodies that attack recipient lung capillaries. Now walk us through exact Frozen Plasma temperatures, thaw expiry, and universal donor A B O rules!",
    },
    {
      id: "tm7-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Frozen Plasma is stored frozen at minus eighteen degrees Celsius or colder for one year. When ordered, thaw it inside a protective plastic overwrap at thirty to thirty-seven degrees Celsius so the entry ports stay bone-dry and sterile. Once thawed, store it in the refrigerator at one to six degrees Celsius for up to twenty-four hours, or up to five days when relabeled as Thawed Plasma!",
    },
    {
      id: "tm7-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And remember the universal donor mirror! While Group O is the universal red cell donor, Group A B is the universal plasma donor because Group A B plasma carries neither anti-A nor anti-B! Now let us visit the Countertop Glue Pot: Cryoprecipitate! How is Cryoprecipitate manufactured, what four key clotting factors live inside it, and what are its quality control minimums?",
    },
    {
      id: "tm7-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "To make Cryoprecipitate, fresh frozen plasma is slowly thawed in the refrigerator at one to six degrees Celsius until a snowy, cold-insoluble precipitate forms. After spinning off the cryo-poor supernatant plasma, that concentrated plug is refrozen at minus eighteen degrees Celsius or colder for one year! Remember its four treasures with F-eight-v-W-F-thirteen: Fibrinogen, Factor Eight, von Willebrand Factor, and Factor Thirteen, plus fibronectin!",
    },
    {
      id: "tm7-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Fibrinogen, Factor Eight, von Willebrand Factor, and Factor Thirteen! Quality control per single cryoprecipitate unit requires at least one hundred fifty milligrams of Fibrinogen and at least eighty international units of Factor Eight! Now warn everyone about the single most famous post-thaw storage trap on Canadian transfusion exams!",
    },
    {
      id: "tm7-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "NEVER put thawed Cryoprecipitate in the refrigerator! Because Cryoprecipitate is literally defined as cold-insoluble plasma proteins, chilling thawed Cryoprecipitate at one to six degrees Celsius makes Fibrinogen and Factor Eight precipitate right back out of solution! After thawing at thirty to thirty-seven degrees Celsius, store Cryoprecipitate strictly at room temperature, twenty to twenty-four degrees Celsius, and infuse within four hours if pooled or open, or six hours for a single closed unit!",
    },
    {
      id: "tm7-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Room temperature twenty to twenty-four degrees Celsius for four to six hours, NEVER the fridge! And tie in the twenty twenty-six Canadian clinical shift: why are Canadian hospitals using Fibrinogen Concentrate and four-factor Prothrombin Complex Concentrate, or P C C, so much more than Cryoprecipitate and Frozen Plasma?",
    },
    {
      id: "tm7-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Both are pathogen-inactivated, lyophilized room-temperature concentrates requiring zero A B O matching and zero thawing delay! Fibrinogen Concentrate delivers a standardized one-gram dose rapidly for massive bleeding, while four-factor P C C containing Factors Two, Seven, Nine, and Ten reverses urgent warfarin bleeding immediately without the fluid overload of T A C O or the plasma antibody risk of T R A L I!",
    },
    {
      id: "tm7-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Before our rapid-fire drill, let us nail C A M L P R receiving and equipment quality control! When Canadian Blood Services delivers a box of units, we verify shipping temperatures, visually inspect every bag for cherry-red hemolysis, clots, or dark purple-black bacterial discoloration like Yersinia enterocolitica, confirm A B O and Rh on red cell segments, rotate stock First-In First-Out, and if a fridge alarm fires, move valid units to a monitored backup fridge and quarantine any temperature-excursion units!",
    },

    // CHAPTER 5: 5-Question CAMLPR Rapid-Fire Components, Irradiation & Cold-Chain Drill (Turns 51-60)
    {
      id: "tm7-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Outstanding operational command, Sam! Time for our five-question C A M L P R Rapid-Fire Bench Drill. Question One: A stem-cell transplant patient needs irradiated red blood cells. You pull a compatible S A G M red cell unit collected eighteen days ago and gamma-irradiate it today at twenty-five gray. Under Canadian C S A Z nine oh two standards, how many days of shelf life remain and on what day does it expire?",
    },
    {
      id: "tm7-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Let us run both Canadian clocks! Eighteen plus fourteen days post-irradiation equals Day Thirty-Two, which breaks the hard twenty-eight-day ceiling from original collection! Because C S A Z nine oh two enforces fourteen days post-irradiation OR twenty-eight days from collection, whichever comes first, this unit expires on Day Twenty-Eight, leaving exactly ten days of remaining shelf life!",
    },
    {
      id: "tm7-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Bullseye! Ten days remaining, expiring Day Twenty-Eight! Question Two: That exact same stem-cell transplant patient also requires one adult dose of Canadian Blood Services twenty twenty-six INTERCEPT pathogen-reduced platelets currently on Day Six of storage. The hematology resident asks you to irradiate the platelets first and wonders if they already expired yesterday on Day Five. How do you respond?",
    },
    {
      id: "tm7-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Two twenty twenty-six Canadian Blood Services wins in one answer! First, INTERCEPT pathogen-reduced platelets have a seven-day shelf life at twenty to twenty-four degrees Celsius with continuous gentle agitation, so Day Six is completely valid provided swirling is intact! Second, NO extra gamma irradiation is needed because amotosalen plus U V A treatment already inactivated donor T lymphocytes to prevent T A G V H D!",
    },
    {
      id: "tm7-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Two for two! Question Three: A junior technologist thaws a pool of Cryoprecipitate at thirty-seven degrees Celsius for a bleeding surgical patient, gets a call that the operating room is delayed by ninety minutes, and places the thawed Cryoprecipitate into the one to six degree Celsius blood bank refrigerator. What went wrong, what are the correct temperature and expiry, and what two quality control analytes define Cryoprecipitate?",
    },
    {
      id: "tm7-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Classic Cryo fridge trap! Refrigerating thawed Cryoprecipitate causes cold-insoluble Fibrinogen and Factor Eight to re-precipitate out of solution! Thawed pooled Cryoprecipitate must be stored strictly at room temperature, twenty to twenty-four degrees Celsius, and transfused within four hours, or six hours for a single closed unit. Quality control requires at least one hundred fifty milligrams of Fibrinogen and eighty international units of Factor Eight per unit!",
    },
    {
      id: "tm7-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Three for three! Question Four: A healthy thirty-year-old female walks into a Canadian Blood Services donor clinic with a hemoglobin of one hundred twenty-eight grams per liter. She mentions living in England from nineteen ninety-one to nineteen ninety-four and says her last whole blood donation was sixty days ago. Is she eligible today, deferred temporarily, or deferred permanently?",
    },
    {
      id: "tm7-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "She is deferred temporarily until eighty-four days have passed since her last whole blood donation! Her hemoglobin of one hundred twenty-eight grams per liter passes the Canadian female minimum of one hundred twenty-five grams per liter, and Canada lifted the United Kingdom variant Creutzfeldt-Jakob disease deferral back in December twenty twenty-three, so ONLY the eighty-four-day Canadian female interval holds her back for twenty-four more days!",
    },
    {
      id: "tm7-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Four for four! Final rapid-fire Question Five: Two quick bench calls! First, an unspiked red cell unit returns from the emergency room forty-five minutes after issue at fourteen degrees Celsius; do you reissue or quarantine? Second, an I g A-deficient patient with anti-I g A suffers anaphylaxis; what modified red cell unit do you prepare, and what is its expiry?",
    },
    {
      id: "tm7-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "First, quarantine and discard that returned red cell unit because it broke both the thirty-minute out-of-fridge limit and the one to ten degree Celsius transport ceiling! Second, prepare saline-washed red blood cells, or Canadian Blood Services I g A-deficient donor red cells, to remove plasma I g A; washed red cells expire in twenty-four hours at one to six degrees Celsius! Module Seven mastered, bring on Module Eight!",
    },
  ],
  analogies: [
    {
      id: "tm7-a1",
      title: "The Two-Way Airport Donor Security Gate (CBS 2026 Eligibility & Testing)",
      metaphorTitle: "Protecting BOTH the Volunteer Donor (Hb/Interval) AND the Recipient (Screening + NAT)",
      everydayParallel:
        "Think of every Canadian Blood Services (CBS) donor clinic as a two-way airport security gate. Outbound checks protect the donor from walking away iron-depleted or dizzy (age ≥17, weight ≥50 kg, Canadian SI hemoglobin ≥125 g/L with an 84-day interval for females vs. ≥130 g/L with a 56-day interval for males, plus vitals and arm inspection). Inbound checks protect every future hospital patient using modern risk-based screening plus laboratory NAT and serology scanners — ensuring safe blood without outdated blanket bans!",
      labReality:
        "CBS allogeneic whole blood eligibility requires age ≥17 yrs, weight ≥50 kg, afebrile/normal vitals, and Canadian SI Hb ≥125 g/L (84-day interval) for females vs. ≥130 g/L (56-day interval) for males. Key temporary deferrals include tattoos/piercings (3 months), dental procedures (24h routine cleaning; 72h extraction/root canal), live attenuated vaccines (4 weeks; inactivated/mRNA = 0 days if well), aspirin (48h ONLY if donor is sole source of platelets), pregnancy (6 months postpartum at CBS), and malaria travel (<6 mo stay = 3 mo deferral; ≥6 mo residence = 3 yrs). Indefinite deferrals cover confirmed HIV, HCV, HBsAg, HTLV-I/II, Chagas disease (Trypanosoma cruzi), babesiosis, non-prescribed IV drug use, and human pituitary growth hormone. Mandatory testing combines serology + NAT (HIV-1/2, HCV, HBV [HBsAg, anti-HBc, HBV NAT], HTLV-I/II, WNV NAT, syphilis, risk-based Chagas) plus ABO/Rh and RBC antibody screen. Autologous units (Hb ≥110 g/L, ≥72h pre-op) are NEVER crossed over into general inventory; blood-relative directed cellular units require full testing AND irradiation.",
      svgType: "crossmatch-massive-tx",
      keyTakeaways: [
        "Canadian SI Hb & Intervals (CBS): Females ≥125 g/L every 84 days (12 wks); Males ≥130 g/L every 56 days (8 wks) — stricter female interval than US AABB 56d!",
        "Temporary Deferrals: Tattoos/piercings 3 mo · Dental 24–72h · Live attenuated vaccines 4 wks · Aspirin 48h (sole platelet source ONLY) · Short malaria travel 3 mo.",
        "Infectious Testing (NAT + Serology): HIV-1/2, HCV, HBV (HBsAg + anti-HBc + NAT), WNV NAT, HTLV-I/II, Syphilis, selective Chagas (T. cruzi) — NAT closes the early serologic window period!",
        "Autologous vs. Directed: Unused autologous units (Hb ≥110 g/L, ≥72h pre-op) MUST be discarded (never crossed over); blood-relative directed cellular units MUST be irradiated (TA-GVHD risk!).",
      ],
      canadaUpdate2026: {
        title: "CBS Gender-Neutral Sexual Behaviour Screening & vCJD Deferral Lift (2022–2026)",
        legacyNote:
          "Harmening 6th Ed. (2012) and pre-2022 CSMLS study notes still list blanket MSM time-based deferrals and indefinite deferrals for travel/residency in the UK, France, and Western Europe due to variant Creutzfeldt-Jakob disease (vCJD).",
        modernRule:
          "Canadian Blood Services replaced legacy MSM deferrals with universal gender-neutral sexual behaviour-based screening (all donors asked identical questions about new/multiple sexual partners + anal sex in the past 3 months) AND lifted UK, France, and Ireland vCJD travel/residency deferrals in December 2023!",
      },
      sourceCitation:
        "Canadian Blood Services (CBS) Donor Eligibility & Sexual Behaviour Screening Criteria (2023–2026); Harmening Modern Blood Banking 6th Ed. Ch. 1 & 13; Elsevier QRC Ch. 6; CAMLPR DACUM SF-6, PT-30.",
    },
    {
      id: "tm7-a2",
      title: "The Cold-Chain Kitchen Vault: SAGM RBCs, Storage Lesion, Washing, Freezing & CSA Z902 Irradiation",
      metaphorTitle: "42-Day Cold Pantry, Membrane Leak Drift & The T-Cell Security Laser (14d / 28d Rule)",
      everydayParallel:
        "Picture a hospital blood bank as a precision cold-chain kitchen vault. Whole blood enters and spins into layers (CBS buffy-coat pooling!). Packed RBCs receive a SAGM freshness pack and rest at 1–6°C for 42 days (traveling at 1–10°C, with a strict 30-minute counter limit!). Over 42 days in the cold, cells slowly tire (the storage lesion: ATP, 2,3-DPG, and pH drop while potassium and free Hb rise). Special stations strip white cells (inline leukoreduction filter), rinse away plasma IgA (saline washer, 24h expiry), deep-freeze rare gems in 40% glycerol at ≤−65°C for 10 years, or zap donor T-cells with a 25 Gy irradiation laser so they can never attack vulnerable patients!",
      labReality:
        "Whole blood collected in CPD (21d), CP2D (21d), or CPDA-1 (35d; adenine supports ATP) is separated via light/heavy spins or CBS top-and-bottom buffy-coat centrifugation. Adding SAGM (Saline-Adenine-Glucose-Mannitol; mannitol reduces hemolysis) yields RBCs with Hct 0.55–0.65 L/L stored at 1–6°C for 42 days (transport 1–10°C; ≥75% 24h post-transfusion survival). Sterile Connecting Devices (STCD) preserve closed-system expiry; breaching sterility (open system) cuts RBC expiry to 24h at 1–6°C. Storage lesion causes ↓ATP, ↓2,3-DPG (left shift of O₂ dissociation curve → increased O₂ affinity, less tissue O₂ unloading until restored ~24h post-Tx), ↓pH, ↓glucose, and ↑plasma K⁺, ↑ammonia, ↑lactate, ↑free Hb. Universal CBS pre-storage leukoreduction (<5 × 10⁶ WBC/unit) prevents FNHTR, HLA alloimmunization, and CMV transmission, but NEVER prevents TA-GVHD! Washed RBCs (24h @ 1–6°C) prevent anaphylaxis in IgA deficiency with anti-IgA; frozen 40% glycerol RBCs (≤−65°C, 10 yrs → 24h post-thaw open) preserve rare phenotypes. Gamma/X-ray irradiation (25 Gy central / 15 Gy min) inactivates donor T-lymphocytes to prevent fatal TA-GVHD in HSCT, SCID, Hodgkin lymphoma, fludarabine, IUT/neonates, HLA-matched, and blood-relative directed units.",
      svgType: "cbs-components-storage",
      keyTakeaways: [
        "RBC Clocks & Temps: CPD 21d · CPDA-1 35d · SAGM/AS 42d @ 1–6°C · Shipping 1–10°C · Unspiked return limit ≤30 min & ≤10°C · Open system / Washed / Deglycerolized = 24h @ 1–6°C!",
        "Storage Lesion: ↓ATP, ↓2,3-DPG (LEFT shift!), ↓pH, ↓glucose vs. ↑K⁺, ↑ammonia, ↑lactate, ↑free Hb (cold inhibits RBC Na⁺/K⁺-ATPase!).",
        "Universal Leukoreduction (<5 × 10⁶ WBCs/unit): Prevents FNHTR, HLA alloimmunization, and CMV transmission — does NOT prevent TA-GVHD!",
        "Irradiation (25 Gy central / 15 Gy min): Prevents fatal TA-GVHD (>90% mortality) in HSCT, SCID, Hodgkin, purine analogues, IUT, HLA-matched, and blood-relative directed units (NOT routine sickle cell crisis!).",
      ],
      canadaUpdate2026: {
        title: "CRITICAL CSA Z902 Canadian Irradiated RBC Expiry Rule (14d / 28d Cap)",
        legacyNote:
          "Harmening 6th Ed. (2012) and US AABB standards allow irradiated RBCs to be stored for 28 days post-irradiation (up to the original 42-day expiry date).",
        modernRule:
          "Under Canadian CSA Z902 / CBS standards, gamma- or X-ray-irradiated RBCs expire 14 days post-irradiation OR 28 days from original collection, WHICHEVER COMES FIRST (to limit irradiation-accelerated extracellular K⁺ leakage; irradiate ≤24h pre-infusion or wash for IUT / large-volume neonatal transfusions!).",
      },
      sourceCitation:
        "CSA Z902: Blood and Blood Components (Irradiated RBC Expiry & Cold Chain); CBS Clinical Guide to Transfusion (2026); Harmening 6th Ed. Ch. 1, 11 & 13; OCR Transfusion 100 Q24 & Q50; CAMLPR DACUM PT-30, QA-8, ER-1.",
    },
    {
      id: "tm7-a3",
      title: "The Live Bakery Counter, Deep Freezer & Factor Vault (PR Platelets, Plasma & Cryo)",
      metaphorTitle: "7-Day Pathogen-Reduced Platelets (No Extra Irradiation!), AB Plasma & Room-Temp Cryo",
      everydayParallel:
        "Never store every blood product in the same kitchen appliance! Living Platelets belong on a gently rocking bakery counter at 20–24°C so they keep breathing O₂ through gas-permeable bags — put them in the fridge and they die! Frozen Plasma lives in the −18°C deep freezer for a year, thaws warm (30–37°C), then chills at 1–6°C (with Group AB as universal donor!). And Cryoprecipitate is a cold-insoluble coagulation glue pot: it forms in the cold, freezes at −18°C, thaws warm, and MUST stay at ROOM TEMPERATURE (20–24°C) for 4–6 hours — put thawed cryo back in the fridge and it clumps right back out of solution!",
      labReality:
        "CBS Pathogen-Reduced (PR) Platelets (INTERCEPT: amotosalen + UVA in PAS/plasma) are stored at 20–24°C with continuous gentle agitation for 7 days (QC: pH ≥6.2, discoid swirling intact, <5 × 10⁶ WBCs, adult dose ≥2.4–3.0 × 10¹¹; never refrigerate at 1–6°C!). Frozen Plasma (FP, male-predominant for TRALI reduction) is frozen ≤−18°C for 1 year, thawed at 30–37°C (protective overwrap), and stored at 1–6°C for 24 hours (or 5 days as Thawed Plasma; Universal Plasma Donor = Group AB). Cryoprecipitate (made by slow-thawing FP at 1–6°C → spin → refreeze ≤−18°C for 1 yr) concentrates Fibrinogen (QC ≥150 mg/unit), Factor VIII (QC ≥80 IU/unit), vWF, Factor XIII, and fibronectin; post-thaw store strictly at 20–24°C (NEVER 1–6°C!) and expire in 4 hours (pooled/open) or 6 hours (single closed unit). Receiving QC (DACUM PT-30 & QA-8) requires transit temp check, visual inspection (hemolysis, clots, dark purple-black bacterial growth, lipemia), RBC segment ABO/Rh confirmation, and FIFO rotation.",
      svgType: "cbs-components-storage",
      keyTakeaways: [
        "CBS 2026 PR Platelets: 20–24°C + continuous gentle agitation · 7-day expiry · QC pH ≥6.2 + visible swirling · NO extra gamma irradiation required! · NEVER refrigerate!",
        "Frozen Plasma (FP): Store ≤−18°C (1 yr) · Thaw 30–37°C → Store 1–6°C for 24h (5d Thawed Plasma) · Male-predominant (↓TRALI) · Universal Plasma Donor = Group AB!",
        "Cryoprecipitate ('F-8-vWF-13'): QC ≥150 mg Fibrinogen & ≥80 IU Factor VIII · Post-thaw store strictly at 20–24°C (4h pooled/open, 6h single closed) — NEVER refrigerate!",
        "Receiving & Inventory QC (PT-30 / QA-8): Confirm transit temp, inspect visually (cherry-red hemolysis, clots, purple-black bacterial bag), confirm RBC segments, rotate FIFO!",
      ],
      canadaUpdate2026: {
        title: "CBS 100% 7-Day INTERCEPT PR Platelets & Fibrinogen Concentrate / 4-Factor PCC Shift (2026)",
        legacyNote:
          "Harmening 6th Ed. (2012) lists a 5-day platelet expiry, requires gamma irradiation of platelets for TA-GVHD prevention, and relies heavily on Cryoprecipitate for hypofibrinogenemia and FFP for urgent warfarin reversal.",
        modernRule:
          "CBS transitioned 100% of platelets to INTERCEPT (amotosalen + UVA) Pathogen-Reduced Platelets with a 7-day shelf life and NO additional gamma irradiation needed (amotosalen + UVA inactivates donor T-cells!). Meanwhile, 2026 Canadian hospitals increasingly replace Cryoprecipitate with pathogen-inactivated Fibrinogen Concentrate and replace Frozen Plasma for urgent warfarin reversal with 4-Factor PCC (II, VII, IX, X) to prevent TACO and TRALI!",
      },
      sourceCitation:
        "Canadian Blood Services (CBS) INTERCEPT Pathogen-Reduced Platelets & Clinical Guide to Transfusion (2024–2026); CSA Z902; Harmening 6th Ed. Ch. 1, 11 & 13; CAMLPR DACUM PT-30, ER-1, QA-4, QA-8.",
    },
  ],
  decisionTrees: [
    {
      id: "tm7-tree-1",
      title: "CBS Donor Eligibility, Component Modification & CSA Z902 Irradiated/Washed RBC Selection Tree",
      subtitle:
        "Navigate CBS 2026 donor screening (Hb/intervals, gender-neutral rules, vCJD lift), TA-GVHD irradiation math (14d/28d cap), washed/frozen RBCs, and directed vs. autologous rules.",
      dacumCodes: ["PT-29", "PT-30", "QA-8", "SF-6", "SF-14"],
      startNodeId: "t1-start",
      nodes: {
        "t1-start": {
          id: "t1-start",
          prompt:
            "A Canadian blood collection or hospital transfusion request lands on your desk. Which donor screening or special component modification pathway are you resolving?",
          analogyHint:
            "Donor clinic questions go through the Two-Way Airport Security Gate; special patient component modifications (Irradiated, Washed, Frozen, Directed/Autologous) enter the Cold-Chain Kitchen Vault!",
          options: [
            {
              label:
                "CBS Donor Screening & Eligibility: Evaluate Canadian Hb cutoffs, intervals, tattoos, UK travel (vCJD), sexual behaviour screening, or infectious disease deferrals",
              nextId: "t1-donor-gate",
              isBestPractice: true,
              feedback:
                "Entering the CBS 2026 Donor Security Gate — remember to apply Canadian SI cutoffs and 2023–2026 CBS deferral updates rather than legacy 2012 US rules!",
            },
            {
              label:
                "Special Component Modification Request: Select Irradiated, Washed, or Frozen/Deglycerolized RBCs (or blood-relative directed components) for a high-risk recipient",
              nextId: "t1-mod-gate",
              isBestPractice: true,
              feedback:
                "Entering the Component Modification Vault — match the exact recipient risk (TA-GVHD, IgA anaphylaxis, or rare phenotype) to the right Canadian modification!",
            },
            {
              label:
                "Unused Pre-Surgical Autologous RBC Unit: An elective surgery patient donated an autologous RBC unit (Hb ≥110 g/L, >72h pre-op) and did not require transfusion",
              nextId: "t1-term-autologous",
              isBestPractice: true,
              feedback:
                "Clear Canadian safety rule: unused autologous units are NEVER crossed over into allogeneic general inventory!",
            },
          ],
        },
        "t1-donor-gate": {
          id: "t1-donor-gate",
          prompt:
            "Evaluate the following Canadian Blood Services (CBS 2026) donor profiles at the clinic intake desk. Which deferral action is clinically accurate under modern Canadian standards?",
          analogyHint:
            "Canadian Females: Hb ≥125 g/L & 84-day interval! Males: ≥130 g/L & 56-day interval! Tattoos = 3 mo! UK vCJD lifted Dec 2023! Sexual screening = gender-neutral!",
          options: [
            {
              label:
                "Healthy 29-year-old female (Hb 128 g/L, lived in UK 1991–1994, last WB donation 60 days ago) OR male donor with a tattoo 6 weeks ago in a monogamous same-sex relationship → Apply TEMPORARY deferral (84-day female interval / 3-month tattoo wait)",
              nextId: "t1-term-donor-temp",
              isBestPractice: true,
              feedback:
                "100% 2026 CBS precision! UK vCJD travel and monogamous same-sex relationships are NO LONGER deferrals — only the 84-day female interval and 3-month tattoo window apply!",
            },
            {
              label:
                "Donor with confirmed positive HBsAg, anti-HCV, anti-HIV, anti-HTLV, or history of Chagas disease (Trypanosoma cruzi) / non-prescribed IV drug use → Apply INDEFINITE / PERMANENT deferral",
              nextId: "t1-term-donor-perm",
              isBestPractice: true,
              feedback:
                "Correct! Confirmed blood-borne pathogens and high-risk parenteral/protozoal histories mandate indefinite deferral and donor notification.",
            },
            {
              label:
                "Permanently defer the UK-traveler for vCJD AND apply a blanket MSM deferral to the monogamous male donor, while letting the female donate at Day 60 since US rules allow 56 days",
              nextId: "t1-donor-legacy-trap",
              isBestPractice: false,
              feedback:
                "TRIPLE LEGACY TRAP! You applied three outdated 2012 US rules simultaneously — pause and audit the 2026 CBS policy updates!",
            },
          ],
        },
        "t1-donor-legacy-trap": {
          id: "t1-donor-legacy-trap",
          prompt:
            "Audit Alert! Under 2026 Canadian Blood Services rules: (1) UK/France/Ireland vCJD travel deferrals were LIFTED in Dec 2023; (2) blanket MSM deferrals were REPLACED by gender-neutral sexual behaviour screening; and (3) Canadian female whole blood donors wait 84 days (not 56 days!) to protect iron stores. Re-classify the donor properly:",
          analogyHint:
            "Separate temporary wait periods (84d female interval, 3 mo tattoo, 24–72h dental, 4 wk live vaccine) from indefinite infectious deferrals!",
          options: [
            {
              label:
                "Route the Day-60 female donor (Hb 128 g/L, UK travel cleared) and 6-week tattoo donor to TEMPORARY deferral (84d female interval / 3-month tattoo window)",
              nextId: "t1-term-donor-temp",
              isBestPractice: true,
              feedback:
                "Corrected! Both donors return safely once their temporary wait periods finish.",
            },
            {
              label:
                "Route confirmed positive HIV/HCV/HBsAg/HTLV or Chagas/babesiosis donors to INDEFINITE / PERMANENT deferral",
              nextId: "t1-term-donor-perm",
              isBestPractice: true,
              feedback:
                "Corrected! Confirmed transfusion-transmitted infections require permanent deferral and counseling.",
            },
          ],
        },
        "t1-mod-gate": {
          id: "t1-mod-gate",
          prompt:
            "Which recipient clinical scenario are you modifying cellular blood products for today?",
          analogyHint:
            "TA-GVHD risk (HSCT/SCID/Fludarabine/IUT/Directed Relative) → Irradiate! IgA Deficiency + Anaphylaxis → Saline-Wash! Rare High-Freq Ag-Neg (Oh/Vel−) → Frozen/Deglycerolized!",
          options: [
            {
              label:
                "HSCT recipient, Hodgkin lymphoma, fludarabine therapy, SCID, intrauterine transfusion (IUT), OR a child receiving a DIRECTED unit from a parent (blood relative) → Prevent TA-GVHD",
              nextId: "t1-irrad-calc",
              isBestPractice: true,
              feedback:
                "Mandatory TA-GVHD irradiation branch! Proceed directly to CSA Z902 expiry math and CBS PR platelet verification.",
            },
            {
              label:
                "IgA-deficient recipient with confirmed anti-IgA (severe anaphylactic reaction during prior transfusion) OR recurrent severe allergic reactions refractory to antihistamines",
              nextId: "t1-term-washed",
              isBestPractice: true,
              feedback:
                "Correct! Removing >98% of plasma proteins via saline washing (or CBS IgA-deficient donor RBCs) prevents fatal anti-IgA anaphylaxis.",
            },
            {
              label:
                "Rare blood phenotype recipient (e.g., Bombay Oh, U−, Vel−) requiring matched units from the Canadian Blood Services Frozen Rare Blood inventory",
              nextId: "t1-term-frozen",
              isBestPractice: true,
              feedback:
                "Correct! 40% glycerol cryopreservation at ≤−65°C for up to 10 years preserves rare donor units nationwide.",
            },
            {
              label:
                "Skip irradiation for the HSCT / parent-directed unit because all CBS RBCs already undergo universal pre-storage leukoreduction (<5 × 10⁶ WBCs/unit)",
              nextId: "t1-irrad-calc",
              isBestPractice: false,
              feedback:
                "CRITICAL SAFETY TRAP! Leukoreduction prevents FNHTR, HLA alloimmunization, and CMV — it NEVER prevents fatal TA-GVHD! Let's apply proper CSA Z902 irradiation next.",
            },
          ],
        },
        "t1-irrad-calc": {
          id: "t1-irrad-calc",
          prompt:
            "CSA Z902 Irradiation Math Check: For this HSCT / blood-relative directed patient, you pull a compatible SAGM RBC unit collected 16 days ago (Day 16) for gamma irradiation (25 Gy central / 15 Gy min) AND an adult dose of CBS 2026 INTERCEPT Pathogen-Reduced Platelets. What are the EXACT Canadian rules?",
          analogyHint:
            "Canada CSA Z902 RBC Cap: 14 days post-irradiation OR 28 days from collection, WHICHEVER COMES FIRST! And do CBS amotosalen + UVA PR Platelets need extra gamma irradiation?",
          options: [
            {
              label:
                "RBC expires on Day 28 from collection (12 days remaining, because Day 16 + 14 = Day 30 exceeds the 28-day cap!); CBS INTERCEPT PR Platelets need NO additional gamma irradiation!",
              nextId: "t1-term-irrad-csa",
              isBestPractice: true,
              feedback:
                "100% 2026 Canadian CSA Z902 + CBS gold standard! You nailed BOTH the 14d/28d cap AND the PR platelet T-cell inactivation rule!",
            },
            {
              label:
                "RBC expires on Day 42 (28 days post-irradiation US AABB rule) AND you must also gamma-irradiate the CBS INTERCEPT PR Platelets at 25 Gy",
              nextId: "t1-term-irrad-csa",
              isBestPractice: false,
              feedback:
                "DOUBLE CANADA-VS-US TRAP! Harmening's 28-day post-irradiation rule is WRONG in Canada (CSA Z902 caps at 14d post-irr / 28d from collection), and CBS INTERCEPT PR Platelets already inactivate donor T-cells!",
            },
          ],
        },
        "t1-term-donor-temp": {
          id: "t1-term-donor-temp",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Temporary CBS Deferral Applied — Modern 2026 Canadian Eligibility Verified",
          outcomeAction:
            "Apply ONLY evidence-based Canadian wait periods: female whole blood interval = 84 days (Hb ≥125 g/L) vs. male = 56 days (Hb ≥130 g/L); tattoos/piercings = 3 months; routine dental cleaning = 24h (extraction/root canal = 72h); live attenuated vaccines = 4 weeks; aspirin = 48h ONLY if donor is sole platelet source; short malaria travel = 3 months; pregnancy = 6 months postpartum at CBS. Invite the donor back as soon as the temporary clock clears!",
          canadaRule:
            "2026 CBS Donor Eligibility & CAMLPR SF-6: Canada lifted UK/France/Ireland vCJD travel deferrals (Dec 2023) and enforces universal gender-neutral sexual behaviour screening across all donors — never apply outdated MSM or UK vCJD bans!",
        },
        "t1-term-donor-perm": {
          id: "t1-term-donor-perm",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Indefinite / Permanent Donor Deferral, Unit Quarantine & Donor Notification",
          outcomeAction:
            "Immediately quarantine and destroy any implicated component, place the donor on the indefinite deferral registry (confirmed positive HIV-1/2, HCV, HBsAg, HTLV-I/II; history of Chagas disease / Trypanosoma cruzi or babesiosis; non-prescribed IV drug use; human pituitary growth hormone; family history of CJD), conduct lookback if prior donations exist, and provide confidential donor notification with physician follow-up guidance.",
          canadaRule:
            "2026 CBS / Health Canada Blood Regulations & CAMLPR SF-6 / QA-9: Every Canadian donation undergoes paired NAT + serology (HIV, HCV, HBV, WNV NAT; HTLV, syphilis, risk-based Chagas) to close window periods and maintain donor lookback traceability.",
        },
        "t1-term-irrad-csa": {
          id: "t1-term-irrad-csa",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "CSA Z902 Irradiated RBC (14d / 28d Cap) & CBS PR Platelet TA-GVHD Protection Confirmed",
          outcomeAction:
            "1) Gamma- or X-ray-irradiate the RBC unit (25 Gy central midplane / ≥15 Gy minimum, verified via radiochromic indicator label) to inactivate donor T-lymphocytes and prevent fatal TA-GVHD. 2) Relabel RBC expiry to 14 days post-irradiation OR 28 days from original collection, WHICHEVER COMES FIRST (Day 16 unit → Day 28 = 12 days left; irradiate ≤24h pre-transfusion or wash for IUT / large-volume neonatal Tx to prevent hyperkalemia!). 3) Issue CBS 2026 INTERCEPT Pathogen-Reduced Platelets WITHOUT additional gamma irradiation (amotosalen + UVA already inactivates T-cells!). Note: Routine immunocompetent sickle cell crisis patients do NOT need irradiation.",
          canadaRule:
            "2026 CSA Z902 & CBS Clinical Guide (CAMLPR QA-8 / PT-30): Irradiated RBCs expire at 14d post-irradiation OR 28d from collection (earlier!), and CBS 7-day INTERCEPT PR Platelets require NO additional gamma irradiation!",
        },
        "t1-term-washed": {
          id: "t1-term-washed",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Saline-Washed RBCs (24h @ 1–6°C) / CBS IgA-Deficient Donor Protocol",
          outcomeAction:
            "Wash compatible leukoreduced RBCs with sterile 0.9% normal saline to remove >98–99% of plasma proteins (including IgA, complement, cytokines, and excess extracellular K⁺) — or source CBS IgA-deficient donor RBCs for documented anti-IgA anaphylaxis! Because standard saline washing breaches the closed system, strictly relabel the washed RBC unit to expire in 24 HOURS at 1–6°C (and expect ~10–20% RBC volume loss during washing).",
          canadaRule:
            "2026 CSA Z902 / CBS Standards & CAMLPR PT-30 / QA-8: Any open-system modification (washing, open deglycerolizing, non-STCD aliquoting) immediately reduces RBC expiry to 24 hours at 1–6°C.",
        },
        "t1-term-frozen": {
          id: "t1-term-frozen",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Frozen / Deglycerolized Rare RBCs (≤−65°C for 10 Years → 24h Post-Thaw @ 1–6°C)",
          outcomeAction:
            "Request rare-phenotype frozen RBCs (40% w/v high-glycerol cryoprotectant stored at ≤−65°C for up to 10 years) through the Canadian Blood Services Rare Blood Program. Upon thawing at 37°C, sequentially wash with hypertonic then isotonic saline to remove intracellular glycerol without osmotic hemolysis (verify free Hb / osmolality QC!), store at 1–6°C, and transfuse within 24 HOURS (open system; up to 14 days only if validated closed ACP-215 automated system).",
          canadaRule:
            "2026 CBS Rare Blood Program & CSA Z902 (CAMLPR PT-29 / QA-8): High-glycerol cryopreservation preserves rare phenotypes (Oh, U−, Vel−, k−) for 10 years at ≤−65°C; coordinate early with CBS Reference Lab to allow deglycerolization lead time.",
        },
        "t1-term-autologous": {
          id: "t1-term-autologous",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Discard Unused Autologous RBC Unit — NEVER Cross Over to Allogeneic Inventory!",
          outcomeAction:
            "Pre-operative autologous donations follow relaxed donor criteria (Hb ≥110 g/L, no strict age limit, last donation ≥72 hours before surgery) and are strictly reserved for that individual patient. If the patient does not need the blood during or after surgery, DISCARD the unit safely as biohazardous waste upon expiry or discharge — NEVER cross over an unused autologous unit into the general allogeneic blood bank supply!",
          canadaRule:
            "2026 CSA Z902 / CBS Policy & CAMLPR QA-8 / SF-14: Autologous units are strictly segregated in inventory, clearly labeled 'For Autologous Use Only', and prohibited from crossover into allogeneic transfusion stock.",
        },
      },
    },
    {
      id: "tm7-tree-2",
      title: "Blood Component Storage, Cold-Chain Deviation, Thaw Expiry & QC Failure Troubleshooting Tree",
      subtitle:
        "Troubleshoot RBC 30-min/1–10°C returns, refrigerator alarms, visual hemolysis/bacterial bags, CBS 7-day PR platelets, Frozen Plasma, and the Cryoprecipitate 20–24°C fridge trap.",
      dacumCodes: ["PT-30", "ER-1", "ER-2", "QA-3", "QA-4", "QA-5", "QA-8", "SF-3"],
      startNodeId: "t2-start",
      nodes: {
        "t2-start": {
          id: "t2-start",
          prompt:
            "An operational cold-chain alert, ward return, or post-thaw storage question hits the Transfusion Medicine bench! Which blood component are you troubleshooting?",
          analogyHint:
            "Match each component to its appliance: RBCs = 1–6°C fridge (1–10°C transit); PR Platelets = 20–24°C agitator; Frozen Plasma = ≤−18°C → 1–6°C thawed; Cryo = ≤−18°C → 20–24°C thawed!",
          options: [
            {
              label:
                "SAGM Red Blood Cells (RBCs) — Ward return unspiked, refrigerator alarm excursion, OR abnormal dark/hemolyzed visual appearance on receiving",
              nextId: "t2-rbc-coldchain",
              isBestPractice: true,
              feedback:
                "Entering the RBC Cold-Chain & Visual Inspection protocol (1–6°C storage, 1–10°C shipping, 30-minute return gate).",
            },
            {
              label:
                "CBS 2026 INTERCEPT Pathogen-Reduced Platelets — Accidental refrigeration, agitator stop, loss of swirling, OR Day-6 expiry/irradiation question",
              nextId: "t2-plt-qc",
              isBestPractice: true,
              feedback:
                "Entering the Live Bakery Counter Platelet QC protocol (20–24°C continuous gentle agitation, 7-day shelf life, pH ≥6.2).",
            },
            {
              label:
                "Frozen Plasma (FP) or Cryoprecipitate — Post-thaw storage temperature, expiry countdown, OR choosing 2026 Canadian factor concentrates (PCC / Fibrinogen Concentrate)",
              nextId: "t2-plasma-cryo",
              isBestPractice: true,
              feedback:
                "Entering the Plasma & Cryoprecipitate Thaw Vault — watch closely for the #1 Cryoprecipitate refrigeration trap!",
            },
          ],
        },
        "t2-rbc-coldchain": {
          id: "t2-rbc-coldchain",
          prompt:
            "Inspect the SAGM RBC unit (42-day closed shelf life at 1–6°C; shipping limit 1–10°C). Which exact condition is present on your bench?",
          analogyHint:
            "Green light to return = Unspiked + ≤30 min + ≤10°C + crystal-clear plasma & intact seal! Any breach (>30 min, >10°C, fridge alarm excursion, dark purple/black bag, clots, hemolysis) = QUARANTINE!",
          options: [
            {
              label:
                "Returned unspiked 20 minutes after issue; core/surface temp 8°C (≤10°C); ports intact; visual inspection shows clear amber supernatant with ZERO hemolysis or clots",
              nextId: "t2-term-rbc-return-ok",
              isBestPractice: true,
              feedback:
                "All four CSA Z902 return criteria met! Safe to document and return to 1–6°C inventory.",
            },
            {
              label:
                "Returned 45 minutes after issue at 14°C, OR refrigerator alarm spiked to 12°C, OR receiving inspection reveals dark purple-black discoloration / cherry-red hemolysis / clots",
              nextId: "t2-term-rbc-quarantine",
              isBestPractice: true,
              feedback:
                "Correct immediate action! Quarantine immediately to protect patients from hemolyzed or bacterially contaminated RBCs (e.g., Yersinia enterocolitica)!",
            },
            {
              label:
                "Place the 45-minute warm RBC unit (14°C) back into the 1–6°C fridge for 2 hours to cool it down and avoid wasting blood",
              nextId: "t2-term-rbc-quarantine",
              isBestPractice: false,
              feedback:
                "DANGEROUS COLD-CHAIN VIOLATION! Once an RBC unit exceeds 30 minutes out of controlled temperature or >10°C, re-chilling CANNOT undo bacterial proliferation or membrane hemolysis — review mandatory quarantine action below!",
            },
          ],
        },
        "t2-plt-qc": {
          id: "t2-plt-qc",
          prompt:
            "Evaluate the CBS 2026 INTERCEPT Pathogen-Reduced Platelet unit (standard: 20–24°C with continuous gentle agitation, 7-day shelf life, QC pH ≥6.2). What happened?",
          analogyHint:
            "Refrigerating platelets (1–6°C) or letting pH drop <6.2 with lost swirling ruins platelet survival; Day 6 on continuous 20–24°C agitation with swirling is 100% VALID in Canada!",
          options: [
            {
              label:
                "Stored continuously at 20–24°C on a working flatbed agitator, Day 6 of 7, silky swirling strongly visible, intact seal (pH ≥6.2) — ward asks if it expired on Day 5 or needs gamma irradiation",
              nextId: "t2-term-plt-valid",
              isBestPractice: true,
              feedback:
                "100% valid CBS 2026 component! 7-day shelf life and NO extra gamma irradiation needed!",
            },
            {
              label:
                "Accidentally placed in the 1–6°C RBC fridge for 2 hours, OR agitator stopped >24h leaving absent swirling, visible fibrin clumps, and QC pH 5.9 (<6.2)",
              nextId: "t2-term-plt-discard",
              isBestPractice: true,
              feedback:
                "Mandatory quarantine and discard! Cold storage destroys platelet morphology/survival, and pH <6.2 with absent swirl signals severe hypoxic storage lesion or contamination!",
            },
          ],
        },
        "t2-plasma-cryo": {
          id: "t2-plasma-cryo",
          prompt:
            "The surgical team thaws Frozen Plasma (FP) and a pool of Cryoprecipitate in a 30–37°C water bath (using sterile protective overwraps). Where do you store each thawed product and how long does it remain valid?",
          analogyHint:
            "Thawed Frozen Plasma → 1–6°C Fridge (24h FP / 5d Thawed Plasma)! Thawed Cryoprecipitate → 20–24°C ROOM TEMP (4h pooled/open, 6h single closed) — NEVER refrigerate Cryo!",
          options: [
            {
              label:
                "Thawed Frozen Plasma (FP): Store at 1–6°C for up to 24 hours (or up to 5 days relabeled as Thawed Plasma; Universal Plasma Donor = Group AB; prefer 4-Factor PCC for urgent warfarin reversal)",
              nextId: "t2-term-fp-storage",
              isBestPractice: true,
              feedback:
                "Textbook Frozen Plasma storage and 2026 Canadian PCC stewardship!",
            },
            {
              label:
                "Thawed Pooled Cryoprecipitate: Store strictly at ROOM TEMPERATURE (20–24°C) and transfuse within 4 hours (6 hours if single closed unit; QC ≥150 mg Fibrinogen & ≥80 IU Factor VIII)",
              nextId: "t2-term-cryo-rt",
              isBestPractice: true,
              feedback:
                "Nailed the #1 Cryoprecipitate exam rule! Keeping thawed Cryo at 20–24°C keeps Fibrinogen and Factor VIII dissolved and potent!",
            },
            {
              label:
                "Place the thawed Cryoprecipitate into the 1–6°C refrigerator for 24 hours alongside the thawed Frozen Plasma so both stay cold",
              nextId: "t2-cryo-trap",
              isBestPractice: false,
              feedback:
                "CLASSIC CRYO FRIDGE TRAP! Cryoprecipitate literally means 'cold-insoluble precipitate' — putting thawed Cryo at 1–6°C ruins it!",
            },
          ],
        },
        "t2-cryo-trap": {
          id: "t2-cryo-trap",
          prompt:
            "Stop and inspect that chilled Cryoprecipitate bag! At 1–6°C, Fibrinogen (Factor I) and Factor VIII precipitate right back out of solution as cloudy clumps, destroying potency! What must you do now?",
          analogyHint:
            "Discard the accidentally refrigerated Cryo bag, thaw a fresh Cryo pool at 30–37°C, and hold strictly at 20–24°C (4h pooled / 6h single) — OR issue 2026 Fibrinogen Concentrate if ordered for hypofibrinogenemia!",
          options: [
            {
              label:
                "Quarantine/discard the refrigerated Cryo unit, log the temperature non-conformance, and issue a freshly thawed Cryo pool stored strictly at 20–24°C (≤4h) OR 2026 Fibrinogen Concentrate",
              nextId: "t2-term-cryo-rt",
              isBestPractice: true,
              feedback:
                "Perfect recovery! You protected patient hemostasis and documented the QA non-conformance.",
            },
          ],
        },
        "t2-term-rbc-return-ok": {
          id: "t2-term-rbc-return-ok",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Safe RBC Return to 1–6°C Inventory Verified (≤30 Min & ≤10°C)",
          outcomeAction:
            "Verify all four return criteria before restocking: (1) unspiked with intact tamper-evident seal; (2) out of controlled 1–6°C storage ≤30 minutes; (3) unit temperature ≤10°C (validated within 1–10°C transport range); and (4) clean visual inspection (no cherry-red hemolysis, clots, or dark discoloration). Document return timestamp and temperature in the LIS and place in FIFO rotation (shortest expiry forward).",
          canadaRule:
            "2026 CSA Z902 & CAMLPR QA-8 / PT-30 / SF-3: RBC routine storage is 1–6°C (42d SAGM), validated transport is 1–10°C, and every unit's custody and temperature chain must be fully traceable in the LIS.",
        },
        "t2-term-rbc-quarantine": {
          id: "t2-term-rbc-quarantine",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Immediate RBC Quarantine, Equipment Backup Transfer & CBS / QA Non-Conformance",
          outcomeAction:
            "1) Segregate and quarantine any RBC unit exceeding >30 minutes out of controlled storage, >10°C temperature excursion, or failing visual inspection (cherry-red hemolysis, visible clots, or dark purple-black color signaling psychrophilic Yersinia enterocolitica / Serratia sepsis!). 2) If a blood bank refrigerator alarm sounds (ER-2), immediately relocate unaffected units to a validated, monitored 1–6°C backup refrigerator, log continuous chart/digital recorder readings, notify the supervisor/CBS if shipped compromised, and file a QA non-conformance report (QA-3).",
          canadaRule:
            "2026 CSA Z902 & CAMLPR PT-30 / ER-2 / QA-3: Never reissue temperature-compromised or visually abnormal units; verify ABO/Rh on CBS RBC segments on receipt and quarantine suspect bags immediately.",
        },
        "t2-term-plt-valid": {
          id: "t2-term-plt-valid",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "CBS 2026 INTERCEPT PR Platelets Valid (Day 6 of 7) — No Extra Irradiation Needed!",
          outcomeAction:
            "Confirm storage at 20–24°C with continuous gentle agitation, intact bag ports, and strong silky swirling (indicating viable discoid platelets with pH ≥6.2). Issue promptly for transfusion! Educate the clinical team that CBS 2026 INTERCEPT (amotosalen + UVA) Pathogen-Reduced Platelets carry a 7-day shelf life AND already inactivate donor T-lymphocytes, eliminating the need for additional gamma irradiation (consider RhIG only if an RhD-negative female ≤45 yrs receives RhD-positive platelets).",
          canadaRule:
            "2026 CBS Clinical Guide & CSA Z902 (CAMLPR QA-5 / QA-8): 100% of CBS platelets are 7-day INTERCEPT pathogen-reduced (20–24°C agitated, pH ≥6.2, NO additional gamma irradiation required for TA-GVHD prevention).",
        },
        "t2-term-plt-discard": {
          id: "t2-term-plt-discard",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Quarantine & Discard Compromised Platelets (Cold Injury or Hypoxic pH <6.2)",
          outcomeAction:
            "Immediately quarantine and discard platelets exposed to 1–6°C refrigeration (cold induces irreversible disc-to-sphere shape change and rapid hepatic macrophage clearance) OR platelets showing absent swirling, fibrin clots, or QC pH <6.2 after prolonged agitator failure (lack of O₂ gas exchange triggers anaerobic lactic acidosis and bacterial/storage failure). Check agitator backup power/alarm (ER-2), file a QA non-conformance (QA-3), and issue a fresh agitated PR platelet unit!",
          canadaRule:
            "2026 CSA Z902 & CAMLPR ER-1 / ER-2 / QA-5: Platelets require monitored 20–24°C continuous gentle agitation (QC pH ≥6.2 at expiry); never chill platelets at 1–6°C.",
        },
        "t2-term-fp-storage": {
          id: "t2-term-fp-storage",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Frozen Plasma (FP) Thawed Safely (1–6°C for 24h / 5d Thawed Plasma) & PCC Option",
          outcomeAction:
            "Store unthawed male-predominant Frozen Plasma (FP) at ≤−18°C for 1 year. Thaw in a protective plastic overwrap at 30–37°C (keeping ports dry/sterile), then store strictly at 1–6°C for up to 24 hours (or up to 5 days relabeled as Thawed Plasma, where stable factors II, VII, IX, X remain hemostatic). Ensure ABO compatibility (Universal Plasma Donor = Group AB!). For urgent warfarin reversal, remind clinicians that 2026 Canadian guidelines favor 4-Factor PCC (II, VII, IX, X) + Vitamin K over FP to avoid TACO and TRALI!",
          canadaRule:
            "2026 CBS / NAC Guidelines & CSA Z902 (CAMLPR QA-8 / PT-30): Male-predominant FP reduces TRALI, Group AB is universal plasma donor, thawed FP stores at 1–6°C (24h / 5d Thawed Plasma), and 4-Factor PCC is first-line for urgent warfarin reversal.",
        },
        "t2-term-cryo-rt": {
          id: "t2-term-cryo-rt",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Cryoprecipitate Stored at 20–24°C (4–6h Post-Thaw) & 2026 Fibrinogen Concentrate Option",
          outcomeAction:
            "Store unthawed Cryoprecipitate at ≤−18°C for 1 year. Thaw at 30–37°C (dry-port overwrap), then hold strictly at ROOM TEMPERATURE (20–24°C — NEVER refrigerate!) and infuse within 4 hours if pooled/open (6 hours for a single closed unit). Verify QC targets per single unit: Fibrinogen ≥150 mg and Factor VIII ≥80 IU (also rich in vWF and Factor XIII!). In 2026 Canadian hospitals, consider lyophilized pathogen-inactivated Fibrinogen Concentrate (1 g vials, zero ABO matching, room-temperature rapid reconstitution) for acquired hypofibrinogenemia / MTP!",
          canadaRule:
            "2026 CBS / CSA Z902 & CAMLPR QA-5 / QA-8: Thawed Cryoprecipitate MUST remain at 20–24°C (4h pooled / 6h single closed) to prevent cold re-precipitation of Fibrinogen & Factor VIII; Fibrinogen Concentrate is widely preferred across Canada.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "CBS 2026 Donor Eligibility, Canadian SI Hb & Modern Deferrals",
      rule: "Age ≥17 yrs (no upper limit if healthy), Weight ≥50 kg. Canadian SI Hemoglobin & Intervals: Females ≥125 g/L every 84 days (12 wks); Males ≥130 g/L every 56 days (8 wks). Temporary deferrals: Tattoos/piercings 3 mo; Dental 24h (cleaning) / 72h (extraction/root canal); Live attenuated vaccines 4 wks; Aspirin 48h (ONLY if sole platelet source); Pregnancy 6 mo postpartum (CBS); Short malaria travel 3 mo (≥6 mo residence = 3 yrs). 2026 CBS Updates: Gender-neutral sexual behaviour screening (replaces legacy MSM!) & UK/France/Ireland vCJD travel deferrals LIFTED (Dec 2023)!",
      siValue: "Female: Hb ≥125 g/L (84 d) · Male: Hb ≥130 g/L (56 d) · Weight ≥50 kg · Tattoo: 3 mo",
      examTrap:
        "Don't use US AABB 56-day female intervals, legacy US Hb units, or legacy MSM / UK vCJD bans — on the 2026 Canadian CAMLPR exam, females wait 84 days, UK vCJD travel is cleared, and sexual screening is gender-neutral!",
      is2026Update: true,
    },
    {
      category: "CBS Infectious Disease Testing, Autologous & Directed Rules",
      rule: "Every CBS donation undergoes serology + NAT (closing the early serologic window period!): HIV-1/2 (Ab + NAT), HCV (Ab + NAT), HBV (HBsAg + anti-HBc + HBV NAT), WNV (NAT), HTLV-I/II (Ab), Syphilis (treponemal serology), and risk-based Chagas (Trypanosoma cruzi), plus ABO/Rh & antibody screen. Indefinite deferral: confirmed HIV/HCV/HBsAg/HTLV, Chagas, babesiosis, non-prescribed IV drug use, human pituitary GH. Autologous: Hb ≥110 g/L, last donation ≥72h pre-op, NEVER cross over unused units! Directed (blood relative): ALL standard testing + MANDATORY irradiation (TA-GVHD!).",
      siValue: "Autologous: Hb ≥110 g/L, ≥72h Pre-Op (NEVER Crossover!) · Relative Directed: MUST Irradiate!",
      examTrap:
        "Exam classic: Even when an unused autologous unit passes every infectious test, it MUST be discarded and NEVER crossed over into allogeneic inventory — and parent/sibling directed units ALWAYS require irradiation!",
    },
    {
      category: "RBC Anticoagulants, SAGM Cold-Chain & Storage Lesion",
      rule: "Anticoagulant/Preservative Clocks: CPD / CP2D = 21d; CPDA-1 (+ adenine for ATP) = 35d; CBS SAGM (Saline-Adenine-Glucose-Mannitol; Hct 0.55–0.65 L/L) = 42d @ 1–6°C (shipping/transport: 1–10°C; unspiked return ≤30 min & ≤10°C; ≥75% 24h recovery). Sterile Connecting Device (STCD) preserves closed expiry; open system cuts RBCs to 24h @ 1–6°C! Storage Lesion over 42d: ↓ATP, ↓2,3-DPG (LEFT shift → tighter O₂ affinity, less tissue O₂ unloading!), ↓pH, ↓glucose vs. ↑plasma K⁺, ↑ammonia, ↑lactate, ↑free Hb.",
      siValue: "SAGM RBC: 42 d @ 1–6°C · Shipping: 1–10°C · Return Limit: ≤30 min · Open System: 24 h",
      examTrap:
        "OCR Transfusion 100 Q50 trap: RBC storage is 1–6°C, whereas RBC SHIPPING/transport temperature limits are 1–10°C! And low 2,3-DPG shifts the O₂ curve LEFT (higher affinity = LESS O₂ delivery to tissues)!",
    },
    {
      category: "Pre-Storage Leukoreduction, Washed RBCs & Frozen Rare RBCs",
      rule: "Universal CBS Pre-Storage Leukoreduction (<5 × 10⁶ WBCs/unit) prevents 3 major harms: (1) FNHTR (cytokines), (2) HLA alloimmunization (platelet refractoriness), and (3) CMV transmission — but does NOT prevent TA-GVHD! Washed RBCs (0.9% saline removes >98% plasma proteins): expire 24h @ 1–6°C; indicated for IgA deficiency with anti-IgA anaphylaxis or severe recurrent allergic reactions. Frozen RBCs (40% glycerol cryoprotectant): store ≤−65°C for 10 years (CBS Rare Blood Program); post-thaw deglycerolized = 24h @ 1–6°C (open system).",
      siValue: "LR: <5 × 10⁶ WBCs/unit · Washed/Deglyc RBC: 24 h @ 1–6°C · Frozen (40% Glyc): ≤−65°C / 10 yrs",
      examTrap:
        "Never select leukoreduction to prevent TA-GVHD! Tiny residual donor T-lymphocytes pass through leukocyte filters and still require 25 Gy irradiation (or INTERCEPT PR treatment for platelets)!",
    },
    {
      category: "CSA Z902 Canadian Irradiated RBC Rule (25 Gy / 14d–28d Cap)",
      rule: "Gamma (Cs-137) or X-ray irradiation (25 Gy central midplane / ≥15 Gy minimum, confirmed by radiochromic indicator label) cross-links donor T-lymphocyte DNA to prevent fatal TA-GVHD (>90% mortality!). Indications: HSCT, SCID/DiGeorge, Hodgkin lymphoma, purine analogues (fludarabine/cladribine/bendamustine), IUT & affected neonates, HLA-matched units, and ALL blood-relative directed units (NOT routine immunocompetent sickle cell crisis — OCR Q24!). CANADIAN EXPIRY RULE: 14 days post-irradiation OR 28 days from original collection, WHICHEVER COMES FIRST!",
      siValue: "25 Gy Central (≥15 Gy Min) · Expiry: 14 d Post-Irr OR 28 d From Collection (EARLIER!)",
      examTrap:
        "Biggest Canada vs. US trap in Transfusion Medicine! A Day-20 RBC irradiated today expires on Day 28 (8 days left!), NOT Day 34 (+14d) and NOT Day 42 (US AABB 28d post-irradiation)!",
      is2026Update: true,
    },
    {
      category: "CBS 2026 INTERCEPT Pathogen-Reduced Platelets (7-Day Shelf Life)",
      rule: "CBS transitioned 100% of platelets to INTERCEPT Pathogen-Reduced Platelets (amotosalen [psoralen] + UVA in PAS/plasma; buffy-coat pools or apheresis). Storage: 20–24°C with continuous gentle agitation (allows O₂/CO₂ gas exchange across bag!) for 7 DAYS! QC: pH ≥6.2 at expiry, visible silky swirling (discoid shape), WBC <5 × 10⁶, adult therapeutic dose ≥2.4–3.0 × 10¹¹. CRITICAL 2026 RULE: NO additional gamma irradiation required for TA-GVHD prevention because amotosalen + UVA already inactivates donor T-cells! NEVER refrigerate at 1–6°C!",
      siValue: "20–24°C Agitated · 7 Days · QC pH ≥6.2 + Swirling · NO Extra Gamma Irradiation!",
      examTrap:
        "Two traps in one: (1) Refrigerating platelets at 1–6°C causes irreversible disc-to-sphere injury and rapid clearance; (2) CBS 2026 PR platelets last 7 days (not 5!) and need NO extra gamma irradiation!",
      is2026Update: true,
    },
    {
      category: "Frozen Plasma (FP), Thawed Plasma & 4-Factor PCC",
      rule: "CBS Frozen Plasma (FP, frozen ≤24h from predominantly male donors to slash TRALI!) stores at ≤−18°C for 1 year. Thaw at 30–37°C inside protective dry-port overwrap → store at 1–6°C for 24 hours (or up to 5 days relabeled as Thawed Plasma). Universal Plasma Donor = Group AB (no anti-A or anti-B!). 2026 Canadian Standard: For urgent warfarin reversal, 4-Factor Prothrombin Complex Concentrate (PCC: Factors II, VII, IX, X + Protein C/S) + Vitamin K is strongly preferred over Frozen Plasma (instant reversal, pathogen-inactivated, zero ABO matching, avoids TACO & TRALI!).",
      siValue: "Frozen ≤−18°C (1 yr) · Thawed 1–6°C (24 h / 5 d) · Universal Donor: Group AB · Warfarin → 4F-PCC",
      examTrap:
        "Don't confuse RBC and Plasma universal donors: Group O is Universal RBC Donor, whereas Group AB is Universal Plasma Donor — giving Group O plasma to a Group A/B/AB patient infuses potent anti-A and anti-B!",
      is2026Update: true,
    },
    {
      category: "Cryoprecipitate, Fibrinogen Concentrate & Receiving QC (PT-30 / QA-8)",
      rule: "Cryoprecipitate (slow-thaw FP at 1–6°C → spin → refreeze ≤−18°C 1 yr) concentrates Fibrinogen (QC ≥150 mg/unit), Factor VIII (QC ≥80 IU/unit), vWF, Factor XIII, and fibronectin. Post-thaw (30–37°C): store strictly at ROOM TEMPERATURE (20–24°C — NEVER refrigerate!) and expire in 4 hours (pooled/open) or 6 hours (single closed unit). 2026 Canada Shift: Pathogen-inactivated Fibrinogen Concentrate (1 g lyophilized vials, no ABO match, instant prep) increasingly replaces Cryo! Receiving QC: check transit temp, inspect visually (hemolysis, clots, purple-black Yersinia), confirm RBC segments (ABO/Rh), rotate FIFO!",
      siValue: "Cryo QC: ≥150 mg Fib & ≥80 IU FVIII · Post-Thaw: 20–24°C (4–6 h) · NEVER Fridge!",
      examTrap:
        "Putting thawed Cryoprecipitate in the 1–6°C fridge causes Fibrinogen and Factor VIII to re-precipitate right back out of solution — ALWAYS hold thawed Cryo at 20–24°C!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "tm7-q01",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "PT",
      dacumCode: "PT-30",
      difficulty: "foundational",
      is2026Update: true,
      canadaUpdateNote:
        "CBS enforces female whole blood hemoglobin ≥125 g/L with an 84-day (12-week) donation interval (male ≥130 g/L, 56 days) and lifted UK, France, and Ireland vCJD travel/residency deferrals in December 2023.",
      stem: "A healthy 31-year-old woman (weight 64 kg, afebrile, normal vitals) presents to a Canadian Blood Services (CBS) clinic to donate allogeneic whole blood. Her fingerstick hemoglobin is 128 g/L. During screening, she reports living in the United Kingdom from 1990 to 1995 and states her last whole blood donation was 62 days ago. Under 2026 CBS donor eligibility criteria, what is the correct determination?",
      options: [
        "Accept her for whole blood donation today because 128 g/L meets the female cutoff, UK vCJD travel deferrals were lifted, and 62 days exceeds the 56-day interval.",
        "Defer her temporarily for 22 more days because Canadian female whole blood donors must wait 84 days between donations (her Hb 128 g/L passes ≥125 g/L and UK vCJD travel is no longer a deferral).",
        "Defer her indefinitely because residency in the United Kingdom during 1990–1995 carries a permanent variant Creutzfeldt-Jakob disease (vCJD) ban in Canada.",
        "Defer her temporarily solely because her hemoglobin of 128 g/L falls below the universal 130 g/L whole blood minimum.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Apply all three 2026 Canadian Blood Services rules at the Donor Security Gate! (1) Hemoglobin: 128 g/L PASSES the Canadian female minimum of ≥125 g/L (males require ≥130 g/L). (2) UK Travel: CBS LIFTED the legacy UK, France, and Ireland vCJD travel/residency deferrals in December 2023! (3) Interval: Canadian female whole blood donors must wait **84 days** (12 weeks) between donations to protect iron stores (males wait 56 days). Because only 62 days have elapsed, she requires a temporary deferral of 22 more days!",
      distractorNotes: [
        "Option A applies the US AABB / Canadian MALE 56-day interval instead of the Canadian CBS 84-day female interval!",
        "Option C applies the outdated pre-December 2023 vCJD travel ban that CBS officially lifted.",
        "Option D confuses the male minimum Hb (≥130 g/L) with the female minimum Hb (≥125 g/L).",
      ],
      sourceCitation:
        "Canadian Blood Services (CBS) Donor Eligibility & December 2023 vCJD Deferral Lift (2026); Harmening 6th Ed. Ch. 13; CAMLPR DACUM PT-30, SF-6.",
    },
    {
      id: "tm7-q02",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "SF",
      dacumCode: "SF-6",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "CBS replaced legacy MSM time-based deferrals with universal gender-neutral sexual behaviour-based screening for all donors, and enforces a 3-month tattoo/piercing deferral, 24–72h dental wait, and 4-week live attenuated vaccine deferral.",
      stem: "Four healthy adult volunteers present to a Canadian Blood Services (CBS) clinic (all meet age, weight, and Canadian SI hemoglobin criteria). Which donor is ELIGIBLE to donate allogeneic whole blood TODAY without deferral under 2026 CBS standards?",
      options: [
        "A 26-year-old man in a 3-year monogamous same-sex relationship who took 325 mg aspirin yesterday for a mild tension headache (donating whole blood, NOT sole-source apheresis platelets).",
        "A 24-year-old woman who received a professional forearm tattoo 6 weeks ago.",
        "A 35-year-old man who had a wisdom tooth extraction 24 hours ago.",
        "A 29-year-old woman who received a live attenuated rubella (MMR) vaccination 10 days ago.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Under 2026 CBS gender-neutral sexual behaviour screening, every donor is asked the exact same risk-based questions (new or multiple sexual partners + anal sex in the past 3 months) — a donor in a 3-year monogamous relationship is completely ELIGIBLE regardless of sex or orientation! Furthermore, aspirin (48-hour deferral) applies ONLY if the donor is the sole source of platelets (apheresis platelets), NOT routine whole blood donation (red cell/plasma donation)!",
      distractorNotes: [
        "Option B requires a 3-month deferral in Canada following a tattoo or body piercing (6 weeks is too recent).",
        "Option C requires a 72-hour deferral after a tooth extraction, root canal, or oral surgery (24 hours covers routine cleaning/filling only).",
        "Option D requires a 4-week deferral after live attenuated vaccines such as MMR or varicella (inactivated/mRNA vaccines carry zero wait if afebrile).",
      ],
      sourceCitation:
        "Canadian Blood Services (CBS) Gender-Neutral Sexual Behaviour Screening & Temporary Deferral Criteria (2022–2026); Elsevier QRC Ch. 6; CAMLPR DACUM SF-6.",
    },
    {
      id: "tm7-q03",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "SF",
      dacumCode: "SF-6",
      difficulty: "foundational",
      stem: "Every allogeneic unit collected by Canadian Blood Services undergoes both serologic antibody/antigen testing and Nucleic Acid Testing (NAT) for agents such as HIV-1/2, HCV, HBV, and West Nile Virus (WNV). What is the primary blood-safety advantage of adding NAT alongside traditional serologic screening?",
      options: [
        "NAT eliminates the need to perform ABO/Rh typing and RBC antibody screening on donor units.",
        "NAT automatically sterilizes viable bacteria and inactivates donor T-lymphocytes inside the blood bag.",
        "NAT detects viral RNA or DNA directly during the early acute infection 'window period' BEFORE the donor develops detectable serologic antibodies or surface antigens.",
        "NAT permanently replaces the donor health questionnaire so behavioral risk screening is no longer required.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Think of NAT as a high-sensitivity molecular scanner at the Donor Security Gate! After an acute viral exposure (HIV, HCV, HBV, or WNV), days to weeks can pass before the donor's immune system mounts detectable serologic antibodies (the serologic 'window period'). By amplifying viral RNA/DNA directly, NAT dramatically shrinks that window period to just a few days, slashing transfusion-transmitted viral infection risk to under 1 in millions!",
      distractorNotes: [
        "Option A is false: ABO/Rh confirmation and unexpected RBC antibody screening remain mandatory on every donor unit.",
        "Option B confuses molecular viral detection (NAT) with pathogen reduction (amotosalen + UVA) or gamma irradiation.",
        "Option D is false: blood safety relies on overlapping layers (donor screening + serology + NAT + pathogen reduction), never testing alone.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 1 & 13 (Donor Infectious Disease Screening & NAT); CBS Surveillance Report (2025); CAMLPR DACUM SF-6, QA-5.",
    },
    {
      id: "tm7-q04",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "PT",
      dacumCode: "PT-29",
      difficulty: "applied",
      stem: "A blood bank technologist processes two special non-routine collections on the same shift: (1) an unused pre-operative autologous RBC unit from an elective knee-replacement patient (Hb 116 g/L at collection 5 days pre-op) who recovered without transfusion; and (2) a directed RBC unit donated by a healthy father for his 5-year-old daughter. Which pair of actions complies with Canadian CSA Z902 / CBS standards?",
      options: [
        "Cross over the unused autologous unit into general allogeneic inventory if infectious testing is negative; issue the father's directed unit without irradiation because it is leukoreduced.",
        "Freeze the unused autologous unit for 10 years for general use; skip infectious disease testing on the father's directed unit because he is a family member.",
        "Return the unused autologous unit to the patient's family physician for storage; irradiate the father's directed unit only if the daughter has HIV.",
        "Discard the unused autologous unit safely (NEVER cross over into allogeneic stock); subject the father's directed unit to ALL standard allogeneic testing AND mandatory gamma/X-ray irradiation to prevent fatal TA-GVHD.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Two airtight CSA Z902 safety rules! First, autologous units follow relaxed eligibility criteria (Hb ≥110 g/L, ≥72 hours pre-op) and are strictly segregated — unused autologous units are **NEVER crossed over** into the general allogeneic supply and must be discarded! Second, directed units from blood relatives MUST pass ALL standard allogeneic testing AND **MUST BE IRRADIATED** because a parent shares an HLA haplotype with the child, creating extreme risk of fatal one-way engraftment and Transfusion-Associated Graft-Versus-Host Disease (TA-GVHD)!",
      distractorNotes: [
        "Option A violates BOTH rules: crossover of autologous units is prohibited, and leukoreduction NEVER replaces irradiation for blood-relative directed donations!",
        "Option B violates mandatory allogeneic infectious screening required on every directed donation.",
        "Option C misunderstands TA-GVHD risk: even an immunocompetent child receiving a blood-relative directed unit requires irradiation due to shared HLA haplotypes!",
      ],
      sourceCitation:
        "CSA Z902: Blood and Blood Components (Autologous & Directed Donations); Harmening 6th Ed. Ch. 13; OCR Transfusion 100 Q24; CAMLPR DACUM PT-29, SF-14.",
    },
    {
      id: "tm7-q05",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "PT",
      dacumCode: "PT-2",
      difficulty: "foundational",
      stem: "Canadian Blood Services stores standard packed red blood cells in SAGM additive solution (Saline-Adenine-Glucose-Mannitol) for up to 42 days at 1–6°C (final hematocrit 0.55–0.65 L/L), extending shelf life beyond CPD (21 days) and CPDA-1 (35 days). What are the specific biochemical roles of ADENINE and MANNITOL in SAGM?",
      options: [
        "Adenine provides substrate to sustain RBC ATP synthesis during storage; mannitol acts as a membrane stabilizer that protects against storage-related hemolysis.",
        "Adenine chelates ionized calcium to prevent clotting; mannitol supplies aerobic oxygen to maintain 2,3-DPG at 100% for 42 days.",
        "Adenine cross-links donor T-lymphocyte DNA to prevent TA-GVHD; mannitol neutralizes anti-A and anti-B isoagglutinins.",
        "Adenine lowers storage pH to 5.5 to inhibit bacterial growth; mannitol freezes the unit at −65°C without ice crystals.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Know every ingredient in the RBC freshness pack! In the primary bag, **citrate** chelates calcium (anticoagulant), **phosphate** buffers pH, and **dextrose/glucose** fuels glycolysis. Adding **adenine** (in CPDA-1 for 35 days and SAGM/AS-1/AS-3/AS-5 for 42 days) drives ADP → **ATP** synthesis to keep the red cell membrane flexible and viable (≥75% 24h post-transfusion survival!). In SAGM (and AS-1/AS-5), **mannitol** stabilizes the erythrocyte membrane to minimize osmotic/storage hemolysis!",
      distractorNotes: [
        "Option B confuses citrate (chelates calcium) with adenine, and 2,3-DPG still declines significantly during cold liquid storage despite additive solutions.",
        "Option C confuses irradiation/pathogen reduction with SAGM nutrients.",
        "Option D confuses glycerol cryoprotectant (40% glycerol for −65°C frozen RBCs) with mannitol.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 1 (Table 1-4 & Additive Solutions); Elsevier QRC Ch. 6 pp. 424–425; CBS Circular of Information (2026); CAMLPR DACUM PT-2.",
    },
    {
      id: "tm7-q06",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "PT",
      dacumCode: "PT-40",
      difficulty: "applied",
      stem: "An MLT evaluates biochemical changes in a 39-day-old SAGM red blood cell unit stored continuously at 1–6°C (the 'RBC storage lesion'). Which pattern of biochemical shifts and oxygen-delivery effect occurs as stored RBCs approach expiry?",
      options: [
        "Increased ATP, increased 2,3-DPG (right shift of the O₂ dissociation curve), increased pH, and decreased plasma potassium.",
        "Decreased ATP, decreased 2,3-DPG (LEFT shift of the O₂ dissociation curve with tighter O₂ affinity and reduced immediate tissue unloading), decreased pH, and INCREASED plasma K⁺, ammonia, lactate, and free hemoglobin.",
        "Decreased ATP and decreased plasma potassium, with increased glucose and increased pH.",
        "No measurable changes in potassium or 2,3-DPG occur until after Day 42 because 1–6°C storage completely halts RBC metabolism.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Memorize the Cold Locker Room Storage Lesion: **4 DOWN (↓ATP, ↓2,3-DPG, ↓pH, ↓glucose)** and **4 UP (↑plasma K⁺, ↑ammonia, ↑lactate, ↑free Hb)**! Cold storage slows the membrane Na⁺/K⁺-ATPase pump so intracellular K⁺ leaks steadily into the supernatant, while ongoing anaerobic glycolysis consumes glucose and generates lactic acid (lowering pH). Depletion of **2,3-DPG** shifts the hemoglobin-oxygen dissociation curve to the **LEFT** — increasing Hb affinity for O₂ so tissues receive less immediate O₂ unloading until recipient metabolism regenerates 2,3-DPG within ~24 hours!",
      distractorNotes: [
        "Option A reverses every single storage lesion parameter and gets the O₂ dissociation shift backwards (low 2,3-DPG = LEFT shift, not right shift!).",
        "Option C incorrectly predicts falling potassium and rising pH — supernatant K⁺ ALWAYS rises and pH ALWAYS falls during RBC storage.",
        "Option D is false: cold slows but does NOT halt glycolysis, and 2,3-DPG drops sharply by week 2 of storage.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 1 (RBC Storage Lesion & Hemoglobin-Oxygen Dissociation); Elsevier QRC Ch. 6 p. 433; CAMLPR DACUM PT-40.",
    },
    {
      id: "tm7-q07",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "QA",
      dacumCode: "QA-5",
      difficulty: "foundational",
      stem: "Since 1999, Canadian Blood Services has performed universal pre-storage leukoreduction on cellular blood components to achieve a residual leukocyte QC standard of <5 × 10⁶ WBCs per unit. Pre-storage leukoreduction effectively prevents ALL of the following complications EXCEPT:",
      options: [
        "Febrile non-hemolytic transfusion reactions (FNHTR) driven by leukocyte-derived cytokines.",
        "HLA alloimmunization leading to immune-mediated platelet refractoriness.",
        "Transfusion-associated graft-versus-host disease (TA-GVHD) in severely immunocompromised or HLA-matched recipients.",
        "Transfusion-transmitted cytomegalovirus (CMV) infection (providing 'CMV-safe' components).",
      ],
      correctIndex: 2,
      analogyRationale:
        "Lock in the 'Big 3 + 1 NOT' leukoreduction rule! Inline pre-storage leukoreduction (<5 × 10⁶ WBCs/unit) removes cytokines and intact leukocytes BEFORE storage, effectively preventing: (1) **FNHTR**, (2) **HLA alloimmunization** (platelet refractoriness), and (3) **CMV transmission** (since CMV resides latently inside leukocytes!). However, leukoreduction NEVER eliminates 100% of donor T-lymphocytes — even tiny residual viable T-cells can engraft and cause fatal **TA-GVHD**, which strictly requires **irradiation** (for RBCs) or **INTERCEPT pathogen reduction** (for CBS platelets)!",
      distractorNotes: [
        "Option A is directly prevented by pre-storage leukoreduction (removing WBCs before they release IL-1/IL-6/TNF-α during storage).",
        "Option B is directly prevented by reducing donor Class I HLA-bearing leukocytes below the alloimmunization threshold.",
        "Option D is directly prevented because removing latently infected WBCs makes leukoreduced units 'CMV-safe'.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 13 & 16 (Leukoreduction); Canadian Blood Services Clinical Guide to Transfusion (2026); CAMLPR DACUM QA-5, PT-30.",
    },
    {
      id: "tm7-q08",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "PT",
      dacumCode: "PT-30",
      difficulty: "case",
      stem: "A 46-year-old woman (Hb 69 g/L) with selective IgA deficiency and documented anti-IgA antibodies previously developed sudden bronchospasm, laryngeal edema, and severe hypotension (anaphylaxis) after only 10 mL of an RBC transfusion. No CBS IgA-deficient donor RBCs are immediately on site, so the blood bank prepares saline-washed RBCs in an open cell-washer system. What is the maximum storage temperature and expiration time of these washed RBCs?",
      options: [
        "20–24°C with continuous agitation for 4 hours.",
        "1–6°C for 14 days (or original SAGM expiration date, whichever comes first).",
        "≤−65°C for 10 years after adding 40% glycerol.",
        "1–6°C for 24 hours (because open-system saline washing breaches sterility while removing >98% of plasma IgA).",
      ],
      correctIndex: 3,
      analogyRationale:
        "Saline-washed RBCs are the classic bench intervention for **IgA deficiency with anti-IgA anaphylaxis** (when IgA-deficient donor units are not immediately available) or severe recurrent allergic reactions! Washing strips >98–99% of donor plasma proteins (including IgA), removes additive nutrients, and opens the sterile system — cutting shelf life immediately to **24 hours at 1–6°C**! (The exact same 24-hour open-system expiry at 1–6°C also applies to open-system deglycerolized frozen RBCs!)",
      distractorNotes: [
        "Option A describes room-temperature open/pooled platelets or thawed Cryoprecipitate, NEVER RBCs!",
        "Option B confuses washed RBCs (24 hours) with CSA Z902 closed-system irradiated RBCs (14d post-irradiation / 28d collection).",
        "Option C describes long-term storage of frozen rare-phenotype RBCs (40% glycerol at ≤−65°C for 10 years), NOT washed liquid RBCs.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 13 & 16 (Washed RBCs & Anti-IgA Anaphylaxis); Elsevier QRC Ch. 6 p. 427; CSA Z902; CAMLPR DACUM PT-30, QA-8.",
    },
    {
      id: "tm7-q09",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "QA",
      dacumCode: "QA-8",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "CRITICAL Canadian vs. US distinction: CSA Z902 / CBS sets irradiated RBC expiry at 14 days post-irradiation OR 28 days from collection, whichever comes FIRST (NOT the US AABB 28-day post-irradiation rule!).",
      stem: "A patient with Hodgkin lymphoma undergoing autologous stem-cell mobilization requires irradiated RBCs. The MLT selects two compatible SAGM RBC units today: Unit X was collected 6 days ago (Day 6) and Unit Y was collected 20 days ago (Day 20). Both units are gamma-irradiated today at 25 Gy central dose (minimum 15 Gy). Under 2026 Canadian CSA Z902 standards, what are the EXACT remaining shelf lives and expiry days of Unit X and Unit Y?",
      options: [
        "Unit X: 14 days remaining (expires Day 20 from collection); Unit Y: 8 days remaining (expires Day 28 from collection — capped by the CSA Z902 28-day-from-collection ceiling!).",
        "Unit X: 28 days remaining (expires Day 34); Unit Y: 22 days remaining (expires Day 42 original SAGM outdate).",
        "Unit X: 14 days remaining (expires Day 20); Unit Y: 14 days remaining (expires Day 34 from collection).",
        "Both Unit X and Unit Y expire in 24 hours because gamma irradiation converts RBCs into an open system.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Master BOTH halves of the **CSA Z902 Canadian Irradiated RBC Rule: 14 days post-irradiation OR 28 days from original collection, WHICHEVER COMES FIRST!**\n• **Unit X (Day 6)**: 6 + 14 = **Day 20** (well below Day 28!) → **14 days remaining**, expires Day 20!\n• **Unit Y (Day 20)**: 20 + 14 = Day 34, which EXCEEDS the hard **Day 28** collection cap! → **8 days remaining** (28 − 20 = 8), expires Day 28!\nThis strict dual cap protects patients from excessive supernatant K⁺ leakage caused by irradiation-induced RBC membrane pump injury!",
      distractorNotes: [
        "Option B applies the US AABB rule (28 days post-irradiation up to original Day 42 expiry) — WRONG on the Canadian CAMLPR exam!",
        "Option C checks only the 14-day post-irradiation clock on Unit Y (20 + 14 = 34) and forgets the strict 28-day-from-collection CSA Z902 ceiling!",
        "Option D is false: gamma/X-ray irradiation passes through sealed bags (closed system) — 24h applies to washed RBCs or neonatal/IUT hyperkalemia precaution, not adult CSA Z902 expiry!",
      ],
      sourceCitation:
        "CSA Z902: Blood and Blood Components (Irradiated RBC Expiry); Canadian Blood Services Clinical Guide to Transfusion (2026); CAMLPR DACUM QA-8, PT-30.",
    },
    {
      id: "tm7-q10",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "PT",
      dacumCode: "PT-29",
      difficulty: "case",
      stem: "Gamma or X-ray irradiation (25 Gy central / ≥15 Gy min) inactivates donor T-lymphocytes to prevent fatal Transfusion-Associated Graft-Versus-Host Disease (TA-GVHD). Grounded in Canadian Blood Services guidelines and Transfusion 100 exam recalls, which of the following patients does NOT routinely require irradiated RBCs?",
      options: [
        "A 6-year-old boy receiving a directed RBC unit donated by his biological mother.",
        "An immunocompetent 22-year-old woman with sickle cell disease admitted for vaso-occlusive crisis requiring routine phenotypically matched (Rh/K) RBCs.",
        "A 54-year-old man with chronic lymphocytic leukemia treated with fludarabine (a purine analogue).",
        "A fetus undergoing intrauterine transfusion (IUT) for severe anti-D Hemolytic Disease of the Fetus and Newborn.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Directly grounded in OCR Transfusion 100 Q24 and CBS Irradiation Guidelines! An immunocompetent **sickle cell disease patient** receiving routine allogeneic RBCs has intact T-cell immunity that eliminates donor lymphocytes — she needs **extended Rh (C, c, E, e) and Kell (K) phenotypically matched, HbS-negative RBCs**, NOT routine irradiation! By contrast, blood-relative directed units (shared HLA haplotype), purine analogue drugs (fludarabine/cladribine/bendamustine), and intrauterine transfusions (IUT) are all absolute mandatory indications for irradiation!",
      distractorNotes: [
        "Option A is a mandatory indication: blood-relative directed units carry shared HLA haplotypes that allow donor T-cells to escape host recognition and trigger lethal TA-GVHD.",
        "Option C is a mandatory indication: purine analogues (fludarabine, cladribine, bendamustine) cause profound, prolonged T-lymphocyte depletion.",
        "Option D is a mandatory indication: fetuses receiving IUT (and subsequent neonatal transfusions after IUT) have immature T-cell immunity and require fresh irradiated RBCs.",
      ],
      sourceCitation:
        "OCR-Verified Transfusion 100 Recall Q24; Canadian Blood Services Clinical Guide to Transfusion (Irradiated Components, 2026); Harmening 6th Ed. Ch. 16; CAMLPR DACUM PT-29.",
    },
    {
      id: "tm7-q11",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "QA",
      dacumCode: "QA-5",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "CBS completed a 100% transition to INTERCEPT (amotosalen + UVA) Pathogen-Reduced Platelets with a 7-day shelf life (20–24°C continuous gentle agitation, pH ≥6.2) and NO additional gamma irradiation required for TA-GVHD prevention!",
      stem: "An allogeneic hematopoietic stem-cell transplant (HSCT) recipient with thrombocytopenia (platelets 14 × 10⁹/L) requires an adult dose of platelets. The hospital blood bank stocks 100% Canadian Blood Services (CBS 2026) INTERCEPT Pathogen-Reduced (amotosalen + UVA) Platelets currently on Day 6 of storage at 20–24°C with continuous gentle agitation and intact swirling. What is the correct bench action?",
      options: [
        "Discard the unit because all room-temperature platelets expire at midnight on Day 5.",
        "Gamma-irradiate the INTERCEPT platelet unit at 25 Gy before issue so donor T-lymphocytes cannot cause TA-GVHD in this HSCT recipient.",
        "Issue the Day-6 CBS INTERCEPT Pathogen-Reduced Platelet unit WITHOUT additional gamma irradiation (amotosalen + UVA already inactivates donor T-cells, and CBS PR platelets carry a 7-day shelf life!).",
        "Refrigerate the platelet unit at 1–6°C for 4 hours prior to infusion to suppress residual bacteria.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Landmark **2026 Canadian Blood Services** update! CBS transitioned 100% of platelets to **INTERCEPT Pathogen-Reduced Platelets** (amotosalen [psoralen] + UVA illumination in PAS/plasma). Because amotosalen + UVA irreversibly cross-links bacterial, viral, AND donor T-lymphocyte nucleic acids: (1) platelet shelf life extends from 5 days to **7 days** at 20–24°C with continuous gentle agitation (QC pH ≥6.2, swirling intact), AND (2) **NO additional gamma or X-ray irradiation is required** for TA-GVHD prevention!",
      distractorNotes: [
        "Option A applies the legacy 5-day non-pathogen-reduced platelet limit (Harmening 2012) — CBS PR platelets have a licensed 7-day shelf life!",
        "Option B wastes time and adds unnecessary handling — amotosalen + UVA already achieves equivalent or greater T-cell inactivation than 25 Gy gamma irradiation!",
        "Option D ruins the platelets: chilling platelets at 1–6°C causes irreversible disc-to-sphere shape loss and rapid clearance after transfusion!",
      ],
      sourceCitation:
        "Canadian Blood Services (CBS) INTERCEPT Pathogen-Reduced Platelets Circular of Information (2024–2026); CSA Z902; CAMLPR DACUM QA-5, QA-8.",
    },
    {
      id: "tm7-q12",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "ER",
      dacumCode: "ER-2",
      difficulty: "case",
      stem: "During morning equipment QC (DACUM ER-1 / ER-2), an MLT discovers that the platelet flatbed agitator lost power overnight for >24 hours (temperature stayed 22°C). Upon visual inspection against a light source, a platelet unit shows COMPLETE LOSS OF SWIRLING and tiny visible clumps, and a quality control sample measures pH 5.8 (at 22°C). What caused this QC failure, and what is the required action?",
      options: [
        "Continuous agitation was unnecessary at 22°C; restart the agitator for 30 minutes to restore swirling and issue the unit.",
        "Cold storage injury occurred at 22°C; warm the unit in a 37°C water bath for 10 minutes before issuing.",
        "Excessive oxygen diffused into the bag raising pH above 7.8; add 50 mL of SAGM solution to buffer the platelets.",
        "Lack of gentle agitation impaired O₂/CO₂ gas exchange across the storage bag, driving anaerobic glycolysis, lactic acid accumulation (pH <6.2), and platelet shape loss/activation; QUARANTINE and DISCARD the unit, log the equipment malfunction, and notify the supervisor.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Pure platelet storage physiology + ER-2 troubleshooting! Living platelets require **continuous gentle agitation at 20–24°C** inside gas-permeable plastic bags so O₂ diffuses in for aerobic metabolism and CO₂ diffuses out. When agitation stops, platelets become hypoxic, switch to anaerobic glycolysis, and dump lactic acid — crashing pH below the mandatory QC cutoff of **≥6.2**! Low pH irreversibly transforms healthy discoid platelets (which scatter light as a silky 'swirl') into non-viable spheres/clumps. You MUST quarantine/discard the unit, troubleshoot the agitator power/alarm, and document the QA non-conformance!",
      distractorNotes: [
        "Option A is unsafe: once platelet pH falls below 6.2 and swirling vanishes, viability loss is irreversible — re-agitating cannot rescue dead/activated platelets!",
        "Option B misidentifies the temperature (22°C is normal room temperature, not cold) and heating platelets at 37°C destroys them further!",
        "Option C reverses the acid-base chemistry: stalled agitation causes lactic ACIDOSIS (low pH <6.2), not alkalosis, and SAGM is strictly for RBCs!",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 1 (Platelet Storage Lesion, Agitation & pH ≥6.2 QC); CSA Z902; CAMLPR DACUM ER-1, ER-2, QA-3, QA-5.",
    },
    {
      id: "tm7-q13",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "PT",
      dacumCode: "PT-30",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "CBS supplies male-predominant Frozen Plasma (reducing TRALI) stored at ≤−18°C (1 yr) → thawed 1–6°C (24h / 5d Thawed Plasma), while 2026 Canadian guidelines strongly favor 4-Factor PCC over Frozen Plasma for urgent warfarin reversal.",
      stem: "A 76-year-old man (blood group unknown on arrival) taking warfarin presents with an acute intracerebral hemorrhage and an INR of 6.4. Two clinical transfusion questions arise: (1) What is the 2026 Canadian first-line hemostatic product for urgent warfarin reversal? and (2) If Frozen Plasma (FP) IS required for massive bleeding before his ABO group is known, which ABO plasma group is the universal donor and how long is thawed FP stored at 1–6°C?",
      options: [
        "First-line warfarin reversal: 4-Factor Prothrombin Complex Concentrate (PCC: Factors II, VII, IX, X) + IV Vitamin K; Universal Plasma Donor: Group AB; Thawed FP storage: 1–6°C for 24 hours (or up to 5 days as Thawed Plasma).",
        "First-line warfarin reversal: Cryoprecipitate; Universal Plasma Donor: Group O; Thawed FP storage: 20–24°C for 4 hours.",
        "First-line warfarin reversal: 4-Factor PCC; Universal Plasma Donor: Group O; Thawed FP storage: 1–6°C for 42 days.",
        "First-line warfarin reversal: Platelets; Universal Plasma Donor: Group AB; Thawed FP storage: ≤−18°C for 7 days after thawing.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Three huge Canadian Transfusion Medicine pearls in one question! (1) **Urgent Warfarin Reversal (2026 Canada)**: **4-Factor PCC** (Factors II, VII, IX, X + Protein C/S) plus IV Vitamin K immediately reverses warfarin in small volume without thawing delay, ABO matching, TACO volume overload, or TRALI risk! (2) **Universal Plasma Donor = Group AB** (lacks both anti-A and anti-B — exact reverse of Group O universal RBCs!). (3) **Frozen Plasma (FP)** stores frozen at ≤−18°C for 1 year, thaws at 30–37°C (dry-port overwrap), and stores at **1–6°C for 24 hours** (or **5 days** relabeled as Thawed Plasma)!",
      distractorNotes: [
        "Option B gets all three wrong: Cryoprecipitate lacks Vitamin K-dependent Factors II/VII/IX/X, Group O plasma contains potent anti-A/anti-B, and 20–24°C for 4h is Cryo storage, not FP!",
        "Option C wrongly names Group O as universal plasma donor and gives the 42-day SAGM RBC shelf life instead of thawed FP (24h / 5d)!",
        "Option D confuses platelet therapy with coagulation factor reversal and recommends refreezing thawed plasma (prohibited!).",
      ],
      sourceCitation:
        "Canadian Blood Services / NAC Guidelines on 4-Factor PCC & Frozen Plasma (2025–2026); CSA Z902; Harmening 6th Ed. Ch. 13; CAMLPR DACUM PT-30, QA-8.",
    },
    {
      id: "tm7-q14",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "QA",
      dacumCode: "QA-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Thawed Cryoprecipitate MUST be held at 20–24°C (4–6h) and NEVER refrigerated; in 2026 Canada, lyophilized pathogen-inactivated Fibrinogen Concentrate increasingly replaces Cryoprecipitate for hypofibrinogenemia.",
      stem: "A trauma patient in Massive Transfusion Protocol develops severe hypofibrinogenemia (fibrinogen 0.8 g/L; target >1.5–2.0 g/L). The blood bank thaws a pool of Cryoprecipitate at 37°C (or prepares 2026 Canadian Fibrinogen Concentrate if stocked). Which combination accurately states Cryoprecipitate's key clotting factors, per-unit QC minimums, and MANDATORY post-thaw storage conditions?",
      options: [
        "Contains Factors II, VII, IX, and X; QC ≥100 IU Factor IX/unit; store thawed Cryo at 1–6°C for 24 hours.",
        "Contains Fibrinogen (QC ≥150 mg/unit), Factor VIII (QC ≥80 IU/unit), vWF, and Factor XIII; store thawed pooled Cryo strictly at ROOM TEMPERATURE (20–24°C) for up to 4 hours (6h single closed) — NEVER refrigerate at 1–6°C!",
        "Contains Albumin and IgG only; QC pH ≥6.2; store thawed Cryo at 1–6°C for 5 days.",
        "Contains Fibrinogen (QC ≥50 mg/unit) and Factor V (QC ≥80 IU/unit); store thawed Cryo on ice (0°C) for 12 hours.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Remember the Countertop Glue Pot mantra **'F-8-vWF-13'**! Cryoprecipitate is harvested by slow-thawing Frozen Plasma at 1–6°C so cold-insoluble proteins precipitate: **Fibrinogen (QC ≥150 mg/unit)**, **Factor VIII (QC ≥80 IU/unit)**, **von Willebrand Factor (vWF)**, **Factor XIII**, and fibronectin! After thawing at 30–37°C, you MUST keep Cryoprecipitate at **20–24°C room temperature** (4 hours pooled/open, 6 hours single closed) — putting thawed Cryo into a 1–6°C refrigerator re-precipitates Fibrinogen & Factor VIII right back out of solution! And note the 2026 Canadian shift toward rapid, standardized **Fibrinogen Concentrate**!",
      distractorNotes: [
        "Option A describes 4-Factor PCC / Frozen Plasma factors (II, VII, IX, X) and falls straight into the 1–6°C Cryo refrigeration trap!",
        "Option C describes plasma derivatives/platelet pH QC and 5-day Thawed Plasma storage, completely wrong for Cryoprecipitate.",
        "Option D understates Fibrinogen QC (150 mg, not 50 mg), mislists labile Factor V instead of Factor VIII, and recommends icing thawed Cryo (which precipitates it immediately!).",
      ],
      sourceCitation:
        "CSA Z902: Blood and Blood Components (Cryoprecipitate QC & Storage); CBS Clinical Guide to Transfusion & Fibrinogen Concentrate (2026); Harmening 6th Ed. Ch. 13; CAMLPR DACUM QA-5, QA-8.",
    },
    {
      id: "tm7-q15",
      discipline: "transfusion",
      moduleId: "tm-7",
      dacumDomain: "ER",
      dacumCode: "ER-2",
      difficulty: "case",
      stem: "An MLT unpacks a Canadian Blood Services (CBS) shipment of SAGM RBCs (DACUM PT-30 / QA-8). The shipping box temperature monitor confirms 7°C on arrival. While visually inspecting the 12 units before ABO/Rh segment confirmation and FIFO placement, the MLT notices Unit #9 has a DARK PURPLE-BLACK color with small fibrin clots inside the bag, while the remaining 11 units look bright, clear, and intact. What is the correct cold-chain interpretation and immediate bench action?",
      options: [
        "Reject the entire 12-unit shipment because 7°C exceeded the 1–6°C RBC shipping temperature limit.",
        "Accept all 12 units including Unit #9 because dark purple-black RBCs simply indicate normal low oxygen saturation and will brighten once warmed.",
        "Accept the 11 normal units (7°C is VALID within the 1–10°C RBC shipping range!), immediately QUARANTINE dark purple-black Unit #9 (suspected psychrophilic bacterial contamination such as Yersinia enterocolitica or hemolysis/clotting), notify CBS/supervisor, and file a QA non-conformance!",
        "Filter Unit #9 through a 170–260 µm standard blood administration set to remove the small clots and place it at the front of FIFO inventory.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Pure CAMLPR operational excellence combining OCR Transfusion 100 Q50 + DACUM PT-30 & QA-8! First, RBC **storage** is 1–6°C, whereas RBC **shipping/transport** is **1–10°C** — so 7°C on arrival is 100% VALID for the 11 intact units! Second, visual inspection of EVERY unit upon receipt is mandatory: a **dark purple-black** RBC bag with clots is the textbook red flag for cold-growing (**psychrophilic**) bacterial contamination (classically *Yersinia enterocolitica*, *Serratia*, or *Pseudomonas*) or severe hemolysis/clotting! Immediately **quarantine** Unit #9, do NOT transfuse or filter it, notify CBS and your supervisor, and document the QA non-conformance!",
      distractorNotes: [
        "Option A falls straight into the OCR Q50 trap: 1–6°C is fridge storage, while **1–10°C** is the validated RBC shipping/transport range (7°C is valid!).",
        "Option B risks fatal septic transfusion shock: dark purple-black RBC discoloration with clots is a classic bacterial contamination / hemolysis alarm, never harmless!",
        "Option D is catastrophic: a blood filter cannot remove Gram-negative endotoxin or bacteria from a contaminated RBC unit!",
      ],
      sourceCitation:
        "OCR-Verified Transfusion 100 Recall Q50 (RBC Shipping 1–10°C); CSA Z902 Visual Inspection & Receiving QC; CAMLPR Transfusion DACUM PT-30, ER-2, QA-3, QA-8, SF-3.",
    },
  ],
  sources: [
    "CAMLPR Transfusion Medicine DACUM Competency Profile (Feb 2025): PT-2, PT-29, PT-30, PT-40, ER-1, ER-2, QA-3, QA-4, QA-5, QA-8, QA-9, SF-3, SF-6, SF-14",
    "Canadian Blood Services (CBS) Clinical Guide to Transfusion, Donor Eligibility (Gender-Neutral Screening & Dec 2023 vCJD Lift), INTERCEPT 7-Day PR Platelets, Fibrinogen Concentrate & 4-Factor PCC Guidelines (2023–2026)",
    "CSA Z902: Blood and Blood Components & CSTM Standards (Irradiated RBC 14d Post-Irr / 28d Collection Cap, Cold Chain 1–6°C / 1–10°C, 30-Min Return, Cryo 20–24°C)",
    "Harmening D.M., Modern Blood Banking & Transfusion Practices, 6th Ed. (2012) — Chapters 1, 11, 13 & 16 (Preservation, Storage Lesion, Donor Screening, Components & TA-GVHD)",
    "Elsevier Quick Review Cards (QRC) Immunohematology Ch. 6 & OCR-Verified CSMLS Transfusion 100 Exam Recalls (Q24, Q50)",
  ],
};
