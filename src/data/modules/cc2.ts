import type { StudyModule } from "@/types/portal";

export const CC2_MODULE: StudyModule = {
  id: "cc-2",
  code: "CC-2",
  discipline: "chemistry",
  order: 2,
  title: "Quality Management, Westgard Rules, Method Validation & Lab Mathematics",
  subtitle:
    "Mastering Levey-Jennings charts, Westgard multi-rules (random vs. systematic errors), IQMH/EQA proficiency testing, diagnostic accuracy, and Canadian SI molarity, dilution, and Beer-Lambert math.",
  status: "ready",
  releasePhase: 2,
  estimatedMinutes: 95,
  dacumDomains: ["QA", "ER", "EI"],
  dacumSummary:
    "Covers CAMLPR Clinical Chemistry DACUM Quality Assurance (QA-1 to QA-10), Equipment and Resources (ER-1, ER-2), and Evaluation and Interpretation (EI-1, EI-2, EI-4, EI-6): accuracy vs. precision, Gaussian SD and CV%, Levey-Jennings shifts vs. trends, Westgard multi-rules (1-2s, 1-3s, 2-2s, R-4s, 4-1s, 10x), blood gas calibration, method/lot-to-lot validation, diagnostic sensitivity/specificity/PPV/NPV, Canadian EQA (IQMH/CMPT/ISO 15189:2022), POCT oversight, and Canadian SI molarity, dilution, and Beer-Lambert calculations.",
  audioUrl: "/audio/cc-2.mp3",
  audioDurationSec: 1410,
  podcastChapters: [
    {
      index: 0,
      title: "Factory Quality Line: Accuracy, Precision & Levey-Jennings",
      startSec: 0,
      analogyId: "cc2-a1",
      treeId: "cc2-tree-1",
      summary:
        "Dartboard accuracy vs. precision, SD and CV% comparison, Gaussian 68-95-99.7% curve, Levey-Jennings setup, and spotting abrupt Shifts vs. gradual Trends.",
    },
    {
      index: 1,
      title: "Airport Radar Alarm Tiers: Mastering Westgard Multi-Rules",
      startSec: 260,
      analogyId: "cc2-a1",
      treeId: "cc2-tree-1",
      summary:
        "1-2s warning-only rule, random error alarms (1-3s, R-4s), systematic alarms (2-2s, 4-1s, 10x), blood gas 1-point vs. 2-point calibration, and post-failure patient lookback.",
    },
    {
      index: 2,
      title: "Smoke-Alarm Stats, Method Validation & Canadian EQA (IQMH)",
      startSec: 560,
      analogyId: "cc2-a3",
      treeId: "cc2-tree-1",
      summary:
        "Sensitivity (SnNout), Specificity (SpPin), prevalence impact on PPV/NPV, lot-to-lot vs. shipment validation, POCT QC oversight, and ISO 15189:2022 Canadian EQA rules.",
    },
    {
      index: 3,
      title: "Kitchen Recipe Scaling: SI Molarity, Dilutions & Beer-Lambert",
      startSec: 860,
      analogyId: "cc2-a2",
      treeId: "cc2-tree-2",
      summary:
        "Canadian SI molarity mass prep, C1V1=C2V2 working solutions, 1:5 vs. 1+5 dilution traps, serial dilutions, >AMR linearity protocol, and Beer-Lambert A = 2 - log(%T).",
    },
    {
      index: 4,
      title: "Oral Rapid-Fire Drill: 5 Westgard, EQA & Lab Math Sprints",
      startSec: 1140,
      analogyId: "cc2-a2",
      treeId: "cc2-tree-2",
      summary:
        "Sam races through five real-world CAMLPR mental drills covering R-4s vs. shift troubleshooting, serial dilution math, Beer-Lambert %T conversion, and IQMH EQA ethics.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: Factory Quality Line: Accuracy, Precision & Levey-Jennings (Turns 1-12) ===
    {
      id: "cc2-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to Clinical Chemistry Module Two! In Module One we protected the patient before analysis began. Today we step right up to the chemistry analyzer and tackle Quality Management, Westgard Multi-Rules, Method Validation, and Canadian SI Lab Mathematics.",
    },
    {
      id: "cc2-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Honestly, Maya, Westgard rules and molarity math used to make my palms sweat. After years away from the bench, statistics and dilutions feel rusty. How do we make them click effortlessly?",
    },
    {
      id: "cc2-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "We skip dry textbook jargon and walk into a dart hall and a factory quality line! First, keep three big terms straight: Quality Control is the daily analytical check you run on your analyzer, Quality Assurance covers the entire total testing process from pre-analytical collection to post-analytical reporting, and a Quality Management System ties policies, staff training, inventory, and accreditation together. Inside Quality Control, every CAMLPR question boils down to two everyday ideas: are our darts hitting the bullseye, and are they landing in a tight cluster?",
    },
    {
      id: "cc2-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Hitting the bullseye versus landing in a tight cluster. That is accuracy versus precision, right?",
    },
    {
      id: "cc2-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Bullseye! Accuracy is how close your measurement sits to the true known value. Missing the bullseye consistently to the upper right means poor accuracy, also called bias or systematic error. Precision, or reproducibility, is how tightly your repeated throws cluster together, whether or not they hit center.",
    },
    {
      id: "cc2-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "So an analyzer can be super precise, hitting the exact same spot ten times straight, yet completely inaccurate because it is miscalibrated two units high?",
    },
    {
      id: "cc2-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Exactly! You can be precise without being accurate, like a bathroom scale that always reads five kilograms too heavy every morning. Conversely, darts scattered all over the wall mean poor precision from random error, and you can never trust accuracy once precision collapses.",
    },
    {
      id: "cc2-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "How do we measure precision numerically on the exam? Standard deviation and coefficient of variation, or C V percent?",
    },
    {
      id: "cc2-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Standard deviation, or S D, measures spread around the mean in the test's own units, such as millimoles per liter. Coefficient of variation, or C V percent, equals standard deviation divided by the mean, times one hundred. It lets you compare precision fairly across completely different concentrations or analyzers!",
    },
    {
      id: "cc2-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Walk me through an example! If Analyzer A has a mean of one hundred and an S D of three, while Analyzer B has a mean of two hundred and an S D of four, which one is more precise?",
    },
    {
      id: "cc2-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Do the quick mental math! Analyzer A is three divided by one hundred times one hundred, giving three percent C V. Analyzer B is four divided by two hundred times one hundred, giving only two percent C V. Lower C V percent ALWAYS means tighter precision! Relative to two hundred, Analyzer B is sharper.",
    },
    {
      id: "cc2-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Lower C V percent equals tighter precision, locked in! Now take me to the Levey-Jennings chart. Where do those lines come from, and how do we tell a shift from a trend?",
    },
    // === CHAPTER 1: Airport Radar Alarm Tiers: Mastering Westgard Multi-Rules (Turns 13-24) ===
    {
      id: "cc2-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture a Levey-Jennings chart as a factory quality conveyor belt built from the Gaussian bell curve. For each new control lot, your lab runs at least twenty control points across twenty separate days, never twenty times in a single hour, so your lab-specific mean and S D reflect real day-to-day reagent, temperature, and operator variation. In a healthy Gaussian curve, sixty eight point two percent of points sit within plus or minus one S D, ninety five point five percent within plus or minus two S D, and ninety nine point seven percent within plus or minus three S D.",
    },
    {
      id: "cc2-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Sixty eight, ninety five, ninety nine point seven! Healthy dots should bounce above and below the mean like a steady heartbeat. What happens when they stop bouncing normally?",
    },
    {
      id: "cc2-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Watch for two systematic patterns: shift versus trend. A SHIFT is an abrupt stair-step jump where points suddenly sit on one side of the mean starting on one specific day, triggered by a new reagent lot, bad calibrator, or fresh lamp. A TREND is a gradual uphill or downhill drift over six or more days, like a slowly leaking tire, caused by deteriorating reagent, evaporation, an aging lamp, or dirty probes.",
    },
    {
      id: "cc2-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Shift equals sudden stair step from a change event; trend equals slow tire leak from wear or decay. Now why do labs use Westgard multi-rules instead of rejecting every run whenever one dot crosses two S D?",
    },
    {
      id: "cc2-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "False alarms! Since ninety five point five percent of healthy points land within plus or minus two S D, roughly five percent of normal controls cross two S D by pure chance. With two control levels every morning, your false rejection rate nears ten percent! So Dr. James Westgard created an Airport Radar Alarm Tier system.",
    },
    {
      id: "cc2-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Airport Radar Alarm Tiers! Break down the yellow warning light versus the red rejection alarms.",
    },
    {
      id: "cc2-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Tier One is the Yellow Advisory Light: the one two s rule, where one control crosses plus or minus two S D. NEVER reject a run on one two s alone! It simply tells you to inspect the five red rejection rules. If all five pass, the run is acceptable and you release patient results.",
    },
    {
      id: "cc2-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "One two s is strictly a warning trigger! Now give me the Red Random-Error Alarms versus the Red Systematic-Error Alarms.",
    },
    {
      id: "cc2-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Red RANDOM-ERROR alarms are one three s and R four s. One three s means a single control shoots past plus or minus three S D. R four s means two controls in the SAME run land more than four S D apart on opposite sides, like Level One at plus two point three S D and Level Two at minus two point one S D, a four point four S D spread. Random error reflects a sudden glitch: air bubbles, fibrin clots, mis-pipetting, voltage spikes, or swapped sample cups.",
    },
    {
      id: "cc2-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Subtle exam detail: R four s applies WITHIN the same run, with one control high and the other low! What about Red SYSTEMATIC-ERROR alarms?",
    },
    {
      id: "cc2-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Red SYSTEMATIC-ERROR alarms are two two s, four one s, and ten x. Two two s fires when two consecutive controls cross plus or minus two S D on the SAME side, either across both levels in one run or one level across two runs. Four one s is four consecutive points beyond plus or minus one S D on the same side. Ten x is ten consecutive points on the same side of the mean, even inside one S D! Systematic error biases EVERY patient in one direction from calibration drift, bad calibrators, reagent lot bias, or temperature shift.",
    },
    {
      id: "cc2-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Whenever a red rule fires, I hold ALL patient results and troubleshoot the root cause first, never blindly re-running controls hoping they pass, and NEVER tweaking the analyzer target mean to make drifted dots look centered! Before leaving analyzers, an old Canadian recall asked about blood gas single-point versus two-point calibration. What is the difference?",
    },
    // === CHAPTER 2: Smoke-Alarm Stats, Method Validation & Canadian EQA (IQMH) (Turns 25-36) ===
    {
      id: "cc2-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Great recall catch! Blood gas analyzers run three control levels covering acidotic, normal, and alkalotic ranges. Single-point calibration runs between patient samples to correct electrode and instrument drift. Two-point calibration uses low and high standards at scheduled intervals to verify and correct electrode slope! Also lock in post-failure lookback under CAMLPR Q A three and Q A five: after fixing a failed analyzer and confirming repeat controls pass, ALWAYS re-test patient specimens analyzed since the last acceptable control run. If any erroneous result was already released, phone the clinician immediately and issue a traceable amended report in the L I S!",
    },
    {
      id: "cc2-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Single-point fixes drift, two-point fixes slope, and always look back to the last good control! Now for Method Validation: when a lab brings in a new reagent lot or new analyzer, what does Q A seven require?",
    },
    {
      id: "cc2-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "New analyzer validation tests within-run and between-day precision, accuracy or bias through patient comparison and recovery studies, Analytical Measurement Range linearity, Limit of Detection meaning the lowest amount distinguishable from zero versus Limit of Quantitation meaning the lowest amount measured with acceptable precision, sample carryover from high to low tubes, and verifying the local reference interval on at least twenty healthy local individuals. On the bench under Q A seven, separate two routine checks: a new shipment with the SAME lot number gets shipment verification to confirm cold-chain transit did not damage it, while a NEW reagent lot number MUST undergo formal lot-to-lot verification using patient samples and controls against the current lot so you catch any sudden shift before testing patients!",
    },
    {
      id: "cc2-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Same lot equals shipment check; new lot equals lot-to-lot verification! Now help me master diagnostic sensitivity, specificity, positive predictive value, and negative predictive value without mixing up denominators!",
    },
    {
      id: "cc2-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Picture a kitchen smoke alarm! Diagnostic SENSITIVITY asks: out of every real house fire, how many did the alarm catch? True Positives divided by True Positives plus False Negatives. A super-sensitive alarm rarely misses a real fire. Remember SnNout: high Sensitivity, Negative result rules OUT disease, making it ideal for screening!",
    },
    {
      id: "cc2-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "SnNout! If the super-sensitive alarm stays silent, you safely rule out a fire. Then specificity is the burnt-toast test?",
    },
    {
      id: "cc2-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Spot on! Diagnostic SPECIFICITY asks: out of every normal breakfast with zero fire, how often did the alarm stay quiet? True Negatives divided by True Negatives plus False Positives. A super-specific alarm ignores burnt toast, producing almost zero false alarms. Remember SpPin: high Specificity, Positive result rules IN disease, ideal for confirmation!",
    },
    {
      id: "cc2-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Sensitivity and specificity are built-in hardware traits of the smoke alarm. So how do Positive Predictive Value, P P V, and Negative Predictive Value, N P V, differ?",
    },
    {
      id: "cc2-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Predictive values answer the bedside question: if the alarm IS ringing right now, what is the chance there is a real fire? P P V equals True Positives divided by True Positives plus False Positives. N P V equals True Negatives divided by True Negatives plus False Negatives. Here is the huge CAMLPR trap: sensitivity and specificity do NOT change with disease prevalence, but P P V and N P V shift dramatically! Move a test from a high-risk emergency room to a low-prevalence wellness clinic, and fires get rare while burnt toast stays common, so P P V plunges while N P V climbs!",
    },
    {
      id: "cc2-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Prevalence drops, P P V plunges and N P V climbs! Now walk me through Canadian External Quality Assessment, or E Q A, and Point-of-Care Testing under 2026 Canadian standards.",
    },
    {
      id: "cc2-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "External Quality Assessment is an unannounced hospital fire drill graded by outside inspectors! Canadian labs enroll in I Q M H in Ontario, C M P T in British Columbia, C E Q A L, or C A P, aligned with Accreditation Canada and I S O fifteen one eighty nine. Under CAMLPR Q A one, follow four strict rules: reconstitute strictly per instructions; analyze E Q A samples identically to routine patient samples with zero special replicates or cherry-picking; NEVER phone or compare results with another lab before submission because inter-lab collusion is a severe accreditation breach; and have a second qualified technologist verify Canadian SI units and transcription!",
    },
    {
      id: "cc2-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And what is our 2026 Canada Update with I S O fifteen one eighty nine version twenty twenty two, especially for ward Point-of-Care Testing?",
    },
    // === CHAPTER 3: Kitchen Recipe Scaling: SI Molarity, Dilutions & Beer-Lambert (Turns 37-48) ===
    {
      id: "cc2-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Under I S O fifteen one eighty nine twenty twenty two, Canadian accreditation embraces risk-based quality management, integrating Individualized Quality Control Plans, or I Q C P, and Measurement Uncertainty alongside classical Westgard charts. Remember good documentation practice under Q A ten too: if you make a written logbook error, draw a single clean line through it, write the correction, and add your date and initials, never white-out or scribble it illegible! And under CAMLPR Q A two, the core lab actively governs nursing-operated Point-of-Care Testing: you audit P O C T control charts, open-vial strip expiry, refrigerator temperatures, and operator competency, and quarantine any expired strips or non-compliant glucometer immediately until control passes.",
    },
    {
      id: "cc2-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Quality management feels crystal clear now! Ready to tackle Canadian SI Lab Mathematics? Give me molarity, dilutions, and Beer-Lambert law in plain kitchen logic.",
    },
    {
      id: "cc2-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Welcome to Kitchen Recipe Scaling! Every chemistry calculation on the CAMLPR exam fits onto four recipe cards. Recipe Card One is SI Molarity: Mass in grams equals Molarity in moles per liter, times Molecular Weight in grams per mole, times Volume in liters.",
    },
    {
      id: "cc2-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Mass equals Molarity times Molecular Weight times Liters! Let us try one: making four liters of two moles per liter sodium chloride, molecular weight fifty eight point four grams per mole.",
    },
    {
      id: "cc2-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Plug straight in! Two times four is eight, and eight times fifty eight point four equals four hundred sixty seven point two grams of sodium chloride! Always dissolve solid solute in less than four liters of deionized water inside a volumetric flask first, then bring up to the exact four liter mark so volume displacement does not weaken your solution. Also keep Canadian SI unit conversions handy when reading older U S textbooks: millimoles per liter divided by one thousand gives moles per liter; glucose in milligrams per deciliter divided by eighteen converts to Canadian millimoles per liter, total calcium divides by four, cholesterol divides by thirty eight point six seven, and creatinine multiplies by eighty eight point four to reach micromoles per liter!",
    },
    {
      id: "cc2-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Dissolve first, then bring up to the volumetric mark! What is Recipe Card Two?",
    },
    {
      id: "cc2-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Recipe Card Two is Working Stock Dilutions: C one V one equals C two V two! Just keep units matched on both sides. Need four hundred milliliters of zero point seven five moles per liter hydrochloric acid from six point zero moles per liter stock? Zero point seven five times four hundred equals three hundred, divided by six point zero equals fifty milliliters of stock! And remember Module One: add those fifty milliliters of acid slowly INTO deionized water inside a chemical fume hood, then bring up to four hundred milliliters.",
    },
    {
      id: "cc2-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "C one V one equals C two V two is clean and fast! Now hit Recipe Card Three: out-of-linearity serum dilutions and that infamous one to five versus one plus five exam trap!",
    },
    {
      id: "cc2-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Picture mixing frozen orange juice concentrate in a pitcher! One can of concentrate PLUS four cans of water equals FIVE total cans. Dilution Factor ALWAYS equals Total Volume divided by Sample Volume: five divided by one equals five, a one in five dilution, so you multiply the readout by FIVE. Now watch the sneaky wording trap: if you mix one milliliter of serum PLUS five milliliters of saline, what is the total volume?",
    },
    {
      id: "cc2-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "One plus five equals SIX total milliliters! So one part serum plus five parts saline is a one in SIX dilution, dilution factor six!",
    },
    {
      id: "cc2-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "You dodged Canada's favorite math trap! And for SERIAL dilutions across multiple tubes, ALWAYS MULTIPLY the step dilution factors, never add them: three one in two dilutions equal two times two times two, giving one in eight, and a one in five followed by a one in two equals a one in ten dilution. On the bench, separate two linearity ceilings cleanly: the Analytical Measurement Range, or A M R, is the undiluted linear range, whereas the Clinical Reportable Range, or C R R, is the maximum validated range including approved dilutions. When a high glucose or enzyme flags above A M R, never release an extrapolation! Dilute with S O P approved diluent like isotonic saline, confirm the diluted value sits inside linear A M R, multiply by the dilution factor without exceeding the validated C R R, and check the patient Delta Check to rule out I V fluid contamination before phoning a critical value!",
    },
    {
      id: "cc2-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Multiply serial factors, stay inside A M R and C R R, and check the delta check! Bring home Recipe Card Four: Beer-Lambert Law and percent transmittance!",
    },
    // === CHAPTER 4: Oral Rapid-Fire Drill: 5 Westgard, EQA & Lab Math Sprints (Turns 49-58) ===
    {
      id: "cc2-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Recipe Card Four is Beer-Lambert Law: Absorbance is directly proportional to concentration inside the linear range, while Percent Transmittance drops logarithmically. Lock in the master conversion: absorbance equals two minus log percent transmittance! Four instant landmarks: one hundred percent transmittance is a water blank, log one hundred is two, giving absorbance zero point zero zero. Ten percent transmittance has log ten equal to one, giving absorbance one point zero zero. One percent transmittance gives absorbance two point zero zero. Fifty percent transmittance gives zero point three zero! And to calculate an unknown concentration from a standard at the same wavelength, take unknown absorbance divided by standard absorbance, times standard concentration.",
    },
    {
      id: "cc2-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "One hundred percent T is zero, fifty percent T is zero point three zero, ten percent T is one, and one percent T is two! Fire up our five-question oral rapid-fire drill, Maya!",
    },
    {
      id: "cc2-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Clock is running! Question One, Westgard sprint: Morning glucose Level One control plots at plus two point four S D, and Level Two in the exact same run plots at minus two point two S D. Which rule fired, what error type, and what action?",
    },
    {
      id: "cc2-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "One two s flashes yellow, so I inspect rejection rules. Opposite sides of the mean give a four point six S D gap within the same run! That breaks R four s, signaling RANDOM error! Hold patient results, check for bubbles, clots, or pipetting glitches, load fresh controls, and confirm pass before releasing.",
    },
    {
      id: "cc2-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Flawless! Question Two: Right after loading a new cholesterol reagent pack, six consecutive control runs abruptly jump and sit around plus one point six S D. Shift or trend, which rule, and what fix?",
    },
    {
      id: "cc2-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Abrupt jump after a reagent change is a SHIFT, meaning SYSTEMATIC error! Six straight points beyond plus one S D breaks four one s. Hold patient results, verify lot-to-lot records and calibrator, recalibrate, confirm repeat controls pass, and re-run patient samples tested since the pack changed!",
    },
    {
      id: "cc2-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question Three, dilution math sprint: Serum A L T flags above linearity. You mix one hundred microliters of serum with four hundred microliters of approved diluent, and the analyzer reads one hundred eighty units per liter. What final A L T do you report?",
    },
    {
      id: "cc2-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Total volume is one hundred plus four hundred, equaling five hundred microliters. Dilution Factor equals five hundred divided by one hundred, which is five! Multiply one hundred eighty times five for nine hundred units per liter, never multiplying by four!",
    },
    {
      id: "cc2-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Boom! Question Four, Beer-Lambert sprint: A five point zero millimoles per liter glucose standard gives absorbance zero point two five, and a patient unknown reads ten percent transmittance. What are the patient absorbance and Canadian SI glucose concentration?",
    },
    {
      id: "cc2-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Absorbance equals two minus log percent transmittance! Log ten is one, so two minus one equals absorbance one point zero zero. Ratio against the standard: one point zero zero divided by zero point two five is four, times five point zero gives twenty point zero millimoles per liter!",
    },
    {
      id: "cc2-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Final buzzer beater, Question Five! An I Q M H chemistry proficiency sample arrives. A coworker suggests running it in triplicate and calling a friend at the sister hospital to compare potassium before uploading. How do you respond under CAMLPR Q A one and I S O fifteen one eighty nine?",
    },
    {
      id: "cc2-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Hard stop! External proficiency testing is an unannounced fire drill: we MUST run E Q A identically to routine patient samples with zero extra replicates, NEVER phone or compare results with another lab because collusion is a serious accreditation violation, and have a second qualified technologist verify Canadian SI units and decimal places before submission. Every piece from Levey-Jennings shifts and Westgard rules to molarity, serial dilutions, and Beer-Lambert math finally clicks together. Bring on the interactive decision trees and Module Two mastery quiz!",
    },
  ],
  analogies: [
    {
      id: "cc2-a1",
      title: "Levey-Jennings Charts, Westgard Multi-Rules & Error Classification",
      metaphorTitle: "The Factory Quality Line, Dartboard & Airport Radar Alarm Tiers",
      everydayParallel:
        "Picture a dartboard paired with an airport radar tower. Hitting the bullseye is Accuracy; landing darts in a tight cluster is Precision. On your quality conveyor belt (Levey-Jennings chart), a sudden jump to a new shelf is a Shift (someone swapped parts), while a slow uphill creep is a Trend (a worn tire slowly leaking air). Instead of shutting down the airport for every yellow advisory blip (1-2s), radar triggers red shutdown alarms only when a real random glitch (1-3s, R-4s) or systematic drift (2-2s, 4-1s, 10x) strikes.",
      labReality:
        "Establish lab-specific Mean and SD from ≥20 daily QC values (Gaussian: ±1 SD = 68.2%, ±2 SD = 95.5%, ±3 SD = 99.7%). Precision is compared via CV% = (SD ÷ Mean) × 100 (lower CV% = tighter precision). Apply Westgard multi-rules: 1-2s is a WARNING only (~9–10% false alarm across 2 levels) that triggers checking the rejection rules. Random error rules (1-3s, within-run R-4s) flag bubbles, clots, or pipetting glitches. Systematic error rules (2-2s, 4-1s, 10x) flag calibration drift, bad calibrators, reagent lot shifts, or aging lamps. Hold patient results on any rejection rule, fix the root cause (never 'QC shop'), confirm repeat QC passes, and re-run patient specimens analyzed since the last acceptable QC.",
      svgType: "westgard-lj",
      keyTakeaways: [
        "1-2s = WARNING ONLY (never reject a run on 1-2s alone; inspect all rejection rules first).",
        "Random Error rejection: 1-3s (1 point > ±3 SD) and R-4s (two controls in the SAME run > 4 SD apart on opposite sides).",
        "Systematic Error rejection: 2-2s (2 consecutive > ±2 SD same side), 4-1s (4 consecutive > ±1 SD same side), and 10x (10 consecutive same side of mean).",
        "Shift = abrupt step change (new reagent lot, calibrator, bulb); Trend = gradual drift over ≥6 days (deteriorating reagent, evaporation, aging lamp).",
      ],
      canadaUpdate2026: {
        title: "Risk-Based QC, Westgard Sigma Rules & PBRTQC (ISO 15189:2022)",
        legacyNote:
          "Older bench SOPs sometimes relied on a rigid single ±2 SD cutoff (producing high false rejections) or fixed daily schedules without evaluating clinical risk.",
        modernRule:
          "Modern Canadian labs combine Westgard multi-rules with ISO 15189:2022 risk-based QC planning (IQCP), Six Sigma quality metrics, and Patient-Based Real-Time QC (PBRTQC) moving averages — and always mandate documented post-failure patient lookback and amended reports (QA-3).",
      },
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 3 & 4 (Quality Management & Method Evaluation); Westgard QC Multi-Rules; CAMLPR Chemistry DACUM QA-4, QA-5, QA-6 & ER-2 (Feb 2025).",
    },
    {
      id: "cc2-a2",
      title: "Canadian SI Lab Mathematics: Molarity, Dilutions & Beer-Lambert Law",
      metaphorTitle: "Kitchen Recipe Scaling & Frozen Orange Juice Concentrate",
      everydayParallel:
        "Preparing reagents and diluting high patient specimens works just like scaling a kitchen recipe or mixing frozen orange juice concentrate. One can of orange juice concentrate PLUS four cans of water makes FIVE total cans in the pitcher — a 1:5 dilution (factor 5), NOT 1:4! And diluting a diluted pitcher a second time multiplies the factors together. Meanwhile, shining a flashlight through darker tea follows Beer-Lambert's law: twice the tea strength doubles the light absorbed (Absorbance), while transmitted light (%T) drops logarithmically.",
      labReality:
        "Master four high-yield Canadian SI equations: (1) Molarity Mass Prep: Mass (g) = mol/L × MW (g/mol) × Volume (L) — dissolve solid first, then bring up (q.s.) to exact final volume in a volumetric flask. (2) Working Dilutions: C₁V₁ = C₂V₂ (match units on both sides; always add Acid to Water in a fume hood!). (3) Sample Dilutions & Serial Dilutions: DF = Total Volume ÷ Sample Volume (1 part + 4 parts = 1:5, DF = 5; 1 part + 5 parts = 1:6, DF = 6; serial dilutions multiply: 1:5 × 1:2 = 1:10). Verify diluted reading falls inside linear AMR, multiply by DF, and never exceed validated CRR. (4) Beer-Lambert & %T: A = εbc, A = 2 − log(%T) (100%T → 0.00; 10%T → 1.00; 1%T → 2.00; 50%T → 0.30), and C_u = (A_u ÷ A_s) × C_s.",
      svgType: "lab-math-scales",
      keyTakeaways: [
        "Mass (g) = Molarity (mol/L) × MW (g/mol) × Volume (L) — dissolve and q.s. to final mark in volumetric flask.",
        "1:5 dilution = 1 part serum + 4 parts diluent (Total 5, DF = 5); '1 + 5' = 1 part + 5 parts (Total 6, DF = 6)!",
        "Serial dilutions MULTIPLY individual dilution factors (e.g., 1:5 then 1:2 = 1:10, DF = 10 — never add them!).",
        "Beer-Lambert landmarks: A = 2 − log(%T) → 100%T = 0.00, 50%T = 0.30, 10%T = 1.00, 1%T = 2.00; CV% = (SD ÷ Mean) × 100.",
      ],
      canadaUpdate2026: {
        title: "Strict Canadian SI Conversions vs. US Textbook Units",
        legacyNote:
          "Bishop 9th Ed. and US review books frequently frame molarity/dilution and analyte calculations in mg/dL, mEq/L, and conventional US reference ranges.",
        modernRule:
          "2026 CAMLPR strictly uses Canadian SI units (mmol/L, µmol/L, g/L, U/L). Key SI conversions to recognize: Glucose (mg/dL ÷ 18 = mmol/L), Total Ca²⁺ (mg/dL ÷ 4 = mmol/L), Cholesterol (mg/dL ÷ 38.67 = mmol/L), Creatinine (mg/dL × 88.4 = µmol/L), Bilirubin (mg/dL × 17.1 = µmol/L).",
      },
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 1 & 4; CAMLPR Chemistry DACUM QA-4, EI-2 & EI-4 (Feb 2025); ML7111 Michener Chemistry Checklist.",
    },
    {
      id: "cc2-a3",
      title: "Method Validation, Diagnostic Accuracy & Canadian EQA (IQMH / ISO 15189)",
      metaphorTitle: "The Smoke-Alarm Trade-Off & Unannounced Hospital Fire Drill",
      everydayParallel:
        "A smoke alarm illustrates diagnostic statistics effortlessly: a super-sensitive alarm catches every real house fire (High Sensitivity → SnNout, rules OUT fire when silent), while a super-specific alarm ignores burnt toast so it rarely cries wolf (High Specificity → SpPin, rules IN fire when ringing). Move that same alarm to a fire-proof neighborhood (low prevalence) and most rings become burnt-toast false alarms (PPV plunges!). External Quality Assessment (EQA) is an unannounced outside fire drill — it only proves real safety if you respond identically to a real shift with zero cheating or calling neighboring stations.",
      labReality:
        "Diagnostic Sensitivity = TP / (TP + FN) (best for screening) and Specificity = TN / (TN + FP) (best for confirmation); both are intrinsic test properties unaffected by prevalence. Predictive values — PPV = TP / (TP + FP) and NPV = TN / (TN + FN) — shift dramatically with disease prevalence (lower prevalence → lower PPV, higher NPV). Under CAMLPR QA-7, validate/verify precision, accuracy/bias, AMR/linearity, LoD/LoQ, carryover, and reference intervals; perform shipment verification for same-lot deliveries and formal lot-to-lot verification for every NEW reagent lot. Under QA-1 and QA-2, run Canadian EQA samples (IQMH, CMPT, CAP) identically to patient samples with zero special handling or inter-lab collusion, have a second qualified MLT check transcription/SI units, and actively oversee nursing-run POCT meters, temperatures, expiry dates, and QC logs.",
      svgType: "westgard-lj",
      keyTakeaways: [
        "SnNout: High Sensitivity [TP/(TP+FN)] rules OUT disease when negative (screening); SpPin: High Specificity [TN/(TN+FP)] rules IN disease when positive (confirmation).",
        "Lower disease prevalence → PPV drops sharply while NPV increases (Sensitivity & Specificity stay unchanged).",
        "QA-7 Lot Checks: Same reagent lot = Shipment verification; NEW reagent lot = formal Lot-to-Lot verification using patient samples & QC.",
        "QA-1 EQA Ethics: Run identically to patient specimens, zero special replicates, ZERO inter-lab communication/referral, verify SI units + 2nd qualified review.",
      ],
      canadaUpdate2026: {
        title: "ISO 15189:2022 Risk-Based QC (IQCP) & Canadian EQA Programs (IQMH / CMPT)",
        legacyNote:
          "Older US study guides reference CLIA-only proficiency testing rules, legacy ISO 15189:2012 checklists, and treat POCT oversight separately from core lab accreditation.",
        modernRule:
          "Accreditation Canada Diagnostics and provincial bodies (IQMH in Ontario, CMPT in BC, CEQAL) enforce ISO 15189:2022, which integrates risk-based quality management, Individualized Quality Control Plans (IQCP), Measurement Uncertainty (MU), and mandatory laboratory oversight of Point-of-Care Testing (POCT, CAMLPR QA-2) under one unified standard.",
      },
      sourceCitation:
        "ISO 15189:2022 (Accreditation Canada Diagnostics); IQMH & CMPT Canadian EQA Guidelines; CAMLPR Chemistry DACUM QA-1, QA-2 & QA-7 (Feb 2025); Bishop 9th Ed., Ch. 3.",
    },
  ],
  decisionTrees: [
    {
      id: "cc2-tree-1",
      title: "Westgard QC Violation on the Chemistry Analyzer — Step-by-Step Troubleshooting Tree",
      subtitle:
        "Apply Westgard multi-rules, distinguish random glitches from systematic shifts/trends, resolve analyzer failures, and protect patient safety via post-failure lookback.",
      dacumCodes: ["QA-3", "QA-4", "QA-5", "QA-6", "ER-2"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "At 07:30 on the automated chemistry bench, a Level 1 glucose QC result plots outside +2 SD (triggering a 1-2s alert) on the Levey-Jennings chart. What is your FIRST immediate step?",
          analogyHint:
            "Airport Radar Alarm Tiers: 1-2s is a YELLOW advisory light (~9–10% false alarm across 2 levels) — never shut down the airport OR wave planes through blindly before checking the red alarms!",
          options: [
            {
              label:
                "Treat 1-2s as a WARNING trigger only: briefly hold patient results and inspect ALL Westgard rejection rules (1-3s, 2-2s, R-4s, 4-1s, 10x) across both QC levels.",
              nextId: "rule-triage",
              isBestPractice: true,
              feedback:
                "Exact Westgard protocol! 1-2s triggers multi-rule inspection without causing unnecessary false rejections.",
            },
            {
              label:
                "Immediately reject the entire run, discard the reagent pack, and recalibrate without looking at Level 2 or prior runs.",
              nextId: "rule-triage",
              isBestPractice: false,
              feedback:
                "Over-reaction! Rejecting on 1-2s alone yields ~9–10% false rejections across 2 control levels — inspect the rejection rules first.",
            },
            {
              label:
                "Release all morning patient results immediately since 1-2s is only a warning and never indicates a real failure.",
              nextId: "rule-triage",
              isBestPractice: false,
              feedback:
                "DANGER! 1-2s is the gateway check — you MUST verify that 1-3s, 2-2s, R-4s, 4-1s, and 10x have NOT fired before releasing any patient results.",
            },
          ],
        },
        "rule-triage": {
          id: "rule-triage",
          prompt:
            "You inspect both Level 1 and Level 2 glucose QC points alongside the past 10 days on the Levey-Jennings chart. Which exact pattern do you observe?",
          analogyHint:
            "Separate the three radar states: Isolated 1-2s (clear), Opposite/Extreme spike (Random: 1-3s or R-4s), or Same-Side clustering (Systematic: 2-2s, 4-1s, 10x).",
          options: [
            {
              label:
                "ONLY Level 1 sits at +2.1 SD; Level 2 is at −0.2 SD and all prior 10 runs bounce tightly around the mean (zero rejection rules violated).",
              nextId: "term-1-2s-pass",
              isBestPractice: true,
              feedback:
                "All five rejection rules pass! This isolated 1-2s warning is within expected Gaussian probability.",
            },
            {
              label:
                "Level 1 spikes to +3.4 SD (1-3s) OR Level 1 plots at +2.3 SD while Level 2 plots at −2.1 SD in the SAME run (R-4s, spread = 4.4 SD).",
              nextId: "random-check",
              isBestPractice: true,
              feedback:
                "Red Random-Error alarm! Hold ALL patient results immediately and hunt for acute mechanical/sampling glitches.",
            },
            {
              label:
                "Both Level 1 (+2.2 SD) and Level 2 (+2.4 SD) exceed +2 SD on the SAME side (2-2s), OR 4+ consecutive points exceed +1 SD (4-1s) / 10 consecutive sit above mean (10x).",
              nextId: "systematic-check",
              isBestPractice: true,
              feedback:
                "Red Systematic-Error alarm! Hold ALL patient results — every patient sample is being biased in the same direction.",
            },
          ],
        },
        "random-check": {
          id: "random-check",
          prompt:
            "A RANDOM ERROR rejection rule (1-3s or R-4s) has fired, and patient results are held. What is the correct targeted troubleshooting action?",
          analogyHint:
            "Random glitch = one erratic dart throw! Check physical sample handling (bubbles, clots, probe, fresh QC vial) — NEVER blindly re-run hoping for luck ('QC shopping').",
          options: [
            {
              label:
                "Inspect the QC cup and probe for air bubbles, foam, fibrin clots, evaporation, or cup mix-up; check sample aspiration, load a fresh properly mixed QC aliquot, and repeat QC.",
              nextId: "post-fix-verify",
              isBestPractice: true,
              feedback:
                "Textbook ER-2 / QA-6 troubleshooting! Targeting physical sampling/pipetting causes resolves acute random errors safely.",
            },
            {
              label:
                "Repeatedly re-run the exact same untouched QC cup three more times until one reading happens to land inside ±2 SD, then release patients.",
              nextId: "post-fix-verify",
              isBestPractice: false,
              feedback:
                "TRAP ('QC shopping')! Blindly re-running QC without investigating hides genuine analyzer imprecision and jeopardizes patient care.",
            },
          ],
        },
        "systematic-check": {
          id: "systematic-check",
          prompt:
            "A SYSTEMATIC ERROR rejection rule (2-2s, 4-1s, or 10x) has fired, and patient results are held. Distinguish Shift vs. Trend on the Levey-Jennings chart to choose the exact fix:",
          analogyHint:
            "Sudden stair-step Shift → look at what just changed (reagent lot, calibrator, bulb); gradual leaking-tire Trend → inspect aging lamp, reagent decay, evaporation, or temperature drift.",
          options: [
            {
              label:
                "Abrupt SHIFT right after loading a new reagent pack → verify reagent expiry & lot-to-lot validation, inspect calibrator integrity, recalibrate, and repeat both QC levels.",
              nextId: "post-fix-verify",
              isBestPractice: true,
              feedback:
                "Exact root-cause targeting! Abrupt shifts almost always trace back to a new reagent lot, calibrator prep, or recent hardware swap.",
            },
            {
              label:
                "Gradual TREND climbing steadily over 7 days → inspect deteriorating/evaporated reagent, aging photometer lamp, dirty cuvettes/probes, or reaction bath temperature, perform maintenance, recalibrate, and repeat QC.",
              nextId: "post-fix-verify",
              isBestPractice: true,
              feedback:
                "Spot on! Trends reflect progressive reagent decay, evaporation, lamp wear, or temperature drift requiring maintenance + recalibration.",
            },
            {
              label:
                "Adjust the target QC mean upward in the analyzer software so the drifted dots appear centered again.",
              nextId: "post-fix-verify",
              isBestPractice: false,
              feedback:
                "SERIOUS VIOLATION! Never alter established QC means or SD limits to mask systematic bias — fix the analytical error itself!",
            },
          ],
        },
        "post-fix-verify": {
          id: "post-fix-verify",
          prompt:
            "After completing targeted troubleshooting and corrective action, both Level 1 and Level 2 repeat QC now plot cleanly within ±1 SD! What MUST you verify regarding patient samples next?",
          analogyHint:
            "Factory Recall Check: fixing the conveyor belt at 08:30 does not fix defective bottles bottled at 08:00 — always inspect everything produced since the last passing check!",
          options: [
            {
              label:
                "Audit all patient specimens analyzed since the LAST acceptable in-control QC run — re-run every affected specimen and check whether any results were already released.",
              nextId: "released-check",
              isBestPractice: true,
              feedback:
                "Mandatory QA-5 & QA-3 patient protection! Patient lookback ensures zero biased results linger in the EMR.",
            },
            {
              label:
                "Release the held morning patient batch as-is without re-testing because the fresh repeat QC just passed.",
              nextId: "released-check",
              isBestPractice: false,
              feedback:
                "TRAP! Those patient samples were measured while the analyzer was out of control — they MUST be re-analyzed under verified in-control QC.",
            },
          ],
        },
        "released-check": {
          id: "released-check",
          prompt:
            "You audit the LIS verification timestamps back to the last good QC run. Which situation applies to your shift?",
          analogyHint:
            "Held in middleware → re-run & release cleanly; already released with a clinically significant error → phone clinician immediately + traceable amended report (QA-3).",
          options: [
            {
              label:
                "Zero patient results were released (middleware held all specimens); re-run the held batch under verified QC, log corrective actions (QA-4), and release valid results.",
              nextId: "term-resolved",
              isBestPractice: true,
              feedback:
                "Clean containment! Re-testing held specimens under verified QC protects every patient.",
            },
            {
              label:
                "One inpatient critical glucose (2.1 mmol/L) was already auto-verified during the out-of-control window, and re-testing under valid QC gives 4.6 mmol/L.",
              nextId: "term-amended",
              isBestPractice: true,
              feedback:
                "Act immediately! An erroneous critical value requires urgent verbal clinician notification plus a formal LIS amended report.",
            },
          ],
        },
        "term-1-2s-pass": {
          id: "term-1-2s-pass",
          prompt: "Resolution reached: Isolated 1-2s warning cleared.",
          isTerminal: true,
          outcomeTitle: "1-2s Warning Only — Document Observation & Release Patient Results",
          outcomeAction:
            "Because none of the Westgard rejection rules (1-3s, 2-2s, R-4s, 4-1s, 10x) were violated, the analytical run is statistically in control. Document the 1-2s warning per SOP, monitor the next QC run closely so a 2-2s systematic error does not develop, and release verified patient results promptly.",
          canadaRule:
            "CAMLPR QA-5 & QA-6: 1-2s is strictly a warning trigger (~9–10% natural rate across 2 controls); reject runs only when a Westgard rejection rule fails.",
        },
        "term-resolved": {
          id: "term-resolved",
          prompt: "Resolution reached: QC failure resolved and held patient batch re-tested.",
          isTerminal: true,
          outcomeTitle: "Root Cause Fixed → Repeat QC Passed → Re-Run Held Batch & Log (QA-4)",
          outcomeAction:
            "Confirm both QC levels are back in control, re-analyze every patient specimen tested since the last acceptable QC run, verify delta checks, and release the valid results. Record full troubleshooting details, lot numbers, calibration confirmation, and repeat QC values in the analyzer maintenance/QC logbook (QA-4, ER-2).",
          canadaRule:
            "CAMLPR QA-4, QA-5, QA-6 & ER-2: Never release patient results during a Westgard rejection; document all corrective actions and repeat QC confirmation.",
        },
        "term-amended": {
          id: "term-amended",
          prompt: "Resolution reached: Erroneous released result caught via QC patient lookback.",
          isTerminal: true,
          outcomeTitle: "Urgent Clinician Notification + Traceable LIS Amended Report (QA-3)",
          outcomeAction:
            "Immediately phone the patient's clinical team/physician to alert them that the previously reported 2.1 mmol/L glucose was analytically invalid and the verified result is 4.6 mmol/L (obtain read-back!). Issue a formal amended report in the LIS preserving the original audit trail — never silently delete or overwrite released data — documenting the name of the individual notified, exact date/time of communication, and root-cause incident report (QA-3).",
          canadaRule:
            "CAMLPR QA-3 & QA-10: Erroneous released results require immediate clinical notification, formal traceable amended reports, and documented non-compliance investigation.",
        },
      },
    },
    {
      id: "cc2-tree-2",
      title: "Out-of-Linearity High Glucose / Enzyme Dilution & Verification Tree",
      subtitle:
        "Execute Canadian SI manual/auto dilution math, avoid the 1:5 vs. 1+5 trap, stay within AMR/CRR limits, and catch IV contamination via Delta Checks.",
      dacumCodes: ["EI-1", "EI-2", "EI-4", "QA-4", "QA-5", "RC-1"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "An emergency department serum sample flags `>AMR` (exceeds the Analytical Measurement Range upper linearity limit of 41.6 mmol/L) for Glucose on the chemistry analyzer. What is your FIRST step?",
          analogyHint:
            "Beyond the Beer-Lambert straight-line zone, substrate depletion and stray light bend the curve — NEVER release an extrapolated number above AMR!",
          options: [
            {
              label:
                "Hold the result (never release an unverified extrapolation above AMR), consult the method SOP for the validated dilution factor, Clinical Reportable Range (CRR), and approved diluent.",
              nextId: "diluent-choice",
              isBestPractice: true,
              feedback:
                "Exact Canadian SOP! Values exceeding AMR are non-linear and invalid until diluted back into the validated linear range.",
            },
            {
              label:
                "Report the analyzer's raw extrapolated number of 52.0 mmol/L immediately because the patient is waiting in the ER.",
              nextId: "diluent-choice",
              isBestPractice: false,
              feedback:
                "TRAP! Releasing unverified >AMR readings risks massive underestimation from substrate depletion or non-linearity.",
            },
          ],
        },
        "diluent-choice": {
          id: "diluent-choice",
          prompt:
            "The SOP specifies an initial manual 1:5 dilution (500 µL total volume) using approved isotonic saline (0.9% NaCl) or manufacturer diluent. Which pipetting recipe creates a TRUE 1:5 dilution?",
          analogyHint:
            "Frozen Orange Juice Pitcher: Dilution Factor = Total Volume ÷ Sample Volume! 1 can concentrate + 4 cans water = 5 total cans (1:5).",
          options: [
            {
              label:
                "Pipette 100 µL patient serum + 400 µL approved diluent (total 500 µL; DF = 500 ÷ 100 = 5), mix gently and thoroughly.",
              nextId: "amr-check",
              isBestPractice: true,
              feedback:
                "Spot on! 1 part serum + 4 parts diluent = 5 total parts = true 1:5 dilution (DF = 5).",
            },
            {
              label:
                "Pipette 100 µL patient serum + 500 µL approved diluent (total 600 µL).",
              nextId: "amr-check",
              isBestPractice: false,
              feedback:
                "Classic 1:5 vs. 1+5 CAMLPR trap! 100 µL serum + 500 µL diluent equals 600 µL total, which is a 1:6 dilution (DF = 6)!",
            },
            {
              label:
                "Pipette 100 µL patient serum + 400 µL deionized water instead of the SOP-approved diluent.",
              nextId: "amr-check",
              isBestPractice: false,
              feedback:
                "Matrix error! Always use the SOP-approved diluent (e.g., isotonic saline or manufacturer diluent); deionized water can distort enzyme stability and protein matrix.",
            },
          ],
        },
        "amr-check": {
          id: "amr-check",
          prompt:
            "You analyze the properly mixed 1:5 dilution on the chemistry analyzer (Glucose AMR: 0.6–41.6 mmol/L). Inspect the diluted analyzer readout:",
          analogyHint:
            "The diluted readout MUST fall squarely inside the linear AMR — if it is STILL >AMR, step up to a higher SOP-validated dilution without exceeding CRR.",
          options: [
            {
              label:
                "The 1:5 diluted glucose reads 11.4 mmol/L (squarely inside the mid-linear AMR of 0.6–41.6 mmol/L).",
              nextId: "calc-step",
              isBestPractice: true,
              feedback:
                "Perfect linear reading! Now multiply cleanly by the Dilution Factor (not the diluent parts).",
            },
            {
              label:
                "The 1:5 diluted sample STILL flags `>AMR` (>41.6 mmol/L — or for a massive enzyme like ALT, still exceeds upper linearity).",
              nextId: "redilute-branch",
              isBestPractice: true,
              feedback:
                "Still above linear range! Proceed to a higher validated dilution while checking the method's maximum CRR limit.",
            },
          ],
        },
        "redilute-branch": {
          id: "redilute-branch",
          prompt:
            "The 1:5 diluted reading still exceeds the upper AMR. How do you proceed under Canadian method validation rules?",
          analogyHint:
            "Serial dilutions MULTIPLY (1:5 then 1:2 = 1:10), and you may NEVER dilute past the method's maximum validated Clinical Reportable Range (CRR).",
          options: [
            {
              label:
                "Perform the next SOP-validated dilution (e.g., 1:10 directly or a 1:2 dilution of the 1:5 = 1:10 serial dilution) within the maximum validated CRR; if still above CRR, report as `>CRR` per SOP.",
              nextId: "term-crr-cap",
              isBestPractice: true,
              feedback:
                "Exact QA-7 / EI-4 standard! Serial dilutions multiply (5 × 2 = 10) and must stop at the validated CRR ceiling.",
            },
            {
              label:
                "Dilute 1:1000 far beyond the SOP's validated 1:20 CRR cap just to get an exact number.",
              nextId: "term-crr-cap",
              isBestPractice: false,
              feedback:
                "Invalid! Over-diluting past the validated CRR magnifies tiny pipetting errors and matrix effects — report `>CRR` (e.g., `>832 mmol/L` or SOP cap).",
            },
          ],
        },
        "calc-step": {
          id: "calc-step",
          prompt:
            "Your 1:5 diluted specimen reads 11.4 mmol/L inside the linear AMR. Calculate the final undiluted patient glucose in Canadian SI units:",
          analogyHint:
            "Always multiply the diluted readout by the Dilution Factor (Total Volume ÷ Sample Volume = 5), NEVER by the 4 parts of saline!",
          options: [
            {
              label:
                "11.4 mmol/L × 5 (Dilution Factor) = 57.0 mmol/L — now inspect the patient's Delta Check, electrolytes, and clinical context before releasing.",
              nextId: "delta-critical",
              isBestPractice: true,
              feedback:
                "Exact math (11.4 × 5 = 57.0 mmol/L) AND sharp clinical reflex checking the Delta Check before calling a panic value!",
            },
            {
              label:
                "11.4 mmol/L × 4 (parts of saline diluent) = 45.6 mmol/L — release immediately.",
              nextId: "delta-critical",
              isBestPractice: false,
              feedback:
                "Math trap! Multiplying by 4 (saline parts) instead of 5 (total parts) under-reports the patient's true glucose by 11.4 mmol/L!",
            },
          ],
        },
        "delta-critical": {
          id: "delta-critical",
          prompt:
            "Before finalizing Glucose = 57.0 mmol/L (critical high >25.0 mmol/L), you check the LIS Delta Check and clinical profile. Which clinical picture appears?",
          analogyHint:
            "EI-4 Plausibility Gate: an abrupt impossible jump paired with diluted Na⁺/K⁺/Cl⁻ screams dextrose IV contamination; matching acidosis/ketones confirms true life-threatening DKA/HHS!",
          options: [
            {
              label:
                "Glucose 2 hours ago was 5.4 mmol/L (massive Delta Check fail!), Na⁺ dropped from 140 to 112 mmol/L, and a D5W IV line is running in the drawn arm.",
              nextId: "term-iv-trap",
              isBestPractice: true,
              feedback:
                "Incredible save! High glucose + simultaneously diluted electrolytes proves IV dextrose contamination!",
            },
            {
              label:
                "New ER admission with Diabetic Ketoacidosis (DKA): high anion gap metabolic acidosis, elevated beta-hydroxybutyrate/ketones, no IV contamination.",
              nextId: "term-critical-call",
              isBestPractice: true,
              feedback:
                "Clinically consistent life-threatening critical glucose — phone the ER physician immediately with read-back!",
            },
          ],
        },
        "term-crr-cap": {
          id: "term-crr-cap",
          prompt: "Resolution reached: Higher validated dilution / CRR boundary applied.",
          isTerminal: true,
          outcomeTitle: "Dilute Within Validated CRR Only (Or Report `>CRR` Per SOP)",
          outcomeAction:
            "Use only SOP-validated dilutions (remember serial dilutions MULTIPLY, e.g., 1:5 followed by 1:2 = 1:10). Verify the final diluted readout sits cleanly within the linear AMR and multiply by total DF. If the specimen still exceeds the maximum validated Clinical Reportable Range (CRR), stop diluting and report the official upper CRR boundary (e.g., `>[CRR]`) per institutional SOP, documenting the dilution factor in the LIS.",
          canadaRule:
            "CAMLPR QA-7 & EI-4: AMR is the undiluted linear range; CRR is the maximum validated range including approved dilutions — never report unvalidated extrapolations.",
        },
        "term-iv-trap": {
          id: "term-iv-trap",
          prompt: "Resolution reached: Delta Check caught IV dextrose fluid contamination.",
          isTerminal: true,
          outcomeTitle: "IV Contamination Detected — Hold Spurious Critical & Redraw Opposite Arm",
          outcomeAction:
            "Do NOT release the spurious 57.0 mmol/L glucose (which could trigger lethal insulin administration in a normoglycemic patient!). Phone the ER nurse to confirm venipuncture proximity to the D5W infusion, document the Delta Check / IV contamination in the LIS (EI-4, QA-9), and request a fresh redraw from the opposite arm (or below the IV site after pausing per hospital protocol).",
          canadaRule:
            "CAMLPR EI-4 & SC-9: Always investigate abrupt Delta Check failures paired with diluted electrolytes (↓Na⁺, ↓K⁺, ↓Cl⁻) before releasing critical values.",
        },
        "term-critical-call": {
          id: "term-critical-call",
          prompt: "Resolution reached: Verified critical hyperglycemia (57.0 mmol/L).",
          isTerminal: true,
          outcomeTitle: "Release Verified 57.0 mmol/L + Immediate Critical Value Phone Call & Read-Back",
          outcomeAction:
            "Verify the dilution factor calculation (11.4 × 5 = 57.0 mmol/L) and clinical correlation, release the result in the LIS noting the 1:5 dilution, and IMMEDIATELY telephone the ER physician/ordering clinician. Perform mandatory full read-back (patient's two unique identifiers, analyte, exact SI value `57.0 mmol/L`) and document the recipient's full name, date, and exact time in the LIS.",
          canadaRule:
            "CAMLPR EI-4, QA-9 & RC: Verified critical values (e.g., Adult Glucose >25.0 mmol/L or <2.5 mmol/L) require immediate clinician phone notification with documented read-back.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Westgard Multi-Rules (Warning vs. Rejection)",
      rule: "1-2s = WARNING ONLY (triggers inspection of rejection rules). Random Error Rejection: 1-3s (1 point > ±3 SD) & R-4s (2 controls SAME run > 4 SD apart). Systematic Error Rejection: 2-2s (2 consecutive > ±2 SD same side), 4-1s (4 consecutive > ±1 SD same side), 10x (10 consecutive same side of mean).",
      siValue: "1-2s warn · 1-3s/R-4s rand · 2-2s/4-1s/10x sys",
      examTrap:
        "NEVER reject a run on 1-2s alone (~9–10% false rejection across 2 controls), and NEVER 'QC shop' by re-running the same vial without troubleshooting!",
    },
    {
      category: "Levey-Jennings: Gaussian SD, Shift vs. Trend",
      rule: "Establish lab Mean & SD from ≥20 daily QC runs. Gaussian curve: ±1 SD = 68.2%, ±2 SD = 95.5%, ±3 SD = 99.7%. SHIFT = abrupt step jump (new reagent lot, bad calibrator, bulb swap). TREND = gradual steady slope ≥6 days (deteriorating reagent, evaporation, aging lamp, dirty probe).",
      siValue: "68.2% (±1s) · 95.5% (±2s) · 99.7% (±3s)",
      examTrap:
        "Both Shift and Trend represent SYSTEMATIC error — if QC fails, re-run ALL patient specimens analyzed since the last acceptable QC run!",
    },
    {
      category: "Accuracy, Precision, SD & CV%",
      rule: "Accuracy = closeness to true value (error = bias / systematic). Precision = reproducibility on repeat testing (error = random). CV% = (SD ÷ Mean) × 100 allows comparing precision across different concentration levels or instruments.",
      siValue: "CV% = (SD ÷ Mean) × 100 (lower = better)",
      examTrap:
        "A larger raw SD does NOT automatically mean worse precision! Compare CV%: SD 4 at Mean 200 (CV = 2.0%) is MORE precise than SD 3 at Mean 100 (CV = 3.0%).",
    },
    {
      category: "Diagnostic Stats: Sensitivity, Specificity, PPV & NPV",
      rule: "Sensitivity = TP/(TP+FN) (SnNout: high sensitivity negative rules OUT — best for screening). Specificity = TN/(TN+FP) (SpPin: high specificity positive rules IN — best for confirmation). PPV = TP/(TP+FP); NPV = TN/(TN+FN).",
      siValue: "Low Prevalence → ↓↓ PPV · ↑ NPV",
      examTrap:
        "Sensitivity and Specificity are intrinsic test traits that do NOT change with disease prevalence — PPV and NPV change dramatically with prevalence!",
    },
    {
      category: "Canadian SI Molarity & C₁V₁ = C₂V₂",
      rule: "Mass (g) = Molarity (mol/L) × MW (g/mol) × Volume (L) — dissolve solid first, then bring up (q.s.) to final mark in a volumetric flask. Working stock dilution: C₁V₁ = C₂V₂ (match units on both sides; always add Acid → Water in fume hood).",
      siValue: "NaCl MW = 58.44 · Glucose MW = 180.16",
      examTrap:
        "Converting US to Canadian SI: Glucose mg/dL ÷ 18 = mmol/L; Ca²⁺ ÷ 4 = mmol/L; Cholesterol ÷ 38.67 = mmol/L; Creatinine × 88.4 = µmol/L; Bilirubin × 17.1 = µmol/L.",
    },
    {
      category: "Dilution Factor vs. Ratio (1:5 vs. 1+5) & Serials",
      rule: "Dilution Factor (DF) = Total Volume ÷ Sample Volume. 1 part serum + 4 parts diluent = 5 total parts = 1:5 dilution (multiply × 5). 1 part serum + 5 parts diluent = 6 total parts = 1:6 dilution (multiply × 6). Serial dilutions MULTIPLY factors (1:5 × 1:2 = 1:10).",
      siValue: "DF = Total Vol ÷ Sample Vol",
      examTrap:
        "NEVER add serial dilution factors (1:5 then 1:2 is 1:10, NOT 1:7!), NEVER multiply by diluent parts alone, and never dilute beyond the validated CRR!",
    },
    {
      category: "Beer-Lambert Law & %T → Absorbance",
      rule: "A = εbc (Absorbance is directly proportional to concentration within linear AMR; %T decreases logarithmically). Conversion: A = 2 − log₁₀(%T). Ratio shortcut: C_u = (A_u ÷ A_s) × C_s.",
      siValue: "100%T→0 · 50%T→0.30 · 10%T→1 · 1%T→2",
      examTrap:
        "Watch the 10%T vs. 1%T mental-math trap: log(10) = 1 so A = 2 − 1 = 1.00; log(1) = 0 so A = 2 − 0 = 2.00! Blood gas 1-pt cal fixes drift; 2-pt cal fixes slope.",
    },
    {
      category: "Canadian EQA (IQMH / CMPT), POCT & ISO 15189:2022",
      rule: "Run EQA proficiency specimens identically to routine patient samples in normal workflow — zero special treatment, zero extra replicates, ZERO inter-lab communication/collusion, verify SI units + 2nd qualified review (QA-1). Lab actively audits ward POCT QC, expiry & temps (QA-2). New reagent lot requires formal lot-to-lot verification (QA-7).",
      siValue: "ISO 15189:2022 · IQMH / CMPT / CAP",
      examTrap:
        "ISO 15189:2022 integrates risk-based QC (IQCP), Measurement Uncertainty (MU), and POCT governance into Canadian lab accreditation — phoning another hospital to verify an EQA number is a severe accreditation violation!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "cc2-q1",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "QA",
      dacumCode: "QA-6",
      stem: "A Canadian hospital chemistry laboratory collects 20 daily runs of a new Level 1 serum potassium quality control lot, establishing a Mean of 4.20 mmol/L and a Standard Deviation (SD) of 0.15 mmol/L. Assuming a normal Gaussian distribution, what is the ±2 SD warning range on the Levey-Jennings chart, and approximately what percentage of valid in-control points should fall within it?",
      options: [
        "4.05 to 4.35 mmol/L; approximately 68.2% of valid in-control points",
        "3.90 to 4.50 mmol/L; approximately 95.5% of valid in-control points",
        "3.75 to 4.65 mmol/L; approximately 99.7% of valid in-control points",
        "3.90 to 4.50 mmol/L; approximately 99.7% of valid in-control points",
      ],
      correctIndex: 1,
      analogyRationale:
        "Think of the Gaussian bell curve behind your Levey-Jennings quality line! Two standard deviations equal 2 × 0.15 = 0.30 mmol/L, giving 4.20 − 0.30 = 3.90 mmol/L up to 4.20 + 0.30 = 4.50 mmol/L. In a Gaussian distribution, 68.2% of points sit within ±1 SD, 95.5% sit within ±2 SD, and 99.7% sit within ±3 SD — which is why ~5% of healthy control dots naturally cross ±2 SD by pure chance!",
      distractorNotes: [
        "Option A calculates the ±1 SD range (4.20 ± 0.15 = 4.05–4.35 mmol/L, 68.2%) rather than ±2 SD.",
        "Option C calculates the ±3 SD range (4.20 ± 0.45 = 3.75–4.65 mmol/L, 99.7%) rather than ±2 SD.",
        "Option D gives the right ±2 SD bounds (3.90–4.50 mmol/L) but pairs them with the ±3 SD percentage (99.7% instead of 95.5%).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 3 (Quality Management); CAMLPR Chemistry DACUM QA-4 & QA-6.",
      difficulty: "foundational",
    },
    {
      id: "cc2-q2",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "QA",
      dacumCode: "QA-6",
      stem: "During method verification of two automated serum creatinine analyzers, Analyzer A produces a Mean of 100 µmol/L with an SD of 3.0 µmol/L, while Analyzer B produces a Mean of 200 µmol/L with an SD of 4.0 µmol/L. What are their Coefficient of Variation (CV%) values, and which analyzer demonstrates superior analytical precision?",
      options: [
        "Analyzer A = 3.0%, Analyzer B = 2.0%; Analyzer B demonstrates superior precision",
        "Analyzer A = 3.0%, Analyzer B = 2.0%; Analyzer A demonstrates superior precision",
        "Analyzer A = 33.3%, Analyzer B = 50.0%; Analyzer A demonstrates superior precision",
        "Analyzer A = 3.0%, Analyzer B = 4.0%; Analyzer A demonstrates superior precision because its raw SD is smaller",
      ],
      correctIndex: 0,
      analogyRationale:
        "Dartboard Precision Check! CV% = (SD ÷ Mean) × 100 normalizes spread relative to concentration so you can compare apples to apples: Analyzer A = (3.0 ÷ 100) × 100 = 3.0%, while Analyzer B = (4.0 ÷ 200) × 100 = 2.0%. A LOWER CV% always indicates tighter clustering and superior precision — Analyzer B wins even though its raw SD (4.0) looked numerically larger!",
      distractorNotes: [
        "Option B computes the right CV% values but reverses the interpretation — lower CV%, not higher CV%, equals tighter precision.",
        "Option C inverts the CV% equation by computing (Mean ÷ SD) instead of (SD ÷ Mean) × 100.",
        "Option D forgets to divide Analyzer B's SD by its Mean (200 µmol/L), falling for the raw-SD trap.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 3 & 4; CAMLPR Chemistry DACUM QA-6 & QA-7.",
      difficulty: "foundational",
    },
    {
      id: "cc2-q3",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "ER",
      dacumCode: "ER-2",
      stem: "During an evening chemistry shift, Level 1 serum calcium QC plots at +3.3 SD while Level 2 plots at +0.2 SD. Both control levels had been tightly centered near the mean all week. Which Westgard multi-rule is violated, what type of error is most likely, and what is the correct immediate action?",
      options: [
        "1-2s warning only; release patient results immediately and re-check QC tomorrow morning",
        "2-2s systematic error; discard all unopened calcium reagent kits and change the QC mean",
        "1-3s rejection indicating random error; hold patient results, inspect for air bubbles, probe clots, or pipetting errors, and repeat QC after troubleshooting",
        "R-4s rejection indicating systematic error; recalibrate immediately without inspecting the sample probe",
      ],
      correctIndex: 2,
      analogyRationale:
        "Airport Radar Alarm Tiers! A single dot blasting past ±3 SD triggers the red 1-3s rejection rule (99.7% of valid points stay inside ±3 SD!). Because the other level and prior runs are normal, this screams RANDOM error (acute bubble, tiny clot, voltage glitch, or mis-pipetted cup). Hold patient results, troubleshoot the physical cause (never blindly 'QC shop'), and confirm repeat QC passes before releasing!",
      distractorNotes: [
        "Option A stops at the 1-2s warning and misses the obvious 1-3s rejection violation (> +3.0 SD).",
        "Option B misidentifies the rule as 2-2s (only one control exceeded ±2 SD) and suggests the forbidden practice of altering QC means.",
        "Option D misidentifies the rule as R-4s (spread here is 3.3 − 0.2 = 3.1 SD, < 4 SD) and misclassifies R-4s as systematic rather than random.",
      ],
      sourceCitation:
        "Westgard Multi-Rule QC; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 3; CAMLPR Chemistry DACUM QA-6 & ER-2.",
      difficulty: "applied",
    },
    {
      id: "cc2-q4",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "QA",
      dacumCode: "QA-6",
      stem: "On a morning chemistry analyzer run for serum sodium, Level 1 QC plots at −2.3 SD and Level 2 QC plots at −2.2 SD within the exact same analytical run. Which Westgard multi-rule has been violated, and what type of analytical error does it primarily indicate?",
      options: [
        "R-4s, indicating random error across the two control levels",
        "1-2s only, meaning the run is acceptable with a warning footnote",
        "1-3s, indicating acute pipetting random error",
        "2-2s (within-run), indicating systematic error such as calibration drift or reagent lot bias",
      ],
      correctIndex: 3,
      analogyRationale:
        "Watch the signs carefully! Both Level 1 (−2.3 SD) and Level 2 (−2.2 SD) broke past −2 SD on the EXACT SAME SIDE of the mean within the same run — that is textbook within-run 2-2s, a red SYSTEMATIC error alarm! Both levels shifted downward together because of calibration drift, electrode bias, or reagent issue. (By contrast, R-4s requires opposite sides >4 SD apart; here the gap is only 0.1 SD!)",
      distractorNotes: [
        "Option A confuses same-side (−2.3 and −2.2, gap = 0.1 SD) with opposite-side R-4s (e.g., +2.3 and −2.1, gap = 4.4 SD).",
        "Option B fails to apply the multi-rule tree after the 1-2s warning fired.",
        "Option C is incorrect because neither point exceeded ±3.0 SD.",
      ],
      sourceCitation:
        "Westgard QC Multi-Rules; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 3; CAMLPR Chemistry DACUM QA-5 & QA-6.",
      difficulty: "case",
    },
    {
      id: "cc2-q5",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "QA",
      dacumCode: "QA-6",
      stem: "Reviewing a monthly Levey-Jennings chart for serum total cholesterol, you observe that over the past 10 consecutive days, QC points have crept progressively upward from +0.4 SD to +1.9 SD (with the last 5 points all exceeding +1.0 SD), and no reagent lot change occurred. How do you classify this pattern and its most probable cause?",
      options: [
        "Random error spike caused by an isolated air bubble in today's sample probe",
        "Systematic trend violating 4-1s and 10x, most likely caused by gradual reagent deterioration, evaporation, or an aging photometer lamp",
        "Systematic shift violating 1-3s, most likely caused by loading a brand-new reagent lot this morning",
        "Normal Gaussian variation because no single point crossed ±2 SD",
      ],
      correctIndex: 1,
      analogyRationale:
        "Factory Quality Line: a gradual, progressive uphill slope over 6+ days is a classic TREND (slow leaking tire), reflecting systematic drift from deteriorating or evaporating reagents, an aging spectrophotometer lamp, or dirty cuvettes/probes. Notice it triggers BOTH 4-1s (last 5 points > +1 SD same side) and 10x (10 consecutive points above the mean) even though zero points crossed ±2 SD!",
      distractorNotes: [
        "Option A describes an acute single-point random glitch, not a 10-day progressive upward drift.",
        "Option C confuses a gradual trend with an abrupt shift (which jumps suddenly right after a lot/calibrator change) and mislabels it 1-3s.",
        "Option D misses the entire power of 4-1s and 10x: systematic bias can wreck patient accuracy long before a point crosses ±2 SD!",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 3; CAMLPR Chemistry DACUM QA-5 & QA-6.",
      difficulty: "applied",
    },
    {
      id: "cc2-q6",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "ER",
      dacumCode: "ER-1",
      stem: "A Canadian hospital blood gas analyzer automatically performs a single-point calibration between patient specimens and a scheduled two-point calibration at regular intervals, alongside three levels of QC (low, normal, high). What is the distinct analytical purpose of single-point versus two-point calibration?",
      options: [
        "Single-point calibration corrects electrode and instrument drift; two-point calibration verifies and corrects electrode slope",
        "Single-point calibration corrects electrode slope; two-point calibration compensates only for ambient room humidity",
        "Single-point calibration replaces daily quality control; two-point calibration verifies sample hemolysis",
        "Both single-point and two-point calibrations measure identical parameters and are interchangeable",
      ],
      correctIndex: 0,
      analogyRationale:
        "Picture tuning a guitar string versus checking the whole fretboard! A single-point calibration checks one reference standard frequently between patient samples to correct baseline electrode/instrument DRIFT. A two-point calibration measures both a low and a high standard to verify and adjust the electrode SLOPE (proportional response across the range). And 3 levels of QC verify performance across acidotic, normal, and alkalotic clinical zones!",
      distractorNotes: [
        "Option B reverses drift and slope — two points are mathematically required to define a line's slope!",
        "Option C violates basic QA principles: calibration NEVER replaces independent Quality Control materials.",
        "Option D ignores the fundamental mathematical difference between correcting baseline intercept (1-point drift) and response gradient (2-point slope).",
      ],
      sourceCitation:
        "Biochemistry CSMLS 100 Q&A Recalls #31–33; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 16 (Blood Gases); CAMLPR Chemistry DACUM ER-1 & QA-5.",
      difficulty: "applied",
    },
    {
      id: "cc2-q7",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "QA",
      dacumCode: "QA-7",
      stem: "Your chemistry department receives a new delivery of automated serum albumin reagent packs bearing a DIFFERENT reagent lot number from the pack currently running on the analyzer. Under CAMLPR QA-7 and ISO 15189:2022, what verification must be completed before placing this new lot into routine clinical use?",
      options: [
        "No testing is required because the manufacturer already provided a Certificate of Analysis",
        "Visual box inspection alone (shipment verification) is sufficient for any new reagent lot",
        "Perform formal lot-to-lot verification using patient specimens and QC compared against the current reagent lot to confirm absence of clinically significant bias",
        "Run a single deionized water blank and immediately adjust the analyzer's reference interval if QC shifts",
      ],
      correctIndex: 2,
      analogyRationale:
        "CAMLPR QA-7 draws a sharp line between two receiving checks: a new shipment with the SAME lot number needs shipment verification (confirming transit/temperature integrity), whereas a NEW reagent lot number ALWAYS requires formal lot-to-lot verification (running paired patient samples and QC on old vs. new lots) to catch reagent bias or shifts before patient results are affected!",
      distractorNotes: [
        "Option A violates ISO 15189 and CAMLPR QA-7 — manufacturer certificates never substitute for on-site lot-to-lot verification.",
        "Option B confuses shipment verification (same lot number) with mandatory lot-to-lot verification (new lot number).",
        "Option D is scientifically invalid — a water blank cannot detect calibration shift or matrix bias, and labs never arbitrarily tweak reference intervals to hide reagent bias.",
      ],
      sourceCitation:
        "CAMLPR Clinical Chemistry DACUM QA-7 (Feb 2025); CLSI EP26; ISO 15189:2022; Bishop 9th Ed., Ch. 4.",
      difficulty: "applied",
    },
    {
      id: "cc2-q8",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A rapid cardiac screening assay is evaluated on 200 emergency department patients, yielding 45 True Positives, 5 False Negatives, 120 True Negatives, and 30 False Positives. What are the assay's Diagnostic Sensitivity and Specificity, and what happens to its Positive Predictive Value (PPV) if the exact same test is deployed in a low-prevalence community wellness clinic?",
      options: [
        "Sensitivity = 80.0%, Specificity = 90.0%; PPV increases markedly in the low-prevalence clinic",
        "Sensitivity = 60.0%, Specificity = 96.0%; Sensitivity and Specificity both drop in the low-prevalence clinic",
        "Sensitivity = 90.0%, Specificity = 80.0%; PPV remains completely unchanged regardless of disease prevalence",
        "Sensitivity = 90.0%, Specificity = 80.0%; PPV decreases markedly in the low-prevalence clinic (while NPV rises)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Smoke-Alarm Stats! Sensitivity = TP ÷ (TP + FN) = 45 ÷ (45 + 5) = 45 ÷ 50 = 90.0% (catches 90% of real fires!). Specificity = TN ÷ (TN + FP) = 120 ÷ (120 + 30) = 120 ÷ 150 = 80.0% (stays quiet for 80% of normal breakfasts). Sensitivity and Specificity are intrinsic hardware traits of the assay, whereas PPV depends heavily on disease prevalence: in a low-prevalence wellness clinic, real fires are rare while false alarms stay common, so PPV plunges sharply while NPV increases!",
      distractorNotes: [
        "Option A swaps Sensitivity (90%) and Specificity (80%) and reverses the prevalence effect on PPV.",
        "Option B actually calculates the study's PPV (45/75 = 60.0%) and NPV (120/125 = 96.0%) instead of Sensitivity and Specificity, and wrongly claims Sensitivity/Specificity shift with prevalence.",
        "Option C nails Sensitivity and Specificity but misses the crucial prevalence rule: PPV drops dramatically as prevalence decreases.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 4 (Method Evaluation & Diagnostic Efficiency); CAMLPR Chemistry DACUM EI-1.",
      difficulty: "case",
    },
    {
      id: "cc2-q9",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "QA",
      dacumCode: "QA-1",
      stem: "Your Canadian hospital chemistry laboratory receives a scheduled IQMH External Quality Assessment (EQA / proficiency testing) survey for electrolytes and renal function. Which handling procedure complies with CAMLPR QA-1 and Accreditation Canada ISO 15189:2022 standards?",
      options: [
        "Assign the senior lead technologist to analyze each EQA vial in triplicate on the newest analyzer and submit the average value closest to the peer target",
        "Reconstitute strictly per kit instructions, test EQA specimens in the regular patient workflow without special treatment, verify Canadian SI units/decimals, and have a second qualified MLT review transcription before submission",
        "Phone the sister hospital across town to compare your serum potassium and creatinine results before uploading so both labs avoid a failing grade",
        "Send the EQA sample to the regional reference laboratory for confirmation whenever a control looks slightly near +1.5 SD",
      ],
      correctIndex: 1,
      analogyRationale:
        "Unannounced Fire Drill Rule! EQA only proves your lab is safe for real Canadian patients when you handle proficiency specimens IDENTICALLY to routine patient samples inside your regular workflow (no special replicates, no cherry-picking staff). Under CAMLPR QA-1 and ISO 15189:2022, carefully follow reconstitution instructions, double-check SI units/decimal places with a second qualified individual before submission, and NEVER collude with or refer EQA specimens to another lab!",
      distractorNotes: [
        "Option A violates EQA integrity by giving proficiency specimens special triplicate treatment and cherry-picked staffing not given to real patients.",
        "Option C constitutes inter-laboratory collusion, a severe accreditation violation under IQMH, CAP, and ISO 15189:2022.",
        "Option D constitutes forbidden proficiency test referral — never send EQA samples to another laboratory!",
      ],
      sourceCitation:
        "CAMLPR Clinical Chemistry DACUM QA-1 (Feb 2025); IQMH Proficiency Testing Manual; Accreditation Canada ISO 15189:2022.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian hospital labs participate in IQMH (Ontario), CMPT (BC), CEQAL, or CAP under ISO 15189:2022; inter-lab EQA comparison prior to submission is strictly prohibited.",
      difficulty: "applied",
    },
    {
      id: "cc2-q10",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "QA",
      dacumCode: "QA-2",
      stem: "During your monthly laboratory Point-of-Care Testing (POCT) audit on a hospital surgical ward, you discover a ward glucometer whose QC log shows two consecutive days of unaddressed out-of-range high controls alongside an open vial of glucose strips 10 days past its open-vial expiry date. Under CAMLPR QA-2 and ISO 15189:2022, what is the required MLT action?",
      options: [
        "Remove and discard the expired strips immediately, lock out or halt testing on the non-compliant meter until valid QC passes, document the non-compliance, and notify nursing leadership to assess affected patient results and arrange retraining",
        "Leave the strips on the ward until the box is empty since nurses operate POCT independently of the core laboratory",
        "Sign off the monthly POCT audit as compliant after verbally reminding one nurse to replace the strips next week",
        "Re-date the open vial label with today's date so the strips can remain in use for 30 more days",
      ],
      correctIndex: 0,
      analogyRationale:
        "Under CAMLPR QA-2 and ISO 15189:2022, Point-of-Care Testing performed by non-laboratory staff falls directly under the laboratory's quality management umbrella! Expired test strips and unaddressed failed QC put ward insulin dosing at serious risk. Immediately quarantine/discard expired reagents, halt testing (lock out meter) until valid QC passes, log the deficiency (QA-3), and collaborate with nursing leadership to review potentially affected patient results and refresh operator competency.",
      distractorNotes: [
        "Option B falsely abdicates laboratory oversight — ISO 15189:2022 explicitly brings POCT under core laboratory accreditation standards.",
        "Option C falsifies compliance records and leaves patients exposed to erroneous bedside glucose testing.",
        "Option D is fraudulent reagent alteration violating QA-4, QA-8, and patient safety.",
      ],
      sourceCitation:
        "CAMLPR Clinical Chemistry DACUM QA-2, QA-3 & QA-8 (Feb 2025); ISO 15189:2022 (POCT Annex/Integration); IQMH POCT Guidelines.",
      is2026Update: true,
      canadaUpdateNote:
        "ISO 15189:2022 directly incorporates POCT governance (formerly standalone ISO 22870), requiring active lab auditing of POCT QC, reagent open-vial expiry, temperatures, and risk-based IQCP controls.",
      difficulty: "applied",
    },
    {
      id: "cc2-q11",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "PT",
      dacumCode: "QA-4",
      stem: "You need to prepare 2.5 L of a 0.40 mol/L sodium chloride (NaCl; molecular weight = 58.44 g/mol) stock buffer solution for the chemistry bench. What mass of solid NaCl is required, and how should it be brought to volume?",
      options: [
        "23.38 g of NaCl dissolved in deionized water and brought up (q.s.) to a final volume of 2.5 L",
        "146.10 g of NaCl dissolved in deionized water and brought up (q.s.) to a final volume of 2.5 L",
        "58.44 g of NaCl dissolved in deionized water and brought up (q.s.) to a final volume of 2.5 L",
        "365.25 g of NaCl added directly on top of 2.5 L of deionized water",
      ],
      correctIndex: 2,
      analogyRationale:
        "Kitchen Recipe Card #1: Mass (g) = Molarity (mol/L) × MW (g/mol) × Volume (L). Plug in cleanly: 0.40 mol/L × 58.44 g/mol × 2.5 L. Notice 0.40 × 2.5 = 1.00 mol total needed! Therefore 1.00 × 58.44 = 58.44 g of NaCl! Dissolve the salt in a smaller volume of deionized water inside a volumetric flask first, then bring up (q.s.) to the exact 2.5 L calibration mark so solute displacement does not dilute your molarity.",
      distractorNotes: [
        "Option A computes 0.40 × 58.44 = 23.38 g (mass for only 1.0 L, forgetting to multiply by 2.5 L).",
        "Option B computes 2.5 × 58.44 = 146.10 g (mass for a 1.0 mol/L solution, forgetting × 0.40 mol/L).",
        "Option D divides by 0.40 instead of multiplying (58.44 × 2.5 ÷ 0.40 = 365.25 g) AND wrongly adds solid on top of 2.5 L of water.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 1 (Laboratory Mathematics); CAMLPR Chemistry DACUM QA-4 & PT.",
      difficulty: "applied",
    },
    {
      id: "cc2-q12",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "PT",
      dacumCode: "ER-1",
      stem: "You must prepare 400 mL of 0.75 mol/L hydrochloric acid (HCl) working reagent from a concentrated 6.0 mol/L HCl stock bottle. What volume of stock HCl is required, and what mandatory Canadian safety procedure applies?",
      options: [
        "50.0 mL of 6.0 mol/L HCl added slowly into deionized water inside a chemical fume hood, then brought up (q.s.) to 400 mL total volume",
        "50.0 mL of 6.0 mol/L HCl placed into the flask first, followed by pouring 350 mL of deionized water directly onto the acid",
        "80.0 mL of 6.0 mol/L HCl added slowly into deionized water inside a chemical fume hood, then brought up (q.s.) to 400 mL total volume",
        "30.0 mL of 6.0 mol/L HCl added slowly into deionized water inside a Class II Biological Safety Cabinet, then brought up to 400 mL",
      ],
      correctIndex: 0,
      analogyRationale:
        "Kitchen Recipe Card #2: C₁V₁ = C₂V₂! Set up 6.0 mol/L × V₁ = 0.75 mol/L × 400 mL → 6.0 × V₁ = 300 → V₁ = 300 ÷ 6.0 = 50.0 mL of concentrated stock HCl! Then layer on Module 1 safety: 'Do what you oughta, add Acid to Water' slowly inside an externally exhausted chemical fume hood (NEVER a recirculating Class II BSC!), then bring up (q.s.) to exactly 400 mL.",
      distractorNotes: [
        "Option B gets the right 50.0 mL volume but triggers violent exothermic splattering by pouring water INTO concentrated acid!",
        "Option C miscalculates the algebra (400 ÷ 5 = 80.0 mL instead of 300 ÷ 6.0 = 50.0 mL).",
        "Option D both miscalculates the volume (30.0 mL) and wrongly uses a recirculating Class II BSC for volatile corrosive acid fumes instead of a chemical fume hood.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 1; Health Canada WHMIS 2015; CAMLPR Chemistry DACUM SF-4 & PT.",
      difficulty: "applied",
    },
    {
      id: "cc2-q13",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "A patient with acute toxic hepatitis has a serum ALT exceeding the analyzer's upper linearity (`>AMR`). You pipette 100 µL of patient serum into 400 µL of SOP-approved diluent, mix thoroughly, and then pipette 100 µL of that first dilution into 100 µL of diluent. The analyzer reads 245 U/L (comfortably within the linear AMR) on this second dilution. What final undiluted serum ALT should you report?",
      options: [
        "1,225 U/L",
        "1,715 U/L",
        "1,960 U/L",
        "2,450 U/L",
      ],
      correctIndex: 3,
      analogyRationale:
        "Frozen Orange Juice Serial Dilution! Step 1: 100 µL serum + 400 µL diluent = 500 µL total → DF₁ = 500 ÷ 100 = 5 (a 1:5 dilution). Step 2: 100 µL of Tube 1 + 100 µL diluent = 200 µL total → DF₂ = 200 ÷ 100 = 2 (a 1:2 dilution). Serial dilution factors ALWAYS MULTIPLY: Total DF = 5 × 2 = 10 (a 1:10 dilution)! Final undiluted ALT = 245 U/L × 10 = 2,450 U/L!",
      distractorNotes: [
        "Option A (245 × 5 = 1,225 U/L) forgets the second 1:2 dilution step.",
        "Option B (245 × 7 = 1,715 U/L) falls for the classic serial-dilution trap of ADDING dilution factors (5 + 2 = 7) instead of MULTIPLYING (5 × 2 = 10)!",
        "Option C (245 × 4 × 2 = 1,960 U/L) uses diluent parts (4) instead of total parts (5) in the first dilution!",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 1 (Dilutions & Serial Dilutions); CAMLPR Chemistry DACUM EI-4 & QA-5.",
      difficulty: "case",
    },
    {
      id: "cc2-q14",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      stem: "On a calibrated spectrophotometer obeying Beer-Lambert's law at 340 nm, a 5.0 mmol/L glucose standard yields an absorbance of 0.250, while a patient specimen yields a transmittance reading of 10% T. What is the patient specimen's Absorbance and final Canadian SI glucose concentration?",
      options: [
        "Absorbance = 0.100; Glucose = 2.0 mmol/L",
        "Absorbance = 1.000; Glucose = 20.0 mmol/L",
        "Absorbance = 1.000; Glucose = 1.25 mmol/L",
        "Absorbance = 2.000; Glucose = 40.0 mmol/L",
      ],
      correctIndex: 1,
      analogyRationale:
        "Beer-Lambert Mental-Math Landmark! First convert %T to Absorbance: A = 2 − log₁₀(%T) = 2 − log₁₀(10) = 2 − 1.000 = 1.000! (Remember: 100%T = 0.00, 10%T = 1.00, 1%T = 2.00.) Next apply the direct Beer-Lambert ratio: C_unknown = (A_unknown ÷ A_standard) × C_standard = (1.000 ÷ 0.250) × 5.0 mmol/L = 4 × 5.0 = 20.0 mmol/L!",
      distractorNotes: [
        "Option A mistakes 10% T for Absorbance = 0.100 instead of applying A = 2 − log₁₀(%T).",
        "Option C gets A = 1.000 right but inverts the Beer's law ratio (0.250 ÷ 1.000 × 5.0 = 1.25 mmol/L).",
        "Option D confuses 10% T (A = 1.000) with 1% T (log 1 = 0 → A = 2.000).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 1 & 5 (Spectrophotometry & Beer-Lambert Law); CAMLPR Chemistry DACUM EI-2.",
      difficulty: "applied",
    },
    {
      id: "cc2-q15",
      discipline: "chemistry",
      moduleId: "cc-2",
      dacumDomain: "RC",
      dacumCode: "QA-3",
      stem: "At 14:00, a chemistry analyzer fails serum potassium QC with a 2-2s systematic high bias (+0.6 mmol/L above true values) following a reagent pack change at 11:00. After recalibration, repeat QC passes at 14:30. LIS audit shows 18 patient potassium results were released between 11:00 and 14:00, including an inpatient reported at 6.1 mmol/L (previous morning value: 4.9 mmol/L). What is the mandatory Canadian quality management action?",
      options: [
        "Resume normal testing without revisiting earlier results because repeat QC passed at 14:30",
        "Quietly delete the inpatient's 6.1 mmol/L result from the LIS database and replace it with the re-tested value without notifying the ward",
        "Re-analyze all 18 affected patient specimens tested since the last acceptable QC run; for any clinically significant change (especially the inpatient potassium), phone the clinical team immediately, issue traceable amended LIS reports, and document communication and corrective actions",
        "Ask the ward to redraw all 18 patients tomorrow morning and leave the 6.1 mmol/L value active until then",
      ],
      correctIndex: 2,
      analogyRationale:
        "Factory Recall + Air-Traffic Control Rule! A +0.6 mmol/L systematic bias can push an inpatient from a harmless 5.5 mmol/L into dangerous fake hyperkalemia (6.1 mmol/L), triggering unnecessary emergency potassium-lowering treatment! Under CAMLPR QA-3, QA-5, and RC standards, you MUST re-test every patient specimen run since the last good QC, urgently phone the clinical team for clinically significant changes, issue transparent traceable amended reports (never erase audit trails!), and document who was notified along with date, time, and root-cause resolution.",
      distractorNotes: [
        "Option A ignores patient safety by leaving 18 potentially biased results active in patient charts.",
        "Option B destroys the legal medical audit trail and fails to alert clinicians who may already be acting on the erroneous 6.1 mmol/L potassium.",
        "Option D creates dangerous delay when existing serum/plasma specimens can be immediately re-analyzed under verified QC.",
      ],
      sourceCitation:
        "CAMLPR Clinical Chemistry DACUM QA-3, QA-4, QA-5 & QA-10 (Feb 2025); ISO 15189:2022; Bishop 9th Ed., Ch. 3.",
      difficulty: "case",
    },
  ],
  sources: [
    "CAMLPR Clinical Chemistry Competency Profile & DACUM Table (Feb 2025): QA-1 to QA-10, ER-1 to ER-2, EI-1, EI-2, EI-4, EI-6",
    "Bishop ML, Fody EP, Van Siclen C, Mistler JM, Moy M. Clinical Chemistry: Principles, Techniques, and Correlations, 9th Ed. (2023), Ch. 1, 3, 4, 5 & 16",
    "ISO 15189:2022 Medical Laboratories — Requirements for Quality and Competence (Accreditation Canada Diagnostics)",
    "IQMH (Institute for Quality Management in Healthcare) & CMPT Canadian External Quality Assessment & POCT Guidelines",
    "Westgard JO. Basic QC Practices & Westgard Multi-Rule QC System; CLSI EP26 (Reagent Lot-to-Lot Verification)",
    "The Michener Institute ML7111 Clinical Chemistry National Certification Review Topic Checklist (Quality Management & Analytical Principles)",
    "Biochemistry CSMLS 100 Q&A Recalls (OCR-Verified Blood Gas Calibration & Quality Assurance Items #29–33)",
  ],
};
