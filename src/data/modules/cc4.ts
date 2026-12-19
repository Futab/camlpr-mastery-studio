import type { StudyModule } from "@/types/portal";

export const CC4_MODULE: StudyModule = {
  id: "cc-4",
  code: "CC-4",
  discipline: "chemistry",
  order: 4,
  title: "Electrolytes, Acid-Base Balance, Blood Gases & Anion/Osmolal Gap",
  subtitle:
    "Na+, K+, Cl−, and HCO3− homeostasis, the 20:1 Henderson-Hasselbalch seesaw, ROME ABG step-by-step compensation, MUDPILES high anion gap acidosis, SI osmolal gap toxic alcohols, and ABG syringe pitfalls.",
  status: "ready",
  releasePhase: 3,
  estimatedMinutes: 95,
  dacumDomains: ["EI", "PT", "RC"],
  dacumSummary:
    "Covers CAMLPR Clinical Chemistry DACUM Evaluation and Interpretation (EI-1, EI-4, EI-5), Preparation and Testing (PT-1, PT-4, PT-7, PT-9), and Reporting and Communication (RC-1, RC-2, RC-3, RC-5): Na+, K+, Cl−, and HCO3− homeostasis, ADH/aldosterone water balance, pseudohyponatremia vs. SIADH, pseudohyperkalemia vs. true critical K+, Henderson-Hasselbalch 20:1 ratio, ROME ABG interpretation and compensation rules, MUDPILES high anion gap vs. HARDUPS normal anion gap metabolic acidosis with albumin correction, Canadian SI calculated osmolality and osmolal gap, oxyhemoglobin dissociation curve shifts and CO-oximetry, and ABG pre-analytical quality traps with critical value read-back.",
  audioUrl: "/audio/cc-4.mp3",
  audioDurationSec: 1410,
  podcastChapters: [
    {
      index: 0,
      title: "Two Bank Accounts: Na+, K+, Cl−, HCO3− & Pseudohyperkalemia",
      startSec: 0,
      analogyId: "cc4-a3",
      treeId: "cc4-tree-2",
      summary:
        "Extracellular sodium as water boss vs. intracellular potassium as heart rhythm boss, transcellular K+ shifts (acidosis vs. insulin/alkalosis), pseudohyponatremia vs. SIADH, chloride shift, and pseudohyperkalemia bench traps.",
    },
    {
      index: 1,
      title: "The 20:1 Playground Seesaw: Henderson-Hasselbalch & ROME",
      startSec: 260,
      analogyId: "cc4-a1",
      treeId: "cc4-tree-1",
      summary:
        "Bicarbonate (slow kidneys) vs. pCO2 (fast lungs) in the 20:1 ratio, Total CO2, ROME mnemonic, and uncompensated vs. partially vs. fully compensated ABGs without over-compensation.",
    },
    {
      index: 2,
      title: "Balanced Budget Ledger & Missing Suitcase: Anion & SI Osmolal Gaps",
      startSec: 560,
      analogyId: "cc4-a2",
      treeId: "cc4-tree-1",
      summary:
        "Anion Gap math (Na − [Cl + HCO3]), hypoalbuminemia correction, High AG MUDPILES vs. Normal AG hyperchloremic diarrhea/RTA, Canadian SI Calculated Osmolality (2Na + Glucose + Urea), and freezing-point detection of toxic alcohols.",
    },
    {
      index: 3,
      title: "Sealed Soda Bottle & Oxygen Taxi: ABG Traps & Dissociation Curve",
      startSec: 860,
      analogyId: "cc4-a3",
      treeId: "cc4-tree-2",
      summary:
        "Air bubbles, room-temp glycolysis delay, dry balanced lithium-heparin syringes and the 30-minute plastic room-temp rule, pH phosphate buffers, CADET right/left O2 shifts, and CO-oximetry vs. pulse oximetry.",
    },
    {
      index: 4,
      title: "Oral Rapid-Fire Drill: 5 ABG, Anion Gap & Osmolal Gap Sprints",
      startSec: 1140,
      analogyId: "cc4-a1",
      treeId: "cc4-tree-1",
      summary:
        "Sam sprints through five rapid-fire CAMLPR bench cases testing fully compensated COPD ABG, albumin-corrected anion gap, Canadian SI osmolal gap math, ABG syringe traps, and critical K+ read-back.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: Two Bank Accounts: Na+, K+, Cl-, HCO3- & Pseudohyperkalemia (Turns 1-12) ===
    {
      id: "cc4-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to Clinical Chemistry Module Four! Today we conquer one of the highest-yield pillars on the CAMLPR exam: Electrolytes, Acid-Base Balance, Arterial Blood Gases, and the Anion and Osmolal Gaps.",
    },
    {
      id: "cc4-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I have been waiting for this one, Maya! Blood gases, compensation rules, and electrolyte criticals used to make my head spin. Where do we build our intuition?",
    },
    {
      id: "cc4-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "We open Two Bank Accounts inside the body! Picture every cell membrane as a vault wall. Outside the cells in extracellular plasma sits the checking account, and its undisputed boss is SODIUM, normally one hundred thirty five to one hundred forty five millimoles per liter. Sodium carries about ninety percent of extracellular positive charge, making it the master WATER BOSS: wherever sodium moves, water follows by osmosis!",
    },
    {
      id: "cc4-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Sodium outside equals the water boss! So sodium abnormalities usually reflect water regulation by A D H and aldosterone?",
    },
    {
      id: "cc4-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Exactly! Antidiuretic hormone, or A D H, controls pure water reabsorption in renal collecting ducts, while aldosterone from the renin-angiotensin-aldosterone system conserves sodium and excretes potassium in the distal nephron. Excess A D H in S I A D H traps free water, creating true hypotonic hyponatremia with low serum osmolality, inappropriately concentrated urine, and elevated urine sodium. Diabetes Insipidus does the exact opposite: losing A D H action dumps huge volumes of dilute urine and drives hypernatremia with high serum osmolality!",
    },
    {
      id: "cc4-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And before panicking over low sodium on the core analyzer, we check for Module Three's indirect I S E trap: pseudohyponatremia!",
    },
    {
      id: "cc4-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on! Severe lipemia or myeloma paraprotein displaces serum water, making an indirect I S E read a fake low sodium while measured osmolality stays normal! Confirm true sodium on a direct I S E, like your blood gas analyzer. Remember severe hyperglycemia also pulls water out of cells, causing dilutional hyponatremia with HIGH osmolality. Critical sodium limits sit below one hundred twenty or above one hundred sixty millimoles per liter!",
    },
    {
      id: "cc4-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Sodium is the outdoor water boss. Now open the indoor vault: potassium, the heart rhythm boss!",
    },
    {
      id: "cc4-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Yes! Roughly ninety eight percent of total body potassium sits locked INSIDE our cells around one hundred fifty millimoles per liter, leaving only a razor-thin three point five to five point zero millimoles per liter in extracellular plasma. Because that steep thirty-to-one gradient governs cardiac membrane excitability, critical potassium sits below two point eight or above six point zero millimoles per liter. Even a tiny leak out of the indoor vault can trigger peaked T waves and lethal cardiac arrhythmias!",
    },
    {
      id: "cc4-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "That explains transcellular shifts! Acidosis kicks potassium out of cells, while alkalosis and insulin push potassium back inside?",
    },
    {
      id: "cc4-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Gold star! In acidosis, excess hydrogen ions enter cells and displace potassium out into plasma, raising serum potassium. Alkalosis, intravenous insulin with glucose, and beta-two agonists drive potassium back inside cells via the sodium-potassium pump. Now memorize the five bench traps for PSEUDOHYPERKALEMIA: in vitro hemolysis bursting red cells; potassium E D T A contamination where calcium plunges near zero; fist pumping with a tight tourniquet; chilling unspun whole blood which stalls the sodium-potassium pump; and severe thrombocytosis over one thousand times ten to the nine per liter or extreme leukocytosis where clotting platelets or fragile blasts dump potassium!",
    },
    {
      id: "cc4-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "So if a clear serum tube reads high potassium in an asymptomatic patient with sky-high platelets and a normal E C G, I hold that spurious number and confirm on unclotted lithium-heparin plasma, and never shoot fragile leukemic blood through a pneumatic tube! Now where does chloride fit inside our bank account?",
    },
    // === CHAPTER 1: The 20:1 Playground Seesaw: Henderson-Hasselbalch & ROME (Turns 13-24) ===
    {
      id: "cc4-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Chloride, normally ninety eight to one hundred seven millimoles per liter, is the loyal dance partner preserving electrical neutrality! It shadows sodium except when bicarbonate shifts: in red cells, as bicarbonate exits into plasma, chloride enters in the Chloride Shift, or Hamburger phenomenon. Chloride climbs during bicarbonate-losing diarrhea and drops during gastric acid vomiting. Bonus recall: sweat chloride sixty millimoles per liter or higher diagnoses cystic fibrosis!",
    },
    {
      id: "cc4-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Chloride mirrors bicarbonate on the dance floor! Now take us to the playground seesaw for acid-base balance and Henderson-Hasselbalch!",
    },
    {
      id: "cc4-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture arterial blood p H balanced dead level on a seesaw at seven point four zero, with a tight normal range of seven point three five to seven point four five, and criticals below seven point two zero or above seven point six zero. On the left seat sit the KIDNEYS holding alkaline bicarbonate, normally twenty two to twenty six millimoles per liter on a blood gas. On the right seat sit the LUNGS holding acidic carbon dioxide gas, measured as p C O two, normally thirty five to forty five millimeters of mercury.",
    },
    {
      id: "cc4-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Kidneys control bicarbonate, lungs control p C O two! Show me where the famous twenty-to-one ratio comes from!",
    },
    {
      id: "cc4-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Henderson-Hasselbalch says: p H equals six point one plus log of bicarbonate divided by zero point zero three times p C O two. Plug in healthy averages! Bicarbonate is twenty four, and zero point zero three times forty equals one point two millimoles per liter of dissolved carbonic acid. Twenty four divided by one point two equals TWENTY TO ONE! Since log twenty is one point three zero, six point one plus one point three zero equals seven point four zero! Also note a classic recall: venous Total C O two, normally twenty two to twenty nine millimoles per liter, is the sum of bicarbonate plus carbonic acid, about ninety to ninety five percent bicarbonate!",
    },
    {
      id: "cc4-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Twenty four over one point two equals twenty to one! And how fast do the lungs react compared to the kidneys?",
    },
    {
      id: "cc4-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "The LUNGS are sprinters, adjusting p C O two in seconds to minutes by breathing faster or slower. The KIDNEYS are marathon runners, adjusting bicarbonate slowly over hours to days. That speed difference explains acute versus chronic compensation! Ready for our four-letter compass, R O M E?",
    },
    {
      id: "cc4-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "R O M E: Respiratory Opposite, Metabolic Equal! Walk me through all four corners so I never second-guess an arrow!",
    },
    {
      id: "cc4-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Respiratory Opposite means p H and p C O two move OPPOSITE ways. Low p H below seven point three five plus high p C O two above forty five equals Respiratory Acidosis from hypoventilation, opioids, or C O P D. High p H above seven point four five plus low p C O two below thirty five equals Respiratory Alkalosis from hyperventilation, anxiety, pulmonary embolism, or high altitude.",
    },
    {
      id: "cc4-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And Metabolic Equal means p H and bicarbonate move the SAME way! Low p H plus low bicarbonate below twenty two is Metabolic Acidosis; high p H plus high bicarbonate above twenty six is Metabolic Alkalosis from vomiting, nasogastric suction, or diuretics!",
    },
    {
      id: "cc4-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Spot on! Base Excess, normally minus two to plus two millimoles per liter, also confirms metabolic shifts: strongly negative means metabolic acidosis, strongly positive means metabolic alkalosis. Now score COMPENSATION in three steps! Step One: inspect p H. Step Two: apply R O M E to find the primary driver. Step Three: check the OPPOSITE organ! If p H is abnormal and the opposite organ is STILL normal, it is UNCOMPENSATED. If p H is STILL abnormal, AND the opposite organ shifted in the same direction to rescue twenty-to-one, it is PARTIALLY COMPENSATED!",
    },
    {
      id: "cc4-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "What if p H returns INSIDE normal seven point three five to seven point four five while BOTH p C O two and bicarbonate remain abnormal? How do we break the tie?",
    },
    // === CHAPTER 2: Balanced Budget Ledger & Missing Suitcase: Anion & SI Osmolal Gaps (Turns 25-36) ===
    {
      id: "cc4-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "That is FULLY COMPENSATED, and remember the golden law: THE BODY NEVER OVER-COMPENSATES! Draw a midline at seven point four zero. With p H seven point three seven, p C O two sixty, and bicarbonate thirty four, p H sits on the ACIDOTIC side of seven point four zero! That proves chronic Respiratory Acidosis was primary, and renal bicarbonate rescued p H without ever crossing seven point four zero. Conversely, if p C O two and bicarbonate push p H the SAME wrong way, like high p C O two AND low bicarbonate together, that is a dangerous MIXED disorder!",
    },
    {
      id: "cc4-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Never over-compensates, and seven point four zero breaks the tie! Now hit Step Four for primary Metabolic Acidosis: the Balanced Budget Ledger!",
    },
    {
      id: "cc4-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Step Four is calculating the ANION GAP! Plasma runs a strictly Balanced Budget Ledger where total positive cations MUST equal total negative anions. On a routine chemistry panel, we measure our main positive income, sodium, and our two big visible negative bills, chloride and bicarbonate. Subtract visible bills from income: Anion Gap equals Sodium minus the sum of Chloride plus Bicarbonate, with a normal Canadian reference range of eight to sixteen millimoles per liter, or ten to fourteen on newer ion-selective electrodes!",
    },
    {
      id: "cc4-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "If charges truly balance, what unmeasured anions normally occupy that eight to sixteen millimoles per liter gap?",
    },
    {
      id: "cc4-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Negatively charged plasma ALBUMIN fills most of that gap! That creates a classic I C U exam trap: HYPOALBUMINEMIA hides a high anion gap! For every TEN grams per liter drop in albumin below forty grams per liter, ADD TWO POINT FIVE millimoles per liter to the observed anion gap! If a cirrhosis patient has albumin twenty and an observed gap of fourteen, add five to get nineteen, unmasking a hidden High Anion Gap Acidosis!",
    },
    {
      id: "cc4-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Add two point five per ten grams per liter drop in albumin below forty! Now split High Anion Gap versus Normal Anion Gap metabolic acidosis!",
    },
    {
      id: "cc4-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Unmeasured organic acids consume bicarbonate WITHOUT raising chloride, blowing the gap past sixteen! Memorize MUDPILES for High Anion Gap Acidosis: M for Methanol, U for Uremia, D for Diabetic or alcoholic ketoacidosis, P for Propylene glycol or paraldehyde, I for Isoniazid or iron, L for Lactic acidosis in shock or sepsis, E for Ethylene glycol antifreeze producing urine calcium oxalate crystals, and S for Salicylates like aspirin, which famously causes mixed respiratory alkalosis plus high anion gap acidosis!",
    },
    {
      id: "cc4-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "MUDPILES equals High Anion Gap! Then what causes a NORMAL Anion Gap Metabolic Acidosis?",
    },
    {
      id: "cc4-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Direct loss of bicarbonate without adding an unmeasured organic acid! The two superstar causes are profuse watery DIARRHEA and Renal Tubular Acidosis, or R T A, summarized in the mnemonic HARDUPS alongside hyperalimentation, acetazolamide, and massive isotonic saline infusion. Kidneys retain chloride one-for-one for every bicarbonate lost so plasma stays electrically neutral: chloride climbs right as bicarbonate drops, leaving the Anion Gap completely normal at eight to sixteen! That is why we call it Hyperchloremic Metabolic Acidosis, often paired with low potassium in diarrhea or Type One and Type Two R T A!",
    },
    {
      id: "cc4-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "High gap equals MUDPILES; normal gap equals hyperchloremic diarrhea and R T A! Now walk us to the airport baggage scale for the Canadian S I Osmolal Gap!",
    },
    {
      id: "cc4-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Here is the Missing Suitcase Weight analogy, and our first major 2026 Canada Update! A Freezing-Point Depression Osmometer is an airport baggage scale weighing ALL dissolved particles in plasma, normally two hundred seventy five to two hundred ninety five millimoles per kilogram. Forget messy U S textbook divisors like dividing glucose by eighteen or B U N by two point eight! In Canadian S I units, sodium, glucose, and urea are already in millimoles per liter, so Calculated Osmolality has ZERO division factors: TWO times Sodium, plus Glucose, plus Urea!",
    },
    {
      id: "cc4-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Two times sodium, plus glucose, plus urea, zero division factors! And if the measured freezing-point weight beats our calculated weight by more than ten millimoles per kilogram, there is smuggled toxic alcohol inside!",
    },
    // === CHAPTER 3: Sealed Soda Bottle & Oxygen Taxi: ABG Traps & Dissociation Curve (Turns 37-48) ===
    {
      id: "cc4-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Exactly! Osmolal Gap equals Measured minus Calculated Osmolality, normally ten millimoles per kilogram or less. Above ten screams unmeasured ethanol, methanol, ethylene glycol, or isopropanol! Two key exam pearls: first, you MUST use FREEZING-POINT DEPRESSION osmometry, never vapor-pressure, because volatile alcohols evaporate inside vapor-pressure chambers and go undetected! Second, methanol and ethylene glycol cause BOTH a high osmolal gap AND high anion gap acidosis, whereas isopropanol causes a high osmolal gap with acetone ketosis but NO high anion gap acidosis!",
    },
    {
      id: "cc4-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Freezing-point catches volatile alcohols; vapor-pressure misses them! Now take us to the blood gas bench for the Sealed Soda Bottle pre-analytical traps!",
    },
    {
      id: "cc4-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "An arterial blood gas syringe is a pressurized fizzy soda bottle! Trap One is AIR BUBBLES, like cracking the cap open. Room air has p O two near one hundred fifty millimeters of mercury and nearly zero carbon dioxide. Bubbles let carbon dioxide escape, causing FALSE LOW p C O two and FALSE HIGH p H, while oxygen enters, causing FALSE HIGH p O two in most patients! Always expel bubbles immediately and reject frothy syringes!",
    },
    {
      id: "cc4-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Air bubbles give false low p C O two, false high p H, and false high p O two! What happens in Trap Two when a sealed syringe sits warm too long?",
    },
    {
      id: "cc4-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Living white blood cells inside the closed bottle keep metabolizing glucose via glycolysis! After thirty minutes at room temperature, or worse two hours on a ward counter, leukocytes consume oxygen and produce carbon dioxide and lactic acid: p O two DROPS, p C O two RISES, and p H DROPS! In leukemia with massive white counts over one hundred times ten to the nine per liter, rapid oxygen drop is called leukocyte larceny!",
    },
    {
      id: "cc4-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Wait, Maya! What about that classic Canadian recall: a plastic A B G syringe arrives ten minutes after collection at room temperature, NOT on ice? Reject or run?",
    },
    {
      id: "cc4-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "ANALYZE IT IMMEDIATELY! Flag this as our second big 2026 Canada Update under C L S I C forty six A two! Older books used glass syringes flushed with liquid sodium heparin, where excess liquid heparin diluted p C O two and bicarbonate downward and chelated calcium, and told everyone to ice everything. Modern Canadian hospitals use pre-filled DRY ELECTROLYTE-BALANCED LITHIUM-HEPARIN PLASTIC syringes! Plastic syringes analyzed within ten to thirty minutes MUST stay at room temperature, NOT in ice slush, because cold plastic becomes more permeable to oxygen and falsely raises p O two! Reserve ice strictly for delays over thirty minutes, glass syringes, or extreme leukocytosis!",
    },
    {
      id: "cc4-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Dry balanced lithium-heparin plastic syringes run within thirty minutes stay at room temperature! Quick check on blood gas electrodes, calibration buffers, and patient fever!",
    },
    {
      id: "cc4-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Tie straight to our Canadian recalls: the Sanz glass p H electrode calibrates with primary standard PHOSPHATE buffers at p H six point eight four and seven point three eight; Severinghaus measures p C O two potentiometrically; Clark measures p O two amperometrically. Analyzers heat blood to thirty seven degrees Celsius, so high fever lowers gas solubility, making real in vivo p O two and p C O two higher and p H lower than measured at thirty seven. Reject clotted syringes, watch for accidental dark venous blood, and under CAMLPR E I five compare current blood gases against prior results and therapy before releasing!",
    },
    {
      id: "cc4-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Phosphate buffers six point eight and seven point four, dry plastic syringes, and E I five trending! Finish Chapter Three with the Oxygen Delivery Taxi and oxyhemoglobin shifts!",
    },
    {
      id: "cc4-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Hemoglobin is a four-seat oxygen taxi, and P fifty around twenty seven millimeters of mercury is the oxygen pressure filling half the seats. Lock in CADET, face RIGHT! Five conditions shift the curve RIGHT, lowering affinity and raising P fifty so hemoglobin RELEASES oxygen generously to working tissues: elevated C for Carbon dioxide, A for Acid or low p H known as the Bohr effect, D for two three D P G, E for Exercise, and T for elevated Temperature!",
    },
    {
      id: "cc4-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "CADET, face Right equals Release! So a LEFT shift LOCKS oxygen tightly: low carbon dioxide, alkalosis, cold, low two three D P G in banked stored blood, fetal hemoglobin H b F, carboxyhemoglobin, and methemoglobin! Why does carbon monoxide fool bedside pulse oximeters?",
    },
    // === CHAPTER 4: Oral Rapid-Fire Drill: 5 ABG, Anion Gap & Osmolal Gap Sprints (Turns 49-60) ===
    {
      id: "cc4-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Because two-wavelength finger pulse oximeters mistake bright-red carboxyhemoglobin for oxyhemoglobin, showing a falsely reassuring ninety nine percent while the patient suffocates, and chocolate-brown methemoglobinemia makes pulse oximeters plateau near eighty five percent regardless of true oxygen! Only a multi-wavelength CO-oximeter inside the blood gas analyzer, scanning absorbance across four hundred eighty to six hundred forty nanometers, directly differentiates oxyhemoglobin, deoxyhemoglobin, carboxyhemoglobin, and methemoglobin! Now let us lock every rule into muscle memory with our five-question oral rapid-fire drill, Sam!",
    },
    {
      id: "cc4-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Born ready, Maya! Five Canadian bench cases, no backtracking, start the clock!",
    },
    {
      id: "cc4-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Question One, A B G sprint! A chronic C O P D patient has p H seven point three seven, p C O two fifty eight millimeters of mercury, and bicarbonate thirty three millimoles per liter. Classify this completely!",
    },
    {
      id: "cc4-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "p H seven point three seven sits inside normal range while both p C O two and bicarbonate are high, so it is FULLY COMPENSATED! Draw the midline at seven point four zero: seven point three seven leans acidotic, and the body never over-compensates, so high p C O two wins: Fully Compensated Respiratory Acidosis!",
    },
    {
      id: "cc4-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Bullseye! Question Two, Anion Gap plus Albumin trap! Sodium is one hundred thirty six, chloride one hundred four, bicarbonate eighteen millimoles per liter, and albumin twenty grams per liter. Give me both uncorrected and albumin-corrected Anion Gap!",
    },
    {
      id: "cc4-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Uncorrected gap is one hundred thirty six minus one hundred twenty two, equaling fourteen millimoles per liter, which looks fake normal! Albumin dropped twenty grams per liter below forty, so add two times two point five, which is five: fourteen plus five equals NINETEEN millimoles per liter, unmasking High Anion Gap Metabolic Acidosis!",
    },
    {
      id: "cc4-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question Three, Canadian S I Osmolal Gap! Sodium is one hundred forty, glucose five, urea five millimoles per liter, and measured freezing-point osmolality is three hundred eighteen millimoles per kilogram. Calculate the gap, name the suspect, and explain why freezing-point matters!",
    },
    {
      id: "cc4-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Zero division factors in Canadian S I! Calculated Osmolality equals two times one hundred forty, which is two hundred eighty, plus five glucose, plus five urea, equaling two hundred ninety millimoles per kilogram! Subtract from measured: three hundred eighteen minus two hundred ninety equals an Osmolal Gap of TWENTY EIGHT millimoles per kilogram, way over the ten limit! That screams toxic alcohol ingestion like methanol or ethylene glycol, and freezing-point depression osmometry is mandatory because vapor-pressure osmometers evaporate volatile alcohols and miss them completely!",
    },
    {
      id: "cc4-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Question Four, A B G syringe triage! Plastic dry lithium-heparin Syringe One arrived twelve minutes post-draw at room temperature with zero bubbles; Syringe Two arrived on ice with a big frothy air bubble. Action for each?",
    },
    {
      id: "cc4-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Analyze Syringe One immediately: dry plastic syringes run within thirty minutes stay at room temperature, not on ice! Reject Syringe Two and recollect: air bubbles drive false low p C O two, false high p H, and false high p O two, opposite to prolonged room-temp glycolysis which drops p O two, raises p C O two, and drops p H!",
    },
    {
      id: "cc4-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Final buzzer beater, Question Five! Clear serum potassium reads critical six point eight millimoles per liter with normal calcium, yet C B C shows platelets at one thousand three hundred fifty times ten to the nine per liter in an asymptomatic outpatient. Next step, and what if plasma truly confirms six point eight?",
    },
    {
      id: "cc4-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Classic thrombocytosis pseudohyperkalemia from platelet clot release! I hold that spurious serum value and request an unclotted lithium-heparin plasma tube or whole-blood blood gas direct I S E to measure true in vivo potassium. Whenever verified plasma truly confirms a critical potassium of six point eight millimoles per liter, or a critical arterial p H below seven point two zero, I immediately telephone the ordering physician with full closed-loop read-back of patient identifiers, analyte, and exact Canadian S I value, documenting recipient name, date, and time in the L I S! From two bank accounts and the twenty-to-one seesaw to MUDPILES, Canadian S I osmolal gaps, and CADET oxygen shifts, Module Four is completely locked in. Bring on the interactive decision trees and mastery quiz!",
    },
  ],
  analogies: [
    {
      id: "cc4-a1",
      title: "Acid-Base Homeostasis, Henderson-Hasselbalch 20:1 Ratio & ROME Compensation",
      metaphorTitle: "The 20-to-1 Playground Seesaw (Slow Kidneys vs. Fast Lungs)",
      everydayParallel:
        "Picture arterial blood pH balanced like a playground seesaw at 7.40 (normal 7.35–7.45). On the left seat sit the steady, marathon-running Kidneys holding 24 units of alkaline Bicarbonate (HCO₃⁻); on the right seat sit the sprinter Lungs holding 1.2 units of acidic dissolved CO₂ (0.03 × pCO₂). Whenever the ratio holds at 20:1, the seesaw stays dead level! If one team drops or gains weight, the opposite team shifts in the SAME direction to pull the seesaw back near level — yet physiological compensation NEVER pushes past the 7.40 midpoint to over-compensate!",
      labReality:
        "Henderson-Hasselbalch: pH = 6.1 + log([HCO₃⁻] ÷ [0.03 × pCO₂]). At normal HCO₃⁻ (24 mmol/L) and pCO₂ (40 mmHg → 0.03 × 40 = 1.2), 24 ÷ 1.2 = 20:1, and 6.1 + log(20) = 6.1 + 1.30 = 7.40. Routine chemistry 'Total CO₂' (22–29 mmol/L) equals HCO₃⁻ (~90–95%) + H₂CO₃/dissolved CO₂. Apply R.O.M.E. (Respiratory Opposite: ↓pH+↑pCO₂ = Resp Acidosis, ↑pH+↓pCO₂ = Resp Alkalosis; Metabolic Equal: ↓pH+↓HCO₃⁻ = Met Acidosis, ↑pH+↑HCO₃⁻ = Met Alkalosis). Score compensation: Uncompensated (pH abnormal, opposite normal), Partially Compensated (pH abnormal, opposite moved), Fully Compensated (pH back in 7.35–7.45, both abnormal; side of 7.40 identifies primary disorder!).",
      svgType: "abg-seesaw-gap",
      keyTakeaways: [
        "20:1 Ratio = pH 7.40 (HCO₃⁻ 22–26 mmol/L [Kidneys: hours–days] ÷ 0.03 × pCO₂ 35–45 mmHg [Lungs: seconds–minutes]).",
        "R.O.M.E.: Respiratory Opposite (pH & pCO₂ move opposite ways) · Metabolic Equal (pH & HCO₃⁻ move the same way).",
        "Compensation NEVER over-compensates! When pH returns into 7.35–7.45 with both pCO₂ and HCO₃⁻ abnormal, <7.40 = primary acidosis, >7.40 = primary alkalosis.",
        "Base Excess (ref −2 to +2 mmol/L): strongly negative confirms metabolic acidosis (base deficit); strongly positive confirms metabolic alkalosis.",
      ],
      canadaUpdate2026: {
        title: "Critical Blood Gas & Electrolyte Read-Back + EI-5 Clinical Trend Verification",
        legacyNote:
          "Older study guides treated ABG interpretation as an isolated math exercise without reviewing prior patient trends, ventilation therapy, or formal read-back documentation.",
        modernRule:
          "Under CAMLPR EI-5 and RC-3 (2025/2026), MLTs must correlate current blood gases against previous results and respiratory therapy before verifying, and execute immediate critical telephone notification with mandatory read-back (2 unique IDs, analyte, exact value, recipient name, date/time in LIS) for critical pH (<7.20 or >7.60), pCO₂ (<20 or >65 mmHg), pO₂ (<55 mmHg), K⁺ (<2.8 or >6.0 mmol/L), and Na⁺ (<120 or >160 mmol/L).",
      },
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 16 (Blood Gases, pH, and Buffer Systems); CAMLPR Chemistry DACUM EI-5 & RC-3 (Feb 2025); Biochemistry CSMLS 100 Recalls #93–94.",
    },
    {
      id: "cc4-a2",
      title: "Anion Gap (MUDPILES vs. HARDUPS), Albumin Correction & Canadian SI Osmolal Gap",
      metaphorTitle: "The Balanced Budget Ledger & Airport Missing Suitcase Weight",
      everydayParallel:
        "Blood must always balance its electrical checkbook (Total Cations = Total Anions). Your electrolyte panel shows positive income (Na⁺) and visible bills (Cl⁻ + HCO₃⁻); the small leftover gap (8–16 mmol/L) is normally paid by negatively charged Albumin. If an unmeasured organic acid crashes the budget (MUDPILES), it eats HCO₃⁻ without raising Cl⁻, blowing the gap wide open! Then place the plasma suitcase on an airport freezing-point baggage scale: if the measured weight exceeds the calculated manifest (2Na + Glucose + Urea) by >10 mmol/kg, smuggled toxic alcohol is hidden inside!",
      labReality:
        "Anion Gap = Na⁺ − (Cl⁻ + HCO₃⁻) [ref 8–16 mmol/L]. Hypoalbuminemia masks high AG: add 2.5 mmol/L to observed AG for every 10 g/L drop in serum albumin below 40 g/L (Corrected AG = AG + 0.25 × [40 − Albumin]). High AG (>16) = MUDPILES (Methanol, Uremia, DKA, Propylene glycol, Isoniazid/Iron, Lactic acidosis, Ethylene glycol, Salicylates). Normal AG (8–16, Hyperchloremic) = direct HCO₃⁻ loss replaced 1:1 by Cl⁻ (Diarrhea, Renal Tubular Acidosis, saline overload — HARDUPS). Canadian SI Calculated Osmolality = 2[Na⁺] + Glucose + Urea (all mmol/L; ref 275–295 mmol/kg). Osmolal Gap = Measured − Calculated (normal ≤10 mmol/kg; >10 = ethanol, methanol, ethylene glycol, isopropanol — MUST use freezing-point depression osmometry!).",
      svgType: "abg-seesaw-gap",
      keyTakeaways: [
        "AG = Na⁺ − (Cl⁻ + HCO₃⁻) [8–16 mmol/L]; Albumin Correction = Observed AG + 2.5 mmol/L per 10 g/L albumin drop below 40 g/L!",
        "High AG = MUDPILES (unmeasured organic acids consume HCO₃⁻); Normal AG = Hyperchloremic (Diarrhea, RTA — Cl⁻ rises as HCO₃⁻ falls).",
        "Canadian SI Calculated Osmolality = 2[Na⁺] + Glucose + Urea (all mmol/L, ZERO division factors!); Osm Gap >10 mmol/kg → Toxic Alcohol!",
        "Freezing-point depression osmometry is MANDATORY to detect volatile alcohols (vapor-pressure osmometers evaporate alcohols and miss them!).",
      ],
      canadaUpdate2026: {
        title: "Canadian SI Calculated Osmolality Formula vs. US Conventional Formula",
        legacyNote:
          "US textbooks (Bishop 9th Ed., Harr, Polansky) teach Calc Osm = 2(Na) + Glucose/18 + BUN/2.8 using mg/dL division factors.",
        modernRule:
          "2026 Canadian CAMLPR strictly uses SI units (mmol/L) with ZERO division factors: Calculated Osmolality (mmol/kg) = 2[Na⁺] + Glucose + Urea (normal 275–295 mmol/kg; Osmolal Gap ≤10 mmol/kg). Never divide Canadian SI glucose or urea by 18 or 2.8!",
      },
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 15 (Electrolytes) & Ch. 16; Canadian SI Laboratory Reference Standards; CAMLPR Chemistry DACUM EI-1 & EI-4 (Feb 2025).",
    },
    {
      id: "cc4-a3",
      title: "Electrolyte Bank Accounts, Pseudohyperkalemia, ABG Pre-Analytical Traps & O2 Curve",
      metaphorTitle: "Intracellular vs. Extracellular Bank Accounts & The Sealed Soda Bottle",
      everydayParallel:
        "Think of Sodium (135–145 mmol/L) as your outdoor extracellular checking account that pulls water everywhere it goes, while Potassium (3.5–5.0 mmol/L) sits locked inside cellular vaults (98% intracellular) guarding heart rhythm — burst even a few cells or platelets and fake K⁺ floods the reading! Meanwhile, an arterial blood gas syringe is a sealed fizzy soda bottle: crack it open with air bubbles and CO₂ escapes (↓pCO₂, ↑pH, ↑pO₂); leave it warm on a counter too long and living white cells ferment the soda (↓pO₂, ↑pCO₂, ↓pH)!",
      labReality:
        "Rule out pseudohyponatremia (lipemia/myeloma on Indirect ISE → normal osmolality; verify on Direct ISE!) vs. true hypotonic SIADH vs. hypertonic hypernatremia/DI. Rule out pseudohyperkalemia (in vitro hemolysis, K₂EDTA contamination with ↓↓Ca²⁺, fist pumping, refrigerated unspun blood, thrombocytosis >1,000 ×10⁹/L → test Li-heparin plasma, extreme leukocytosis). Acidosis shifts K⁺ OUT of cells; alkalosis/insulin shifts K⁺ IN. ABG electrodes: Sanz pH (calibrated with primary phosphate buffers pH 6.84 & 7.38), Severinghaus pCO₂, Clark pO₂, plus multi-wavelength CO-oximeter (480–640 nm) quantifying O₂Hb/HHb/COHb/MetHb. Oxyhemoglobin curve: 'CADET, face Right!' (↑CO₂, ↑Acid/↓pH, ↑2,3-DPG, Exercise, ↑Temp → ↓affinity/↑O₂ release, ↑P50); Left shift (↓CO₂, ↑pH, ↓2,3-DPG, cold, HbF, COHb, MetHb → locks O₂, ↓P50).",
      svgType: "spectrophotometer-ise",
      keyTakeaways: [
        "Pseudohyperkalemia checklist: Hemolysis, K₂EDTA (↓↓Ca²⁺), prolonged tourniquet, chilled unspun blood, thrombocytosis (recheck plasma!), extreme leukocytosis.",
        "Air bubbles in ABG syringe → False ↑pO₂ (toward ~150 mmHg), False ↓pCO₂, False ↑pH; RT delay >30 min → WBC glycolysis ↓pO₂, ↑pCO₂, ↓pH!",
        "CADET, face RIGHT (Release O₂): ↑CO₂, ↑Acid (Bohr), ↑2,3-DPG, Exercise, ↑Temp (↑P50); LEFT locks O₂: alkalosis, cold, banked blood (↓DPG), HbF, COHb, MetHb.",
        "Pulse oximeters are fooled by COHb (reads fake high 98–100%) and MetHb (~85%) — CO-oximetry (480–640 nm) directly measures all Hb fractions!",
      ],
      canadaUpdate2026: {
        title: "Dry Balanced Lithium-Heparin Plastic Syringes & 30-Minute Room-Temp ABG Standard",
        legacyNote:
          "Legacy US/CSMLS notes taught flushing glass syringes with liquid sodium heparin (risking dilutional ↓pCO₂/↓HCO₃⁻ and Ca²⁺ binding) and packing EVERY ABG syringe on ice immediately.",
        modernRule:
          "Under CLSI C46-A2 and 2026 Canadian hospital SOPs, pre-filled dry electrolyte-balanced lithium-heparin plastic syringes prevent dilution and ionized Ca²⁺ chelation. Plastic syringes analyzed within 10–30 minutes MUST remain at room temperature (chilling plastic increases O₂ permeability → false ↑pO₂!); ice slurry is reserved ONLY for delays >30 min, glass syringes, or extreme leukocytosis/thrombocytosis.",
      },
      sourceCitation:
        "CLSI C46-A2 (Blood Gas & pH Analysis); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 15 & 16; Biochemistry CSMLS 100 Recalls #63, #68–70 & #95; CAMLPR DACUM EI-4, EI-5 & PT-9.",
    },
  ],
  decisionTrees: [
    {
      id: "cc4-tree-1",
      title: "4-Step Arterial Blood Gas (ABG) & Compensation Interpretation Tree",
      subtitle:
        "Walk through pH triage, ROME primary identification, uncompensated vs. partial vs. full compensation, and Step 4 Anion Gap + Canadian SI Osmolal Gap workup.",
      dacumCodes: ["EI-1", "EI-4", "EI-5", "RC-1", "RC-3"],
      startNodeId: "step1-ph",
      nodes: {
        "step1-ph": {
          id: "step1-ph",
          prompt:
            "Step 1 (Inspect Blood pH): A pre-analytically verified arterial blood gas arrives on your screen (Reference pH: 7.35–7.45; pCO₂: 35–45 mmHg; HCO₃⁻: 22–26 mmol/L). What is the arterial pH status?",
          analogyHint:
            "20:1 Seesaw Fulcrum: First check if the seesaw is tilted acidotic (<7.35), tilted alkalotic (>7.45), or pulled back inside 7.35–7.45 while BOTH seats (pCO₂ & HCO₃⁻) sit far off normal!",
          options: [
            {
              label:
                "pH < 7.35 (Acidemia — e.g., pH 7.26 or pH 7.22) → Proceed to Step 2 ROME to identify the primary acidotic driver.",
              nextId: "step2-rome",
              isBestPractice: true,
              feedback:
                "Clean Step 1! Acidemia (pH <7.35) means either CO₂ retention (Respiratory) or HCO₃⁻ loss/acid gain (Metabolic).",
            },
            {
              label:
                "pH > 7.45 (Alkalemia — e.g., pH 7.52) → Proceed to Step 2 ROME to identify the primary alkalotic driver.",
              nextId: "step2-rome",
              isBestPractice: true,
              feedback:
                "Clean Step 1! Alkalemia (pH >7.45) means either hyperventilation blowing off CO₂ (Respiratory) or excess HCO₃⁻ / acid loss (Metabolic).",
            },
            {
              label:
                "pH is NORMAL (7.35–7.45, e.g., pH 7.37), yet BOTH pCO₂ (58 mmHg) and HCO₃⁻ (33 mmol/L) are outside reference ranges.",
              nextId: "term-full-comp",
              isBestPractice: true,
              feedback:
                "Textbook Fully Compensated pattern! Use the 7.40 midpoint tiebreaker — the body NEVER over-compensates!",
            },
          ],
        },
        "step2-rome": {
          id: "step2-rome",
          prompt:
            "Step 2 (Apply R.O.M.E. — Respiratory Opposite, Metabolic Equal): Compare the abnormal pH against pCO₂ (35–45 mmHg) and HCO₃⁻ (22–26 mmol/L). Which primary disorder matches the pH tilt?",
          analogyHint:
            "Lungs = pCO₂ (moves OPPOSITE to pH); Kidneys = HCO₃⁻ (moves EQUAL/SAME direction as pH). If primary Metabolic Acidosis, always advance to Step 4 Anion & Osmolal Gap!",
          options: [
            {
              label:
                "pCO₂ moved OPPOSITE to pH (↓pH + ↑pCO₂ = Primary Respiratory Acidosis, OR ↑pH + ↓pCO₂ = Primary Respiratory Alkalosis).",
              nextId: "step3-comp",
              isBestPractice: true,
              feedback:
                "Exact R.O.M.E. logic (Respiratory Opposite)! Now check whether the kidneys (HCO₃⁻) have begun compensating.",
            },
            {
              label:
                "HCO₃⁻ moved EQUAL to pH in Alkalemia (↑pH >7.45 + ↑HCO₃⁻ >26 mmol/L = Primary Metabolic Alkalosis, e.g., prolonged vomiting).",
              nextId: "step3-comp",
              isBestPractice: true,
              feedback:
                "Exact R.O.M.E. logic (Metabolic Equal)! Now check whether the lungs (pCO₂) have hypoventilated to compensate.",
            },
            {
              label:
                "HCO₃⁻ moved EQUAL to pH in Acidemia (↓pH <7.35 + ↓HCO₃⁻ <22 mmol/L = Primary Metabolic Acidosis) → Check pCO₂ compensation AND calculate Anion Gap & SI Osmolal Gap!",
              nextId: "step4-ag-osm",
              isBestPractice: true,
              feedback:
                "High-yield reflex! Primary Metabolic Acidosis ALWAYS triggers Step 4 (Anion Gap + Albumin Correction + Canadian SI Osmolal Gap)!",
            },
          ],
        },
        "step3-comp": {
          id: "step3-comp",
          prompt:
            "Step 3 (Score Compensation): You identified the primary driver while pH remains outside 7.35–7.45. Inspect the OPPOSITE organ's parameter (HCO₃⁻ for respiratory disorders; pCO₂ for metabolic alkalosis):",
          analogyHint:
            "Opposite still normal = Uncompensated (acute!). Opposite shifted in the SAME direction trying to rescue the 20:1 ratio while pH is still abnormal = Partially Compensated!",
          options: [
            {
              label:
                "Opposite parameter is STILL inside its normal reference range (e.g., acute opioid hypoventilation: pH 7.22, pCO₂ 66 mmHg, normal HCO₃⁻ 25 mmol/L).",
              nextId: "term-uncompensated",
              isBestPractice: true,
              feedback:
                "Uncompensated (acute)! Kidneys take hours to days to retain HCO₃⁻, so an acute respiratory shift initially leaves HCO₃⁻ unchanged.",
            },
            {
              label:
                "Opposite parameter HAS shifted in the SAME direction to pull the 20:1 ratio back toward normal, while pH remains abnormal (e.g., pH 7.52, HCO₃⁻ 40 mmol/L, pCO₂ 51 mmHg).",
              nextId: "term-partial-comp",
              isBestPractice: true,
              feedback:
                "Partially Compensated! Both parameters moved upward together, attempting to stabilize the 20:1 ratio, but pH has not yet re-entered 7.35–7.45.",
            },
            {
              label:
                "Wait for renal compensation to push pH past 7.45 into alkalemia to confirm full respiratory compensation.",
              nextId: "term-full-comp",
              isBestPractice: false,
              feedback:
                "CLASSIC EXAM TRAP! Physiological compensation NEVER over-compensates past 7.40 into the opposite side — crossing over means a separate MIXED disorder!",
            },
          ],
        },
        "step4-ag-osm": {
          id: "step4-ag-osm",
          prompt:
            "Step 4 (Metabolic Acidosis Deep Dive): Note respiratory compensation (↓pCO₂ <35 mmHg = partial; normal pCO₂ = uncompensated), then calculate Anion Gap = Na⁺ − (Cl⁻ + HCO₃⁻) [ref 8–16 mmol/L], adjust for low Albumin, and check Canadian SI Osmolal Gap = Measured − (2[Na⁺] + Glucose + Urea):",
          analogyHint:
            "Balanced Budget Ledger + Missing Suitcase! High AG (>16) = MUDPILES unmeasured acids; High SI Osm Gap (>10 mmol/kg) = Toxic Alcohol; Normal AG (8–16) + ↑Cl⁻ = Hyperchloremic (Diarrhea/RTA)!",
          options: [
            {
              label:
                "Anion Gap is HIGH (>16 mmol/L, or elevated after Albumin correction) WITH SI Osmolal Gap >10 mmol/kg (e.g., AG 28, Osm Gap 32 mmol/kg) — or HIGH AG with NORMAL SI Osmolal Gap (≤10 mmol/kg, e.g., DKA, lactic acidosis, uremia).",
              nextId: "term-hagma",
              isBestPractice: true,
              feedback:
                "Exact Step 4 workup! Distinguishing High AG + High SI Osmolal Gap (methanol/ethylene glycol) from High AG + Normal Osmolal Gap (DKA/lactate/uremia) guides emergency antidote therapy!",
            },
            {
              label:
                "Anion Gap is NORMAL (8–16 mmol/L, confirmed with normal albumin ~40 g/L) and serum Chloride is ELEVATED (>107 mmol/L) in a patient with watery diarrhea or Renal Tubular Acidosis.",
              nextId: "term-nagma",
              isBestPractice: true,
              feedback:
                "Textbook Hyperchloremic (Normal Anion Gap) Metabolic Acidosis! Direct HCO₃⁻ loss drives 1:1 compensatory Cl⁻ retention.",
            },
            {
              label:
                "Patient has Albumin 20 g/L and observed AG 14 mmol/L — call it a Normal Anion Gap acidosis without adjusting for hypoalbuminemia.",
              nextId: "term-hagma",
              isBestPractice: false,
              feedback:
                "HYPOALBUMINEMIA TRAP! Add 2.5 mmol/L per 10 g/L drop in albumin below 40 g/L: 14 + 2.5 × 2 = 19 mmol/L → Hidden High Anion Gap Metabolic Acidosis!",
            },
          ],
        },
        "term-full-comp": {
          id: "term-full-comp",
          prompt: "Resolution reached: Fully Compensated Acid-Base Disorder.",
          isTerminal: true,
          outcomeTitle: "Fully Compensated Disorder — Use the 7.40 Midpoint to Name Primary Cause",
          outcomeAction:
            "Because arterial pH has returned inside 7.35–7.45 while BOTH pCO₂ and HCO₃⁻ remain abnormal, classification is FULLY COMPENSATED. Remember the body NEVER over-compensates: inspect which side of 7.40 the pH leans toward (e.g., pH 7.37 leans acidotic → primary Respiratory Acidosis with ↑pCO₂ 58 mmHg and renal ↑HCO₃⁻ 33 mmol/L compensation; pH 7.43 leans alkalotic → primary alkalosis). Correlate with prior ABGs (EI-5) and release cleanly.",
          canadaRule:
            "CAMLPR EI-5: Physiological compensation restores pH into 7.35–7.45 without crossing 7.40; compare against previous patient ABGs (e.g., baseline chronic COPD) before flagging unexpected shifts.",
        },
        "term-uncompensated": {
          id: "term-uncompensated",
          prompt: "Resolution reached: Uncompensated (Acute) Acid-Base Disorder.",
          isTerminal: true,
          outcomeTitle: "Uncompensated Acid-Base Disorder — Verify Critical Limits & EI-5 Trends",
          outcomeAction:
            "Report the primary uncompensated disturbance (abnormal pH + matching primary parameter + still-normal opposite parameter). Immediately check critical thresholds (pH <7.20 or >7.60, pCO₂ <20 or >65 mmHg, pO₂ <55 mmHg). If any value hits critical range, telephone the ordering physician/ICU immediately with mandatory read-back (2 unique IDs, analyte, exact value) and document recipient, date, and time in the LIS (RC-3).",
          canadaRule:
            "CAMLPR EI-5 & RC-3: Uncompensated respiratory failure (e.g., pH 7.22, pCO₂ 66 mmHg) requires rapid verification against prior trends and immediate critical phone read-back when critical cutoffs trigger.",
        },
        "term-partial-comp": {
          id: "term-partial-comp",
          prompt: "Resolution reached: Partially Compensated Acid-Base Disorder.",
          isTerminal: true,
          outcomeTitle: "Partially Compensated Disorder — Opposite Organ Active, pH Still Abnormal",
          outcomeAction:
            "Classify as Partially Compensated (pH remains <7.35 or >7.45, while the opposite organ has shifted in the same direction to narrow the 20:1 ratio disruption). Watch for mixed disorders if the opposite parameter moved in the WRONG direction (e.g., ↑pCO₂ paired with ↓HCO₃⁻ = Mixed Respiratory + Metabolic Acidosis!). Check critical pH/pCO₂/pO₂/K⁺ values, correlate with therapy (EI-5), and issue critical phone read-back if triggered.",
          canadaRule:
            "CAMLPR EI-1 & EI-5: Always confirm whether respiratory/renal compensation matches expected direction; opposite-direction shifts indicate a dangerous mixed acid-base disorder.",
        },
        "term-hagma": {
          id: "term-hagma",
          prompt: "Resolution reached: High Anion Gap Metabolic Acidosis (MUDPILES) + SI Osmolal Gap Reflex.",
          isTerminal: true,
          outcomeTitle: "High Anion Gap Metabolic Acidosis (MUDPILES) — Check SI Osmolal Gap & Criticals!",
          outcomeAction:
            "Confirm AG >16 mmol/L (always apply Albumin correction: +2.5 mmol/L per 10 g/L drop below 40 g/L!). Review MUDPILES causes (Methanol, Uremia, DKA, Propylene glycol, Isoniazid/Iron, Lactate, Ethylene glycol, Salicylates). Calculate Canadian SI Osmolality = 2[Na⁺] + Glucose + Urea (NO division factors!) and compare against Freezing-Point Depression Measured Osmolality: Osmolal Gap >10 mmol/kg demands urgent clinician notification for suspected toxic alcohol (fomepizole/dialysis emergency) alongside critical pH/HCO₃⁻/lactate read-back!",
          canadaRule:
            "2026 Canada SI Rule (EI-1, EI-4, RC-3): Calculated Osmolality = 2[Na⁺] + Glucose + Urea (all mmol/L); use freezing-point depression osmometry (never vapor-pressure) to catch volatile toxic alcohols!",
        },
        "term-nagma": {
          id: "term-nagma",
          prompt: "Resolution reached: Normal Anion Gap (Hyperchloremic) Metabolic Acidosis.",
          isTerminal: true,
          outcomeTitle: "Normal Anion Gap (Hyperchloremic) Metabolic Acidosis — HARDUPS (Diarrhea / RTA)",
          outcomeAction:
            "Anion Gap remains normal (8–16 mmol/L with normal albumin) because direct bicarbonate loss (severe secretory diarrhea, Renal Tubular Acidosis, ileostomy drainage, or massive 0.9% NaCl infusion) triggers compensatory renal chloride retention (↑Cl⁻ >107 mmol/L) to preserve plasma electroneutrality. Correlate with serum K⁺ (often low in diarrhea and Type 1/2 RTA, high in Type 4 RTA), verify critical thresholds, and release in the LIS.",
          canadaRule:
            "CAMLPR EI-1 & EI-4: Always correlate Normal Anion Gap Hyperchloremic Acidosis with serum Cl⁻, K⁺, and albumin before ruling out a masked High Anion Gap disorder.",
        },
      },
    },
    {
      id: "cc4-tree-2",
      title: "Critical Hyperkalemia (K+ 6.8 mmol/L) & ABG Pre-Analytical Artifact Triage Tree",
      subtitle:
        "Separate pre-analytical pseudohyperkalemia from life-threatening true critical K+, and triage ABG air bubbles, room-temp delays, and 2026 dry plastic syringe rules.",
      dacumCodes: ["PT-1", "PT-7", "PT-9", "EI-4", "EI-5", "RC-3"],
      startNodeId: "start-triage",
      nodes: {
        "start-triage": {
          id: "start-triage",
          prompt:
            "Two urgent alerts flash on the Clinical Chemistry / Blood Gas bench at the exact same moment. Which urgent specimen triage workflow do you want to run?",
          analogyHint:
            "Two Bank Accounts vs. Sealed Soda Bottle: Never phone a fake potassium from burst cells/EDTA, and never report an ABG ruined by air bubbles or prolonged warm glycolysis!",
          options: [
            {
              label:
                "Chemistry Analyzer Alert: Serum Potassium (K⁺) = 6.8 mmol/L (Critical High >6.0 mmol/L) on a routine SST tube.",
              nextId: "k-integrity",
              isBestPractice: true,
              feedback:
                "Hold the critical result briefly and run your rapid pre-analytical integrity check before triggering ward intervention!",
            },
            {
              label:
                "Blood Gas Bench Alert: A STAT Arterial Blood Gas (ABG) plastic syringe arrives from the Emergency Department.",
              nextId: "abg-inspect",
              isBestPractice: true,
              feedback:
                "Perform immediate visual and timestamp inspection under CAMLPR PT-7 and EI-5 before aspirating into the blood gas analyzer!",
            },
          ],
        },
        "k-integrity": {
          id: "k-integrity",
          prompt:
            "Step 1 for Serum K⁺ 6.8 mmol/L: Before telephoning a critical hyperkalemia panic value, inspect the tube's Hemolysis Index (HI), paired calcium/ALP/magnesium, and specimen transport/storage history. What do you discover?",
          analogyHint:
            "Indoor K⁺ Vault Check: RBCs hold ~150 mmol/L K⁺; lavender K₂EDTA dumps K⁺ while chelating Ca²⁺/Mg²⁺/ALP; cold unspun storage freezes the Na⁺/K⁺ pump!",
          options: [
            {
              label:
                "Serum shows 3+ gross hemolysis (pink-red), OR paired Ca²⁺ plunged to 1.05 mmol/L with ↓ALP/↓Mg²⁺ (K₂EDTA contamination!), OR unspun whole blood sat refrigerated at 4°C overnight.",
              nextId: "term-k-reject",
              isBestPractice: true,
              feedback:
                "Massive patient-safety catch! Releasing spurious pseudohyperkalemia could trigger lethal insulin/calcium therapy in a normokalemic patient!",
            },
            {
              label:
                "Serum is crystal clear (Hemolysis Index = 0), paired Ca²⁺ (2.34 mmol/L) and ALP are normal, and the tube was spun cleanly within 30 minutes at room temperature.",
              nextId: "k-clinical-correlate",
              isBestPractice: true,
              feedback:
                "Pre-analytical hemolysis, EDTA, and cold storage are ruled out — now check the patient's CBC, Delta Check, and renal/acid-base clinical context!",
            },
          ],
        },
        "k-clinical-correlate": {
          id: "k-clinical-correlate",
          prompt:
            "Step 2 for Clear-Serum K⁺ 6.8 mmol/L: You inspect the LIS Delta Check, CBC, renal panel, and clinical notes (EI-4). Which patient profile appears?",
          analogyHint:
            "Even clear serum can leak fake K⁺ during clotting if platelets exceed 1,000 ×10⁹/L or fragile leukemic WBCs lyse! True critical K⁺ matches renal failure/acidosis + urgent read-back!",
          options: [
            {
              label:
                "Asymptomatic outpatient with normal ECG, normal creatinine, and CBC showing extreme thrombocytosis (PLT 1,350 ×10⁹/L) or severe leukocytosis (WBC 170 ×10⁹/L).",
              nextId: "term-k-plasma-recheck",
              isBestPractice: true,
              feedback:
                "Textbook cellular pseudohyperkalemia! Platelets release K⁺ during in vitro clotting (and fragile leukemic blasts burst in pneumatic tubes) — confirm on unclotted plasma!",
            },
            {
              label:
                "Inpatient with acute kidney injury (Creatinine 490 µmol/L), metabolic acidosis (pH 7.24), normal CBC, QC verified, and previous K⁺ rising from 5.8 to 6.8 mmol/L.",
              nextId: "term-k-true-critical",
              isBestPractice: true,
              feedback:
                "Confirmed life-threatening TRUE critical hyperkalemia! Drop everything and phone the clinical team with full read-back immediately!",
            },
            {
              label:
                "Auto-verify the 6.8 mmol/L K⁺ silently into the EMR without phoning the ward so the doctor sees it during routine afternoon rounds.",
              nextId: "term-k-true-critical",
              isBestPractice: false,
              feedback:
                "CRITICAL PATIENT-SAFETY VIOLATION! Verified K⁺ >6.0 mmol/L risks sudden ventricular fibrillation — mandatory immediate telephone notification with read-back (RC-3)!",
            },
          ],
        },
        "abg-inspect": {
          id: "abg-inspect",
          prompt:
            "Incoming STAT Arterial Blood Gas (ABG) Plastic Syringe Inspection (PT-7 & EI-5): Examine syringe physical integrity, anticoagulant, transport temperature, and collection timestamp:",
          analogyHint:
            "Sealed Soda Bottle + 2026 CLSI C46-A2 Rule: Air bubbles, clots, or >30 min RT delay = REJECT! Dry balanced Li-heparin plastic syringe ≤30 min at RT (NOT iced!) = ANALYZE!",
          options: [
            {
              label:
                "Syringe has visible frothy air bubbles (>10% barrel), OR a visible fibrin clot, OR sat un-iced at room temperature for 75 minutes before reaching the lab.",
              nextId: "term-abg-reject",
              isBestPractice: true,
              feedback:
                "Immediate rejection required! Air bubbles warp pO₂/pCO₂/pH irreversibly, clots clog analyzer probes, and >30 min RT delay drives WBC glycolysis (↓pO₂, ↑pCO₂, ↓pH)!",
            },
            {
              label:
                "Dry electrolyte-balanced lithium-heparin plastic syringe, tightly capped, zero bubbles, zero clots, collected 12 minutes ago and walked down at room temperature (normal WBC).",
              nextId: "term-abg-analyze",
              isBestPractice: true,
              feedback:
                "100% acceptable under 2026 CLSI C46-A2! Plastic syringes run within 10–30 minutes MUST stay at room temperature — chilling plastic increases O₂ permeability!",
            },
            {
              label:
                "Reject the bubble-free 12-minute room-temperature plastic syringe automatically because it was not packed in an ice-water slurry.",
              nextId: "term-abg-analyze",
              isBestPractice: false,
              feedback:
                "OUTDATED LEGACY TRAP! Under CLSI C46-A2, plastic ABG syringes analyzed within 30 minutes should NOT be iced (cold plastic leaks O₂ inward → false ↑pO₂!). Analyze promptly!",
            },
            {
              label:
                "Tap out large frothy air bubbles 15 minutes post-draw and analyze the syringe anyway with a disclaimer comment.",
              nextId: "term-abg-reject",
              isBestPractice: false,
              feedback:
                "DANGEROUS ARTIFACT! Gas equilibration already altered pO₂ (false ↑), pCO₂ (false ↓), and pH (false ↑) — tapping bubbles out later cannot reverse the error. Reject & recollect!",
            },
          ],
        },
        "term-k-reject": {
          id: "term-k-reject",
          prompt: "Resolution reached: Pre-analytical pseudohyperkalemia rejected.",
          isTerminal: true,
          outcomeTitle: "Pre-Analytical Pseudohyperkalemia — Do NOT Report Spurious K⁺; Request Redraw",
          outcomeAction:
            "Cancel/suppress the invalid K⁺ result per institutional SOP (hemolysis, K₂EDTA order-of-draw contamination, or refrigerated unspun whole blood), document the exact specimen rejection code in the LIS (PT-9, EI-4), and phone the clinical unit immediately so a properly drawn non-hemolyzed replacement specimen is collected without fist pumping or EDTA carryover.",
          canadaRule:
            "CAMLPR PT-9 & EI-4: Never report potassium compromised by hemolysis or K₂EDTA contamination — releasing false critical K⁺ can provoke lethal iatrogenic hypokalemia.",
        },
        "term-k-plasma-recheck": {
          id: "term-k-plasma-recheck",
          prompt: "Resolution reached: Cellular pseudohyperkalemia workup initiated.",
          isTerminal: true,
          outcomeTitle: "Cellular Pseudohyperkalemia — Confirm True K⁺ on Unclotted Li-Heparin Plasma",
          outcomeAction:
            "Hold release of the spurious serum K⁺ (or append institutional pseudohyperkalemia warning per SOP), contact the ordering clinician, and request a fresh unclotted lithium-heparin plasma tube (or whole-blood blood gas direct ISE) walked gently by hand — NEVER via high-vibration pneumatic tube for extreme leukocytosis! Plasma avoids platelet clot degranulation, revealing the patient's true normal in vivo potassium.",
          canadaRule:
            "CAMLPR EI-4 & PT-9: In thrombocytosis (>1,000 ×10⁹/L) or severe leukocytosis (>100 ×10⁹/L), serum K⁺ is falsely elevated (>0.4 mmol/L above plasma K⁺); always confirm true K⁺ using gently handled heparinized plasma or whole blood.",
        },
        "term-k-true-critical": {
          id: "term-k-true-critical",
          prompt: "Resolution reached: Verified true critical hyperkalemia (K⁺ 6.8 mmol/L).",
          isTerminal: true,
          outcomeTitle: "Verified Critical K⁺ 6.8 mmol/L — Immediate Clinician Phone Call & Read-Back (RC-3)",
          outcomeAction:
            "Verify analyzer QC is in control, release the verified K⁺ 6.8 mmol/L in the LIS, and IMMEDIATELY telephone the ordering physician/critical care nurse. Perform full closed-loop read-back (two unique patient identifiers, analyte, exact SI value `6.8 mmol/L`) and document the recipient's full name/designation, date, and exact time in the LIS.",
          canadaRule:
            "CAMLPR RC-3 & EI-4: True critical electrolytes (K⁺ <2.8 or >6.0 mmol/L; Na⁺ <120 or >160 mmol/L) require immediate verbal clinician notification with documented full read-back.",
        },
        "term-abg-reject": {
          id: "term-abg-reject",
          prompt: "Resolution reached: Unacceptable ABG pre-analytical artifact rejected.",
          isTerminal: true,
          outcomeTitle: "Reject Invalid ABG Syringe Immediately & Phone Unit for STAT Recollection",
          outcomeAction:
            "Do NOT analyze clotted syringes (risks analyzer probe occlusion) and do NOT release results compromised by frothy air bubbles (false ↑pO₂, false ↓pCO₂, false ↑pH) or >30-minute room-temperature delay (WBC glycolysis: ↓pO₂, ↑pCO₂, ↓pH). Document the rejection reason in the LIS (PT-7, EI-5) and immediately telephone the Emergency/ICU team to collect a fresh bubble-free, dry balanced lithium-heparin arterial sample.",
          canadaRule:
            "CAMLPR PT-7 & EI-5 (CLSI C46-A2): Pre-analytical air bubbles, clots, excess liquid heparin, and >30-min room-temp delays invalidate blood gas reportability — reject and recollect promptly.",
        },
        "term-abg-analyze": {
          id: "term-abg-analyze",
          prompt: "Resolution reached: Valid 12-minute room-temp dry Li-heparin plastic ABG analyzed.",
          isTerminal: true,
          outcomeTitle: "Acceptable Plastic ABG (≤30 min RT) — Mix Gently, Analyze STAT & Verify EI-5 Trends",
          outcomeAction:
            "Confirm two unique patient identifiers (PT-1), roll and invert the tightly capped syringe gently to resuspend settled red cells without introducing air bubbles, confirm 3-level QC and primary phosphate buffer calibration (pH 6.84 / 7.38) are in control, and aspirate STAT. Review results against previous ABGs and oxygen therapy (EI-5), and phone critical values (pH <7.20 or >7.60, pCO₂ <20 or >65, pO₂ <55) immediately with full read-back (RC-3).",
          canadaRule:
            "2026 Canada CLSI C46-A2 & CAMLPR EI-5: Dry balanced lithium-heparin plastic syringes received within 10–30 minutes at room temperature are ideal for immediate analysis (do NOT ice unless delay >30 min or extreme leukocytosis!).",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Electrolyte SI Reference Ranges & Critical Values",
      rule: "Na⁺ (main ECF cation, water boss — ADH & aldosterone): 135–145 mmol/L. K⁺ (main ICF cation, 98% intracellular, heart rhythm boss): 3.5–5.0 mmol/L. Cl⁻ (major ECF anion, partners with Na⁺ / inversely tracks HCO₃⁻ via RBC Chloride Shift; sweat Cl⁻ ≥60 mmol/L = cystic fibrosis): 98–107 mmol/L. Venous Total CO₂ (HCO₃⁻ + H₂CO₃): 22–29 mmol/L.",
      siValue: "Crit: Na⁺ <120/>160 · K⁺ <2.8/>6.0 · pH <7.20/>7.60",
      examTrap:
        "Indirect ISE + severe lipemia or multiple myeloma = PSEUDOHYPONATREMIA with NORMAL osmolality (275–295 mmol/kg) — verify true Na⁺ on a Direct ISE (blood gas analyzer)!",
    },
    {
      category: "Pseudohyperkalemia Causes & Transcellular K⁺ Shifts",
      rule: "False ↑K⁺ (Pseudohyperkalemia): (1) In vitro hemolysis, (2) K₂EDTA lavender contamination (↑↑K⁺ + ↓↓Ca²⁺ + ↓ALP/Mg²⁺), (3) Prolonged tourniquet / fist pumping, (4) Chilled unspun whole blood (stops Na⁺/K⁺-ATPase), (5) Severe thrombocytosis (>1,000 ×10⁹/L → recheck Li-heparin plasma!) or leukocytosis (avoid pneumatic tube!). In vivo shifts: Acidosis pushes K⁺ OUT (↑K⁺); Alkalosis, Insulin, and β₂-agonists push K⁺ IN (↓K⁺).",
      siValue: "ICF K⁺ ~150 mmol/L vs. Plasma 3.5–5.0 mmol/L",
      examTrap:
        "Clear non-hemolyzed serum K⁺ of 6.5 mmol/L + normal Ca²⁺ + normal ECG + PLT 1,350 ×10⁹/L = platelet clot release! Recollect unclotted Li-heparin plasma before treating!",
    },
    {
      category: "Henderson-Hasselbalch 20:1 Ratio & ROME Mnemonic",
      rule: "pH = 6.1 + log([HCO₃⁻] ÷ [0.03 × pCO₂]). Normal 24 ÷ (0.03 × 40) = 24 ÷ 1.2 = 20:1 → pH 7.40! Kidneys = HCO₃⁻ (22–26 mmol/L, slow: hours–days); Lungs = pCO₂ (35–45 mmHg, fast: sec–min). R.O.M.E.: Respiratory Opposite (↓pH+↑pCO₂ = Resp Acidosis; ↑pH+↓pCO₂ = Resp Alkalosis), Metabolic Equal (↓pH+↓HCO₃⁻ = Met Acidosis; ↑pH+↑HCO₃⁻ = Met Alkalosis).",
      siValue: "pH 7.35–7.45 · pCO₂ 35–45 · HCO₃⁻ 22–26 · BE −2 to +2",
      examTrap:
        "Venous Total CO₂ on chemistry panels equals HCO₃⁻ (~90–95%) + H₂CO₃/dissolved CO₂ — NOT free oxygen or pCO₂ alone!",
    },
    {
      category: "ABG Compensation Rules (Uncompensated, Partial, Full)",
      rule: "Uncompensated: pH abnormal, primary abnormal, opposite parameter STILL normal. Partially Compensated: pH STILL abnormal, BOTH pCO₂ and HCO₃⁻ moved in the SAME direction trying to rescue 20:1. Fully Compensated: pH back INSIDE 7.35–7.45 while BOTH pCO₂ and HCO₃⁻ remain abnormal — primary disorder matches the side of 7.40 (<7.40 = primary acidosis; >7.40 = primary alkalosis).",
      siValue: "Body NEVER over-compensates past pH 7.40!",
      examTrap:
        "If pCO₂ and HCO₃⁻ push pH in the SAME acidotic/alkalotic direction (e.g., ↑pCO₂ AND ↓HCO₃⁻ simultaneously), it is a MIXED acid-base disorder — NOT compensation!",
    },
    {
      category: "High Anion Gap (MUDPILES) vs. Normal AG (HARDUPS) & Albumin",
      rule: "AG = Na⁺ − (Cl⁻ + HCO₃⁻) [ref 8–16 mmol/L]. High AG (>16) = MUDPILES: Methanol, Uremia, DKA, Propylene glycol, Isoniazid/Iron, Lactic acidosis, Ethylene glycol (urine Ca-oxalate crystals!), Salicylates (mixed Resp Alk + HAGMA). Normal AG (8–16, Hyperchloremic ↑Cl⁻) = HARDUPS (Diarrhea, Renal Tubular Acidosis, saline overload).",
      siValue: "Corrected AG = AG + 2.5 per 10 g/L Albumin <40 g/L",
      examTrap:
        "Hypoalbuminemia masks HAGMA! With Albumin 20 g/L and observed AG 14 mmol/L, add 2 × 2.5 = 5 → Corrected AG = 19 mmol/L (hidden High Anion Gap Acidosis!).",
    },
    {
      category: "Canadian SI Calculated Osmolality & Osmolal Gap",
      rule: "Canadian SI Calculated Osmolality = 2[Na⁺] + Glucose + Urea (ALL in mmol/L — ZERO division factors!). Measured Osmolality (by Freezing-Point Depression) ref = 275–295 mmol/kg. Osmolal Gap = Measured − Calculated (normal ≤10 mmol/kg). Gap >10 mmol/kg screams unmeasured solutes / toxic alcohols (ethanol, methanol, ethylene glycol, isopropanol).",
      siValue: "SI Calc Osm = 2(Na) + Gluc + Urea · Gap ≤10 mmol/kg",
      examTrap:
        "NEVER divide Canadian SI Glucose by 18 or Urea by 2.8 (that is US mg/dL math!), and ALWAYS use Freezing-Point Depression osmometry — Vapor-Pressure evaporates volatile alcohols!",
      is2026Update: true,
    },
    {
      category: "Oxyhemoglobin Curve (CADET, Face Right!) & CO-Oximetry",
      rule: "P50 ≈ 27 mmHg (pO₂ at 50% O₂ saturation). RIGHT Shift ('CADET, face Right!' → ↓affinity, ↑P50, RELEASES O₂ to tissues): ↑CO₂, ↑Acid/↓pH (Bohr effect), ↑2,3-DPG, Exercise, ↑Temp. LEFT Shift (↑affinity, ↓P50, LOCKS O₂): ↓CO₂, ↑pH (alkalosis), ↓2,3-DPG (stored banked blood), ↓Temp, HbF, COHb, MetHb. CO-oximeter directly measures O₂Hb/HHb/COHb/MetHb at 480–640 nm.",
      siValue: "P50 ~27 mmHg · Right = Release · Left = Lock",
      examTrap:
        "Bedside 2-wavelength pulse oximeters (SpO₂) read fake high (98–100%) in CO poisoning and plateau ~85% in MetHb — ONLY multi-wavelength CO-oximetry reveals true O₂Hb!",
    },
    {
      category: "ABG Pre-Analytical Traps & 2026 Dry Balanced Heparin Standard",
      rule: "Air bubbles → false ↑pO₂ (toward ~150 mmHg), false ↓pCO₂, false ↑pH (reject!). Room-temp delay >30 min → WBC glycolysis drives ↓pO₂, ↑pCO₂, ↓pH (reject!; extreme WBC >100 = 'leukocyte larceny'). Excess liquid heparin → dilutes ↓pCO₂ & ↓HCO₃⁻ and chelates Ca²⁺. Electrodes: Sanz pH (calibrated with primary phosphate buffers pH 6.84 & 7.38), Severinghaus pCO₂, Clark pO₂.",
      siValue: "Dry Li-Heparin Plastic Syringe: ≤30 min at RT (No Ice!)",
      examTrap:
        "2026 CLSI C46-A2 Trap: Plastic ABG syringe arriving 10–30 min post-draw at room temp MUST BE ANALYZED — do NOT ice plastic syringes <30 min (cold plastic increases O₂ permeability → false ↑pO₂!).",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "cc4-q1",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A patient with acute severe diabetic ketoacidosis (arterial pH 7.16) presents with a verified non-hemolyzed serum potassium of 5.8 mmol/L despite depleted total body potassium stores. After emergency intravenous insulin, fluids, and pH correction to 7.41, the serum potassium falls rapidly to 3.4 mmol/L. Which physiological mechanism explains these potassium shifts?",
      options: [
        "Acidemia activates Na⁺/K⁺-ATPase pumps that pull potassium inside cells, while insulin forces potassium back out into plasma",
        "In acidemia, excess H⁺ ions enter cells for buffering and displace intracellular K⁺ out into plasma; conversely, alkalosis and insulin drive K⁺ back inside cells",
        "Insulin directly chelates extracellular potassium ions in plasma, preventing potentiometric measurement by the potassium ISE",
        "Potassium is predominantly an extracellular cation (~98% in plasma), so minor pH shifts cause potassium to precipitate with calcium",
      ],
      correctIndex: 1,
      analogyRationale:
        "Two Bank Accounts! Roughly 98% of body potassium sits locked inside the intracellular vault (~150 mmol/L). During acidemia, excess H⁺ ions flood into cells to get buffered and kick K⁺ ions OUT into plasma to preserve electrical balance (raising serum K⁺ even when total body K⁺ is depleted!). Once pH normalizes and intravenous insulin stimulates Na⁺/K⁺-ATPase, K⁺ rushes right back INSIDE cells — which is why clinicians monitor K⁺ closely during DKA insulin treatment to prevent sudden lethal hypokalemia!",
      distractorNotes: [
        "Option A reverses both physiological directions — acidemia pushes K⁺ OUT of cells, while insulin and alkalemia push K⁺ INTO cells.",
        "Option C is chemically false — insulin lowers plasma K⁺ by stimulating cellular Na⁺/K⁺-ATPase uptake, not by chelating potassium or interfering with ISEs.",
        "Option D reverses compartment physiology — potassium is 98% INTRACELLULAR (sodium is the main extracellular cation).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 15 (Electrolytes: Potassium Regulation); CAMLPR Chemistry DACUM EI-1.",
      difficulty: "foundational",
    },
    {
      id: "cc4-q2",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "PT",
      dacumCode: "PT-9",
      stem: "An asymptomatic outpatient with essential thrombocythemia (automated platelet count 1,380 ×10⁹/L) has a clear, non-hemolyzed serum separator tube (SST) potassium of 6.5 mmol/L, normal serum calcium (2.35 mmol/L), normal creatinine (72 µmol/L), and a completely normal ECG. What is the most likely explanation and best laboratory specimen to confirm true in vivo potassium?",
      options: [
        "Cellular pseudohyperkalemia caused by potassium release from abundant platelets during in vitro clotting; confirm using an unclotted lithium-heparin plasma tube (or whole-blood blood gas direct ISE)",
        "Potassium K₂EDTA anticoagulant carryover from an inverted order of draw; repeat the test using a lavender-top EDTA tube",
        "True life-threatening hyperkalemia requiring immediate administration of intravenous calcium gluconate before re-testing",
        "Pseudohyponatremia-induced potassium shift on an indirect ISE; dilute the serum 1:5 with deionized water and re-run",
      ],
      correctIndex: 0,
      analogyRationale:
        "Indoor K⁺ Vault Leak! When platelets exceed ~1,000 ×10⁹/L (essential thrombocythemia or reactive thrombocytosis), clotting inside a serum tube causes platelets to degranulate and release large amounts of intracellular K⁺ into the serum (typically >0.4 mmol/L higher than plasma!). Collecting an unclotted lithium-heparin plasma specimen (or running whole-blood direct ISE) prevents clot formation and exposes the patient's true normal in vivo potassium!",
      distractorNotes: [
        "Option B is ruled out by the normal serum calcium (2.35 mmol/L — EDTA contamination crashes Ca²⁺ near or below 1.0 mmol/L!), and EDTA plasma is completely unacceptable for K⁺ testing.",
        "Option C risks dangerous unnecessary hyperkalemia treatment in an asymptomatic patient with normal ECG and classic thrombocytosis pseudohyperkalemia.",
        "Option D confuses indirect ISE electrolyte exclusion (which affects Na⁺ in lipemia/myeloma) with platelet clot K⁺ release, and diluting serum in deionized water is invalid.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 15 (Pseudohyperkalemia); CAMLPR Chemistry DACUM PT-9 & EI-4.",
      difficulty: "case",
    },
    {
      id: "cc4-q3",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "A 64-year-old euvolemic inpatient with small-cell lung carcinoma has a serum sodium of 122 mmol/L (confirmed identically on both indirect ISE and blood gas direct ISE), measured serum osmolality of 254 mmol/kg (ref 275–295), normal glucose (5.1 mmol/L), normal urea (3.2 mmol/L), inappropriately concentrated urine osmolality (540 mmol/kg), and elevated urine sodium (68 mmol/L). Which condition best accounts for this electrolyte pattern?",
      options: [
        "Pseudohyponatremia caused by severe hyperlipidemia displacing serum water",
        "Central diabetes insipidus caused by complete deficiency of antidiuretic hormone (ADH)",
        "Hypertonic dilutional hyponatremia driven by extreme uncontrolled hyperglycemia",
        "Syndrome of Inappropriate Antidiuretic Hormone Secretion (SIADH) causing true hypotonic hyponatremia",
      ],
      correctIndex: 3,
      analogyRationale:
        "Sodium = Water Boss! Because direct ISE confirmed Na⁺ 122 mmol/L AND measured serum osmolality is truly low (254 mmol/kg), pseudohyponatremia and hypertonic hyperglycemia are both eliminated. In SIADH (frequently paraneoplastic in small-cell lung cancer), autonomous ADH secretion retains excess pure free water in the collecting ducts despite low plasma osmolality, leaving plasma hypotonic while urine remains inappropriately concentrated (540 mmol/kg) with natriuresis (urine Na⁺ >40 mmol/L)!",
      distractorNotes: [
        "Option A (pseudohyponatremia) produces a NORMAL serum osmolality (275–295 mmol/kg) and normal Na⁺ on direct ISE.",
        "Option B (diabetes insipidus) causes loss of free water, producing HYPERNATREMIA (>145 mmol/L), HIGH serum osmolality, and markedly DILUTE urine (<200 mmol/kg).",
        "Option C (hyperglycemic translocation) requires severe hyperglycemia and produces HIGH serum osmolality, whereas glucose here is normal (5.1 mmol/L).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 15 (Sodium & Water Homeostasis / SIADH); CAMLPR Chemistry DACUM EI-1 & EI-4.",
      difficulty: "applied",
    },
    {
      id: "cc4-q4",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "In the Henderson-Hasselbalch equation for the plasma bicarbonate buffer system at physiological arterial pH 7.40, what is the normal ratio of bicarbonate (HCO₃⁻) to dissolved carbon dioxide / carbonic acid (0.03 × pCO₂), and what does the 'Total CO₂' parameter on a venous chemistry panel represent?",
      options: [
        "1:20 ratio (HCO₃⁻ : H₂CO₃); Total CO₂ measures solely dissolved oxygen and carbon monoxide bound to hemoglobin",
        "10:1 ratio (HCO₃⁻ : H₂CO₃); Total CO₂ measures only gaseous arterial pCO₂ in millimeters of mercury",
        "20:1 ratio (HCO₃⁻ : H₂CO₃); Total CO₂ represents the sum of plasma bicarbonate (~90–95%) plus carbonic acid / dissolved CO₂",
        "40:1 ratio (HCO₃⁻ : H₂CO₃); Total CO₂ represents solely unmeasured organic acids contributing to the anion gap",
      ],
      correctIndex: 2,
      analogyRationale:
        "The 20:1 Playground Seesaw! Plug normal physiological values into pH = 6.1 + log([HCO₃⁻] ÷ [0.03 × pCO₂]): 24 mmol/L ÷ (0.03 × 40 mmHg) = 24 ÷ 1.2 = 20:1! Since log₁₀(20) = 1.30, pH = 6.1 + 1.30 = 7.40! And on a routine Canadian chemistry panel, Total CO₂ (22–29 mmol/L) equals the sum of plasma HCO₃⁻ (~90–95%) and H₂CO₃ / dissolved CO₂ (directly matching classic Canadian CSMLS/CAMLPR recall #93!).",
      distractorNotes: [
        "Option A inverts the ratio (1:20 would give pH 6.1 − 1.3 = 4.8, incompatible with life!) and misdefines Total CO₂.",
        "Option B gives a 10:1 ratio (pH = 6.1 + 1.0 = 7.10, severe acidemia!) and confuses Total CO₂ with arterial pCO₂.",
        "Option D gives a 40:1 ratio (pH = 6.1 + 1.6 = 7.70, lethal alkalemia!) and confuses Total CO₂ with the anion gap.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 16 (Acid-Base Balance); Biochemistry CSMLS 100 Recall #93; CAMLPR DACUM EI-5.",
      difficulty: "foundational",
    },
    {
      id: "cc4-q5",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "A 34-year-old man is brought to a Canadian emergency department with acute opioid-induced respiratory depression (respiratory rate 6 breaths/min). His verified arterial blood gas shows: pH 7.22 (ref 7.35–7.45), pCO₂ 66 mmHg (ref 35–45), HCO₃⁻ 25 mmol/L (ref 22–26), and pO₂ 58 mmHg (ref 80–100). How is this acid-base disturbance classified?",
      options: [
        "Uncompensated (acute) respiratory acidosis",
        "Partially compensated respiratory acidosis",
        "Fully compensated respiratory acidosis",
        "Uncompensated metabolic acidosis",
      ],
      correctIndex: 0,
      analogyRationale:
        "4-Step ABG Tree! Step 1: pH 7.22 (<7.35) = Acidemia. Step 2 (ROME): pCO₂ 66 mmHg (>45) moved OPPOSITE to ↓pH → Primary Respiratory Acidosis (acute hypoventilation retaining CO₂!). Step 3 (Compensation): Kidney HCO₃⁻ is STILL inside normal reference range (25 mmol/L) because renal compensation requires hours to days → Uncompensated (acute) respiratory acidosis!",
      distractorNotes: [
        "Option B (partially compensated) would require HCO₃⁻ to have risen above 26 mmol/L in response to the high pCO₂.",
        "Option C (fully compensated) would require pH to have returned inside 7.35–7.45 alongside an elevated HCO₃⁻.",
        "Option D (metabolic acidosis) would show a decreased HCO₃⁻ (<22 mmol/L) moving in the SAME direction as pH.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 16 (Assessment of Acid-Base Homeostasis); CAMLPR Chemistry DACUM EI-5.",
      difficulty: "case",
    },
    {
      id: "cc4-q6",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "A 71-year-old patient with severe chronic obstructive pulmonary disease (COPD) undergoes routine outpatient arterial blood gas monitoring: pH 7.37 (ref 7.35–7.45), pCO₂ 60 mmHg (ref 35–45), and HCO₃⁻ 34 mmol/L (ref 22–26). How is this acid-base status classified?",
      options: [
        "Uncompensated metabolic alkalosis",
        "Partially compensated respiratory acidosis",
        "Fully compensated respiratory acidosis",
        "Fully compensated metabolic alkalosis",
      ],
      correctIndex: 2,
      analogyRationale:
        "Golden Law of the 20:1 Seesaw: THE BODY NEVER OVER-COMPENSATES! Step 1: pH 7.37 sits BACK INSIDE normal range (7.35–7.45) while BOTH pCO₂ (60 mmHg) and HCO₃⁻ (34 mmol/L) are markedly abnormal → Fully Compensated! Step 2: Break the tie using the 7.40 midpoint! Because pH 7.37 leans toward the ACIDOTIC half (<7.40), the primary chronic disorder MUST be Respiratory Acidosis (CO₂ retention in COPD), with renal retention of HCO₃⁻ (34 mmol/L) restoring pH safely into the normal range!",
      distractorNotes: [
        "Option A ignores both the normal pH (7.37) and the markedly elevated pCO₂ (60 mmHg).",
        "Option B (partially compensated) only applies when pH remains outside 7.35–7.45 (e.g., pH 7.31).",
        "Option D falls for the over-compensation trap — if metabolic alkalosis were primary, a fully compensated pH would lean on the ALKALOTIC side of 7.40 (7.41–7.45), never 7.37!",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 16; CAMLPR Chemistry DACUM EI-1 & EI-5.",
      difficulty: "case",
    },
    {
      id: "cc4-q7",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "A 49-year-old patient with gastric outlet obstruction and 4 days of intractable vomiting presents with the following verified arterial blood gas and electrolyte values: pH 7.52 (ref 7.35–7.45), pCO₂ 51 mmHg (ref 35–45), HCO₃⁻ 40 mmol/L (ref 22–26), Cl⁻ 84 mmol/L (ref 98–107), and K⁺ 2.9 mmol/L (ref 3.5–5.0). How is this acid-base disturbance classified?",
      options: [
        "Uncompensated metabolic alkalosis",
        "Partially compensated metabolic alkalosis",
        "Fully compensated respiratory acidosis",
        "Partially compensated respiratory alkalosis",
      ],
      correctIndex: 1,
      analogyRationale:
        "4-Step ABG Tree! Step 1: pH 7.52 (>7.45) = Alkalemia. Step 2 (ROME): HCO₃⁻ 40 mmol/L (>26) moved EQUAL to ↑pH → Primary Metabolic Alkalosis (loss of gastric HCl explains both ↑HCO₃⁻ and hypochloremia Cl⁻ 84 mmol/L, alongside hypokalemia!). Step 3 (Compensation): Lungs hypoventilated to retain CO₂, raising pCO₂ to 51 mmHg (>45), yet pH remains elevated above 7.45 → Partially Compensated Metabolic Alkalosis!",
      distractorNotes: [
        "Option A misses the clear respiratory compensation — pCO₂ has risen to 51 mmHg (outside normal 35–45 mmHg).",
        "Option C misreads an alkalemic pH of 7.52 as compensated acidosis.",
        "Option D confuses ROME — respiratory alkalosis requires LOW pCO₂ (<35 mmHg, opposite to ↑pH), not elevated pCO₂!",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 15 & 16; Biochemistry CSMLS 100 Recall #94; CAMLPR DACUM EI-5.",
      difficulty: "case",
    },
    {
      id: "cc4-q8",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "A 26-year-old patient arrives in the emergency department during an acute hyperventilation episode (panic attack) complaining of numbness and tingling around the lips and fingertips. Arterial blood gas shows: pH 7.53 (ref 7.35–7.45), pCO₂ 24 mmHg (ref 35–45), and HCO₃⁻ 23 mmol/L (ref 22–26). What is the acid-base classification, and why do paresthesias occur despite normal total serum calcium?",
      options: [
        "Partially compensated metabolic alkalosis; elevated HCO₃⁻ precipitates total calcium in renal tubules",
        "Fully compensated respiratory alkalosis; low pCO₂ increases ionized calcium release from albumin",
        "Uncompensated metabolic alkalosis; acute acidemia displaces calcium from albumin",
        "Uncompensated respiratory alkalosis; acute alkalemia increases negative charges on albumin, increasing Ca²⁺ binding and lowering physiologically active ionized calcium",
      ],
      correctIndex: 3,
      analogyRationale:
        "Step 1: pH 7.53 (>7.45) = Alkalemia. Step 2 (ROME): pCO₂ 24 mmHg (<35) moved OPPOSITE to ↑pH → Primary Respiratory Alkalosis (blowing off CO₂!). Step 3: HCO₃⁻ 23 mmol/L is STILL normal → Uncompensated! Clinical tie-in: In acute alkalemia, H⁺ ions dissociate from serum albumin, exposing extra negative binding sites that grab free Ca²⁺ — lowering physiologically active ionized calcium (even while Total Calcium stays normal!) and triggering neuromuscular irritability/tingling!",
      distractorNotes: [
        "Option A misidentifies both primary disorder (HCO₃⁻ is normal at 23 mmol/L) and compensation status.",
        "Option B wrongly calls pH 7.53 fully compensated and reverses the pH effect on ionized calcium (alkalemia DECREASES ionized Ca²⁺; acidemia increases it!).",
        "Option C mislabels pH 7.53 as both metabolic alkalosis and acidemia.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 16 & 23 (Ionized Calcium & pH Interaction); CAMLPR DACUM EI-1 & EI-5.",
      difficulty: "applied",
    },
    {
      id: "cc4-q9",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A 58-year-old patient admitted in septic shock has the following verified Canadian SI chemistry results: Na⁺ 138 mmol/L, K⁺ 4.6 mmol/L, Cl⁻ 99 mmol/L, HCO₃⁻ 13 mmol/L, Albumin 41 g/L, and Serum Lactate 9.4 mmol/L (ref 0.5–2.2). Using the standard Canadian equation AG = Na⁺ − (Cl⁻ + HCO₃⁻), what is the Anion Gap and primary classification?",
      options: [
        "Anion Gap = 13 mmol/L — Normal Anion Gap (Hyperchloremic) Metabolic Acidosis",
        "Anion Gap = 21 mmol/L — Normal Anion Gap Metabolic Alkalosis",
        "Anion Gap = 26 mmol/L — High Anion Gap Metabolic Acidosis (MUDPILES: lactic acidosis)",
        "Anion Gap = 30.6 mmol/L — Artifactual High Anion Gap caused by hyperkalemia",
      ],
      correctIndex: 2,
      analogyRationale:
        "Balanced Budget Ledger! Plug straight into AG = Na⁺ − (Cl⁻ + HCO₃⁻): 138 − (99 + 13) = 138 − 112 = 26 mmol/L! With normal reference range 8–16 mmol/L (and normal albumin 41 g/L), 26 mmol/L is markedly elevated → High Anion Gap Metabolic Acidosis (HAGMA)! In septic shock, accumulated lactic acid ('L' in MUDPILES; lactate 9.4 mmol/L) consumes HCO₃⁻ while leaving unmeasured lactate anions behind in the gap!",
      distractorNotes: [
        "Option A miscalculates the arithmetic (reporting HCO₃⁻ = 13 as the AG instead of subtracting 112 from 138).",
        "Option B miscalculates the subtraction (21 instead of 26) and mislabels low HCO₃⁻ (13 mmol/L) as alkalosis.",
        "Option D adds K⁺ (4.6) into the formula (142.6 − 112 = 30.6) even though the stem explicitly specifies AG = Na⁺ − (Cl⁻ + HCO₃⁻), and K⁺ 4.6 mmol/L is normal.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 15 & 16 (Anion Gap & Lactic Acidosis); CAMLPR Chemistry DACUM EI-1.",
      difficulty: "case",
    },
    {
      id: "cc4-q10",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "A malnourished ICU patient with decompensated liver cirrhosis presents with confusion. Canadian SI chemistry values show: Na⁺ 136 mmol/L, Cl⁻ 104 mmol/L, HCO₃⁻ 18 mmol/L, and Serum Albumin 20 g/L (normal ~40 g/L). What are the patient's UNCORRECTED Anion Gap and ALBUMIN-CORRECTED Anion Gap (adding 2.5 mmol/L for every 10 g/L drop in albumin below 40 g/L)?",
      options: [
        "Uncorrected AG = 14 mmol/L; Albumin-Corrected AG = 9 mmol/L (rules out metabolic acidosis)",
        "Uncorrected AG = 14 mmol/L; Albumin-Corrected AG = 19 mmol/L (unmasks a hidden High Anion Gap Metabolic Acidosis)",
        "Uncorrected AG = 18 mmol/L; Albumin-Corrected AG = 23 mmol/L",
        "Uncorrected AG = 14 mmol/L; Albumin-Corrected AG = 16.5 mmol/L (remains normal)",
      ],
      correctIndex: 1,
      analogyRationale:
        "Budget Ledger Hypoalbuminemia Trap! Step 1: Uncorrected AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 136 − (104 + 18) = 136 − 122 = 14 mmol/L (looks deceptively normal inside 8–16!). Step 2: Negatively charged albumin normally fills most of the 8–16 gap. Here albumin fell 20 g/L below 40 g/L (40 − 20 = 20 g/L = two 10 g/L drops). Add 2 × 2.5 = 5.0 mmol/L (or 0.25 × 20 = 5.0): Corrected AG = 14 + 5 = 19 mmol/L (>16) — unmasking a hidden High Anion Gap Metabolic Acidosis!",
      distractorNotes: [
        "Option A SUBTRACTS 5 mmol/L instead of ADDING 5 mmol/L — hypoalbuminemia artificially LOWERS the observed gap, so you must ADD back the missing albumin charge!",
        "Option C miscalculates the uncorrected AG (18 instead of 14).",
        "Option D only adds one 2.5 mmol/L step (for a 10 g/L drop) instead of two steps for the full 20 g/L albumin drop (40 → 20 g/L).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 15 (Anion Gap & Albumin Effect); Figge Albumin Correction Standard; CAMLPR DACUM EI-4.",
      difficulty: "case",
    },
    {
      id: "cc4-q11",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A 42-year-old patient with 5 days of profuse watery secretory diarrhea presents with: pH 7.30, pCO₂ 30 mmHg, Na⁺ 139 mmol/L, Cl⁻ 114 mmol/L, HCO₃⁻ 14 mmol/L, and normal Albumin 40 g/L. What is the Anion Gap, and why is serum chloride elevated?",
      options: [
        "Anion Gap = 11 mmol/L (Normal Anion Gap / Hyperchloremic Metabolic Acidosis); direct gastrointestinal loss of HCO₃⁻ triggers compensatory renal Cl⁻ retention to preserve electroneutrality",
        "Anion Gap = 25 mmol/L (High Anion Gap Metabolic Acidosis); accumulating organic acids displace chloride out of red cells",
        "Anion Gap = 11 mmol/L (Primary Respiratory Alkalosis); hyperventilation drives chloride retention",
        "Anion Gap = 19 mmol/L (High Anion Gap Metabolic Acidosis); diarrhea selectively excretes sodium while retaining organic sulfates",
      ],
      correctIndex: 0,
      analogyRationale:
        "Balanced Budget Ledger — Normal AG! Compute AG = 139 − (114 + 14) = 139 − 128 = 11 mmol/L (squarely inside normal 8–16 mmol/L with normal albumin 40 g/L!). Severe diarrhea (and Renal Tubular Acidosis) dumps bicarbonate directly out of the body without adding an unmeasured organic acid. To keep plasma electrically balanced, the kidneys retain chloride 1:1 (Cl⁻ rises to 114 mmol/L as HCO₃⁻ drops to 14 mmol/L) — classic Normal Anion Gap Hyperchloremic Metabolic Acidosis (HARDUPS), here partially compensated by ↓pCO₂ (30 mmHg)!",
      distractorNotes: [
        "Option B miscalculates the AG (25 instead of 11) — 139 − 128 = 11 mmol/L.",
        "Option C misreads pH 7.30 (acidemia!) as respiratory alkalosis — the low pCO₂ (30 mmHg) is compensatory hyperventilation, not the primary disorder.",
        "Option D miscalculates the AG (19 instead of 11) and misstates diarrhea's mechanism (direct GI HCO₃⁻ loss).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 15 & 16 (Normal Anion Gap Hyperchloremic Acidosis); CAMLPR DACUM EI-1.",
      difficulty: "applied",
    },
    {
      id: "cc4-q12",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "A 31-year-old patient found obtunded in a garage has verified Canadian SI chemistry results: Na⁺ 141 mmol/L, Cl⁻ 100 mmol/L, HCO₃⁻ 12 mmol/L, Glucose 6.0 mmol/L, Urea 4.0 mmol/L, and Measured Serum Osmolality (by freezing-point depression) of 324 mmol/kg (ref 275–295). Using the Canadian SI formula, what are the Calculated Osmolality and Osmolal Gap, and why is freezing-point osmometry mandatory over vapor-pressure osmometry?",
      options: [
        "Calculated Osmolality = 283.8 mmol/kg; Osmolal Gap = 40.2 mmol/kg; vapor-pressure osmometry is preferred because it measures volatile alcohols twice as fast",
        "Calculated Osmolality = 292 mmol/kg; Osmolal Gap = 8 mmol/kg (normal); both freezing-point and vapor-pressure osmometers detect methanol identically",
        "Calculated Osmolality = 314 mmol/kg; Osmolal Gap = 10 mmol/kg (normal); freezing-point depression prevents serum hemolysis during testing",
        "Calculated Osmolality = 292 mmol/kg; Osmolal Gap = 32 mmol/kg (toxic alcohol suspected); freezing-point osmometry is required because vapor-pressure osmometers fail to detect volatile alcohols",
      ],
      correctIndex: 3,
      analogyRationale:
        "Missing Suitcase Weight (2026 Canadian SI Rule)! Zero division factors in SI: Calculated Osmolality = 2(141) + 6.0 + 4.0 = 282 + 6.0 + 4.0 = 292 mmol/kg! Osmolal Gap = Measured (324) − Calculated (292) = 32 mmol/kg (dramatically >10 mmol/kg limit!). Paired with a High Anion Gap (141 − [100 + 12] = 29 mmol/L), this screams methanol or ethylene glycol poisoning! Freezing-point depression osmometry is mandatory because volatile alcohols evaporate in a vapor-pressure (dew-point) osmometer chamber and go completely undetected!",
      distractorNotes: [
        "Option A mistakenly applies US mg/dL division factors (6/18 + 4/2.8) to Canadian SI values AND wrongly prefers vapor-pressure osmometry!",
        "Option B nails Calc Osm = 292 mmol/kg but miscalculates 324 − 292 as 8 instead of 32 and falsely equates vapor-pressure and freezing-point detection of alcohols.",
        "Option C miscalculates Calc Osm (314 instead of 292) and invents an unrelated reason for freezing-point osmometry.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 5 (Osmometry) & Ch. 15; Canadian SI Reference Standards; CAMLPR DACUM EI-4 & PT-4.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian SI Calculated Osmolality = 2[Na⁺] + Glucose + Urea (all mmol/L, zero division factors) — never apply US mg/dL divisors (/18, /2.8) on CAMLPR!",
      difficulty: "case",
    },
    {
      id: "cc4-q13",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "PT",
      dacumCode: "EI-5",
      stem: "Two arterial blood gas plastic syringes collected with dry electrolyte-balanced lithium-heparin arrive at a Canadian hospital laboratory simultaneously (both patients have normal WBC counts): Syringe A was collected 12 minutes ago, contains zero air bubbles or clots, and was walked to the lab at room temperature (not iced); Syringe B arrived on ice after 8 minutes but contains a large frothy air bubble occupying 20% of the barrel. Under current CLSI C46-A2 standards, what is the correct action for each syringe, and how do air bubbles distort ABG values?",
      options: [
        "Analyze Syringe A immediately (plastic syringes ≤30 min at room temperature are acceptable and should not be iced); reject and recollect Syringe B because air bubbles cause false ↑pO₂, false ↓pCO₂, and false ↑pH",
        "Reject Syringe A because every ABG syringe must be packed in ice immediately; expel the bubble from Syringe B and analyze it STAT",
        "Analyze both syringes immediately and append a disclaimer comment to Syringe B noting that air bubbles cause false ↓pO₂, false ↑pCO₂, and false ↓pH",
        "Reject both syringes and ask the emergency department to recollect both in glass syringes flushed with liquid sodium heparin",
      ],
      correctIndex: 0,
      analogyRationale:
        "Sealed Soda Bottle + 2026 CLSI C46-A2 Canada Update! Syringe A is textbook ideal: dry balanced lithium-heparin plastic syringes analyzed within 10–30 minutes MUST stay at room temperature (chilling plastic increases O₂ diffusion across the barrel, falsely raising pO₂ — matching CSMLS/CAMLPR Recall #70!). Syringe B MUST be rejected and recollected: room air (pO₂ ~150 mmHg, pCO₂ ~0.3 mmHg) equilibrates with arterial blood, causing CO₂ to escape (false ↓pCO₂ → false ↑pH) and O₂ to enter (false ↑pO₂ when patient pO₂ <150 mmHg)!",
      distractorNotes: [
        "Option B applies the outdated glass-syringe 'ice everything' myth to Syringe A AND releases irreversibly corrupted air-bubble data from Syringe B!",
        "Option C reverses the physiological direction of air-bubble errors — ↓pO₂, ↑pCO₂, and ↓pH are caused by prolonged room-temp WBC glycolysis (>30 min / 2 hr), NOT air bubbles!",
        "Option D rejects a perfectly valid Syringe A and wrongly recommends obsolete liquid sodium heparin (which dilutes pCO₂/HCO₃⁻ and binds ionized Ca²⁺).",
      ],
      sourceCitation:
        "CLSI C46-A2 (Blood Gas & pH Analysis); Biochemistry CSMLS 100 Recalls #70 & #95; Bishop 9th Ed., Ch. 16; CAMLPR DACUM PT-7 & EI-5.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 CLSI C46-A2 Canadian bench standard: Pre-filled dry balanced lithium-heparin plastic syringes analyzed within ≤30 min remain at room temperature (do NOT ice unless delay >30 min or extreme leukocytosis/thrombocytosis).",
      difficulty: "applied",
    },
    {
      id: "cc4-q14",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      stem: "A firefighter rescued from a house fire arrives confused with severe lactic acidosis, yet his bedside finger pulse oximeter (SpO₂) reads a reassuring 99%. Whole-blood CO-oximetry on the blood gas analyzer reveals 34% Carboxyhemoglobin (COHb). How does COHb shift the oxyhemoglobin dissociation curve (and alter P50), and why did the bedside pulse oximeter fail to detect hypoxia?",
      options: [
        "COHb shifts the curve to the RIGHT (higher P50, easier O₂ release); pulse oximeters only read hemoglobin in venous capillaries",
        "COHb shifts the curve to the LEFT (lower P50, tighter O₂ affinity impairing tissue oxygen unloading); 2-wavelength pulse oximeters cannot distinguish COHb from O₂Hb, whereas multi-wavelength CO-oximetry (480–640 nm) directly quantifies each hemoglobin fraction",
        "COHb shifts the curve to the RIGHT via the Bohr effect; CO-oximetry detects COHb using a Clark amperometric electrode",
        "COHb does not alter P50 or oxygen affinity; pulse oximeters overestimate SpO₂ solely because of skin soot pigmentation",
      ],
      correctIndex: 1,
      analogyRationale:
        "Oxygen Delivery Taxi! Remember 'CADET, face Right!' (↑CO₂, ↑Acid, ↑2,3-DPG, Exercise, ↑Temp → RIGHT shift = Release O₂). Carbon monoxide binds hemoglobin ~200× tighter than oxygen AND shifts remaining bound oxygen to the LEFT (lower P50, tighter affinity, LOCKING oxygen onto the taxi so tissues starve!). Standard 2-wavelength bedside pulse oximeters mistake bright-red COHb for O₂Hb and display a falsely reassuring 98–100% SpO₂, whereas multi-wavelength CO-oximetry (480–640 nm, CSMLS Recall #68!) directly measures O₂Hb, HHb, COHb, and MetHb!",
      distractorNotes: [
        "Option A reverses the shift direction — COHb, MetHb, HbF, alkalosis, hypothermia, and ↓2,3-DPG all shift the curve to the LEFT (lower P50, locking O₂).",
        "Option C reverses the shift direction AND confuses multi-wavelength spectrophotometric CO-oximetry with the Clark amperometric pO₂ electrode.",
        "Option D ignores CO's dramatic allosteric left shift on remaining heme sites and misattributes the classic 2-wavelength COHb spectral overlap error to soot.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 16 (Oxyhemoglobin Dissociation Curve & CO-Oximetry); Biochemistry CSMLS 100 Recall #68; CAMLPR DACUM EI-2 & EI-5.",
      difficulty: "applied",
    },
    {
      id: "cc4-q15",
      discipline: "chemistry",
      moduleId: "cc-4",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      stem: "An ICU arterial blood gas collected cleanly in a dry balanced lithium-heparin syringe (arrived within 8 minutes at room temperature, zero bubbles/clots; 3-level QC and primary standard phosphate pH buffers 6.84 and 7.38 in control) yields: pH 7.14 (critical <7.20), pCO₂ 74 mmHg (critical >65), pO₂ 48 mmHg (critical <55), HCO₃⁻ 24 mmol/L, and direct-ISE K⁺ 6.4 mmol/L (previous K⁺ 1 hour ago was 5.9 mmol/L; clear plasma). What is the mandatory Canadian reporting action under CAMLPR EI-5 and RC-3?",
      options: [
        "Hold the entire report until the blood gas analyzer performs a scheduled 2-point recalibration in 2 hours to double-check the low pH",
        "Auto-verify all results into the LIS without telephoning because ICU monitors automatically refresh every 15 minutes",
        "Confirm clinical plausibility against the prior ABG/K⁺ trend, release the verified critical results, and IMMEDIATELY telephone the ICU physician/clinical team with full closed-loop read-back (2 unique IDs, analytes, exact values), documenting recipient name, date, and time in the LIS",
        "Release only the pO₂ and pCO₂ values electronically and reject the K⁺ of 6.4 mmol/L as automatic hemolysis because whole blood cannot be visually checked",
      ],
      correctIndex: 2,
      analogyRationale:
        "CAMLPR EI-5 & RC-3 Gold Standard! Pre-analytical integrity is spotless, 3-level QC and primary phosphate buffers (pH 6.84 / 7.38, Recall #69!) passed, and the rising K⁺ (5.9 → 6.4 mmol/L) matches severe acute uncompensated respiratory acidosis (pH 7.14, pCO₂ 74, pO₂ 48 — acidemia drives K⁺ out of cells!). Every critical threshold is breached simultaneously: release verified results and IMMEDIATELY phone the ICU clinical team with mandatory full read-back and complete LIS audit documentation (recipient name, date, exact time)!",
      distractorNotes: [
        "Option A imposes a life-threatening 2-hour delay when QC and calibration are already verified in control.",
        "Option B violates mandatory Canadian accreditation and CAMLPR RC-3 standards — electronic EMR posting NEVER replaces immediate verbal telephone notification with read-back for critical values.",
        "Option D withholds a verified critical hyperkalemia value (6.4 mmol/L) that clearly trends from 5.9 mmol/L in severe acidemia (and the stem confirms clear plasma).",
      ],
      sourceCitation:
        "CAMLPR Clinical Chemistry DACUM EI-5 & RC-3 (Feb 2025); Accreditation Canada ISO 15189:2022 Critical Value Reporting; Biochemistry CSMLS 100 Recall #69.",
      is2026Update: true,
      canadaUpdateNote:
        "CAMLPR EI-5 & RC-3 require correlating verified ABGs against prior trends/therapy and executing immediate closed-loop telephone read-back with full LIS documentation for critical pH, blood gases, and electrolytes.",
      difficulty: "case",
    },
  ],
  sources: [
    "CAMLPR Clinical Chemistry Competency Profile & DACUM Table (Feb 2025): EI-1, EI-2, EI-4, EI-5, PT-1, PT-4, PT-7, PT-9, RC-1, RC-2, RC-3, RC-5",
    "Bishop ML, Fody EP, Van Siclen C, Mistler JM, Moy M. Clinical Chemistry: Principles, Techniques, and Correlations, 9th Ed. (2023), Ch. 5, 15 (Electrolytes) & Ch. 16 (Blood Gases, pH, and Buffer Systems)",
    "CLSI C46-A2: Blood Gas and pH Analysis and Related Measurements (Dry Balanced Lithium-Heparin Plastic Syringe & 30-Minute Room-Temperature Standard)",
    "Biochemistry CSMLS 100 Q&A Recalls (OCR-Verified Items #63, #68–71, #92–95: Indirect ISE Pseudohyponatremia, CO-Oximetry, Phosphate pH Buffers, 10-min Un-Iced ABG, Total CO₂, Room-Temp Glycolysis)",
    "The Michener Institute ML7111 Clinical Chemistry National Certification Review Topic Checklist (Electrolytes, Acid-Base Balance, Blood Gases, Anion Gap & Osmolality)",
    "Accreditation Canada Diagnostics ISO 15189:2022 & Canadian SI Clinical Chemistry Reference Standards",
  ],
};
