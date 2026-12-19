import type { StudyModule } from "@/types/portal";

export const HM8_MODULE: StudyModule = {
  id: "hm-8",
  code: "HM-8",
  discipline: "hematology",
  order: 8,
  title: "Bleeding/Thrombotic Disorders (DIC, HIT, vWD), DOACs & Mixing Studies",
  subtitle:
    "1:1 mixing study detective tree (factor deficiency vs. inhibitor), HIT 4Ts, DOAC assay interference (2026).",
  status: "ready",
  releasePhase: 5,
  estimatedMinutes: 90,
  dacumDomains: ["EI", "PT", "RC", "QA"],
  dacumSummary:
    "Covers CAMLPR Hematology DACUM Evaluation & Interpretation (EI-1, EI-2, EI-3, EI-5, EI-7, EI-13: 1:1 immediate and 2-hour 37°C incubated mixing studies distinguishing factor deficiencies from time-dependent Factor VIII inhibitors and immediate-acting Lupus Anticoagulant, Factor V differentiation of liver disease vs. vitamin K deficiency, DIC vs. TTP ADAMTS13 <10% schistocyte triage, HIT Type II 4Ts gating and PF4 immunoassay limitations, von Willebrand Disease Types 1/2A/2B/2M/2N/3, and 2026 DOAC thrombophilia interference), Preparation & Testing (PT-5, PT-25, PT-36, PT-40: exact 9:1 3.2% sodium citrate ratios and Hct >0.55 L/L adjustment, double-spun platelet-poor plasma <10 ×10⁹/L for LA, Thrombin Time vs. Reptilase Time and Hepzyme heparin neutralization, ISTH 3-step dRVVT/high-PL neutralization, modern vWF:GPIbM and LD-RIPA, DOAC-Stop activated charcoal adsorption, and optical vs. mechanical clot detection for lipemia/icterus), Reporting & Communication (RC-1, RC-2, RC-3, RC-5, RC-8: STAT critical reporting for acute DIC/TTP/suspected HIT, urgent hematopathologist referral, and Canadian reference referral to McMaster Platelet Immunology Lab for gold-standard SRA), and Quality Assurance (QA-1, QA-5, QA-6, QA-7: coagulation QC shift/drift troubleshooting and lot-to-lot thromboplastin ISI/MNPT validation).",
  audioUrl: "/audio/hm-8.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title: "The Recipe Kitchen Detective — 1:1 Mixing Studies, Factor Deficiencies & Factor V",
      startSec: 0,
      analogyId: "hm8-a1",
      treeId: "hm8-tree-1",
      summary:
        "How 1:1 patient plasma plus pooled normal plasma separates a missing ingredient (Factor Deficiency — only 30–50% factor needed to correct!) from a saboteur inhibitor, plus Hemophilia A vs. B, Contact factors (XII), Factor XIII 5M urea lysis, and Factor V separating Liver Disease from Vitamin K deficiency.",
    },
    {
      index: 1,
      title: "Saboteurs Exposed — Factor VIII Inhibitors, Heparin Traps & Lupus Anticoagulant",
      startSec: 260,
      analogyId: "hm8-a1",
      treeId: "hm8-tree-1",
      summary:
        "Time- and temperature-dependent Factor VIII inhibitors (immediate correction then prolongs at 2h 37°C; Bethesda assay; rFVIIa bypassing) vs. immediate inhibitors: ALWAYS rule out Heparin FIRST (↑TT, NORMAL Reptilase Time, Hepzyme) before ISTH 3-step Lupus Anticoagulant (dRVVT → mix fails → high-PL corrects; paradoxical THROMBOSIS & APS!).",
    },
    {
      index: 2,
      title: "Microvascular Disasters — DIC vs. TTP (ADAMTS13) vs. Severe Liver Disease",
      startSec: 520,
      analogyId: "hm8-a2",
      treeId: "hm8-tree-2",
      summary:
        "Consumptive coagulopathy in acute DIC (↑PT, ↑aPTT, ↓PLT, ↓Fibrinogen, ↑↑D-dimer, schistocytes) vs. TTP (ADAMTS13 <10%, ultra-large vWF multimers, schistocytes + severe ↓PLT, NORMAL PT/aPTT/Fibrinogen; urgent TPE, avoid routine PLTs) vs. Liver Disease (↓Factor V, normal/↑Factor VIII).",
    },
    {
      index: 3,
      title: "HIT Type II (4Ts & McMaster SRA) & von Willebrand Disease (Types 1, 2B & 3)",
      startSec: 780,
      analogyId: "hm8-a2",
      treeId: "hm8-tree-2",
      summary:
        "HIT Type II (IgG vs. PF4-heparin, >50% PLT drop 5–10 days, paradoxical thrombosis, 4Ts clinical score, STOP ALL heparin immediately, PF4 ELISA → Canada's McMaster SRA gold standard) and vWD (most common inherited bleeding disorder; Type 1 vs. 2B enhanced LD-RIPA [NO DDAVP!] vs. 3; 2026 vWF:GPIbM & secondary ↓FVIII).",
    },
    {
      index: 4,
      title: "2026 Canada Update — DOAC Assay Interference, DOAC-Stop Charcoal & Coag Bench QA",
      startSec: 1040,
      analogyId: "hm8-a3",
      treeId: "hm8-tree-1",
      summary:
        "Dabigatran (IIa → ↑↑TT) & Rivaroxaban/Apixaban/Edoxaban (Xa → ↑Anti-Xa, variable PT/aPTT) causing false-positive LA (dRVVT), falsely low clot factors/Protein C/S, and falsely high AT; solving with med history, trough draw, or DOAC-Stop charcoal; plus 9:1 citrate fill, Hct >0.55 L/L, optical vs. mechanical detection, and lot-to-lot ISI validation.",
    },
    {
      index: 5,
      title: "Canadian CAMLPR 5-Question Rapid-Fire Oral Drill",
      startSec: 1300,
      analogyId: "hm8-a3",
      treeId: "hm8-tree-2",
      summary:
        "Five rapid-fire Canadian bench scenarios with Dr. Maya and Sam covering incubated 1:1 mixing studies, Heparin vs. Lupus Anticoagulant, DIC vs. TTP, HIT 4Ts and McMaster SRA, and 2026 DOAC-Stop charcoal interference!",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: The Recipe Kitchen Detective — 1:1 Mixing Studies, Factor Deficiencies & Factor V ===
    {
      id: "hm8-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to CAMLPR Mastery Studio! I am Dr. Maya, back at the hemostasis bench with Sam for our grand finale of Hematology: Module Eight, Bleeding and Thrombotic Disorders, Direct Oral Anticoagulants, and One to One Mixing Studies. Today we turn intimidating coagulation puzzles into crystal-clear bench reflexes you will never forget on exam day!",
    },
    {
      id: "hm8-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Oh, I have been waiting for this module, Dr. Maya! Nothing makes a student freeze faster than seeing a prolonged activated partial thromboplastin time of sixty-four seconds with a normal prothrombin time, followed by a mixing study table. Before we memorize any flowcharts, give me an everyday analogy that makes one to one mixing click forever!",
    },
    {
      id: "hm8-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture our first vivid analogy: The Recipe Kitchen Detective! Suppose your coagulation soup will not thicken into a fibrin clot. Only two things can ruin that recipe. Either the pot is MISSING a key ingredient like a clotting factor, or there is a SABOTEUR POISON floating inside the soup actively blocking the thickening reaction!",
    },
    {
      id: "hm8-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I love that! So in a one to one mixing study, we pour one part of the patient's platelet-poor plasma together with one part of Pooled Normal Plasma, which is basically a fresh pot containing one hundred percent of every clotting ingredient. Then we immediately rerun the prolonged clotting test and watch what happens!",
    },
    {
      id: "hm8-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Exactly right! Here is the magic physiological threshold every Canadian technologist must lock in: routine prothrombin time and activated partial thromboplastin time assays only need thirty to fifty percent factor activity to clot normally! So when you mix fifty percent normal plasma into patient plasma that had zero percent Factor Eight, the mix suddenly holds fifty percent activity and immediately corrects!",
    },
    {
      id: "hm8-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait a second! Hold on! If the immediate mix corrects right back into the normal reference interval, can we celebrate immediately and report a simple factor deficiency? Or is there a sneaky time-bomb trap waiting if we stop at zero minutes?",
    },
    {
      id: "hm8-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Huge exam catch, Sam! You NEVER stop at an immediate correction for a prolonged activated partial thromboplastin time! You MUST incubate the one to one mix for one to two hours at thirty-seven degrees Celsius alongside separate incubated patient and normal controls. Only if the mix corrects immediately AND stays corrected after incubation do you call a true Factor Deficiency!",
    },
    {
      id: "hm8-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Got it! Immediate correction plus stays corrected after thirty-seven degrees Celsius incubation equals missing ingredient, meaning Factor Deficiency! Let us quickly map the classic factor deficiency patterns. Isolated prolonged activated partial thromboplastin time with a normal prothrombin time points straight to the intrinsic pathway: Factors Twelve, Eleven, Nine, and Eight, right?",
    },
    {
      id: "hm8-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on! X-linked Hemophilia A lacks Factor Eight and X-linked Hemophilia B lacks Factor Nine, both causing deep joint and muscle bleeds. Meanwhile, Factor Twelve, prekallikrein, and high-molecular-weight kininogen prolong the test tube dramatically with ZERO patient bleeding! And never forget Factor Thirteen deficiency: routine prothrombin time and partial thromboplastin time are completely normal, yet clots dissolve in five molar urea!",
    },
    {
      id: "hm8-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And what if BOTH prothrombin time and partial thromboplastin time are prolonged and both correct on mixing, pointing to multiple factor deficiencies? How do we separate Severe Liver Disease from Vitamin K Deficiency on the CAMLPR exam? Factor Five! Liver disease drops Factor Five because hepatocytes fail, whereas Vitamin K deficiency leaves Factor Five completely normal!",
    },

    // === CHAPTER 1: Saboteurs Exposed — Factor VIII Inhibitors, Heparin Traps & Lupus Anticoagulant ===
    {
      id: "hm8-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Nail on the head, Sam! Vitamin K only carboxylates Factors Two, Seven, Nine, and Ten, plus Proteins C and S, so Factor Five stays normal in Vitamin K deficiency and warfarin therapy, while Factor Five plunges in liver failure! Even better, Factor Eight stays normal or elevated in liver disease because endothelial cells keep making it! Now let us unmask the saboteurs in Chapter One!",
    },
    {
      id: "hm8-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Okay, back to that sneaky incubation step! Suppose our patient's prolonged activated partial thromboplastin time of sixty-four seconds corrects nicely to thirty-one seconds on the immediate one to one mix, so we put it in the thirty-seven degrees Celsius water bath for two hours. When we test it again, it shoots right back up to fifty-eight seconds! What saboteur just woke up?",
    },
    {
      id: "hm8-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "That is the classic signature of a time-dependent and temperature-dependent Factor Eight Inhibitor! Think of a slow-acting poison in our Recipe Kitchen that needs warmth and time to destroy the fresh Factor Eight you poured in. It appears as an alloantibody in ten to twenty percent of severe Hemophilia A patients receiving factor infusions, or as an acquired autoantibody in older adults and postpartum patients!",
    },
    {
      id: "hm8-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And unlike a benign contact factor defect, a Factor Eight inhibitor causes severe, life-threatening bleeding! How do Canadian specialty coagulation labs quantify its strength, and why can we not just pour standard Factor Eight concentrate into a high-titer patient?",
    },
    {
      id: "hm8-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "We quantify it using the Bethesda assay, or Nijmegen-modified Bethesda assay, reported in Bethesda Units! One Bethesda Unit is the antibody strength that destroys fifty percent of normal Factor Eight after two hours at thirty-seven degrees Celsius. In high-titer inhibitors above five Bethesda Units, standard Factor Eight gets chewed up instantly, so clinicians use bypassing agents like recombinant Factor Seven A!",
    },
    {
      id: "hm8-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Brilliant! Now let us flip to the second saboteur pattern: what if the immediate one to one mix FAILS to correct right at zero minutes? Wait, before I yell Lupus Anticoagulant, what pre-analytical culprit must EVERY bench technologist rule out FIRST whenever an immediate mix fails to correct?",
    },
    {
      id: "hm8-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Always, always rule out HEPARIN contamination first, especially line draws from central catheters! Run a Thrombin Time and a Reptilase Time, or treat plasma with Hepzyme heparinase! Heparin violently prolongs the Thrombin Time, while Reptilase, a snake venom that cleaves fibrinogen directly, ignores heparin and stays completely NORMAL! If Hepzyme normalizes the clotting time, you caught heparin red-handed!",
    },
    {
      id: "hm8-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Prolonged Thrombin Time with a NORMAL Reptilase Time screams heparin contamination, whereas both prolonged points toward low or abnormal fibrinogen! Now once heparin and direct oral anticoagulants are ruled out and the immediate mix still fails to correct, we walk down the official International Society on Thrombosis and Haemostasis three-step Lupus Anticoagulant pathway!",
    },
    {
      id: "hm8-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Lock in all three steps cleanly! Step one: prolonged phospholipid-dependent screen using two distinct principles, dilute Russell Viper Venom Time and a Lupus-sensitive partial thromboplastin time. Step two: one to one mix FAILS to correct, proving an inhibitor. Step three: confirmatory HIGH-phospholipid neutralization sponges up the antibodies and CORRECTS the clotting time! Always prepare double-spun platelet-poor plasma under ten times ten to the nine platelets per liter!",
    },
    {
      id: "hm8-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Wait, why double-spin below ten times ten to the nine platelets per liter? Because leftover platelets pop during freezing and spill their own phospholipid, neutralizing the Lupus Anticoagulant and causing a false negative! And here is the ultimate exam paradox: despite prolonging the test tube, Lupus Anticoagulant causes arterial and venous THROMBOSIS and recurrent pregnancy loss, NOT bleeding, confirmed persistent twelve weeks later!",
    },

    // === CHAPTER 2: Microvascular Disasters — DIC vs. TTP (ADAMTS13) vs. Severe Liver Disease ===
    {
      id: "hm8-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Textbook Antiphospholipid Syndrome mastery, Sam! Now let us shift to Chapter Two and our second vivid analogy: Five Highway Disasters! First up is Disseminated Intravascular Coagulation, or D I C, which is a massive multi-car highway pileup setting off BOTH clotting and bleeding across the entire body simultaneously!",
    },
    {
      id: "hm8-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "What triggers that systemic pileup in D I C, and what Canadian S I coagulation panel lights up our analyzer screen like a five-alarm fire?",
    },
    {
      id: "hm8-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Think of massive tissue factor dumps: Gram-negative sepsis, obstetric emergencies like placental abruption or amniotic fluid embolism, Acute Promyelocytic Leukemia, severe trauma, or mucin-producing adenocarcinoma! Systemic thrombin generation consumes everything at once: prolonged prothrombin time and partial thromboplastin time, falling platelets, plunging fibrinogen below one point five grams per liter, sky-high D-dimer, and shredded red cell schistocytes!",
    },
    {
      id: "hm8-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Aha! Because fibrin strands stretch like razor wire across tiny capillaries, passing red cells get sliced into schistocytes! Wait, I remember a classic Canadian recall question asking which finding would be UNEXPECTED in acute D I C: thrombocytosis! Platelets are consumed downward, never skyrocketing upward! And why is D-dimer more specific than older fibrin degradation products?",
    },
    {
      id: "hm8-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Because D-dimer contains two D-domains covalently cross-linked by Factor Thirteen! That proves true fibrin clot formation occurred FIRST, followed by plasmin breakdown, rather than simple fibrinogenolysis! Now compare D I C against our second highway disaster: Severe Liver Disease, the Factory Shutdown. Both show prolonged prothrombin time, prolonged partial thromboplastin time, and low Factor Five, so how do you tell them apart?",
    },
    {
      id: "hm8-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Two huge tie-breakers! First, Factor Eight! In acute D I C, Factor Eight gets consumed downward, whereas in Severe Liver Disease, extrahepatic endothelial cells keep pumping out Factor Eight, so Factor Eight is normal or even elevated! Second, D-dimer explodes massively in acute D I C alongside abundant schistocytes, while liver failure alone shows normal or only mildly elevated D-dimer!",
    },
    {
      id: "hm8-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Spotless differentiation! Now brace yourself for our third disaster, the single deadliest lookalike to D I C on the CAMLPR hematology smear bench: Thrombotic Thrombocytopenic Purpura, or T T P! Imagine an assembly belt spewing uncut, ultra-sticky ribbons into tiny highways because the factory scissors are broken!",
    },
    {
      id: "hm8-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Those broken molecular scissors are A D A M T S thirteen! Normally A D A M T S thirteen snips giant ultra-large von Willebrand factor multimers down to safe sizes. When A D A M T S thirteen activity falls below ten percent, usually from an autoantibody, uncut giant multimers snare platelets into microclots that slice red cells into schistocytes, causing severe thrombocytopenia, hemolytic anemia, fever, confusion, and kidney injury!",
    },
    {
      id: "hm8-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now hit me with the golden coagulation tie-breaker separating T T P from D I C in two seconds flat! Both have severe thrombocytopenia and abundant schistocytes on the peripheral smear, yet what do the prothrombin time, partial thromboplastin time, and fibrinogen look like in T T P?",
    },
    {
      id: "hm8-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "They are COMPLETELY NORMAL in T T P! Because T T P consumes platelets directly on uncut von Willebrand ribbons without activating the secondary coagulation cascade! Recognizing schistocytes with normal clotting times triggers an immediate critical call for urgent Therapeutic Plasma Exchange, and we remember NEVER to transfuse platelets routinely in T T P because extra platelets just fuel more microclots!",
    },

    // === CHAPTER 3: HIT Type II (4Ts & McMaster SRA) & von Willebrand Disease (Types 1, 2B & 3) ===
    {
      id: "hm8-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Life-saving distinction, Sam! Welcome to Chapter Three and Highway Disaster Four: Heparin-Induced Thrombocytopenia Type Two, our Rogue Security Mutiny! First, do not confuse benign, non-immune Type One, a mild early dip in days one to four that resolves on its own, with immune-mediated H I T Type Two, which is a true thrombotic emergency!",
    },
    {
      id: "hm8-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Walk me through the mechanism of H I T Type Two! When a hospitalized patient receives unfractionated heparin, positively charged Platelet Factor Four released from platelet alpha granules binds tightly to negatively charged heparin. In susceptible patients, the immune system forms rogue I g G antibodies against that Platelet Factor Four-heparin complex!",
    },
    {
      id: "hm8-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Those I g G antibodies latch onto platelet F c receptors and cross-link platelets into a hyper-activated thrombin storm! Clinically, watch for a platelet count drop greater than fifty percent occurring five to ten days after starting heparin, or within twenty-four hours if they had heparin in the prior one hundred days. And here is the jaw-dropping paradox: H I T causes catastrophic arterial and venous THROMBOSIS, NOT bleeding!",
    },
    {
      id: "hm8-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "That is why we NEVER wait for reference lab confirmation before acting! As soon as the clinical four Ts score, covering Thrombocytopenia, Timing, Thrombosis, and oTher causes, hits four or higher, what is the immediate bedside action, and what is our 2026 Canadian laboratory testing pathway?",
    },
    {
      id: "hm8-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Immediate clinical action: STOP ALL heparin instantly, including catheter flushes and coated lines, and switch to a non-heparin anticoagulant like argatroban, bivalirudin, fondaparinux, or danaparoid, never starting warfarin alone while thrombocytopenic! In Canadian labs, a low four Ts score zero to three rules out H I T without testing. Scores four and up trigger a high-sensitivity Platelet Factor Four immunoassay screen, then positive or borderline screens go to the McMaster Platelet Immunology Lab in Hamilton, Ontario for the gold-standard functional Serotonin Release Assay!",
    },
    {
      id: "hm8-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Wait, why do we need McMaster's Serotonin Release Assay if the immunoassay is already positive? Because lots of heparinized cardiac surgery patients form harmless, non-activating anti-Platelet Factor Four antibodies, giving false-positive screening screens! The functional Serotonin Release Assay proves the antibody truly activates washed donor platelets at therapeutic heparin and switches off at high heparin! Now let us tackle Disaster Five: von Willebrand Disease!",
    },
    {
      id: "hm8-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "von Willebrand Disease is the single MOST COMMON inherited bleeding disorder in Canada, causing mucocutaneous bleeding like nosebleeds, heavy menstrual bleeding, and easy bruising! Picture von Willebrand factor as double-duty Bridge Glue: first, it glues platelet glycoprotein one b receptors to exposed collagen; second, it acts as a bodyguard wrapping around Factor Eight in plasma so Factor Eight does not get destroyed!",
    },
    {
      id: "hm8-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Aha! That explains the classic lab pattern that tricks so many students! Because von Willebrand factor protects Factor Eight, a patient with von Willebrand Disease gets a prolonged platelet function closure time, reduced von Willebrand antigen and activity, AND a secondary drop in Factor Eight that prolongs the activated partial thromboplastin time, while prothrombin time and usually the platelet count stay NORMAL!",
    },
    {
      id: "hm8-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "And catch our 2026 Canadian assay update! Legacy manual ristocetin cofactor testing suffered high variability and polymorphism errors, so modern Canadian reference labs increasingly run automated v W F glycoprotein one b M assays using a gain-of-function recombinant receptor without needing ristocetin! Remember too that Blood Group O patients naturally run about twenty-five percent lower baseline von Willebrand levels!",
    },
    {
      id: "hm8-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Now nail the three von Willebrand Disease subtypes for the exam! Type One is the most common, seventy to eighty percent, a mild partial quantitative drop treated with Desmopressin. Type Three is autosomal recessive complete absence causing severe bleeds needing factor concentrate. And Type Two B is the famous exam trap: a gain-of-function mutant causing mild thrombocytopenia, loss of large multimers, ENHANCED Low-Dose Ristocetin aggregation, and Desmopressin is strictly CONTRAINDICATED!",
    },

    // === CHAPTER 4: 2026 Canada Update — DOAC Assay Interference, DOAC-Stop Charcoal & Coag Bench QA ===
    {
      id: "hm8-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Give yourself a standing ovation for Type Two B! Releasing more hyper-sticky mutant von Willebrand factor with Desmopressin in Type Two B worsens thrombocytopenia and bleeding! Also note Type Two N Normandy breaks the Factor Eight binding pocket, mimicking Hemophilia A in females! Now welcome to Chapter Four, our biggest 2026 Canada Update: Direct Oral Anticoagulants and Coagulation Bench Quality Assurance!",
    },
    {
      id: "hm8-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Across Canada today, millions of patients with atrial fibrillation or deep vein thrombosis take Direct Oral Anticoagulants instead of warfarin! Picture our third analogy: The Invisible Cloak on the Coagulation Bench! Let us split the two major drug families first: Direct Thrombin inhibitors versus Direct Factor Ten A inhibitors!",
    },
    {
      id: "hm8-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Easy split! Dabigatran is a Direct Thrombin, Factor Two A, inhibitor. It dramatically prolongs the Thrombin Time and partial thromboplastin time! Here is a golden emergency pearl: a completely NORMAL Thrombin Time reliably rules out clinically significant dabigatran in a bleeding or stroke patient! Meanwhile, rivaroxaban, apixaban, and edoxaban are Direct Factor Ten A inhibitors!",
    },
    {
      id: "hm8-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Wait, can we trust a normal prothrombin time or partial thromboplastin time to rule out apixaban or rivaroxaban? NO! That is a huge trap! Factor Ten A inhibitors affect routine screening tests unpredictably, and apixaban in particular often leaves BOTH prothrombin time and partial thromboplastin time completely NORMAL even at full therapeutic doses! You need a chromogenic Anti-Ten A assay to detect them!",
    },
    {
      id: "hm8-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Now unleash the biggest 2026 CAMLPR Thrombophilia Trap! What happens when an unaware clinician orders a full thrombophilia and Lupus Anticoagulant panel on a patient actively taking rivaroxaban, apixaban, or dabigatran?",
    },
    {
      id: "hm8-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Total diagnostic chaos! First, direct oral anticoagulants trigger FALSE-POSITIVE Lupus Anticoagulant dilute Russell Viper Venom Time tests! Second, they cause falsely LOW clot-based Factor assays, Protein C, and Protein S! Third, they cause falsely HIGH Antithrombin activity because the drug directly inhibits the reagent Factor Ten A or Thrombin! Only D N A polymerase chain reaction tests like Factor Five Leiden and Prothrombin G two zero two one zero A remain totally unaffected!",
    },
    {
      id: "hm8-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Pure gold, Sam! So how do 2026 Canadian coagulation laboratories stop this Invisible Cloak from causing misdiagnoses? Three disciplined bench steps! Step one: audit medication history before launching specialty panels. Step two: screen suspicious plasmas with Thrombin Time and Anti-Ten A, or redraw at trough if safe. Step three: treat citrated plasma pre-analytically with DOAC-Stop activated charcoal tablets, which physically strip out direct oral anticoagulants before Lupus Anticoagulant and mixing studies!",
    },
    {
      id: "hm8-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "DOAC-Stop activated charcoal neutralizing rivaroxaban, apixaban, edoxaban, and dabigatran right in the tube before running dilute Russell Viper Venom Time is such a smart 2026 Canadian bench tool! Now before our rapid-fire drill, let us lock in three high-yield coagulation pre-analytical and quality assurance rules that CAMLPR loves!",
    },
    {
      id: "hm8-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Rule One: exact nine to one blood to three point two percent sodium citrate fill! An underfilled blue-top tube, like three milliliters in a four point five milliliter tube, OR a patient with polycythemia hematocrit above zero point five five liters per liter, leaves excess unbound citrate that binds reagent calcium and FALSELY PROLONGS prothrombin time and partial thromboplastin time! Reject underfilled tubes and adjust citrate volume whenever hematocrit exceeds zero point five five!",
    },
    {
      id: "hm8-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Rule Two: when severe lipemia or icterus blinds an optical coagulation analyzer, switch to electromechanical bead clot detection, though gross hemolysis STILL requires rejection because red cell lysis activates clotting in vitro! Rule Three: if both controls and patient prothrombin times shift upward together, investigate reagent deterioration and never swap to a new thromboplastin lot without lot-to-lot validation of the new International Sensitivity Index and Mean Normal Prothrombin Time! Ready for our five-question rapid-fire drill, Dr. Maya?",
    },

    // === CHAPTER 5: Canadian CAMLPR 5-Question Rapid-Fire Oral Drill ===
    {
      id: "hm8-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Let us fire away in Chapter Five, our Canadian CAMLPR Five-Question Rapid-Fire Oral Drill! Question One: An elderly patient with sudden massive forearm bruising has a normal prothrombin time and an activated partial thromboplastin time of seventy-two seconds. The immediate one to one mix corrects to thirty-three seconds, yet after two hours at thirty-seven degrees Celsius it shoots back up to sixty-four seconds. What is your diagnosis, and which assay quantifies it?",
    },
    {
      id: "hm8-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Immediate correction that prolongs again after two-hour thirty-seven degrees Celsius incubation is the unmistakable fingerprint of a time- and temperature-dependent acquired Factor Eight Inhibitor! We quantify its strength in Bethesda Units using the Bethesda assay, and severe high-titer bleeding is treated with bypassing therapy like recombinant Factor Seven A!",
    },
    {
      id: "hm8-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "One for one! Question Two: A surgical inpatient's activated partial thromboplastin time is eighty-eight seconds and FAILS to correct on an immediate one to one mix. You run a Thrombin Time, which is greater than one hundred twenty seconds, and a Reptilase Time, which comes back completely normal at sixteen seconds. What is causing this result, and what is your bench action?",
    },
    {
      id: "hm8-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Prolonged Thrombin Time paired with a completely NORMAL Reptilase Time proves HEPARIN contamination, likely from an indwelling heparinized catheter! Before wasting time on a Lupus Anticoagulant workup, we notify the nursing unit, request a clean peripheral venipuncture redraw, or confirm neutralization with Hepzyme heparinase per laboratory procedure!",
    },
    {
      id: "hm8-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Two for two! Question Three: A confused, febrile patient arrives with hemoglobin seventy-six grams per liter, platelets seventeen times ten to the nine per liter, and abundant schistocytes on the peripheral blood smear. However, prothrombin time, partial thromboplastin time, and fibrinogen are all completely NORMAL! Is this acute D I C or T T P, what enzyme is deficient, and what critical transfusion mistake must be avoided?",
    },
    {
      id: "hm8-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Normal prothrombin time, partial thromboplastin time, and fibrinogen with severe thrombocytopenia and schistocytes rules out D I C and screams Thrombotic Thrombocytopenic Purpura, driven by A D A M T S thirteen activity below ten percent! We trigger a STAT critical call for urgent Therapeutic Plasma Exchange and avoid routine platelet transfusions because extra platelets worsen microvascular thrombosis!",
    },
    {
      id: "hm8-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Three for three! Question Four: Seven days after starting unfractionated heparin for hip surgery, a patient's platelets plunge from two hundred eighty down to ninety-two times ten to the nine per liter, and ultrasound confirms a new deep vein thrombosis. Their four Ts score is seven. What must happen immediately at the bedside, and what is Canada's gold-standard confirmatory test?",
    },
    {
      id: "hm8-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Greater than fifty percent platelet drop between days five and ten plus new thrombosis with a high four Ts score of seven means suspected H I T Type Two! Immediately STOP ALL heparin including flushes and start a non-heparin anticoagulant! In the lab, screen with the Platelet Factor Four-heparin immunoassay and refer to Canada's McMaster Platelet Immunology Lab for the gold-standard functional Serotonin Release Assay!",
    },
    {
      id: "hm8-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Four for four! Final boss, Question Five: A forty-eight-year-old man on rivaroxaban for atrial fibrillation gets a thrombophilia panel showing a strongly positive dilute Russell Viper Venom Time Lupus Anticoagulant screen and an Antithrombin activity of one hundred thirty-eight percent. Why are both results misleading, which thrombophilia tests stay accurate on rivaroxaban, and what 2026 bench reagent neutralizes this interference?",
    },
    {
      id: "hm8-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Five for five! Rivaroxaban is a Direct Factor Ten A inhibitor that triggers false-positive dilute Russell Viper Venom Time Lupus Anticoagulant results and falsely elevates Factor Ten A-based Antithrombin assays! Molecular D N A tests like Factor Five Leiden and Prothrombin G two zero two one zero A remain completely accurate, and treating plasma with DOAC-Stop activated charcoal strips out the drug cleanly! Congratulations on completing all eight Hematology modules. Now crush those two interactive decision trees and fifteen Canadian S I quiz questions!",
    },
  ],
  analogies: [
    {
      id: "hm8-a1",
      title: "The Recipe Kitchen Detective: 1:1 Mixing Studies, Factor V & Inhibitor Unmasking",
      metaphorTitle: "Missing Ingredient (Corrects & Stays Corrected) vs. Slow Poison (FVIII Inhibitor) vs. Instant Saboteur (Heparin / LA)",
      everydayParallel:
        "Imagine trying to thicken a pot of soup that refuses to set. Either you forgot an ingredient (Factor Deficiency), OR a saboteur poisoned the pot (Inhibitor). Pouring in a 1:1 splash of fresh, complete Normal Soup (Pooled Normal Plasma) immediately solves the mystery! Because the recipe only needs 30–50% of any ingredient to thicken, a missing-ingredient soup immediately thickens—and STAYS thick even after simmering for 2 hours at 37°C! If it thickens at first but turns watery again after 2 hours at 37°C, a slow, heat-activated poison (Factor VIII Inhibitor!) chewed up your fresh ingredient! And if the soup refuses to thicken even at minute zero, an instant saboteur is loose: check for spilled cleaning soap FIRST (Heparin contamination: prolonged Thrombin Time, NORMAL Reptilase Time!), then test for the trickster Lupus Anticoagulant—whose extra-phospholipid antidote neutralizes the saboteur in the test tube, yet ironically causes blood CLOTS inside the patient!",
      labReality:
        "1:1 Mixing Study (Patient double-spun PPP + Pooled Normal Plasma [PNP]): (1) Immediate correction AND remains corrected after 1–2 h at 37°C → FACTOR DEFICIENCY (only 30–50% factor activity required to normalize PT/aPTT). Isolated ↑aPTT: Hemophilia A (↓FVIII), Hemophilia B (↓FIX), Hemophilia C (↓FXI), or Contact factors (XII/PK/HMWK — NO bleeding!). Isolated ↑PT: ↓FVII (shortest t½ ~4–6 h). Both ↑PT & ↑aPTT: Common pathway (X, V, II, I) OR Liver Disease (↓Factor V, normal/↑Factor VIII) vs. Vitamin K Deficiency/Warfarin (NORMAL Factor V; ↓II, VII, IX, X!). Factor XIII deficiency has NORMAL PT/aPTT and dissolves in 5M urea. (2) Immediate correction → PROLONGS after 1–2 h at 37°C (vs. incubated control) → Time- & Temperature-Dependent Factor VIII Inhibitor (alloantibody in 10–20% of severe Hemophilia A or acquired autoantibody; quantified in Bethesda Units [BU]; severe bleeding treated with bypassing rFVIIa / aPCC). (3) NO immediate correction → Immediate-Acting Inhibitor: Rule out HEPARIN FIRST (↑↑TT, NORMAL Reptilase Time, normalizes with Hepzyme!), then run ISTH 3-step Lupus Anticoagulant (LA): Screen (dRVVT & LA-sensitive aPTT prolonged) → 1:1 Mix fails → High-Phospholipid Confirmatory Neutralization CORRECTS! LA paradox: prolongs aPTT in vitro yet causes arterial/venous THROMBOSIS & recurrent pregnancy loss (APS, confirm persistent ≥12 weeks apart!).",
      svgType: "mixing-study-doacs",
      keyTakeaways: [
        "1:1 Mix Immediate Correction + Stays Corrected (2h 37°C) = Factor Deficiency (only 30–50% factor needed!) — Factor V separates Liver Disease (↓V) from Vitamin K Deficiency (Normal V)!",
        "1:1 Mix Immediate Correction → PROLONGS after 2h 37°C = Time- & Temp-Dependent Factor VIII Inhibitor (Bethesda assay in BU; severe bleeding → bypassing rFVIIa)!",
        "1:1 Mix FAILS Immediately = Rule out HEPARIN FIRST (↑↑TT, NORMAL Reptilase Time, Hepzyme neutralizes!) before calling Lupus Anticoagulant!",
        "Lupus Anticoagulant (ISTH 3-step: Screen dRVVT/aPTT → Mix fails → High-PL confirms): Paradoxically causes THROMBOSIS & pregnancy loss (APS, repeat ≥12 weeks), NOT bleeding! Requires double-spun PPP (<10 ×10⁹/L PLT)!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: ISTH Two-Test LA Standard, Double-Spun PPP & Factor V Liver Tie-Breaker",
        legacyNote:
          "Legacy bench routines sometimes relied on a single aPTT screen without dRVVT or single-spun plasma containing residual platelets (>10 ×10⁹/L), causing false-negative Lupus Anticoagulant results upon freeze-thaw.",
        modernRule:
          "In 2026 Canadian hemostasis labs (ISTH guidelines & CAMLPR PT-36), Lupus Anticoagulant workups mandate double-centrifuged platelet-poor plasma (<10 ×10⁹/L PLT), dual-principle screening (dRVVT + LA-sensitive silica aPTT), 1:1 mixing (Rosner Index / % correction), high-phospholipid confirmation, DOAC exclusion/neutralization, and persistent repeat testing ≥12 weeks apart to diagnose APS. For combined ↑PT/↑aPTT factor deficiencies, Factor V cleanly distinguishes hepatic synthetic failure (↓V) from Vitamin K deficiency (Normal V).",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-7, PT-36); ISTH Lupus Anticoagulant Guidelines; Rodak's Hematology, Harr & Elsevier MLS Review.",
    },
    {
      id: "hm8-a2",
      title: "Five Highway Disasters: DIC, Severe Liver Failure, TTP, HIT Type II & von Willebrand Disease",
      metaphorTitle: "Pileup Meltdown (DIC) · Uncut Sticky Ribbons (TTP) · Rogue Security Mutiny (HIT) · Missing Bridge Glue (vWD)",
      everydayParallel:
        "Picture five distinct catastrophes along the vascular highway! Acute DIC is a massive multi-car pileup that uses up every guardrail, patrol car, and brick at once—causing simultaneous microclots AND uncontrolled bleeding (↑PT, ↑aPTT, ↓PLT, ↓Fibrinogen, ↑↑D-dimer, shredded schistocytes!). TTP is a broken pair of factory scissors (ADAMTS13 <10%) spewing uncut, ultra-sticky ribbons (giant vWF multimers) that snag passing platelets and slice RBCs into schistocytes—yet leave the highway cement mixers (PT, aPTT, Fibrinogen) completely NORMAL! HIT Type II is a rogue security mutiny 5–10 days after heparin arrives: IgG antibodies handcuff PF4-Heparin onto platelets, dropping platelets >50% while triggering explosive CLOTS (STOP ALL heparin!). Finally, von Willebrand Disease (vWD) is missing Bridge Glue—platelets cannot stick to damaged vessel walls AND Factor Eight loses its plasma bodyguard!",
      labReality:
        "DIC (Consumptive Coagulopathy — sepsis, obstetric catastrophe, APL, trauma, adenocarcinoma): ↑PT/INR, ↑aPTT, ↓PLT (<100 ×10⁹/L; thrombocytosis UNEXPECTED!), ↓Fibrinogen (<1.5 g/L), ↑↑↑D-dimer (Factor XIII cross-linked fibrin breakdown; >0.50 mg/L FEU), ↓FV & ↓FVIII, schistocytes (MAHA). Severe Liver Disease: ↑PT/aPTT, ↓FV, NORMAL/↑FVIII (endothelial synthesis), mild/normal D-dimer. TTP: ADAMTS13 <10% → ultra-large vWF multimers → severe ↓PLT (<30 ×10⁹/L) + schistocytes (MAHA, DAT−, ↑LDH, ↓↓haptoglobin) + neuro/renal/fever, NORMAL PT, NORMAL aPTT, NORMAL Fibrinogen! Emergency Therapeutic Plasma Exchange (TPE); AVOID routine PLT transfusions! HIT Type II: Immune IgG vs. PF4-Heparin complex → platelet FcγRIIa activation → >50% PLT drop Day 5–10 post-heparin (faster if prior exposure <100 d), paradoxical arterial/venous THROMBOSIS → 4Ts Score (0–3 Low, 4–5 Int, 6–8 High) → STOP ALL heparin immediately + non-heparin anticoagulant (argatroban/bivalirudin/fondaparinux/danaparoid; never warfarin alone initially!) → PF4 ELISA/CLIA screen → McMaster SRA confirmation! vWD (most common inherited bleeding disorder): Mucocutaneous bleeding, ↓vWF:Ag, ↓vWF:RCo/vWF:GPIbM, secondary ↓FVIII (prolongs aPTT!), normal PT & usually normal PLT! Type 1 (70–80%, partial quantitative; DDAVP effective); Type 2 (qualitative: 2A ↓HMW multimers; 2B gain-of-function → ENHANCED LD-RIPA + mild ↓PLT + DDAVP CONTRAINDICATED!; 2M normal multimers; 2N defective FVIII binding mimicking Hemophilia A); Type 3 (AR, virtually absent vWF → vWF/FVIII concentrate).",
      svgType: "coag-cascade-highways",
      keyTakeaways: [
        "DIC vs. TTP Tie-Breaker: BOTH show severe ↓PLT + schistocytes (MAHA), but DIC has ↑PT, ↑aPTT, ↓Fibrinogen & ↑↑D-dimer, whereas TTP (ADAMTS13 <10%) has NORMAL PT, NORMAL aPTT & NORMAL Fibrinogen!",
        "HIT Type II: >50% PLT drop 5–10 days post-heparin + paradoxical THROMBOSIS → STOP ALL heparin immediately + switch to non-heparin anticoagulant; gate PF4 ELISA on 4Ts ≥4 & confirm via McMaster SRA!",
        "von Willebrand Disease (vWD): Most common inherited bleeding disorder! ↓vWF:Ag, ↓vWF:GPIbM/vWF:RCo, secondary ↓FVIII (prolongs aPTT) with NORMAL PT & usually normal PLT (except Type 2B!).",
        "vWD Type 2B Exam Trap: Gain-of-function hyper-binding to GPIb causes mild thrombocytopenia, loss of HMW multimers, ENHANCED Low-Dose RIPA (LD-RIPA), and DDAVP is strictly CONTRAINDICATED!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: 4Ts-Gated McMaster SRA Gold Standard for HIT & Automated vWF:GPIbM",
        legacyNote:
          "Historically, un-gated PF4 ELISA ordering led to high false-positive HIT over-diagnosis, and manual ristocetin cofactor (vWF:RCo) suffered poor precision (~20–30% CV) and false lows in common vWF polymorphism carriers.",
        modernRule:
          "In 2026 Canadian hospital practice (CAMLPR EI-13 & RC-5), PF4-Heparin immunoassays are gated by clinical 4Ts score (≥4) and confirmed via the gold-standard functional Serotonin Release Assay (SRA) at the McMaster University Platelet Immunology Laboratory (Hamilton, ON). For vWD, automated recombinant vWF:GPIbM assays (ristocetin-free, high precision) have progressively replaced manual vWF:RCo across Canadian reference coagulation centers.",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-5, EI-13, PT-5, RC-3, RC-5); McMaster Platelet Immunology Lab HIT Guidelines; ASH/ISTH vWD Guidelines; Elsevier, Harr & Kanee Recall.",
    },
    {
      id: "hm8-a3",
      title: "2026 Canada Update: The Invisible Cloak — DOAC Assay Interference, DOAC-Stop & Coag QA",
      metaphorTitle: "Invisible Anticoagulant Cloak Corrupting Specialty Tests + Activated Charcoal Sponge (DOAC-Stop)",
      everydayParallel:
        "Think of Direct Oral Anticoagulants (DOACs) as an Invisible Cloak draped over a patient's plasma on the coagulation bench! Unlike warfarin (which leaves a loud INR footprint), apixaban or rivaroxaban can quietly slip past routine PT/aPTT screens yet completely hijack specialized thrombophilia tests—making a healthy patient look like they have Lupus Anticoagulant (false-positive dRVVT), missing clotting factors (falsely low clot assays), or superhuman Antithrombin (falsely high AT)! To unmask the Invisible Cloak in 2026 Canada, technologists audit the medication list first, check a quick Thrombin Time (for dabigatran) or Anti-Xa (for Xa inhibitors), and drop in a tiny DOAC-Stop activated charcoal sponge that selectively grabs the DOAC molecules right out of the plasma!",
      labReality:
        "DOAC Classes: (1) Direct Thrombin (Factor IIa) Inhibitor — Dabigatran: markedly prolongs Thrombin Time (TT — a normal TT reliably rules out clinically relevant dabigatran!), prolongs aPTT/dTT/ECT, falsely lowers Clauss fibrinogen at high concentration, and falsely elevates FIIa-based Antithrombin! (2) Direct Factor Xa Inhibitors — Rivaroxaban, Apixaban, Edoxaban: variably prolong PT/aPTT (apixaban frequently leaves routine PT/aPTT completely NORMAL at therapeutic levels!), markedly elevate chromogenic Anti-Xa (drug-calibrated for quantitation; UFH/LMWH anti-Xa serves as sensitive qualitative presence screen!), and falsely elevate FXa-based Antithrombin! Critical 2026 Thrombophilia Interference: DOACs cause FALSE-POSITIVE Lupus Anticoagulant (dRVVT & aPTT), falsely LOW clot-based Factor assays, Protein C, Protein S, and APC resistance, and falsely HIGH Antithrombin! Molecular DNA PCR assays (Factor V Leiden G1691A, Prothrombin G20210A) and antigenic ELISAs (free Protein S antigen, aCL/anti-β2GPI) remain UNAFFECTED! 2026 Lab Solutions: Verify medication history before testing, draw strictly at trough (only when safe), OR treat citrated plasma with DOAC-Stop activated charcoal adsorbent prior to LA/mixing/thrombophilia assays! Bench QA (PT-36, PT-40, QA-5–7): Exact 9:1 3.2% Na Citrate fill (reject underfills; adjust citrate if Hct >0.55 L/L!); switch optical → mechanical clot detection for severe lipemia/icterus (reject hemolysis!); validate new thromboplastin lot-to-lot ISI & MNPT before reporting patient INRs.",
      svgType: "mixing-study-doacs",
      keyTakeaways: [
        "Dabigatran (Direct IIa) → markedly prolongs Thrombin Time (normal TT rules out active dabigatran!) & aPTT; Rivaroxaban/Apixaban/Edoxaban (Direct Xa) → elevate Anti-Xa, variable PT/aPTT (normal PT/aPTT does NOT exclude apixaban!).",
        "CRITICAL 2026 DOAC TRAP: Causes FALSE-POSITIVE Lupus Anticoagulant (dRVVT), falsely LOW clot-based Factors / Protein C / Protein S, and falsely HIGH Antithrombin activity!",
        "UNAFFECTED by DOACs: Molecular DNA PCR thrombophilia assays (Factor V Leiden G1691A, Prothrombin G20210A) and antigenic immunoassays! Neutralize DOACs in vitro with DOAC-Stop activated charcoal!",
        "Bench QA Essentials: Reject underfilled 9:1 Na Citrate tubes, adjust citrate if Hct >0.55 L/L, use mechanical clot detection for severe lipemia/icterus (reject hemolysis!), and run lot-to-lot ISI/MNPT validation for every new PT reagent lot!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: DOAC-Stop Activated Charcoal Adsorption & Pre-Analytical Anticoagulant Auditing",
        legacyNote:
          "Older MLS textbooks focused exclusively on Warfarin (INR) and Unfractionated Heparin (aPTT/TT), predating widespread Canadian DOAC prescribing and causing frequent false-positive APS/thrombophilia misdiagnoses when DOACs were overlooked.",
        modernRule:
          "2026 Canadian hemostasis SOPs (ISTH guidance & CAMLPR PT-5/EI-7) mandate medication screening before thrombophilia/LA panels, normal TT / chromogenic Anti-Xa screening when DOAC exposure is uncertain, and pre-analytical DOAC-Stop activated charcoal plasma treatment to remove dabigatran, rivaroxaban, apixaban, and edoxaban cleanly before dRVVT, mixing studies, and clot-based assays.",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, PT-36, PT-40, EI-7, QA-5, QA-6, QA-7); Thrombosis Canada & ISTH DOAC Laboratory Guidance (2026); Kanee Recall & CLSI H21.",
    },
  ],
  decisionTrees: [
    {
      id: "hm8-tree-1",
      title: "1:1 Mixing Study, Heparin/DOAC Rule-Out & Prolonged aPTT Detective Tree",
      subtitle:
        "Investigate an unexpected prolonged aPTT (64 s) systematically: exclude pre-analytical/heparin/DOAC traps first, then branch across Immediate vs. 2-Hour 37°C Incubated 1:1 Mixes.",
      dacumCodes: ["EI-1", "EI-2", "EI-7", "PT-5", "PT-36"],
      startNodeId: "m1",
      nodes: {
        m1: {
          id: "m1",
          prompt:
            "A hospital inpatient's coagulation panel shows an isolated prolonged aPTT of 64 s (ref 25–35 s) and a normal PT of 12.2 s (INR 1.0). What is your FIRST bench action before launching a 1:1 mixing study?",
          analogyHint:
            "Recipe Kitchen Rule Zero: Check the measuring cup (9:1 citrate fill, Hct ≤0.55 L/L, no clots/hemolysis) AND check for spilled soap or an Invisible Cloak (Heparin / DOACs) before testing the soup!",
          options: [
            {
              label:
                "Verify light-blue 3.2% Na Citrate integrity (exact 9:1 fill, Hct ≤0.55 L/L, no hemolysis/clots), check medication/line-draw history for Heparin or DOACs, and run a Thrombin Time (TT) screen",
              nextId: "m2",
              isBestPractice: true,
              feedback:
                "Spotless CAMLPR PT-36 & EI-7 bench discipline! Pre-analytical fill errors, heparin line draws, and DOACs explain a huge share of isolated prolonged aPTTs.",
            },
            {
              label:
                "Skip specimen checks and medication history, immediately call the physician to report Hemophilia A, and recommend urgent Factor VIII infusion",
              nextId: "m_trap",
              isBestPractice: false,
              feedback:
                "MAJOR BENCH TRAP! Reporting Hemophilia A without excluding underfilled citrate tubes, heparin line contamination, DOACs, or an inhibitor risks severe patient harm and wasted factor concentrate!",
            },
          ],
        },
        m_trap: {
          id: "m_trap",
          prompt:
            "BENCH SAFETY TRAP CAUGHT: Never report a specific factor deficiency from an isolated prolonged aPTT alone! Always verify exact 9:1 citrate tube fill (and Hct ≤0.55 L/L), inspect for hemolysis/clots, and exclude Heparin or DOAC exposure first.",
          analogyHint:
            "Check tube fill, hematocrit, medication list, and Thrombin Time before mixing!",
          options: [
            {
              label:
                "Verify 9:1 Na Citrate specimen integrity, review anticoagulant history, and run Thrombin Time screen",
              nextId: "m2",
              isBestPractice: true,
              feedback:
                "Clean recovery! Now let us interpret the Thrombin Time and medication check.",
            },
          ],
        },
        m2: {
          id: "m2",
          prompt:
            "Specimen integrity is confirmed (exact 9:1 citrate fill, Hct 0.41 L/L, non-hemolyzed, double-spun PPP <10 ×10⁹/L PLT). What do the Thrombin Time (TT), Reptilase Time, and anticoagulant medication audit reveal?",
          analogyHint:
            "Rule out Heparin (↑↑TT + NORMAL Reptilase Time) and 2026 DOACs (Dabigatran ↑↑TT; Rivaroxaban/Apixaban ↑Anti-Xa) BEFORE interpreting a 1:1 mix!",
          options: [
            {
              label:
                "Thrombin Time is markedly prolonged (>120 s) OR patient is actively receiving Dabigatran / Rivaroxaban / Apixaban / UFH line flush",
              nextId: "m3",
              isBestPractice: true,
              feedback:
                "Anticoagulant interference caught BEFORE running misleading specialty assays! Let us separate Heparin contamination from 2026 DOAC interference.",
            },
            {
              label:
                "Thrombin Time is NORMAL (15 s), zero heparin or DOAC exposure confirmed → perform an IMMEDIATE 1:1 Mixing Study (Patient PPP + Pooled Normal Plasma)",
              nextId: "m4",
              isBestPractice: true,
              feedback:
                "Clean baseline confirmed! Let us evaluate the immediate (0-minute) 1:1 mix result.",
            },
          ],
        },
        m3: {
          id: "m3",
          prompt:
            "Anticoagulant effect is present. Compare the Reptilase Time, Hepzyme (heparinase) neutralization, and clinical medication profile to pinpoint the exact culprit:",
          analogyHint:
            "Heparin = ↑↑TT + NORMAL Reptilase Time + normalizes with Hepzyme; DOACs = Rivaroxaban/Apixaban (↑Anti-Xa) or Dabigatran (↑↑TT) neutralized by DOAC-Stop charcoal!",
          options: [
            {
              label:
                "Sample was drawn from an indwelling central line; Thrombin Time >120 s, REPTILASE TIME is NORMAL (16 s), and aPTT normalizes to 30 s after Hepzyme (heparinase) treatment",
              nextId: "m5",
              isBestPractice: true,
              feedback:
                "Textbook Heparin Line Contamination caught cleanly with Reptilase Time & Hepzyme!",
            },
            {
              label:
                "Medication audit reveals Rivaroxaban (or Dabigatran/Apixaban) taken 3 hours ago; clinician also requested Lupus Anticoagulant (dRVVT) and Protein C/S/AT thrombophilia panel",
              nextId: "m6",
              isBestPractice: true,
              feedback:
                "CRITICAL 2026 DOAC INTERFERENCE CAUGHT! Proceed to proper neutralization/deferral protocol.",
            },
          ],
        },
        m4: {
          id: "m4",
          prompt:
            "With heparin and DOACs excluded, you mix 1 part Patient PPP + 1 part Pooled Normal Plasma (PNP) and run the aPTT IMMEDIATELY (0 minutes). What happens to the 64-second aPTT?",
          analogyHint:
            "Immediate correction (30–50% factor restores clotting!) still requires 2-hour 37°C incubation to catch slow Factor VIII inhibitors; NO immediate correction = immediate-acting inhibitor!",
          options: [
            {
              label:
                "IMMEDIATE CORRECTION: aPTT drops from 64 s straight into the normal range (31 s) → MUST incubate 1–2 hours at 37°C alongside separate incubated controls!",
              nextId: "m7",
              isBestPractice: true,
              feedback:
                "Excellent! Never skip the 1–2 hour 37°C incubation step after immediate aPTT correction!",
            },
            {
              label:
                "NO IMMEDIATE CORRECTION: aPTT stays markedly prolonged at 59 s right at 0 minutes (Rosner Index >15%)",
              nextId: "m8",
              isBestPractice: true,
              feedback:
                "Immediate-acting inhibitor confirmed (heparin/DOAC already excluded)! Proceed to ISTH 3-step Lupus Anticoagulant confirmation.",
            },
          ],
        },
        m5: {
          id: "m5",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Heparin Line Contamination Confirmed — Request Peripheral Venipuncture Redraw",
          outcomeAction:
            "Do NOT release the heparin-contaminated aPTT as a patient bleeding disorder or launch a Lupus Anticoagulant workup! Document markedly prolonged TT (>120 s), NORMAL Reptilase Time (16 s — Bothrops atrox venom cleaves fibrinogen independent of heparin-antithrombin), and normalization after Hepzyme/heparinase per SOP. Contact the nursing unit to obtain a clean peripheral venipuncture redraw (avoiding heparinized lines/flushes) and document the pre-analytical rejection in the LIS.",
          canadaRule:
            "CAMLPR PT-36, EI-2 & EI-7: Always exclude heparin contamination FIRST via Thrombin Time + Reptilase Time (normal in heparin!) or Hepzyme before interpreting failed mixing studies.",
        },
        m6: {
          id: "m6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "2026 DOAC Assay Interference Prevented — Audit, Trough Deferral or DOAC-Stop Charcoal",
          outcomeAction:
            "Halt un-neutralized thrombophilia/LA testing immediately! Direct Factor Xa inhibitors (rivaroxaban, apixaban, edoxaban) and Dabigatran (IIa) cause FALSE-POSITIVE Lupus Anticoagulant (dRVVT), falsely LOW clot-based Factor/Protein C/Protein S assays, and falsely HIGH Antithrombin (FXa- or FIIa-based). Notify the ordering clinician: (1) Molecular DNA tests (Factor V Leiden, Prothrombin G20210A) remain valid; (2) Defer functional testing until off therapy/trough if clinically safe, OR (3) Treat citrated plasma pre-analytically with DOAC-Stop activated charcoal adsorbent per 2026 SOP to strip DOACs cleanly before dRVVT/mixing!",
          canadaRule:
            "2026 Canada Update (PT-5, EI-7): Never report a positive Lupus Anticoagulant or low Protein C/S on active DOAC plasma without DOAC-Stop charcoal neutralization or confirmed drug clearance!",
        },
        m7: {
          id: "m7",
          prompt:
            "You incubate the 1:1 mix (plus separate Patient PPP and PNP tubes mixed post-incubation as the incubated control) for 2 hours at 37°C, then retest the aPTT. What result appears?",
          analogyHint:
            "Remains corrected = Missing Ingredient (Factor Deficiency)! Prolongs back up after warming = Slow Poison (Time- & Temp-Dependent Factor VIII Inhibitor)!",
          options: [
            {
              label:
                "REMAINS CORRECTED at 32 s (matches the incubated control) → True Intrinsic Factor Deficiency!",
              nextId: "m9",
              isBestPractice: true,
              feedback:
                "Factor Deficiency definitively proven! Proceed to specific intrinsic factor assays (VIII, IX, XI, XII) and clinical bleeding correlation.",
            },
            {
              label:
                "PROLONGS AGAIN to 58 s after 2 hours at 37°C (while incubated control stays normal at 33 s) → Time- & Temperature-Dependent Inhibitor!",
              nextId: "m10",
              isBestPractice: true,
              feedback:
                "Textbook Factor VIII Inhibitor unmasked by 37°C incubation! Proceed to Bethesda assay quantification.",
            },
          ],
        },
        m8: {
          id: "m8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Immediate-Acting Lupus Anticoagulant Confirmed (ISTH 3-Step) — Paradoxical Thrombosis Risk (APS)",
          outcomeAction:
            "Complete the ISTH 3-step algorithm on double-spun PPP (<10 ×10⁹/L PLT) using two distinct screening tests (dRVVT + LA-sensitive silica aPTT): (1) Prolonged Screen → (2) 1:1 Mix FAILS to correct → (3) Confirmatory HIGH-PHOSPHOLIPID Neutralization (hexagonal-phase PL / high-PL dRVVT confirm) CORRECTS the clotting time! Report positive Lupus Anticoagulant clearly noting the clinical paradox: LA is associated with arterial/venous THROMBOSIS and recurrent pregnancy loss (NOT bleeding). Recommend repeat testing ≥12 weeks apart plus anticardiolipin & anti-β2-glycoprotein I antibodies to confirm Antiphospholipid Syndrome (APS).",
          canadaRule:
            "CAMLPR PT-36 & EI-1 (2026 ISTH): Lupus Anticoagulant requires double-spun PPP (<10 ×10⁹/L PLT), dual screens, failed 1:1 mix, high-PL correction, DOAC exclusion, and ≥12-week persistence!",
        },
        m9: {
          id: "m9",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Coagulation Factor Deficiency Confirmed — Targeted Factor Assay & Factor V Tie-Breaker",
          outcomeAction:
            "Because only 30–50% factor activity normalizes aPTT/PT, persistent correction confirms a Factor Deficiency! For isolated ↑aPTT, perform one-stage intrinsic factor assays (using factor-deficient substrate plasmas): ↓FVIII = Hemophilia A (or vWD — check vWF:Ag/vWF:GPIbM!), ↓FIX = Hemophilia B, ↓FXI = Hemophilia C, ↓FXII/PK/HMWK = NO in vivo bleeding! If BOTH PT and aPTT are prolonged and correct on mixing, run Factor V to separate Liver Disease (↓Factor V, normal/↑Factor VIII) from Vitamin K Deficiency/Warfarin (NORMAL Factor V; ↓II, VII, IX, X)!",
          canadaRule:
            "CAMLPR EI-1 & PT-36: Isolated ↑aPTT correcting immediately & post-incubation → reflex to VIII, IX, XI, XII assays; combined ↑PT/↑aPTT → Factor V separates Liver (↓V) from Vitamin K deficiency (Normal V).",
        },
        m10: {
          id: "m10",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "STAT Factor VIII Inhibitor (Time- & Temperature-Dependent) — Quantify via Bethesda Assay",
          outcomeAction:
            "Immediately alert the hematologist/clinician (critical bleeding risk — acquired hemophilia A or alloantibody in severe Hemophilia A)! Perform a specific Factor VIII activity assay and quantify inhibitor titer via the Nijmegen-modified Bethesda Assay (1 Bethesda Unit [BU] = inhibitor neutralizing 50% of normal FVIII after 2 h at 37°C). Remember clinical management: high-titer inhibitors (>5 BU) neutralize routine FVIII infusions and require bypassing agents (recombinant Factor VIIa [rFVIIa] or aPCC/FEIBA) plus immunosuppression in acquired cases!",
          canadaRule:
            "CAMLPR EI-1 & RC-3: Immediate aPTT mix correction that prolongs after 1–2 h at 37°C is the classic Factor VIII inhibitor signature requiring Bethesda quantification and urgent physician notification!",
        },
      },
    },
    {
      id: "hm8-tree-2",
      title: "Catastrophic Clotting & Bleeding Triage Tree — DIC vs. TTP vs. HIT vs. vWD & Hemophilia",
      subtitle:
        "Triage severe thrombocytopenia, schistocytes, heparin drops, and inherited bleeding patterns using Canadian SI parameters, 4Ts/McMaster SRA, and vWF:GPIbM/LD-RIPA.",
      dacumCodes: ["EI-1", "EI-5", "EI-13", "PT-5", "RC-3", "RC-5"],
      startNodeId: "b1",
      nodes: {
        b1: {
          id: "b1",
          prompt:
            "The hematology-hemostasis bench receives urgent cases spanning acute ICU thrombocytopenia (<100 ×10⁹/L) and chronic mucocutaneous/joint bleeding. What is your FIRST integrated triage step?",
          analogyHint:
            "Never evaluate a low platelet count or bleeding patient in a vacuum—always pair the peripheral blood smear (schistocytes!) with PT, aPTT, Fibrinogen, D-dimer, and heparin medication timing!",
          options: [
            {
              label:
                "Review the peripheral smear for schistocytes/platelet clumping, integrate Canadian SI PT, aPTT, Fibrinogen, and D-dimer, and verify clinical bleeding type plus any 5–10 day heparin exposure",
              nextId: "b2",
              isBestPractice: true,
              feedback:
                "Textbook CAMLPR EI-1 & EI-5 synthesis! Combining morphology, coagulation screen, and drug timing cleanly splits every emergency.",
            },
            {
              label:
                "Skip the smear and coagulation screen—assume every thrombocytopenic patient has benign ITP and request immediate prophylactic platelet transfusion",
              nextId: "b_trap",
              isBestPractice: false,
              feedback:
                "DANGEROUS CRITICAL TRAP! Missing TTP schistocytes or HIT Type II—and transfusing platelets blindly in TTP—can precipitate fatal microvascular thrombosis!",
            },
          ],
        },
        b_trap: {
          id: "b_trap",
          prompt:
            "CLINICAL SAFETY TRAP CAUGHT: Transfusing platelets blindly into TTP fuels lethal microthrombi, and missing DIC or HIT delays life-saving therapy! Always pair smear review (schistocytes!) with PT/aPTT/Fibrinogen/D-dimer and heparin history first.",
          analogyHint:
            "Check smear schistocytes + PT/aPTT/Fibrinogen/D-dimer + heparin timing right now!",
          options: [
            {
              label:
                "Perform integrated smear review (schistocytes), coagulation screen, and heparin/bleeding history triage",
              nextId: "b2",
              isBestPractice: true,
              feedback:
                "Back on safe ground! Now split acute acquired thrombocytopenia from inherited bleeding workups.",
            },
          ],
        },
        b2: {
          id: "b2",
          prompt:
            "Initial CBC, smear, and history split your diagnostic path into two major clinical clusters. Which presentation matches the case in front of you?",
          analogyHint:
            "Cluster 1 = Acute hospital thrombocytopenia ± schistocytes/heparin (DIC, TTP, HIT); Cluster 2 = Inherited mucocutaneous or deep-tissue bleeding (vWD vs. Hemophilia A/B)!",
          options: [
            {
              label:
                "ACUTE HOSPITAL THROMBOCYTOPENIA (<100 ×10⁹/L) ± Schistocytes (MAHA), diffuse oozing, OR new thrombosis after heparin therapy",
              nextId: "b3",
              isBestPractice: true,
              feedback:
                "High-acuity emergency cluster! Now separate DIC, TTP, and HIT Type II decisively.",
            },
            {
              label:
                "CHRONIC / INHERITED BLEEDING WORKUP (normal platelet count or mild ↓PLT in 2B; epistaxis/menorrhagia OR deep joint/muscle hemarthrosis)",
              nextId: "b4",
              isBestPractice: true,
              feedback:
                "Inherited bleeding cluster! Separate von Willebrand Disease (Types 1/2B/3) from Hemophilia A/B.",
            },
          ],
        },
        b3: {
          id: "b3",
          prompt:
            "Acute thrombocytopenia is verified (zero EDTA clumping). Compare the peripheral smear schistocytes, PT/aPTT/Fibrinogen/D-dimer, and heparin timing:",
          analogyHint:
            "DIC = Schistocytes + ↑PT/aPTT + ↓Fib + ↑↑D-dimer | TTP = Schistocytes + NORMAL PT/aPTT/Fib | HIT = >50% PLT drop Day 5–10 post-heparin + THROMBOSIS (4Ts ≥4)!",
          options: [
            {
              label:
                "Sepsis/obstetric/APL trigger: PLT 34 ×10⁹/L, abundant schistocytes, ↑PT (23 s), ↑aPTT (58 s), ↓Fibrinogen (0.7 g/L), ↑↑↑D-dimer (11.5 mg/L FEU)",
              nextId: "b5",
              isBestPractice: true,
              feedback:
                "Classic Acute Disseminated Intravascular Coagulation (DIC) consumptive coagulopathy!",
            },
            {
              label:
                "Febrile, confused patient: Hb 76 g/L, PLT 16 ×10⁹/L, abundant schistocytes (DAT−, ↑↑LDH), yet NORMAL PT (11.8 s), NORMAL aPTT (29 s), and NORMAL Fibrinogen (3.1 g/L)",
              nextId: "b6",
              isBestPractice: true,
              feedback:
                "STAT CRITICAL TTP SIGNATURE! Normal PT/aPTT/Fibrinogen + schistocytes + severe ↓PLT = ADAMTS13 <10% emergency!",
            },
            {
              label:
                "Day 7 on Unfractionated Heparin: PLT plunged >50% (280 → 88 ×10⁹/L), NO schistocytes, normal PT/Fibrinogen, new acute DVT/PE, clinical 4Ts Score = 7 (High)",
              nextId: "b7",
              isBestPractice: true,
              feedback:
                "Textbook HIT Type II! Immediate heparin cessation + non-heparin anticoagulant + McMaster SRA pathway!",
            },
          ],
        },
        b4: {
          id: "b4",
          prompt:
            "For this inherited bleeding workup, evaluate bleeding pattern, PFA-100/vWF:Ag/vWF:GPIbM (or vWF:RCo), Factor VIII/IX, and Low-Dose RIPA (LD-RIPA):",
          analogyHint:
            "vWD = Mucocutaneous bleeds + ↓vWF:Ag/↓vWF:GPIbM + secondary ↓FVIII (watch Type 2B enhanced LD-RIPA!); Hemophilia A/B = Deep joint bleeds + NORMAL vWF + isolated ↓FVIII or ↓FIX!",
          options: [
            {
              label:
                "Mucocutaneous bleeding, normal PLT (240 ×10⁹/L), normal PT, mildly ↑aPTT, concordant ↓vWF:Ag (0.34 U/mL) & ↓vWF:GPIbM (0.32 U/mL; ratio >0.7) + mild ↓FVIII (OR virtually absent vWF <0.03 U/mL in severe AR form)",
              nextId: "b8",
              isBestPractice: true,
              feedback:
                "Quantitative von Willebrand Disease (Type 1 partial quantitative vs. Type 3 complete absence)!",
            },
            {
              label:
                "Mucocutaneous bleeding with MILD THROMBOCYTOPENIA (96 ×10⁹/L), disproportionately low vWF:GPIbM/vWF:Ag ratio (<0.7), loss of HMW multimers, and ENHANCED Low-Dose RIPA (LD-RIPA at 0.5 mg/mL)",
              nextId: "b9",
              isBestPractice: true,
              feedback:
                "Textbook Qualitative Type 2B von Willebrand Disease caught — critical DDAVP contraindication!",
            },
            {
              label:
                "X-linked male with recurrent deep knee hemarthroses and muscle hematomas; NORMAL PLT, NORMAL PT, NORMAL vWF:Ag & vWF:GPIbM, markedly ↑aPTT (71 s) correcting immediately & at 2h 37°C → ↓Factor VIII or ↓Factor IX",
              nextId: "b10",
              isBestPractice: true,
              feedback:
                "Classic Hemophilia A (↓Factor VIII) or Hemophilia B (↓Factor IX) with completely normal primary hemostasis/vWF!",
            },
          ],
        },
        b5: {
          id: "b5",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "STAT Acute DIC Confirmed — Consumptive Coagulopathy Critical Call",
          outcomeAction:
            "Communicate STAT critical results immediately (RC-3 readback protocol): PLT 34 ×10⁹/L, Fibrinogen 0.7 g/L, ↑PT/↑aPTT, ↑↑↑D-dimer 11.5 mg/L FEU, and schistocytes on smear! Highlight that treatment targets the underlying trigger (sepsis, obstetric emergency, APL ATRA) alongside blood product support (fibrinogen concentrate/cryoprecipitate, plasma, platelets if bleeding). Note distinction from Severe Liver Disease (where Factor VIII stays normal/↑ and D-dimer is far lower; thrombocytosis is UNEXPECTED in DIC!).",
          canadaRule:
            "CAMLPR RC-3 & EI-1: Acute DIC combines ↑PT, ↑aPTT, ↓PLT, ↓Fibrinogen, ↑↑D-dimer, and schistocytes—requiring urgent critical-value readback and underlying-cause management.",
        },
        b6: {
          id: "b6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "STAT Critical Alert — Thrombotic Thrombocytopenic Purpura (TTP · ADAMTS13 <10%)",
          outcomeAction:
            "Escalate IMMEDIATELY to the hematologist and ordering physician (RC-3/RC-8)! Abundant schistocytes + severe thrombocytopenia (16 ×10⁹/L) + DAT-negative MAHA with COMPLETELY NORMAL PT, aPTT, and Fibrinogen is the classic signature of TTP (autoantibody/deficiency of vWF-cleaving protease ADAMTS13 <10%). Draw pre-exchange citrated plasma for STAT ADAMTS13 activity/inhibitor referral BEFORE initiating urgent Therapeutic Plasma Exchange (TPE) + steroids (+ caplacizumab). CRITICAL: Do NOT give routine platelet transfusions (worsens microvascular thrombosis)!",
          canadaRule:
            "CAMLPR EI-5 & RC-3: Schistocytes + severe ↓PLT + NORMAL PT/aPTT/Fibrinogen = TTP emergency (draw pre-TPE ADAMTS13 sample and escalate immediately!).",
        },
        b7: {
          id: "b7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Suspected HIT Type II (4Ts = 7) — STOP ALL Heparin + PF4 Screen → McMaster SRA",
          outcomeAction:
            "Immediate bedside directive (do NOT await lab confirmation!): STOP ALL heparin exposure instantly (UFH, LMWH, IV line flushes, heparin-coated catheters!) and initiate an alternative non-heparin anticoagulant (argatroban, bivalirudin, fondaparinux, or danaparoid — NEVER start warfarin alone while thrombocytopenic due to venous limb gangrene!). Laboratory pathway: 4Ts ≥4 justifies PF4-Heparin IgG immunoassay (ELISA/CLIA — high sensitivity, lower specificity); refer positive/indeterminate plasma to Canada's McMaster University Platelet Immunology Lab (Hamilton, ON) for gold-standard functional Serotonin Release Assay (SRA) confirmation!",
          canadaRule:
            "2026 Canada Update (EI-13 & RC-5): Gate PF4 immunoassays on 4Ts ≥4, stop ALL heparin immediately, switch to non-heparin anticoagulation, and confirm via McMaster SRA!",
        },
        b8: {
          id: "b8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Quantitative von Willebrand Disease — Type 1 (DDAVP-Responsive) vs. Type 3 (Severe Absent vWF)",
          outcomeAction:
            "Report reduced vWF:Ag, concordantly reduced vWF activity (2026 automated vWF:GPIbM replacing variable manual vWF:RCo; activity:antigen ratio >0.7), normal multimer pattern, and secondary mild ↓Factor VIII (because vWF protects FVIII from proteolysis). Type 1 (70–80% of vWD, partial quantitative) typically responds well to Desmopressin (DDAVP, releasing endothelial Weibel-Palade vWF) + tranexamic acid. Remember ABO blood group O naturally lowers baseline vWF ~25%. Type 3 (autosomal recessive, virtually absent vWF <0.03 U/mL + very low FVIII) does NOT respond to DDAVP and requires vWF/FVIII concentrate!",
          canadaRule:
            "2026 Canada Update (PT-5 & EI-1): Modern automated vWF:GPIbM improves precision over legacy vWF:RCo; differentiate Type 1 (partial, DDAVP+) from Type 3 (absent, vWF/FVIII concentrate)!",
        },
        b9: {
          id: "b9",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Qualitative Type 2B von Willebrand Disease — ENHANCED LD-RIPA & DDAVP CONTRAINDICATED!",
          outcomeAction:
            "Report qualitative Type 2B vWD confirmed by disproportionately low vWF:GPIbM/vWF:Ag ratio (<0.7), selective loss of high-molecular-weight (HMW) vWF multimers, mild thrombocytopenia, and hallmark ENHANCED Low-Dose Ristocetin-Induced Platelet Aggregation (LD-RIPA at ≤0.5–0.6 mg/mL)! Highlight the critical clinical safety warning: Desmopressin (DDAVP) is strictly CONTRAINDICATED in Type 2B because releasing additional hyper-sticky mutant vWF triggers acute platelet clumping and worsens thrombocytopenia—treat bleeding with vWF/FVIII concentrate instead! (Confirm via VWF exon 28 molecular testing to distinguish from Platelet-Type pseudo-vWD!)",
          canadaRule:
            "CAMLPR EI-1 & RC-5: Type 2B vWD = gain-of-function GPIb hyper-binding + mild ↓PLT + ENHANCED LD-RIPA + DDAVP CONTRAINDICATED!",
        },
        b10: {
          id: "b10",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Hemophilia A (Factor VIII) vs. Hemophilia B (Factor IX) — Normal vWF & Primary Hemostasis",
          outcomeAction:
            "Confirm isolated ↓Factor VIII activity (Hemophilia A, ~80–85% of hemophilia) OR isolated ↓Factor IX activity (Hemophilia B / Christmas disease, ~15–20%) with completely NORMAL vWF:Ag, NORMAL vWF:GPIbM, NORMAL platelet count, and NORMAL PT! Classify severity by factor level: Severe <0.01 U/mL (<1%, spontaneous hemarthroses), Moderate 0.01–0.05 U/mL (1–5%), Mild >0.05–0.40 U/mL (>5–40%). Remember to monitor severe Hemophilia A patients on replacement therapy for Factor VIII inhibitors (Bethesda assay — 10–20% incidence), and rule out autosomal recessive Type 2N vWD if a female presents with isolated low FVIII!",
          canadaRule:
            "CAMLPR EI-1 & PT-36: Normal vWF:Ag/vWF:GPIbM separates X-linked Hemophilia A (↓FVIII) from vWD, and Bethesda screening monitors FVIII inhibitor development.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "1:1 Mixing Study Detective Matrix (Immediate vs. 2h 37°C)",
      rule: "Mix 1 part Patient PPP + 1 part Pooled Normal Plasma (PNP); only 30–50% factor activity is needed to normalize PT/aPTT! ALWAYS incubate an immediate-correcting aPTT for 1–2 h at 37°C!",
      siValue:
        "Immed Corrects + 2h 37°C Stays Corrected = Factor Deficiency | Immed Corrects → 2h 37°C PROLONGS = Factor VIII Inhibitor (Bethesda Units) | Immed FAILS = Heparin (check FIRST!) or Lupus Anticoagulant",
      examTrap:
        "Skipping the 2-hour 37°C incubation misses slow time- & temperature-dependent Factor VIII inhibitors! Always run a separate incubated Patient + PNP control to adjust for heat-labile Factor V/VIII loss!",
    },
    {
      category: "Heparin Contamination vs. Lupus Anticoagulant (ISTH 3-Step)",
      rule: "Rule out Heparin FIRST on every failed immediate mix! Then apply the ISTH 3-step LA workflow on double-spun PPP (<10 ×10⁹/L PLT)!",
      siValue:
        "Heparin: ↑↑TT, NORMAL Reptilase Time, normalizes w/ Hepzyme | LA (ISTH): (1) ↑dRVVT & ↑aPTT → (2) 1:1 Mix FAILS → (3) High-Phospholipid Confirmatory CORRECTS! Repeat ≥12 weeks for APS!",
      examTrap:
        "LA PARADOX: Prolongs aPTT in vitro, yet causes arterial/venous THROMBOSIS & recurrent pregnancy loss in vivo (NOT bleeding)! Single-spun plasma (>10 ×10⁹/L PLT) releases PL on freeze-thaw → FALSE-NEGATIVE LA!",
    },
    {
      category: "Factor Deficiency Tie-Breakers: Liver vs. Vit K · Contact · FXIII",
      rule: "Factor V cleanly separates Liver Disease from Vitamin K Deficiency; Contact factors prolong aPTT without bleeding; FXIII has normal PT/aPTT!",
      siValue:
        "Liver Disease: ↑PT/aPTT, ↓Factor V, NORMAL/↑Factor VIII | Vitamin K Def / Warfarin: ↑PT/aPTT, NORMAL Factor V, ↓II, VII, IX, X | FXIII Def: Normal PT/aPTT, clot dissolves in 5M Urea (or ↓chromogenic FXIII)",
      examTrap:
        "Factor VII has the shortest half-life (~4–6 h) → prolongs PT first! Factor XII, PK & HMWK prolong aPTT dramatically with ZERO bleeding! Factor V is NOT vitamin K-dependent → normal in Vit K def, low in Liver failure!",
    },
    {
      category: "DIC vs. TTP (ADAMTS13) vs. Severe Liver Disease (Canadian SI)",
      rule: "Both DIC and TTP show severe thrombocytopenia + schistocytes (MAHA), yet coagulation screening splits them cleanly in seconds!",
      siValue:
        "DIC: ↑PT/aPTT, ↓PLT (<100 ×10⁹/L), ↓Fib (<1.5 g/L; ref 2.0–4.0 g/L), ↑↑D-dimer (>0.50 mg/L FEU), schistocytes | TTP: ADAMTS13 <10%, ↓PLT (<30 ×10⁹/L), schistocytes, NORMAL PT, aPTT & Fibrinogen!",
      examTrap:
        "TWO HUGE EXAM TRAPS: (1) Thrombocytosis is UNEXPECTED in DIC (Kanee recall)! (2) In TTP, routine platelet transfusion is CONTRAINDICATED (fuels microvascular clots → treat urgently with Therapeutic Plasma Exchange)!",
    },
    {
      category: "HIT Type II — 4Ts Clinical Score, PF4 ELISA & McMaster SRA",
      rule: "Immune IgG against PF4–Heparin complexes activates platelets (>50% drop Day 5–10) causing paradoxical arterial/venous THROMBOSIS — NEVER wait for lab confirmation to stop heparin!",
      siValue:
        "4Ts Score: 0–3 Low (NPV >98% — NO testing!) · 4–5 Int · 6–8 High | Action: STOP ALL heparin + start non-heparin anticoagulant (argatroban/bivalirudin/fondaparinux) | Confirm: PF4 ELISA → McMaster SRA!",
      examTrap:
        "2026 Canada Update: PF4 immunoassays have high sensitivity (>95%) but low specificity (many false positives!) → confirm via gold-standard functional Serotonin Release Assay (SRA) at McMaster Platelet Lab (Hamilton, ON)! NEVER start warfarin alone while thrombocytopenic (venous limb gangrene)!",
      is2026Update: true,
    },
    {
      category: "von Willebrand Disease (vWD) Types 1, 2A/2B/2M/2N & 3 (2026 vWF:GPIbM)",
      rule: "Most common inherited bleeding disorder (~1%)! vWF mediates GPIb platelet adhesion AND protects Factor VIII in plasma → secondary ↓FVIII prolongs aPTT!",
      siValue:
        "vWD Panel: ↓vWF:Ag, ↓vWF:GPIbM (modern 2026 assay) / ↓vWF:RCo, secondary ↓FVIII, ↑PFA-100, normal PT & usually normal PLT | Group O baseline vWF ~25% lower!",
      examTrap:
        "2026 Canada Update: Automated vWF:GPIbM replaces variable manual vWF:RCo! Classic Type 2B trap: mild ↓PLT + loss of HMW multimers + ENHANCED Low-Dose RIPA (LD-RIPA) + DDAVP strictly CONTRAINDICATED! (Type 2N mimics Hemophilia A!)",
      is2026Update: true,
    },
    {
      category: "2026 DOAC Assay Interference & DOAC-Stop Charcoal Neutralization",
      rule: "Dabigatran (IIa) & Rivaroxaban/Apixaban/Edoxaban (Xa) corrupt functional coagulation and thrombophilia assays — audit medications BEFORE testing!",
      siValue:
        "Dabigatran (IIa): ↑↑TT (normal TT rules out active drug!) & ↑aPTT | Riva/Apix/Edox (Xa): ↑Anti-Xa, variable PT/aPTT (apixaban often NORMAL PT/aPTT!) | Neutralize: DOAC-Stop activated charcoal!",
      examTrap:
        "2026 Canada Update: DOACs cause FALSE-POSITIVE Lupus Anticoagulant (dRVVT), falsely LOW clot Factors / Protein C / Protein S, and falsely HIGH Antithrombin (FXa- or FIIa-based)! Molecular DNA tests (FV Leiden, Prothrombin G20210A) remain UNAFFECTED!",
      is2026Update: true,
    },
    {
      category: "Coagulation Pre-Analytical Rules, Optical vs. Mechanical & Lot-to-Lot QA",
      rule: "Protect the exact 9:1 citrate ratio, beat turbidity optically with mechanical detection, and validate every new PT reagent lot ISI/MNPT!",
      siValue:
        "3.2% (0.109 mol/L) Na Citrate 9:1 fill (±10%) | Hct >0.55 L/L → adjust citrate volume! | INR = (Patient PT / MNPT)^ISI | Optical turbidity (lipemia/icterus) → Mechanical clot detection!",
      examTrap:
        "Underfilled blue-top (e.g., 3.0 mL in 4.5 mL tube) or Hct >0.55 L/L leaves excess citrate → falsely ↑PT & ↑aPTT (REJECT/adjust)! Hemolyzed tubes STILL require rejection even on mechanical analyzers! Both PT QC & patients ↑ → systematic reagent deterioration / validate new lot!",
    },
  ],
  questions: [
    {
      id: "hm8-q01",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "A 9-year-old boy presents with acute swelling of his right knee (hemarthrosis) after minor trauma. Coagulation results show PT = 11.9 s (ref 10.5–13.5 s), INR = 1.0, aPTT = 68 s (ref 25–35 s), PLT = 264 ×10⁹/L, and normal Thrombin Time. A 1:1 mixing study with Pooled Normal Plasma corrects the aPTT immediately to 31 s AND remains corrected at 32 s after 2 hours of incubation at 37°C (matching the incubated control). Why does a 1:1 mix normalize clotting, and which disorder is MOST likely?",
      options: [
        "Pooled Normal Plasma neutralizes circulating anti-phospholipid antibodies; Lupus Anticoagulant is most likely",
        "Pooled Normal Plasma activates Factor XIII cross-linking; Congenital Factor XIII deficiency is most likely",
        "Only 30%–50% factor activity is needed to normalize the aPTT, and persistent correction at 2 hours confirms a Factor Deficiency (most commonly X-linked Hemophilia A [↓Factor VIII] or Hemophilia B [↓Factor IX])",
        "Incubating at 37°C destroys a time-dependent Factor VIII inhibitor; Acquired Hemophilia A is most likely",
      ],
      correctIndex: 2,
      analogyRationale:
        "Remember the Recipe Kitchen Detective! Because routine PT and aPTT clotting assays only require 30%–50% (0.30–0.50 U/mL) factor activity to clot normally, mixing 1:1 with Pooled Normal Plasma (100% activity) supplies ~50% of any missing factor—correcting the aPTT IMMEDIATELY and STAYING corrected after 2 hours at 37°C! In a young boy with deep knee hemarthrosis and isolated ↑aPTT, reflex immediately to intrinsic factor assays (Factor VIII for Hemophilia A, Factor IX for Hemophilia B; also check vWF if needed)!",
      distractorNotes: [
        "Lupus Anticoagulant is an immediate-acting inhibitor that FAILS to correct on an immediate 1:1 mix (and causes thrombosis, not childhood hemarthrosis).",
        "Factor XIII deficiency exhibits completely NORMAL PT and aPTT (detected via 5M urea clot solubility or quantitative chromogenic FXIII assay).",
        "Incubation at 37°C activates/reveals (prolongs!) a time- and temperature-dependent Factor VIII inhibitor rather than destroying it.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, PT-36); Harr & Elsevier MLS Review (Hemostasis Mixing Studies & Hemophilia); Kanee Recall.",
    },
    {
      id: "hm8-q02",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A 71-year-old woman with no prior personal or family bleeding history presents with sudden, massive spontaneous soft-tissue ecchymoses across both arms. Her lab panel reveals Hb = 88 g/L, PLT = 290 ×10⁹/L, PT = 12.1 s (INR 1.0), Thrombin Time = 15 s (normal), and aPTT = 74 s (ref 25–35 s). An IMMEDIATE 1:1 mix with Pooled Normal Plasma corrects her aPTT to 33 s, but after 2 hours of incubation at 37°C the 1:1 mix prolongs again to 66 s (while the separately incubated control remains 34 s). What is the diagnosis, confirmatory quantification test, and acute bleeding therapy for high-titer cases?",
      options: [
        "Time- and temperature-dependent acquired Factor VIII Inhibitor; quantify titer in Bethesda Units (Bethesda assay); treat high-titer (>5 BU) hemorrhage with bypassing agents such as recombinant Factor VIIa (rFVIIa) or aPCC",
        "Lupus Anticoagulant; confirm via dRVVT hexagonal-phase phospholipid neutralization; treat with lifelong warfarin anticoagulation",
        "Congenital Factor XII (Hageman) deficiency; confirm via Factor XII one-stage assay; no hemostatic treatment required",
        "Heparin line contamination; confirm via Reptilase Time and Hepzyme; redraw via peripheral venipuncture",
      ],
      correctIndex: 0,
      analogyRationale:
        "Classic slow-poison Recipe Kitchen signature! Immediate 1:1 correction followed by PROLONGATION after 1–2 hours at 37°C is the hallmark of a time- and temperature-dependent Factor VIII Inhibitor (either acquired autoantibody in older adults/postpartum OR alloantibody in 10–20% of severe Hemophilia A patients)! Always quantify inhibitor strength in Bethesda Units (1 BU neutralizes 50% of normal FVIII at 2 h 37°C) via the Nijmegen-modified Bethesda assay, and treat high-titer (>5 BU) life-threatening bleeding with bypassing agents (rFVIIa or aPCC/FEIBA) because standard FVIII concentrate is rapidly neutralized!",
      distractorNotes: [
        "Lupus Anticoagulant is an immediate-acting inhibitor (fails to correct at 0 minutes) and causes thrombosis—not spontaneous soft-tissue hemorrhage with immediate correction then 2h prolongation!",
        "Factor XII deficiency stays corrected after 2 hours at 37°C AND never causes clinical bleeding!",
        "Heparin contamination causes markedly prolonged Thrombin Time and fails to correct immediately at 0 minutes—this patient has a normal TT (15 s) and immediate mix correction!",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, PT-36, RC-3); Harr MLS Review (Factor VIII Inhibitors & rFVIIa Bypassing Therapy); Rodak's Hematology.",
    },
    {
      id: "hm8-q03",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "PT",
      dacumCode: "PT-36",
      difficulty: "applied",
      stem: "A post-operative ICU specimen drawn through a central venous line yields PT = 13.4 s (INR 1.1) and aPTT = 96 s (ref 25–35 s). An immediate 1:1 mixing study FAILS to correct (aPTT = 89 s). Before launching an expensive Lupus Anticoagulant panel, the technologist performs a Thrombin Time (>120 s; ref 14–19 s) and a Reptilase Time (16.2 s; ref 14–20 s). What is the MOST likely cause and appropriate bench action?",
      options: [
        "Severe hypofibrinogenemia (<0.5 g/L); notify physician immediately for STAT fibrinogen concentrate",
        "Heparin line contamination (prolongs TT while Reptilase Time remains NORMAL); confirm neutralization with Hepzyme (heparinase) per SOP and request a clean peripheral venipuncture redraw",
        "High-titer Lupus Anticoagulant; release positive APS diagnosis without further testing",
        "Factor VIII deficiency; repeat the 1:1 mix after 2 hours at 37°C",
      ],
      correctIndex: 1,
      analogyRationale:
        "Golden bench rule: ALWAYS rule out HEPARIN FIRST whenever an immediate 1:1 mix fails to correct! Unfractionated heparin potentiates Antithrombin to inhibit thrombin, causing a markedly prolonged Thrombin Time (>120 s)—whereas Reptilase (Bothrops atrox snake venom) cleaves fibrinopeptide A directly without being inhibited by heparin-antithrombin, so the REPTILASE TIME stays COMPLETELY NORMAL (16.2 s)! Confirm with Hepzyme (heparinase) if per SOP and request a clean peripheral redraw!",
      distractorNotes: [
        "Hypofibrinogenemia, dysfibrinogenemia, and elevated FDPs prolong BOTH Thrombin Time AND Reptilase Time—here Reptilase Time is completely normal!",
        "Lupus Anticoagulant does NOT prolong Thrombin Time (>120 s) because TT bypasses phospholipid-dependent tenase/prothrombinase complexes!",
        "Factor VIII deficiency corrects immediately on a 1:1 mix and never prolongs Thrombin Time.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-36, EI-2, EI-7); Rodak's Hematology (Thrombin Time vs. Reptilase Time & Hepzyme); CLSI H21.",
    },
    {
      id: "hm8-q04",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A 32-year-old woman with two prior unexplained second-trimester pregnancy losses and an unprovoked right-leg DVT (currently off all anticoagulants) undergoes coagulation testing on double-spun platelet-poor plasma (PLT <5 ×10⁹/L). Results: PT = 11.6 s, Thrombin Time = 15 s, aPTT = 56 s (ref 25–35 s), immediate 1:1 mix = 52 s (no correction), dRVVT Screen = 64 s (prolonged), and dRVVT Confirmatory (high phospholipid) = 34 s (normalized ratio elevated). Which disorder is confirmed, and what is required to establish Antiphospholipid Syndrome (APS)?",
      options: [
        "Factor XI deficiency (Hemophilia C); confirm with a 5M urea clot solubility test",
        "Acquired Factor VIII inhibitor; confirm with Bethesda assay and administer rFVIIa for severe bleeding",
        "Heparin-Induced Thrombocytopenia; confirm with McMaster Serotonin Release Assay",
        "Lupus Anticoagulant (ISTH 3-step: prolonged screen → failed 1:1 mix → high-phospholipid confirmatory correction); paradoxically causes THROMBOSIS & pregnancy loss—repeat ≥12 weeks apart to confirm persistent APS",
      ],
      correctIndex: 3,
      analogyRationale:
        "Textbook ISTH 3-Step Lupus Anticoagulant (LA) signature! (1) Prolonged phospholipid-dependent screen (dRVVT and LA-sensitive aPTT), (2) 1:1 Mix FAILS to correct (ruling out factor deficiency, with normal TT/no DOACs ruling out heparin/DOACs), and (3) Confirmatory HIGH-PHOSPHOLIPID neutralization sponges up the anti-phospholipid antibodies and CORRECTS the clotting time! Always remember the famous clinical paradox: LA prolongs clotting tests in vitro yet causes arterial/venous THROMBOSIS and recurrent pregnancy loss in vivo—and APS requires persistent positivity on two occasions ≥12 weeks apart (using double-spun PPP <10 ×10⁹/L PLT)!",
      distractorNotes: [
        "Factor XI deficiency corrects on a 1:1 mix and causes bleeding rather than DVT/pregnancy loss; 5M urea tests Factor XIII.",
        "Factor VIII inhibitors cause severe bleeding (not DVT), typically correct immediately then prolong at 2h 37°C, and do NOT normalize with excess phospholipid.",
        "HIT presents with >50% thrombocytopenia 5–10 days after heparin exposure—this patient is off anticoagulants with a classic ISTH 3-step LA correction.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, PT-36); ISTH Lupus Anticoagulant Guidelines; Elsevier & Harr MLS Review.",
    },
    {
      id: "hm8-q05",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      stem: "Two adult patients both present with prolonged PT (22 s), prolonged aPTT (54 s), normal Fibrinogen (2.8 g/L), normal D-dimer (<0.40 mg/L FEU), and complete immediate + 2-hour 37°C correction on 1:1 mixing studies. Patient 1 has obstructive gallstone jaundice (Vitamin K malabsorption); Patient 2 has advanced alcoholic cirrhosis (severe hepatocellular failure). Which single clotting factor assay BEST differentiates Severe Liver Disease from Vitamin K Deficiency?",
      options: [
        "Factor V activity — DECREASED in Severe Liver Disease (impaired hepatocyte synthesis) vs. NORMAL in Vitamin K Deficiency (since Factor V is NOT vitamin K-dependent!)",
        "Factor VII activity — NORMAL in Severe Liver Disease vs. DECREASED in Vitamin K Deficiency",
        "Factor X activity — ELEVATED in Severe Liver Disease vs. NORMAL in Vitamin K Deficiency",
        "Factor II (Prothrombin) activity — DECREASED ONLY in Vitamin K Deficiency and always normal in cirrhosis",
      ],
      correctIndex: 0,
      analogyRationale:
        "One of the highest-yield tie-breakers in Canadian hemostasis! Vitamin K is required exclusively for hepatic γ-carboxylation of Factors II, VII, IX, and X (plus Proteins C & S)—so Vitamin K deficiency (obstructive jaundice, antibiotics, warfarin) drops II, VII, IX, and X while leaving FACTOR V COMPLETELY NORMAL! By contrast, severe hepatocellular failure (cirrhosis) destroys synthesis of ALL hepatic factors, causing FACTOR V TO DROP (while Factor VIII stays normal or elevated due to extrahepatic endothelial synthesis)!",
      distractorNotes: [
        "Factor VII (shortest half-life ~4–6 h) is decreased in BOTH severe liver disease AND Vitamin K deficiency, so it cannot separate them.",
        "Factor X is a hepatic, vitamin K-dependent common pathway factor that decreases in BOTH liver failure and Vitamin K deficiency.",
        "Factor II (prothrombin) is synthesized by hepatocytes AND requires vitamin K, so it drops in BOTH conditions.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, PT-36); Harr & Elsevier MLS Review (Vitamin K Deficiency vs. Liver Disease; Factor V Tie-Breaker).",
    },
    {
      id: "hm8-q06",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      difficulty: "case",
      stem: "A septic ICU patient with Gram-negative bacteremia begins oozing blood from all IV catheter sites and surgical drains. STAT Canadian SI results show: Hb = 84 g/L, PLT = 36 ×10⁹/L (down from 220 ×10⁹/L yesterday), PT = 24.5 s (INR 2.3), aPTT = 63 s, Fibrinogen = 0.7 g/L (ref 2.0–4.0 g/L), D-dimer = 14.2 mg/L FEU (ref <0.50 mg/L FEU), and 3+ schistocytes on the peripheral blood smear. Which interpretation, bench action, and UNEXPECTED finding apply to this patient?",
      options: [
        "Primary fibrinolysis without clotting; hold results until routine morning sign-out; hypofibrinogenemia is unexpected",
        "Acute Disseminated Intravascular Coagulation (DIC); immediately initiate STAT critical-value physician readback (RC-3); THROMBOCYTOSIS would be an unexpected finding in acute DIC",
        "Thrombotic Thrombocytopenic Purpura (TTP); immediately issue uncrossmatched platelets; elevated D-dimer is expected",
        "Classic Type 1 von Willebrand Disease; reflex to oral Desmopressin; prolonged aPTT is unexpected",
      ],
      correctIndex: 1,
      analogyRationale:
        "Textbook five-alarm Acute DIC consumptive coagulopathy! Simultaneous microvascular fibrin clotting and secondary plasmin fibrinolysis exhaust platelets (36 ×10⁹/L), clotting factors (↑PT 24.5 s, ↑aPTT 63 s), and fibrinogen (0.7 g/L), while exploding Factor XIII cross-linked D-dimer (14.2 mg/L FEU) and shearing RBCs into schistocytes! Under CAMLPR RC-3, critically low PLT (<50 ×10⁹/L) and critical fibrinogen (<1.0 g/L) demand IMMEDIATE verbal readback communication to the ICU team—and as tested in classic Canadian recalls, THROMBOCYTOSIS is unexpected in acute DIC!",
      distractorNotes: [
        "Primary fibrinogenolysis breaks down fibrinogen without forming Factor XIII cross-linked fibrin clots, so D-dimer stays normal/minimal—here D-dimer is 14.2 mg/L FEU, and critical results must never be held!",
        "TTP exhibits NORMAL PT, NORMAL aPTT, and NORMAL Fibrinogen (and routine platelet transfusion is avoided in TTP!).",
        "Type 1 vWD shows normal PT, normal Fibrinogen, normal D-dimer, normal PLT, and zero schistocytes.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (RC-3, EI-1, EI-5); Elsevier & Harr MLS Review (DIC); Kanee Oct 2020 Recall (Unexpected Finding in DIC).",
    },
    {
      id: "hm8-q07",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      difficulty: "case",
      stem: "A 38-year-old woman presents to the emergency department with fever (38.7°C), acute confusion, petechiae, and dark urine. Canadian SI results reveal: Hb = 74 g/L, PLT = 15 ×10⁹/L, Reticulocytes = 165 ×10⁹/L, LDH = 1,420 U/L, Haptoglobin = <0.10 g/L, Unconjugated Bilirubin = 68 µmol/L, Direct Antiglobulin Test (DAT) = Negative, and 4+ schistocytes on digital/glass smear review. Crucially, her coagulation screen shows PT = 11.7 s (INR 1.0), aPTT = 28 s, and Fibrinogen = 3.3 g/L (all NORMAL). What is the diagnosis, deficient enzyme, and urgent management principle?",
      options: [
        "Acute DIC; deficient plasminogen activator inhibitor-1; give high-dose heparin and fresh frozen plasma",
        "Autoimmune Hemolytic Anemia (Evans Syndrome); deficient G6PD; transfuse warm crossmatched RBCs and platelets",
        "Thrombotic Thrombocytopenic Purpura (TTP) driven by ADAMTS13 <10% (uncut ultra-large vWF multimers); STAT call for urgent Therapeutic Plasma Exchange (TPE) and AVOID routine platelet transfusions",
        "Vitamin K Deficiency; deficient hepatic γ-glutamyl carboxylase; give IV Vitamin K and observe",
      ],
      correctIndex: 2,
      analogyRationale:
        "Never miss the DIC vs. TTP tie-breaker! Both conditions present with severe thrombocytopenia and florid schistocytes (DAT-negative MAHA: ↓Hb, ↑LDH, ↓↓haptoglobin, ↑indirect bilirubin), YET TTP leaves PT, aPTT, and Fibrinogen COMPLETELY NORMAL! Why? Because autoantibody-mediated ADAMTS13 deficiency (<10%) leaves uncut ultra-large vWF multimers that directly trap platelets in microvessels without consuming secondary coagulation cascade factors! Escalate STAT (draw pre-exchange ADAMTS13 tube) for urgent Therapeutic Plasma Exchange (TPE), and AVOID routine platelet transfusions because extra platelets fuel lethal microthrombi!",
      distractorNotes: [
        "Acute DIC causes prolonged PT, prolonged aPTT, and decreased Fibrinogen (<1.5 g/L)—completely ruled out by normal PT (11.7 s), aPTT (28 s), and Fibrinogen (3.3 g/L)!",
        "AIHA/Evans syndrome has a POSITIVE DAT and spherocytes (not DAT-negative 4+ schistocytes with fever/confusion), and G6PD causes Heinz/bite cells.",
        "Vitamin K deficiency prolongs PT/aPTT without causing schistocytes, MAHA, or severe thrombocytopenia (15 ×10⁹/L).",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-5, RC-3); Elsevier & Harr MLS Review (TTP & ADAMTS13); Rodak's Hematology.",
    },
    {
      id: "hm8-q08",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "RC",
      dacumCode: "RC-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "In 2026 Canadian hospitals, PF4-heparin immunoassays are gated by clinical 4Ts score (≥4), heparin is stopped immediately, and positive/indeterminate samples are referred to Canada's McMaster University Platelet Immunology Laboratory (Hamilton, ON) for the gold-standard functional Serotonin Release Assay (SRA).",
      stem: "Seven days after starting unfractionated heparin (UFH) prophylaxis following hip arthroplasty, a 66-year-old man's platelet count drops from 275 ×10⁹/L to 94 ×10⁹/L (>50% fall) and Doppler ultrasound confirms a new acute proximal DVT. No other causes of thrombocytopenia are found (clinical 4Ts Score = 7, High probability). Which pathophysiology, immediate clinical action, and 2026 Canadian laboratory confirmation pathway are CORRECT?",
      options: [
        "Non-immune HIT Type I direct platelet aggregation; continue UFH and recheck platelets in 48 hours",
        "Immune IgG against platelet GPIIb/IIIa (ITP); transfuse 2 doses of pooled platelets and start warfarin monotherapy immediately",
        "Immune IgM cold agglutinin against RBC I-antigen; prewarm the specimen to 37°C and repeat CBC only",
        "Immune HIT Type II (IgG against PF4–Heparin complexes activating platelets → paradoxical THROMBOSIS); STOP ALL heparin immediately + switch to non-heparin anticoagulant; screen with PF4-heparin immunoassay and confirm via gold-standard Serotonin Release Assay (SRA) at McMaster Platelet Lab",
      ],
      correctIndex: 3,
      analogyRationale:
        "Every hallmark of HIT Type II (Rogue Security Mutiny) is present: >50% platelet plunge on Day 5–10 after UFH + new venous thrombosis (4Ts = 7)! IgG antibodies targeting Platelet Factor 4 (PF4)–Heparin neoepitopes cross-link platelet FcγRIIa receptors, triggering massive thrombin generation and paradoxical arterial/venous THROMBOSIS! Immediate action (before awaiting lab results!): STOP ALL heparin (including line flushes!) + start a non-heparin anticoagulant (argatroban, bivalirudin, fondaparinux, or danaparoid — NEVER warfarin alone while thrombocytopenic!). In Canada, screen 4Ts ≥4 with high-sensitivity PF4 ELISA/CLIA and confirm via the gold-standard functional SRA at McMaster University Platelet Immunology Lab!",
      distractorNotes: [
        "Benign HIT Type I occurs early (days 1–4) with a mild drop (<30%) and ZERO thrombosis—continuing heparin in HIT Type II (Day 7 + DVT) can be fatal!",
        "Starting warfarin monotherapy during acute HIT depletes Protein C rapidly and triggers catastrophic venous limb gangrene!",
        "Cold agglutinins cause elevated MCHC/RBC clumping, not Day-7 heparin-associated thrombocytopenia with acute DVT.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (RC-5, EI-13, EI-1); McMaster University Platelet Immunology Lab HIT Guidelines (2026); Thrombosis Canada.",
    },
    {
      id: "hm8-q09",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "In 2026 Canadian reference laboratories, automated recombinant vWF:GPIbM assays (ristocetin-free, high precision) have progressively replaced variable manual ristocetin cofactor (vWF:RCo) testing for von Willebrand Disease.",
      stem: "A 24-year-old woman with lifelong heavy menstrual bleeding (menorrhagia), frequent epistaxis, and prolonged oozing after dental extractions has the following Canadian SI lab results: PLT = 248 ×10⁹/L (normal morphology), PT = 11.8 s (normal), aPTT = 41 s (mildly prolonged; ref 25–35 s), PFA-100 Collagen/Epinephrine & Collagen/ADP = both markedly prolonged, vWF:Ag = 0.30 U/mL (low), automated vWF:GPIbM = 0.28 U/mL (low), and Factor VIII activity = 0.34 U/mL (low). Why is Factor VIII ALSO reduced alongside vWF, and what advantage does 2026 automated vWF:GPIbM have over legacy vWF:RCo?",
      options: [
        "vWF circulates as the plasma carrier protein that stabilizes and protects Factor VIII from proteolytic degradation (causing secondary ↓FVIII and mildly ↑aPTT in vWD); automated vWF:GPIbM uses recombinant gain-of-function GPIbα without ristocetin, improving precision and eliminating ristocetin-binding polymorphism false lows",
        "Factor VIII is synthesized inside platelet dense granules alongside vWF; vWF:GPIbM requires high-dose ristocetin to aggregate washed platelets manually",
        "Prolonged aPTT proves concurrent X-linked Hemophilia A and Glanzmann Thrombasthenia; vWF:GPIbM measures GPIIb/IIIa fibrinogen binding",
        "Her low vWF levels are purely a pre-analytical artifact of Blood Group AB plasma; vWF:GPIbM is a 5M urea clot lysis test",
      ],
      correctIndex: 0,
      analogyRationale:
        "Remember our Bridge Glue + Bodyguard analogy for von Willebrand Disease (the most common inherited bleeding disorder)! vWF plays TWO essential roles: gluing platelet GPIb receptors to subendothelial collagen AND acting as the circulating carrier bodyguard that stabilizes Factor VIII against proteolysis! Thus, quantitative Type 1 vWD causes concordant ↓vWF:Ag & ↓vWF activity (ratio >0.7), prolonged PFA-100, normal PLT/PT, AND secondary ↓Factor VIII (mildly prolonging aPTT)! In 2026 Canadian reference labs, automated vWF:GPIbM (gain-of-function recombinant GPIbα binding without ristocetin) overcomes the notorious high imprecision and polymorphism artifacts of legacy manual vWF:RCo!",
      distractorNotes: [
        "Factor VIII is not stored in platelet dense granules (which hold ADP, ATP, Ca²⁺, serotonin), and vWF:GPIbM specifically eliminates ristocetin!",
        "Glanzmann thrombasthenia lacks GPIIb/IIIa (normal aPTT, normal vWF/FVIII, normal ristocetin aggregation), and women rarely have X-linked Hemophilia A.",
        "Blood Group O (not AB!) physiologically has ~25% lower baseline vWF levels (though 0.28 U/mL with severe menorrhagia confirms vWD!), and 5M urea tests Factor XIII.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-1, PT-36); ASH/ISTH 2021–2026 vWD Diagnostic Guidelines; Elsevier & Harr MLS Review.",
    },
    {
      id: "hm8-q10",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      stem: "A 19-year-old patient with mucocutaneous bleeding shows mild thrombocytopenia (PLT = 92 ×10⁹/L), vWF:Ag = 0.56 U/mL, vWF:GPIbM = 0.21 U/mL (activity:antigen ratio = 0.38, markedly <0.7), selective loss of high-molecular-weight (HMW) vWF multimers on gel electrophoresis, and paradoxically ENHANCED platelet agglutination at LOW-DOSE ristocetin (LD-RIPA at 0.5 mg/mL, where normal platelets show zero response). Which vWD subtype is present, and which common vWD therapy is STRICTLY CONTRAINDICATED?",
      options: [
        "Type 1 vWD; Factor VIII/vWF concentrate is strictly contraindicated",
        "Type 2B vWD (gain-of-function vWF hyper-binding to platelet GPIb); Desmopressin (DDAVP) is strictly CONTRAINDICATED because releasing more hyper-sticky mutant vWF worsens thrombocytopenia",
        "Type 3 vWD (complete autosomal recessive absence); tranexamic acid is strictly contraindicated",
        "Bernard-Soulier Syndrome (absent platelet GPIb/IX); normal plasma correction is strictly contraindicated",
      ],
      correctIndex: 1,
      analogyRationale:
        "Classic high-yield vWD subtyping trap! In qualitative Type 2B vWD, a gain-of-function mutation causes mutant vWF to bind platelet GPIb spontaneously in vivo—consuming HMW multimers, producing mild thrombocytopenia, and triggering hallmark ENHANCED Low-Dose RIPA (LD-RIPA at ≤0.5–0.6 mg/mL)! While Desmopressin (DDAVP) is first-line therapy for mild Type 1 vWD, DDAVP is strictly CONTRAINDICATED in Type 2B because releasing additional hyper-sticky endogenous mutant vWF causes acute platelet aggregation and severe thrombocytopenia!",
      distractorNotes: [
        "Type 1 vWD has a normal activity:antigen ratio (>0.7), normal multimers, normal platelet count, and responds well to DDAVP!",
        "Type 3 vWD has virtually absent vWF (<0.03 U/mL) with NO agglutination at any ristocetin dose.",
        "Bernard-Soulier Syndrome has GIANT platelets and ABSENT ristocetin agglutination (even at standard high dose) that does NOT correct when normal vWF is added.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, PT-5, RC-5); ASH/ISTH vWD Classification (Type 2B LD-RIPA); Rodak's Hematology.",
    },
    {
      id: "hm8-q11",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Under 2026 Canadian hemostasis SOPs (ISTH guidance), technologists audit DOAC exposure before specialized thrombophilia testing and use DOAC-Stop activated charcoal adsorption to eliminate false-positive dRVVT Lupus Anticoagulant and clot-based assay distortion.",
      stem: "A 55-year-old man actively taking Rivaroxaban 20 mg daily (Direct Factor Xa inhibitor) has blood drawn 4 hours post-dose for an outpatient thrombophilia & Lupus Anticoagulant workup. His results return: dRVVT Screen/Confirm ratio = strongly POSITIVE for Lupus Anticoagulant, clot-based Protein C = 0.42 U/mL (low), clot-based Protein S = 0.39 U/mL (low), and FXa-based chromogenic Antithrombin (AT) = 1.44 U/mL (falsely elevated). What explains ALL FOUR abnormal findings, and what is the 2026 Canadian bench solution?",
      options: [
        "True triple-positive Antiphospholipid Syndrome combined with inherited Protein C and S deficiencies; report immediately and double his rivaroxaban dose",
        "Pre-analytical cold storage activation of Factor VII; rewarm the sample to 37°C and re-run without changes",
        "Direct Factor Xa inhibitor (Rivaroxaban) assay interference causing false-positive LA (dRVVT), falsely LOW clot-based Protein C/S, and falsely HIGH FXa-based Antithrombin; audit med history, defer to trough/off-therapy when safe, OR neutralize plasma in vitro with DOAC-Stop activated charcoal adsorbent prior to LA/clot assays",
        "Severe hepatic failure with hyper-antithrombinemia; confirm with Reptilase Time and Hepzyme heparinase",
      ],
      correctIndex: 2,
      analogyRationale:
        "THE signature 2026 Canadian Hemostasis exam trap (Invisible Cloak)! Direct Factor Xa inhibitors (rivaroxaban, apixaban, edoxaban) directly inhibit reagent Factor Xa inside coagulation assays—producing (1) FALSE-POSITIVE Lupus Anticoagulant (dRVVT), (2) falsely LOW clot-based Factors, Protein C, and Protein S, and (3) falsely HIGH FXa-based Antithrombin activity! Always verify medication history before specialty panels, screen suspicious plasmas with chromogenic Anti-Xa, draw strictly at trough/off-therapy if clinically safe, OR treat citrated plasma pre-analytically with DOAC-Stop activated charcoal tablets to strip out DOACs cleanly!",
      distractorNotes: [
        "Releasing DOAC-corrupted thrombophilia results as true APS + Protein C/S deficiency causes devastating lifelong misdiagnosis and inappropriate anticoagulation!",
        "Cold storage (4°C) activates Factor VII and shortens PT—it does not produce false-positive dRVVT + falsely low Protein C/S + falsely elevated FXa-based AT.",
        "Hepzyme (heparinase) degrades unfractionated/LMWH heparin ONLY—it does NOT neutralize DOACs (use DOAC-Stop activated charcoal instead!).",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-7, PT-36); 2026 ISTH & Thrombosis Canada DOAC Laboratory Interference Guidelines.",
    },
    {
      id: "hm8-q12",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "EI",
      dacumCode: "EI-7",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian emergency coagulation guidelines use a normal Thrombin Time to rule out clinically relevant Dabigatran, chromogenic Anti-Xa to detect Apixaban/Rivaroxaban/Edoxaban (since normal PT/aPTT does NOT exclude apixaban!), and recognize DNA PCR thrombophilia tests as unaffected by DOACs.",
      stem: "An emergency physician calls the coagulation bench with two questions about patients on Direct Oral Anticoagulants (DOACs): (1) Which routine test, if completely NORMAL, reliably excludes clinically relevant Dabigatran (Direct Factor IIa inhibitor) before emergency surgery? AND (2) Which inherited thrombophilia tests remain 100% VALID and unaffected even while a patient is actively taking Apixaban or Dabigatran?",
      options: [
        "(1) Normal PT/INR rules out Dabigatran; (2) Clot-based Protein C and dRVVT Lupus Anticoagulant remain unaffected",
        "(1) Normal Reptilase Time rules out Dabigatran; (2) One-stage Factor VIII and FXa-based Antithrombin remain unaffected",
        "(1) Normal Fibrinogen rules out Dabigatran; (2) Clot-based APC Resistance and Protein S activity remain unaffected",
        "(1) Normal Thrombin Time (TT) reliably excludes clinically significant Dabigatran (whereas Apixaban requires Anti-Xa because routine PT/aPTT can stay normal!); (2) Molecular DNA PCR assays (Factor V Leiden G1691A & Prothrombin G20210A) remain completely unaffected by DOACs",
      ],
      correctIndex: 3,
      analogyRationale:
        "Two rock-solid 2026 Canadian emergency & thrombophilia pearls! First, Dabigatran directly inhibits Thrombin (Factor IIa), making the routine Thrombin Time exquisitely sensitive—a completely NORMAL TT reliably rules out clinically relevant dabigatran! (By contrast, Apixaban frequently leaves routine PT & aPTT completely NORMAL even at full therapeutic levels—requiring chromogenic Anti-Xa!) Second, because DOACs only interfere with functional clotting/chromogenic plasma reactions, molecular DNA PCR assays (Factor V Leiden G1691A and Prothrombin G20210A) remain 100% accurate even during active DOAC therapy!",
      distractorNotes: [
        "PT/INR is notoriously insensitive to Dabigatran, and clot-based Protein C and dRVVT are severely distorted by DOACs!",
        "Reptilase Time ignores both heparin and direct thrombin inhibitors (stays normal even with high dabigatran!), and one-stage FVIII / FXa-AT are heavily corrupted by DOACs.",
        "Clauss fibrinogen can actually be falsely lowered by high-dose dabigatran, and clot-based APC resistance/Protein S are corrupted by DOACs.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-7, PT-5, PT-36); Thrombosis Canada 2026 DOAC Testing Guide; ISTH Anticoagulant Monitoring Consensus.",
    },
    {
      id: "hm8-q13",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "PT",
      dacumCode: "PT-36",
      difficulty: "applied",
      stem: "Two light-blue 3.2% sodium citrate specimens arrive at the coagulation bench: Specimen A is a standard 4.5 mL blue-top tube underfilled with only 3.0 mL of blood from a pre-operative tonsillectomy patient; Specimen B is a properly filled tube from a Polycythemia Vera patient with Hct = 0.63 L/L. What identical analytical error affects BOTH specimens if tested as received, and what is the correct CAMLPR bench action?",
      options: [
        "Excess unbound sodium citrate relative to plasma volume chelates reagent calcium and FALSELY PROLONGS both PT and aPTT; REJECT Specimen A (request properly filled 9:1 redraw) and adjust the sodium citrate volume for Specimen B using the CLSI high-hematocrit (>0.55 L/L) protocol before redrawing",
        "Excess calcium ions shorten PT and aPTT falsely; run both specimens in duplicate and report the average",
        "Only PT is falsely shortened while aPTT stays accurate; report the aPTT result on both patients",
        "High hematocrit neutralizes citrate completely causing microclots only; centrifuge Specimen A at higher speed and release both results",
      ],
      correctIndex: 0,
      analogyRationale:
        "Two classic CAMLPR PT-36 pre-analytical pillars (also directly tested in Harr & Kanee recalls)! Coagulation testing requires an exact 9:1 whole blood-to-3.2% sodium citrate ratio. Both an underfilled tube (3.0 mL in a 4.5 mL tube) AND severe polycythemia (Hct >0.55 L/L, which shrinks plasma volume per mL of blood) leave EXCESS unbound citrate in the plasma! That extra citrate binds the ionized calcium added during testing—FALSELY PROLONGING both PT and aPTT! Reject underfilled tubes outright, and reduce citrate volume in the collection tube per CLSI formula whenever Hct >0.55 L/L!",
      distractorNotes: [
        "Underfilled tubes and Hct >0.55 L/L cause excess CITRATE (calcium depletion → false prolongation), never excess calcium—and averaging duplicate erroneous results never fixes a pre-analytical error!",
        "BOTH PT and aPTT are falsely prolonged by excess citrate—neither result can be validly reported!",
        "High hematocrit increases the citrate-to-plasma ratio (excess citrate, NOT neutralized citrate), and faster centrifugation never fixes an underfilled tube.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-36, EI-2); Harr MLS Review (Underfilled 4.5 mL Citrate Tube); CLSI H21 High Hematocrit (>0.55 L/L) Adjustment.",
    },
    {
      id: "hm8-q14",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "PT",
      dacumCode: "PT-40",
      difficulty: "applied",
      stem: "An automated photo-optical coagulation analyzer flags 'Optical Transmission Error — No Clot Detected' on a visibly milky, severely lipemic citrated plasma specimen (triglycerides 24 mmol/L) from a pancreatitis patient. Meanwhile, a second blue-top specimen from another patient is visibly dark cherry-red (grossly hemolyzed). How should the technologist handle each specimen?",
      options: [
        "Dilute the lipemic plasma 1:10 with distilled water and run the grossly hemolyzed sample on an electromechanical analyzer",
        "Test the severely lipemic plasma using an electromechanical (mechanical bead/viscosity) clot-detection method (or SOP-validated high-speed lipid clearing), which is unaffected by optical turbidity; REJECT the grossly hemolyzed specimen and request a fresh redraw because in vitro RBC/platelet lysis activates coagulation regardless of detection method",
        "Report both PT and aPTT as '>120 seconds (critical panic value)' directly from the optical analyzer",
        "Freeze both specimens at −20°C overnight so lipids and free hemoglobin precipitate out cleanly",
      ],
      correctIndex: 1,
      analogyRationale:
        "Spot-on CAMLPR PT-40 & PT-36 analytical troubleshooting! Optical photo-detection analyzers measure increases in light scatter/absorbance as fibrin forms, so severe lipemia (turbidity) or intense icterus can blind the light path. Switching to an ELECTROMECHANICAL (mechanical steel ball/viscosity) clot-detection analyzer—or performing SOP-validated high-speed lipid ultracentrifugation—resolves optical lipemia interference cleanly! However, GROSS HEMOLYSIS releases procoagulant platelet/RBC membrane phospholipids and tissue factor in vitro, invalidating clotting times on BOTH optical AND mechanical analyzers → ALWAYS reject and redraw grossly hemolyzed coagulation tubes!",
      distractorNotes: [
        "Diluting plasma 1:10 with distilled water destroys ionic strength and dilutes clotting factors to near zero; mechanical detection NEVER corrects in vitro coagulation activation from gross hemolysis!",
        "Reporting an optical instrument error flag as a critical '>120 s' patient panic value is a severe patient safety error.",
        "Freezing hemolyzed or lipemic plasma does not remove free hemoglobin or reverse in vitro clotting activation.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-40, PT-36, EI-2); CLSI H21 Specimen Integrity; Kanee Recall & Rodak's Hematology (Optical vs. Mechanical Coag Analyzers).",
    },
    {
      id: "hm8-q15",
      discipline: "hematology",
      moduleId: "hm-8",
      dacumDomain: "QA",
      dacumCode: "QA-7",
      difficulty: "applied",
      stem: "During morning coagulation startup, BOTH Normal and Abnormal PT Quality Controls—along with all first-run patient PTs—shift systematically upward by +2.5 seconds (violating Westgard 2_2s / 1_3s rules; aPTT controls remain in range). Troubleshooting reveals the open PT thromboplastin vial deteriorated, so the technologist prepares to transition the analyzer to a BRAND-NEW LOT NUMBER of thromboplastin reagent. What is the mandatory Canadian QA sequence before releasing patient INRs?",
      options: [
        "Immediately load the new thromboplastin lot using the previous lot's ISI and Mean Normal PT (MNPT), and release the shifted morning patient results",
        "Ignore the QC shift because aPTT controls are acceptable, and report PT in seconds only without INR",
        "Hold patient PT/INR results, troubleshoot/replace the deteriorated reagent, and perform formal lot-to-lot validation on the new thromboplastin lot—verifying the new lot- & instrument-specific ISI and Geometric Mean Normal PT (MNPT) with passing QC before releasing patient INRs",
        "Multiply all shifted patient PTs by 0.85 mathematically so they match yesterday's mean and resume routine testing",
      ],
      correctIndex: 2,
      analogyRationale:
        "Textbook CAMLPR QA-5, QA-6 & QA-7 operational mastery (directly echoing the Kanee recall: PT control + patient PT both elevated → reagent deterioration/new lot)! Whenever BOTH QC levels and patient results shift upward together, you have a SYSTEMATIC error (reagent deterioration/reconstitution error)—NEVER release affected patient results! Furthermore, before putting a brand-new thromboplastin lot into routine clinical service, QA-7 mandates formal lot-to-lot validation: updating the analyzer with the new lot- and instrument-specific ISI (International Sensitivity Index), verifying/establishing the Geometric Mean Normal PT (MNPT) for INR = (Patient PT / MNPT)^ISI, running parallel patient/QC comparisons, and confirming passing QC!",
      distractorNotes: [
        "Using an old lot's ISI or MNPT on a new thromboplastin lot systematically corrupts every patient's warfarin INR, risking major hemorrhage or stroke!",
        "Acceptable aPTT controls never validate a failed PT reagent channel—each analyte/reagent must pass QC independently.",
        "Arbitrarily applying an unvalidated manual fudge factor (×0.85) violates laboratory accreditation, QA-5, and patient safety standards.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (QA-5, QA-6, QA-7); Kanee Oct 2020 Recall (PT Control & Patient Shift / Drift); CLSI H54 Lot-to-Lot PT/ISI Verification.",
    },
  ],
  sources: [
    "CAMLPR Hematology Field-of-Practice DACUM Competency Profile (Feb 2025): EI-1, EI-2, EI-3, EI-5, EI-7, EI-13; PT-5, PT-25, PT-36, PT-40; RC-1–3, RC-5, RC-8; QA-1, QA-5–7",
    "Elsevier's Medical Laboratory Science Examination Review (Chapter 4: Hemostasis — DIC, TTP, vWD, Mixing Studies, Coagulation Factors) & Harr Medical Laboratory Science Review (Chapter 2: Hemostasis & Inhibitors)",
    "Polansky Quick Review Cards for Medical Laboratory Science (Coagulation Factors, Platelet Disorders & Mixing Studies) & Kanee Oct 2020 Canadian Recall Excerpts (50/50 Mix, DIC Thrombocytosis Trap, PT QC Shift, Citrate Tube Fill)",
    "2026 Canadian Hemostasis & Thrombosis Standards: ISTH 3-Step Lupus Anticoagulant Guidelines, McMaster University Platelet Immunology Lab HIT SRA & 4Ts Pathway, ASH/ISTH vWD Guidelines (Automated vWF:GPIbM & Type 2B LD-RIPA), Thrombosis Canada DOAC Interference & DOAC-Stop Charcoal Guidance, and CLSI H21/H54 Pre-Analytical & Lot-to-Lot ISI Validation",
  ],
};
