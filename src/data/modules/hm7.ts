import type { StudyModule } from "@/types/portal";

export const HM7_MODULE: StudyModule = {
  id: "hm-7",
  code: "HM-7",
  discipline: "hematology",
  order: 7,
  title: "Primary & Secondary Hemostasis, Coagulation Cascade & Anticoagulants",
  subtitle:
    "Two highways merging at Factor X, vWF/platelets, intrinsic/extrinsic/common pathways, Protein C/S/AT.",
  status: "ready",
  releasePhase: 5,
  estimatedMinutes: 90,
  dacumDomains: ["PT", "EI", "SC"],
  dacumSummary:
    "Covers CAMLPR Hematology DACUM Specimen Collection (SC-1, SC-3, SC-4, SC-7, SC-8, SC-9: light-blue 3.2% / 0.109 mol/L buffered sodium citrate exact 9:1 fill ratio, butterfly discard tube and order of draw, polycythemia Hct > 0.55 L/L adjusted-citrate formula, rejection of short draws/microclots/hemolysis, room-temperature stability vs. cold Factor VII activation, 1-hour UFH spin against PF4 neutralization, and PPP centrifugation < 10 ×10⁹/L PLT), Preparation & Testing (PT-3, PT-4, PT-5, PT-7, PT-9, PT-10: optical vs. mechanical clot detection for lipemia/icterus, PT/INR calculation using ISI and MNPT, aPTT reagents, Thrombin Time vs. Reptilase Time, Clauss Fibrinogen, 5M urea clot solubility vs. 2026 quantitative Factor XIII assays, PFA-100/200 replacing Bleeding Time, light transmission aggregometry, and 2026 Canadian Chromogenic Anti-Xa monitoring), and Evaluation & Interpretation (EI-1, EI-2, EI-3, EI-5, EI-6: primary hemostasis adhesion/activation/aggregation, Bernard-Soulier vs. Glanzmann vs. vWD vs. Aspirin/storage pool defects, intrinsic/extrinsic/common pathway localization, Factor XII zero-bleeding paradox, Factor VII shortest half-life, fibrinolysis and Canadian SI D-dimer µg/L FEU, natural anticoagulant brakes AT/Protein C/S/TFPI and Factor V Leiden APC resistance, and Warfarin/UFH/LMWH pharmacology and QC troubleshooting).",
  audioUrl: "/audio/hm-7.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title: "Emergency Sandbag Wall — Primary Hemostasis, vWF & Qualitative Platelet Disorders",
      startSec: 0,
      analogyId: "hm7-a1",
      treeId: "hm7-tree-2",
      summary:
        "Vasoconstriction, vWF–GpIb/IX/V adhesion (Bernard-Soulier Syndrome vs. vWD), platelet granule release (dense vs. alpha granules & aspirin COX-1 block), Fibrinogen–GpIIb/IIIa aggregation (Glanzmann Thrombasthenia), and 2026 PFA-100/200 replacing obsolete template Bleeding Time.",
    },
    {
      index: 1,
      title: "Two Highways Merging at Factor X — Intrinsic, Extrinsic & Common Pathways",
      startSec: 260,
      analogyId: "hm7-a2",
      treeId: "hm7-tree-1",
      summary:
        "Coagulation factor groups, Intrinsic Highway (aPTT: XII, XI, IX, VIII & Factor XII zero-bleeding paradox), Extrinsic Highway (PT/INR: Tissue Factor + Factor VII shortest ~6 h half-life), Common Highway (X, V, II, I), cell-based in vivo hemostasis, and isolated PT vs. aPTT vs. both-prolonged localization.",
    },
    {
      index: 2,
      title: "Fibrin Cross-Linking (Factor XIII) & the Fibrinolysis Cleanup Crew (D-Dimer)",
      startSec: 520,
      analogyId: "hm7-a2",
      treeId: "hm7-tree-1",
      summary:
        "Fibrinogen (2.0–4.0 g/L) dual primary/secondary role, Thrombin Time vs. Reptilase Time, Factor XIII transglutaminase cross-linking (normal PT/aPTT + 5M urea clot solubility vs. 2026 quantitative XIII assay), tPA/Plasmin fibrinolysis, FDPs vs. Canadian SI D-dimer (µg/L FEU), and PAI-1/α₂-antiplasmin.",
    },
    {
      index: 3,
      title: "Natural Anticoagulant Brakes & Traffic Police — Warfarin, UFH & LMWH",
      startSec: 780,
      analogyId: "hm7-a3",
      treeId: "hm7-tree-2",
      summary:
        "Natural brakes (TFPI, Antithrombin inhibiting IIa/Xa, Protein C + S inactivating Va/VIIIa & Factor V Leiden APC resistance), Warfarin Vitamin K blockade & INR = (PT/MNPT)^ISI, 2026 Canadian UFH transition from aPTT to Chromogenic Anti-Xa (0.3–0.7 IU/mL), and LMWH selective Xa inhibition.",
    },
    {
      index: 4,
      title: "Pre-Analytical Light-Blue Tube Mastery — 9:1 Ratio, Polycythemia & Bench QA",
      startSec: 1040,
      analogyId: "hm7-a3",
      treeId: "hm7-tree-1",
      summary:
        "3.2% sodium citrate exact 9:1 ratio, short-draw false prolongation, polycythemia Hct > 0.55 L/L adjusted-citrate formula, butterfly discard tube, PPP < 10 ×10⁹/L PLT, room-temp stability (cold Factor VII activation & 1-hour UFH PF4 spin), optical vs. mechanical detection, and PT reagent QC troubleshooting.",
    },
    {
      index: 5,
      title: "Canadian CAMLPR 5-Question Rapid-Fire Oral Drill",
      startSec: 1300,
      analogyId: "hm7-a1",
      treeId: "hm7-tree-2",
      summary:
        "Five brisk CAMLPR bench drills with Dr. Maya and Sam covering Bernard-Soulier vs. Glanzmann vs. vWD, Factor XII & Factor XIII exam traps, Warfarin INR & Factor V Leiden, 2026 Canadian UFH Anti-Xa & PF4 spin timing, and pre-analytical 9:1 / Hct > 0.55 L/L citrate math.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: Emergency Sandbag Wall — Primary Hemostasis, vWF & Qualitative Platelet Disorders ===
    {
      id: "hm7-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to CAMLPR Mastery Studio! I am Dr. Maya, joining Sam at the coagulation bench for Hematology Module Seven: Primary and Secondary Hemostasis, the Coagulation Cascade, and Anticoagulants. Today we build hemostasis from first principles so every bleeding pattern, platelet aggregation curve, anticoagulant drug, and light-blue tube rule locks in effortlessly!",
    },
    {
      id: "hm7-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Coagulation used to feel like pure alphabet soup of Roman numerals, Dr. Maya! Give me a concrete everyday picture before we touch a single factor number. When a small blood vessel tears open in your fingertip, what happens during the very first seconds of Primary Hemostasis?",
    },
    {
      id: "hm7-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture an Emergency Sandbag Wall stopping a sudden dike leak! Step one is instant VASOCONSTRICTION, narrowing the pipe to slow blood flow. Step two is PLATELET ADHESION: exposed subendothelial collagen underneath damaged vessel walls is slick, so a sticky molecular bridge called von Willebrand factor glues collagen to the platelet glycoprotein one b nine five receptor!",
    },
    {
      id: "hm7-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, let me freeze right on that adhesion bridge because exams love breaking it from BOTH ends! If a patient is missing the platelet receptor glycoprotein one b nine five, that is BERNARD-SOULIER SYNDROME, right? What are the exact lab hallmarks that separate Bernard-Soulier from von Willebrand disease?",
    },
    {
      id: "hm7-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on, Sam! In autosomal recessive Bernard-Soulier syndrome, the smear shows GIANT PLATELETS and moderate-to-severe thrombocytopenia! On light transmission aggregometry, platelets respond normally to A D P, collagen, and epinephrine, yet FAIL with RISTOCETIN! Crucially, adding normal plasma or von Willebrand factor does NOT correct Bernard-Soulier because the platelet receptor itself is missing!",
    },
    {
      id: "hm7-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Whereas in classic von Willebrand disease, the platelet count and size are usually normal, and the abnormal Ristocetin test DOES correct when you add normal plasma containing von Willebrand factor! Plus, because von Willebrand factor carries and protects Factor eight in plasma, von Willebrand disease can also prolong the a P T T!",
    },
    {
      id: "hm7-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Brilliant link! Now watch Step three of our Emergency Sandbag Wall: ACTIVATION and GRANULE RELEASE! Adhered platelets flatten out, extend spiny pseudopods, convert arachidonic acid via cyclooxygenase one into thromboxane A two, and dump two distinct granule pouches: DENSE GRANULES releasing A D P, calcium, and serotonin, plus ALPHA GRANULES releasing fibrinogen, von Willebrand factor, Factor five, and platelet factor four!",
    },
    {
      id: "hm7-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Aha! So ASPIRIN irreversibly acetylates cyclooxygenase one for the entire seven-to-ten-day lifespan of that platelet, shutting down thromboxane A two and eliminating the secondary wave of aggregation! And missing dense granules causes delta storage pool disease with no secondary A D P wave, while missing alpha granules creates pale Gray Platelet Syndrome!",
    },
    {
      id: "hm7-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Now seal the wall with Step four: PLATELET AGGREGATION! Activation flips open glycoprotein two b three a receptors so soluble FIBRINOGEN links neighboring platelets together like steel rebar, requiring calcium! Missing glycoprotein two b three a causes GLANZMANN THROMBASTHENIA: normal platelet count and size, ABSENT aggregation to A D P, collagen, and epinephrine, yet NORMAL Ristocetin agglutination!",
    },
    {
      id: "hm7-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And here is our first 2026 Canada Update! Older books drill the manual forearm template Bleeding Time for primary hemostasis screening, which is now OBSOLETE across Canadian hospital labs! Modern labs screen with the P F A one hundred or two hundred analyzer using Collagen-Epinephrine and Collagen-A D P cartridges, keeping in mind that low platelets below one hundred or low hematocrit below zero point three zero falsely prolong closure time!",
    },

    // === CHAPTER 1: Two Highways Merging at Factor X — Intrinsic, Extrinsic & Common Pathways ===
    {
      id: "hm7-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Time for Chapter One! That primary platelet sandbag wall is temporary and fragile; it washes away unless we pour reinforced concrete over it! Enter Secondary Hemostasis and our centerpiece visual analogy: TWO HIGHWAYS MERGING AT FACTOR TEN! Sam, name the two approach highways and the exact bench screening test guarding each lane!",
    },
    {
      id: "hm7-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Easy! On the left sits the INTRINSIC HIGHWAY, monitored by the a P T T, carrying contact factors twelve, eleven, prekallikrein, and high-molecular-weight kininogen down to Factor nine and cofactor Factor eight! On the right sits the short, rapid EXTRINSIC HIGHWAY, monitored by the P T and I N R, driven by Tissue Factor plus Factor seven!",
    },
    {
      id: "hm7-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Both highways merge directly into the COMMON HIGHWAY at FACTOR TEN! Together with cofactor Factor five, calcium, and platelet phospholipid, activated Factor ten forms the prothrombinase complex, converting prothrombin, Factor two, into THROMBIN! Thrombin then cleaves soluble fibrinogen, Factor one, into a solid fibrin mesh! Notice how Factor one serves BOTH primary platelet aggregation and secondary fibrin clotting!",
    },
    {
      id: "hm7-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Wait, Dr. Maya, let us lock in the three classic factor groupings from the review cards so we never forget which factors share properties: Contact group, Prothrombin Vitamin K group, and Fibrinogen Thrombin-sensitive group! How do you memorize them fast?",
    },
    {
      id: "hm7-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Lock these three buckets in permanently! First, the Contact group starts the Intrinsic highway in the test tube: twelve, eleven, prekallikrein, and high-molecular-weight kininogen. Second, the Vitamin K dependent Prothrombin group is the famous year nineteen seventy-two: Factors TEN, NINE, SEVEN, and TWO! Third, the Fibrinogen group acted on by thrombin is one, five, eight, and thirteen!",
    },
    {
      id: "hm7-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now hit me with the TWO biggest clinical exam paradoxes hiding on those two highways! First, why does a patient with severe Factor twelve deficiency show an alarming a P T T of eighty seconds yet walk through major dental extractions and surgeries without a single abnormal bruise?",
    },
    {
      id: "hm7-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "That is the legendary FACTOR TWELVE ZERO-BLEEDING PARADOX! In vitro inside a glass or silica a P T T cuvette, contact factors twelve, prekallikrein, and high-molecular-weight kininogen are mandatory to start clotting, so missing any one skyrockets the a P T T! Yet in vivo, real clotting starts via the Cell-Based Model: Tissue Factor plus Factor seven generates an initiation spark of thrombin, which amplifies platelets and activates Factors five, eight, and eleven directly, bypassing Factor twelve completely!",
    },
    {
      id: "hm7-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "By contrast, missing intrinsic Factors eight, Hemophilia A, or nine, Hemophilia B, both X-linked recessive, causes severe deep joint hemarthrosis and muscle hematomas! Now give me the second highway star: why is an ISOLATED prolonged P T with a completely normal a P T T almost always pointing straight at Factor seven?",
    },
    {
      id: "hm7-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Because Factor seven is the ONLY factor unique to the Extrinsic Highway, AND it has the SHORTEST plasma half-life of all coagulation factors, roughly four to six hours! So whenever someone starts Warfarin, develops early Vitamin K deficiency, or suffers early liver failure, Factor seven plummets FIRST, prolonging the P T long before the a P T T budges!",
    },
    {
      id: "hm7-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Let us summarize our Two-Highway Localization Cheat Code! Isolated prolonged P T equals Factor seven! Isolated prolonged a P T T equals intrinsic Factors twelve, eleven, nine, eight, or von Willebrand disease, where Factor twelve never bleeds! BOTH P T and a P T T prolonged points to Common Highway Factors ten, five, two, or one, or multi-factor hits like liver disease, Vitamin K deficiency, or D I C!",
    },

    // === CHAPTER 2: Fibrin Cross-Linking (Factor XIII) & the Fibrinolysis Cleanup Crew (D-Dimer) ===
    {
      id: "hm7-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Welcome to Chapter Two! Once thrombin converts fibrinogen into fibrin monomers that spontaneously polymerize, we still have two critical bench questions: how do we weld that fibrin mesh permanently, and how does the body dismantle the clot once the blood vessel heals? Sam, let us start with Fibrinogen and the Thrombin Time!",
    },
    {
      id: "hm7-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "In Canadian SI units, normal adult plasma Fibrinogen runs two point zero to four point zero grams per liter, measured functionally by the CLAUSS FIBRINOGEN assay using excess thrombin on diluted plasma! If BOTH P T and a P T T are prolonged, running a THROMBIN TIME immediately checks that final thrombin-to-fibrinogen conversion step!",
    },
    {
      id: "hm7-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Exactly! A prolonged Thrombin Time flags four culprits: severe hypofibrinogenemia below one point zero grams per liter, qualitative dysfibrinogenemia where immunologic antigen is normal but functional clotting fails, elevated fibrin degradation products interfering with polymerization, or UNFRACTIONATED HEPARIN contamination! How do Canadian bench technologists separate heparin from a true fibrinogen defect in seconds?",
    },
    {
      id: "hm7-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Run a REPTILASE TIME! Reptilase is a snake venom enzyme that cleaves fibrinogen directly without being inhibited by heparin-antithrombin! So if Thrombin Time is prolonged while Reptilase Time is NORMAL, heparin is the culprit! If BOTH Thrombin Time and Reptilase Time are prolonged, you have true hypofibrinogenemia, dysfibrinogenemia, or heavy fibrin degradation products!",
    },
    {
      id: "hm7-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Flawless! Now meet the ultimate CAMLPR blind-spot factor: FACTOR THIRTEEN, fibrin-stabilizing transglutaminase! Activated by thrombin and calcium, Factor thirteen forms covalent amide cross-links between adjacent fibrin D-domains, turning loose hydrogen-bonded fibrin into a rock-solid mesh! Why do routine coagulation panels completely MISS severe Factor thirteen deficiency?",
    },
    {
      id: "hm7-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Because optical and mechanical P T, a P T T, and Thrombin Time analyzers stop their timers the instant fibrin monomers polymerize, BEFORE Factor thirteen finishes cross-linking! So a patient with severe Factor thirteen deficiency shows completely NORMAL P T, NORMAL a P T T, NORMAL Thrombin Time, and NORMAL platelets, yet suffers classic delayed umbilical stump or post-surgical bleeding!",
    },
    {
      id: "hm7-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Spot on! Legacy review books test the classic FIVE MOLAR UREA CLOT SOLUBILITY test: a normal cross-linked clot stays intact for twenty-four hours in five molar urea, while a Factor thirteen deficient clot dissolves! Add our 2026 Canada Update: because urea solubility only catches severe deficiency below one to two percent, modern Canadian specialty labs confirm with quantitative chromogenic or ammonia-release Factor thirteen activity assays!",
    },
    {
      id: "hm7-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Once the vessel wall heals, the cleanup crew arrives! Endothelial cells release TISSUE PLASMINOGEN ACTIVATOR, or t P A, which converts clot-bound plasminogen into active PLASMIN! Wait, Dr. Maya: plasmin digests both fibrinogen and fibrin into fragments X, Y, D, and E, so what makes D-DIMER uniquely special?",
    },
    {
      id: "hm7-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Think of D-dimer as two D-domains permanently welded together by Factor thirteen! Plasmin chopping up raw fibrinogen or uncrosslinked fibrin NEVER makes D-dimer; ONLY plasmin digesting a TRUE FACTOR THIRTEEN CROSS-LINKED FIBRIN CLOT releases D-dimer! So D-dimer proves both coagulation activation AND secondary fibrinolysis occurred!",
    },
    {
      id: "hm7-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And in Canadian emergency rooms, quantitative D-dimer reported in micrograms per liter fibrinogen equivalent units has a tremendous NEGATIVE PREDICTIVE VALUE: a negative D-dimer below five hundred, or below age times ten for patients over fifty, safely rules out deep vein thrombosis and pulmonary embolism in low-risk patients! Remember P A I one, alpha-two-antiplasmin, and T A F I keep fibrinolysis from going overboard!",
    },

    // === CHAPTER 3: Natural Anticoagulant Brakes & Traffic Police — Warfarin, UFH & LMWH ===
    {
      id: "hm7-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Welcome to Chapter Three! If coagulation ran unchecked without brakes, a tiny paper cut would turn your entire circulation solid in minutes! Meet our third core analogy: NATURAL ANTICOAGULANT BRAKES AND PHARMACOLOGIC TRAFFIC POLICE! Sam, name the three built-in physiological brake pads patrolling healthy endothelium!",
    },
    {
      id: "hm7-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Brake One is TISSUE FACTOR PATHWAY INHIBITOR, T F P I, which shuts down the Extrinsic Tissue Factor Factor seven complex and activated Factor ten! Brake Two is ANTITHROMBIN, a serine protease inhibitor that directly neutralizes THROMBIN and activated Factor ten! Brake Three is the PROTEIN C AND PROTEIN S duo!",
    },
    {
      id: "hm7-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Let us zoom right into Protein C and Protein S because thrombophilia questions love them! When excess thrombin drifts onto intact endothelium, it binds THROMBOMODULIN and flips from procoagulant to anticoagulant, activating Vitamin K dependent PROTEIN C! Joined by its Vitamin K dependent cofactor PROTEIN S, activated Protein C slices and permanently INACTIVATES cofactors FACTOR FIVE A and FACTOR EIGHT A!",
    },
    {
      id: "hm7-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Aha! And that immediately explains FACTOR V LEIDEN, the most common inherited thrombophilia! A single point mutation at arginine five zero six changes the cleavage site on Factor five so activated Protein C cannot cut it! That produces Activated Protein C resistance, leaving Factor five active longer and driving recurrent deep vein thrombosis!",
    },
    {
      id: "hm7-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Now bring in our Pharmacologic Traffic Police, starting with oral WARFARIN! Warfarin inhibits hepatic Vitamin K epoxide reductase, blocking the essential GAMMA-CARBOXYLATION step that lets Vitamin K dependent factors bind calcium on phospholipid surfaces! Which clotting factors AND natural inhibitors drop on Warfarin?",
    },
    {
      id: "hm7-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Factors TWO, SEVEN, NINE, and TEN drop, PLUS natural inhibitors PROTEIN C and PROTEIN S! And here is a huge clinical pearl: because both Factor seven and Protein C have very short six-to-eight-hour half-lives while Factor two lingers for sixty hours, starting Warfarin alone creates a brief hypercoagulable window that can cause Warfarin skin necrosis, which is why clinicians bridge with heparin first!",
    },
    {
      id: "hm7-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Because thromboplastin reagents vary wildly in sensitivity between manufacturers, we NEVER judge Warfarin by raw P T seconds alone; we compute the INTERNATIONAL NORMALIZED RATIO! Lock in the exact formula: I N R equals Patient P T divided by Mean Normal P T, ALL RAISED TO THE POWER OF THE I S I, the International Sensitivity Index! Standard therapeutic target is two point zero to three point zero for atrial fibrillation and V T E, and two point five to three point five for mechanical mitral valves!",
    },
    {
      id: "hm7-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Got it: I S I is an EXPONENT, never a simple multiplier! Now switch to UNFRACTIONATED HEPARIN, or U F H! How does U F H work, how do we reverse severe bleeding, and what massive 2026 Canadian monitoring shift must every CAMLPR candidate know?",
    },
    {
      id: "hm7-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Unfractionated heparin acts as a catalytic template accelerating ANTITHROMBIN roughly one-thousand-fold to crush both THROMBIN and activated Factor ten, and severe U F H overdose is reversed rapidly with PROTAMINE SULFATE! Historically labs monitored U F H with a P T T, yet in 2026 major Canadian hospital networks have shifted to CHROMOGENIC ANTI-TEN-A, targeting zero point three to zero point seven international units per milliliter, because a P T T gets distorted by reagent variability, baseline lupus anticoagulant, and elevated acute-phase Factor eight causing pseudo-heparin resistance!",
    },
    {
      id: "hm7-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Contrast U F H with LOW-MOLECULAR-WEIGHT HEPARIN like enoxaparin or dalteparin! Its shorter polysaccharide chains accelerate Antithrombin primarily against FACTOR TEN A with minimal thrombin inhibition, so routine a P T T stays NORMAL! Because L M W H dosing is predictable, most patients need no monitoring, yet in renal failure, pregnancy, or extreme body weights, Canadian labs monitor strictly with peak CHROMOGENIC ANTI-TEN-A drawn four hours post-injection! And we will tackle direct oral anticoagulants in full detail in Module Eight!",
    },

    // === CHAPTER 4: Pre-Analytical Light-Blue Tube Mastery — 9:1 Ratio, Polycythemia & Bench QA ===
    {
      id: "hm7-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Welcome to Chapter Four! Remember that roughly forty percent of CAMLPR questions test operational, pre-analytical, and quality assurance judgment, and NOTHING trips up coagulation testing faster than a flawed LIGHT-BLUE SODIUM CITRATE TUBE! Sam, what concentration of sodium citrate do Canadian labs use, and what is the golden fill ratio?",
    },
    {
      id: "hm7-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "We use THREE POINT TWO PERCENT buffered sodium citrate, which equals zero point one zero nine moles per liter, at an EXACT NINE-TO-ONE blood-to-anticoagulant volume ratio! Gently invert three to four times immediately after draw, never shake vigorously, and verify the tube reached at least ninety percent of its nominal fill line!",
    },
    {
      id: "hm7-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Now trace the chemistry of a classic Harr exam scenario: a four point five milliliter light-blue tube arrives filled with only three point zero milliliters of blood from a patient scheduled for morning tonsillectomy! Should you run it in duplicate and average, or reject it, and WHY?",
    },
    {
      id: "hm7-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "REJECT IMMEDIATELY and request a fresh properly filled specimen! In an underfilled short draw, excess unbound sodium citrate chelates the reagent calcium chloride added during testing, producing FALSELY PROLONGED P T and a P T T results that could needlessly cancel surgery or mislead anticoagulation dosing!",
    },
    {
      id: "hm7-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Exact same chemistry happens in severe POLYCYTHEMIA! Whenever a patient's hematocrit exceeds ZERO POINT FIVE FIVE LITERS PER LITER, or fifty-five percent, packed red cells crowd out liquid plasma, leaving way too much citrate for the tiny plasma fraction and falsely prolonging P T and a P T T! What is the exact C L S I adjusted-citrate formula?",
    },
    {
      id: "hm7-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Lock this formula into memory! Citrate volume C in milliliters equals zero point zero zero one eight five times open bracket one hundred minus hematocrit percent close bracket times total tube volume V! Let us test it on a Polycythemia Vera patient with hematocrit zero point six five liters per liter in a four point five milliliter tube: zero point zero zero one eight five times thirty-five times four point five equals ZERO POINT TWO NINE MILLILITERS of citrate instead of zero point five zero!",
    },
    {
      id: "hm7-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Spotless math! Now nail FOUR rapid-fire pre-analytical traps from CAMLPR Specimen Collection! Trap One: when collecting a light-blue tube using a winged BUTTERFLY collection set, always draw a plain or non-test DISCARD TUBE first to purge dead-space air from the tubing so the blue tube hits its exact nine-to-one fill! Trap Two: NEVER draw lavender E D T A or green heparin tubes before light-blue citrate!",
    },
    {
      id: "hm7-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Trap Three: temperature and centrifugation! Always centrifuge light-blue tubes to produce PLATELET-POOR PLASMA with residual platelets BELOW TEN times ten to the nine per liter, and keep samples at ROOM TEMPERATURE, eighteen to twenty-four degrees Celsius! NEVER refrigerate whole blood before P T or a P T T because cold activates Factor seven, falsely shortening the P T, and causes von Willebrand factor and Factor eight to precipitate!",
    },
    {
      id: "hm7-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "And Trap Four is huge for heparin patients! While routine P T is stable twenty-four hours and non-heparin a P T T four hours at room temperature, UNFRACTIONATED HEPARIN tubes MUST be centrifuged and separated within ONE HOUR of collection! Otherwise resting platelets leak PLATELET FACTOR FOUR, which neutralizes heparin in the tube and falsely SHORTENS the a P T T and Anti-ten-a!",
    },
    {
      id: "hm7-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Two final bench Q A pearls from Canadian recalls! First, reject hemolyzed or microclotted citrate tubes because cell lysis releases tissue factor and microclots consume factors! Second, if gross lipemia or icterus blocks OPTICAL clot detection, switch to MECHANICAL electromechanical detection! And if BOTH your normal P T control AND patient P T values suddenly shift high together, hold reporting and retest with freshly reconstituted or a new lot of thromboplastin reagent!",
    },

    // === CHAPTER 5: Canadian CAMLPR 5-Question Rapid-Fire Oral Drill ===
    {
      id: "hm7-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Welcome to Chapter Five: our five-question Canadian CAMLPR rapid-fire oral drill! Ready to prove your hemostasis instincts under pressure, Sam? Drill One: compare Bernard-Soulier Syndrome, Glanzmann Thrombasthenia, and classic von Willebrand disease on platelet count, Ristocetin agglutination, and A D P aggregation!",
    },
    {
      id: "hm7-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Bernard-Soulier misses glycoprotein one b nine five: GIANT platelets, thrombocytopenia, normal A D P, and abnormal Ristocetin NOT corrected by normal plasma! Glanzmann misses glycoprotein two b three a: NORMAL platelet count, ABSENT aggregation to A D P, collagen, and epinephrine, yet NORMAL Ristocetin! Classic von Willebrand disease has a normal platelet count, prolonged a P T T from low Factor eight, and abnormal Ristocetin that DOES correct when you add normal plasma!",
    },
    {
      id: "hm7-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "One for one! Drill Two: two patients come to your bench. Patient A has an isolated a P T T of eighty-two seconds with ZERO clinical bleeding history. Patient B has delayed umbilical and surgical bleeding yet completely NORMAL P T, NORMAL a P T T, NORMAL thrombin time, and NORMAL platelets! Name both deficiencies and the confirmatory approach for Patient B!",
    },
    {
      id: "hm7-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Patient A has CONTACT FACTOR TWELVE deficiency, or prekallikrein or high-molecular-weight kininogen, prolonging in vitro a P T T with ZERO clinical bleeding! Patient B has FACTOR THIRTEEN fibrin-stabilizing factor deficiency, where a five molar urea clot dissolves within twenty-four hours, confirmed in 2026 Canadian specialty labs by a quantitative Factor thirteen activity assay!",
    },
    {
      id: "hm7-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Two for two! Drill Three: a patient starts Warfarin and develops an isolated prolonged P T on day two. Which Vitamin K dependent factor dropped first, what is the exact I N R formula, and which inherited mutation causes Activated Protein C resistance?",
    },
    {
      id: "hm7-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "FACTOR SEVEN dropped first because its half-life is only four to six hours! The exact formula is I N R equals Patient P T divided by Mean Normal P T, all raised to the exponent I S I! And FACTOR V LEIDEN resists cleavage by Activated Protein C and Protein S, preventing inactivation of Factor five a and driving venous thrombosis!",
    },
    {
      id: "hm7-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Three for three! Drill Four: why are 2026 Canadian hospitals switching Unfractionated Heparin monitoring from a P T T to Chromogenic Anti-ten-a, why must U F H tubes be spun within one hour, and how do you tell heparin contamination from hypofibrinogenemia when Thrombin Time is prolonged?",
    },
    {
      id: "hm7-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Chromogenic Anti-ten-a, targeting zero point three to zero point seven international units per milliliter, eliminates a P T T reagent variability, lupus anticoagulant interference, and elevated acute-phase Factor eight resistance! Spin U F H tubes within ONE HOUR before platelets release platelet factor four that neutralizes heparin! And run a REPTILASE TIME: normal in heparin contamination, prolonged in true fibrinogen defects!",
    },
    {
      id: "hm7-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Four for four! Final Drill Five: a Polycythemia Vera patient with hematocrit zero point six four liters per liter has unexpectedly prolonged P T and a P T T on a filled standard light-blue tube! Why did that happen, what is the cutoff for adjusting citrate, and why must you never chill light-blue tubes before testing?",
    },
    {
      id: "hm7-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Above hematocrit ZERO POINT FIVE FIVE liters per liter, reduced plasma leaves excess sodium citrate chelating reagent calcium and falsely prolonging P T and a P T T, so recollect in an adjusted-citrate tube using zero point zero zero one eight five times one hundred minus hematocrit percent times tube volume! And never refrigerate light-blue tubes because cold activates Factor seven and precipitates von Willebrand factor! Listeners, conquer both interactive decision trees, review all eight Canadian SI cheat-sheet cards, and test yourself on all fifteen practice questions before joining us in Module Eight for D I C, H I T, mixing studies, and direct oral anticoagulants!",
    },
  ],
  analogies: [
    {
      id: "hm7-a1",
      title: "Emergency Sandbag Wall: Primary Hemostasis, vWF & Qualitative Platelet Disorders",
      metaphorTitle:
        "Vasoconstriction + vWF-GpIb Adhesion Glue (Bernard-Soulier vs. vWD) + Granule Alarm + Fibrinogen-GpIIb/IIIa Rebar (Glanzmann)",
      everydayParallel:
        "Picture a leaking riverbank repaired in seconds by an Emergency Sandbag Wall! First, the pipe pinches tight (Vasoconstriction). Second, exposed subendothelial collagen is slick, so workers lay down sticky double-sided tape (von Willebrand factor, vWF) gripping each platelet's GpIb/IX/V handle (Adhesion)—if the platelet handle is broken, that is Bernard-Soulier Syndrome (giant clumsy sandbags, low count, Ristocetin stays flat even if you pour on extra vWF tape!); if the tape itself is missing, that is von Willebrand Disease (normal platelet count, extra vWF tape instantly fixes Ristocetin!). Third, stuck sandbags pop open alarm flares (Dense Granules: ADP, Ca²⁺, serotonin; Alpha Granules: vWF, Fibrinogen, Factor V, PF4) and synthesize TXA2 (permanently shut off by Aspirin!). Fourth, Fibrinogen bars lock adjacent platelets together via GpIIb/IIIa clasps (Aggregation)—broken clasps equal Glanzmann Thrombasthenia (normal platelet count, ZERO clumping to ADP/collagen/epinephrine, yet Ristocetin still works because the GpIb adhesion handle is intact!).",
      labReality:
        "Primary Hemostasis forms the initial platelet plug (defects present with mucocutaneous bleeding: petechiae, ecchymoses, epistaxis, menorrhagia). (1) Vasoconstriction via neurogenic reflex, serotonin, and TXA2. (2) Adhesion: vWF bridges subendothelial collagen to platelet GpIb/IX/V. Bernard-Soulier Syndrome (AR, GpIb/IX/V defect): GIANT platelets, thrombocytopenia, normal ADP/collagen/epi LTA, ABNORMAL Ristocetin NOT corrected by normal plasma/vWF. vWD (vWF defect/deficiency): normal PLT count (classic Type 1), ↓ vWF:Ag/vWF:RCo + secondary ↓ Factor VIII (prolonged aPTT), ABNORMAL Ristocetin CORRECTED by normal plasma/vWF. (3) Activation & Secretion: TXA2 via COX-1 (irreversibly acetylated by Aspirin for 7–10 day platelet lifespan → absent secondary wave); Dense granules (ADP, ATP, Ca²⁺, serotonin; defect = δ-Storage Pool Disease → no secondary ADP/epi wave); Alpha granules (Fibrinogen, vWF, Factor V, PF4, PAI-1; defect = Gray Platelet Syndrome). (4) Aggregation: Fibrinogen bridges Ca²⁺-dependent GpIIb/IIIa receptors. Glanzmann Thrombasthenia (AR, GpIIb/IIIa defect): normal PLT count/size, ABSENT aggregation to ADP, collagen, and epinephrine, NORMAL Ristocetin agglutination. Normal adult PLT (Canadian SI): 150–400 ×10⁹/L.",
      svgType: "coag-cascade-highways",
      keyTakeaways: [
        "Adhesion Bridge (vWF ↔ GpIb/IX/V): Bernard-Soulier = GIANT PLTs + thrombocytopenia + ↓ Ristocetin NOT corrected by normal plasma | Classic vWD = normal PLT count + ↓ Ristocetin CORRECTED by normal plasma + ↓ Factor VIII (↑ aPTT)!",
        "Aggregation Bridge (Fibrinogen ↔ GpIIb/IIIa): Glanzmann Thrombasthenia = NORMAL PLT count + ABSENT aggregation to ADP, collagen & epinephrine + NORMAL Ristocetin!",
        "Activation & Secretion: Aspirin irreversibly blocks COX-1 (TXA2) for 7–10 days (absent secondary wave; prolonged PFA Col/Epi with normal Col/ADP); δ-Storage Pool Disease lacks dense granule ADP/Ca²⁺/serotonin!",
        "Primary hemostasis defects bleed superficially (mucocutaneous petechiae, epistaxis, gingival/menstrual bleeding), whereas secondary factor deficiencies bleed deeply (hemarthroses, muscle hematomas, delayed post-op bleeding)!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: PFA-100 / PFA-200 & LTA Replace Obsolete Template Bleeding Time",
        legacyNote:
          "Older 2012–2015 review books routinely test the manual forearm Ivy/template Bleeding Time as the first-line primary hemostasis screen.",
        modernRule:
          "In 2026 Canadian hospital laboratories, the manual Bleeding Time is obsolete due to poor reproducibility, operator variability, and scarring. High-shear Platelet Function Analyzers (PFA-100 / PFA-200 using Collagen/Epinephrine and Collagen/ADP cartridges) serve as rapid screening tools alongside Light Transmission Aggregometry (LTA) and vWF panels—always verify PLT > 100 ×10⁹/L and Hct > 0.30 L/L first, because thrombocytopenia or anemia falsely prolongs PFA closure times!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, PT-5); Elsevier MLS Review Ch. 4 (Hemostasis, Table 4-7); Harr MLS Review (Platelet Disorders) & Polansky Quick Review Cards.",
    },
    {
      id: "hm7-a2",
      title: "Two Highways Merging at Factor X: Intrinsic, Extrinsic, Common Pathways & Fibrinolysis",
      metaphorTitle:
        "Intrinsic aPTT Highway (XII–VIII) + Extrinsic PT Highway (TF+VII) → Common Concrete Pour (X–I) + Factor XIII Welder + Plasmin/D-Dimer Cleanup",
      everydayParallel:
        "Imagine pouring reinforced concrete over our temporary sandbag wall via Two Highways Merging at Factor X! The long INTRINSIC HIGHWAY (monitored by aPTT) carries Factors XII, XI, IX, and VIII—with a famous quirky tollbooth at Factor XII that slows test-tube traffic wildly (huge aPTT) yet NEVER causes real bleeding in the body! The express EXTRINSIC HIGHWAY (monitored by PT/INR) runs Tissue Factor + Factor VII—Factor VII has the shortest ~6-hour shift, so it is ALWAYS the first driver missing in early Warfarin or liver failure! Both lanes merge at the COMMON HIGHWAY (Factors X, V, II [Thrombin], and I [Fibrinogen]) to pour liquid fibrin concrete. Then Factor XIII acts like a silent steel welder cross-linking fibrin D-domains AFTER the analyzer clock has already stopped (so PT & aPTT stay completely normal!). Finally, once healed, tPA dispatches the Plasmin cleanup crew—and only sawing through Factor XIII–welded fibrin generates D-dimer debris!",
      labReality:
        "Coagulation Factor Groups: Contact (XII, XI, PK, HMWK), Vitamin K/Prothrombin (II, VII, IX, X — requires hepatic γ-carboxylation), Fibrinogen/Thrombin-acted (I, V, VIII, XIII). Intrinsic Pathway (aPTT): XII, XI, PK, HMWK → IXa/VIIIa/Ca²⁺/PL (Intrinsic Tenase); deficiency of XII/PK/HMWK causes marked in vitro aPTT prolongation with ZERO clinical bleeding; VIII (Hemophilia A) and IX (Hemophilia B) are X-linked bleeders; XI (Hemophilia C) is autosomal. Extrinsic Pathway (PT/INR): TF (III) + VIIa/Ca²⁺ (Extrinsic Tenase); Factor VII has shortest half-life (~4–6 h) → isolated ↑ PT! Common Pathway (↑ PT & ↑ aPTT): Xa/Va/Ca²⁺/PL (Prothrombinase) → II (Prothrombin) → IIa (Thrombin) → cleaves Fibrinogen (Factor I, Canadian SI 2.0–4.0 g/L) → fibrin polymer. Thrombin Time (TT) tests fibrinogen-to-fibrin (prolonged by fibrinogen <1.0 g/L, dysfibrinogenemia, FDPs, or UFH); Reptilase Time is heparin-insensitive! Factor XIII (transglutaminase) cross-links fibrin D-domains: deficiency has NORMAL PT, aPTT, TT & PLT with delayed bleeding (classic 5M urea clot dissolves <24 h). In Vivo Cell-Based Model: Initiation (TF+VIIa spark) → Amplification (platelet/V/VIII/XI activation) → Propagation (massive thrombin burst). Fibrinolysis: tPA converts Plasminogen → Plasmin, lysing fibrin/fibrinogen into FDPs (X, Y, D, E) and cleaving XIII–cross-linked fibrin specifically into D-dimer (Canadian SI µg/L FEU; regulated by PAI-1, α₂-antiplasmin, TAFI).",
      svgType: "coag-cascade-highways",
      keyTakeaways: [
        "Isolated ↑ PT/INR (normal aPTT) = Factor VII (shortest ~4–6 h half-life; early Warfarin, early Vit K deficiency, early liver disease) | Isolated ↑ aPTT (normal PT) = XII (ZERO bleeding!), XI, IX, VIII, or vWD!",
        "Both ↑ PT & ↑ aPTT = Common Highway (X, V, II, I) or multi-factor loss (Vit K, Liver, DIC): check Thrombin Time (↑ in low/dysfunctional Fibrinogen or Heparin) & Reptilase Time (NORMAL in Heparin, ↑ in Fibrinogen defects)!",
        "Factor XIII Deficiency Exam Trap: NORMAL PT, NORMAL aPTT, NORMAL TT, NORMAL PLT + delayed umbilical/post-op bleeding → classic 5M Urea Clot Solubility positive (clot dissolves!), confirmed in 2026 via quantitative Factor XIII activity!",
        "D-Dimer ONLY forms when Plasmin cleaves Factor XIII–CROSS-LINKED fibrin (NOT raw fibrinogen!) → high negative predictive value (<500 µg/L FEU or age-adjusted >50 yr) to exclude DVT/PE in low-risk patients!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Quantitative Factor XIII Assays, Standardized D-Dimer (µg/L FEU) & Cell-Based Hemostasis",
        legacyNote:
          "Legacy textbooks rely on the qualitative 5M urea clot solubility test (which misses mild-to-moderate Factor XIII deficiency >1–2% activity) and report D-dimer in mixed ng/mL DDU vs. FEU units.",
        modernRule:
          "In 2026 Canadian laboratories, suspected Factor XIII deficiency is confirmed with quantitative chromogenic/ammonia-release Factor XIII activity assays (using 5M urea mainly as legacy exam theory), and quantitative D-dimer is standardized in Canadian SI µg/L FEU (typically <500 µg/L FEU negative cutoff, with validated age-adjusted cutoffs of Age × 10 µg/L FEU for patients >50 years old to safely exclude low-risk VTE)!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-5, PT-5); Elsevier MLS Review Ch. 4 (Intrinsic/Extrinsic/Common & Fibrinolysis); Harr MLS Review & Polansky Quick Review Cards.",
    },
    {
      id: "hm7-a3",
      title: "Natural Brakes, Anticoagulant Traffic Police & Light-Blue 9:1 Citrate Rules",
      metaphorTitle:
        "AT/Protein C-S Brakes (Factor V Leiden!) + Warfarin INR / UFH 2026 Anti-Xa + Exact 9:1 Citrate & Hct > 0.55 L/L Math",
      everydayParallel:
        "Even the best highway needs Automatic Brakes and Traffic Police—plus calibrated radar guns at the lab bench! Built-in Brakes keep clots localized: TFPI shuts down Extrinsic VIIa/TF, Antithrombin neutralizes Thrombin (IIa) & Xa, and Protein C + cofactor Protein S chop up Va & VIIIa (in Factor V Leiden, Va wears armor that resists Activated Protein C!). Pharmacologic Traffic Police intervene therapeutically: Warfarin starves the liver of Vitamin K (Factors 2, 7, 9, 10 + Protein C & S; standardized via INR!), UFH supercharges Antithrombin 1,000× against IIa & Xa, and LMWH selectively targets Xa. Finally, your Light-Blue 3.2% Sodium Citrate tube is a precision 9:1 recipe: underfill the tube OR fill it with thick polycythemic blood (Hct > 0.55 L/L), and leftover citrate steals all the reagent calcium during testing—falsely stretching PT & aPTT!",
      labReality:
        "Natural Inhibitors: TFPI (blocks VIIa/TF & Xa); Antithrombin (AT, serpin inhibiting IIa & Xa, accelerated ~1,000× by Heparin); Protein C + cofactor Protein S (Vitamin K–dependent; activated by Thrombin–Thrombomodulin to proteolytically inactivate Va & VIIIa → Factor V Leiden Arg506Gln mutation resists APC cleavage = #1 inherited thrombophilia!). Anticoagulants: Warfarin inhibits hepatic Vitamin K epoxide reductase → blocks γ-carboxylation of Factors II, VII, IX, X + Protein C & S (early Protein C drop causes transient hypercoagulability → heparin bridge!); monitored by INR = (Patient PT / MNPT)^ISI (target 2.0–3.0 AFib/VTE; 2.5–3.5 mechanical valves). UFH accelerates AT against IIa & Xa (reversed by Protamine Sulfate); LMWH selectively accelerates AT against Xa (normal aPTT; monitor Anti-Xa at 4 h post-dose only in renal impairment/pregnancy/extreme weight). Pre-Analytical Light-Blue Tube (3.2% / 0.109 mol/L buffered sodium citrate): exact 9:1 blood-to-citrate ratio (≥90% fill; short draw → excess citrate chelates Ca²⁺ → falsely PROLONGED PT/aPTT → REJECT!). Polycythemia Hct > 0.55 L/L → adjust citrate via CLSI H21 formula C = (1.85 × 10⁻³)(100 − Hct%)(V). Butterfly draw → mandatory discard tube first; order of draw puts Light-Blue BEFORE SST/Heparin/EDTA. Centrifuge to PPP (< 10 ×10⁹/L PLT); room temp (18–24°C) stability: PT 24 h, non-UFH aPTT 4 h, UFH spin within 1 h (prevents platelet PF4 neutralizing heparin!). NEVER refrigerate (cold Factor VII activation shortens PT & precipitates vWF/VIII!). Reject hemolysis/microclots; use mechanical clot detection for gross lipemia/icterus.",
      svgType: "cbc-artifacts",
      keyTakeaways: [
        "Natural Brakes: Antithrombin blocks IIa & Xa (boosted 1,000× by Heparin) | Protein C + Protein S inactivate Va & VIIIa (Factor V Leiden resists Activated Protein C!) | TFPI blocks VIIa/TF & Xa.",
        "Warfarin blocks Vitamin K γ-carboxylation of Factors II, VII, IX, X + Protein C & S → monitor with INR = (Patient PT / MNPT)^ISI (therapeutic 2.0–3.0; mechanical valves 2.5–3.5)!",
        "Exact 9:1 Light-Blue 3.2% Citrate Rule: Short draw OR Polycythemia (Hct > 0.55 L/L) leaves excess citrate chelating Ca²⁺ → falsely PROLONGED PT & aPTT! Adjust citrate via C = (1.85 × 10⁻³)(100 − Hct%)(V)!",
        "Handling Traps: Butterfly draw needs discard tube first · Spin UFH within 1 h (PF4 neutralizes heparin!) · Keep at RT (NEVER chill — cold activates Factor VII!) · Lipemia/icterus → mechanical clot detection!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Chromogenic Anti-Xa Replacing aPTT for UFH Monitoring & SI Hct > 0.55 L/L Citrate Rule",
        legacyNote:
          "Older textbooks teach aPTT (1.5–2.5× baseline) as the universal monitor for Unfractionated Heparin and express the polycythemia citrate cutoff solely as US Hct > 55%.",
        modernRule:
          "In 2026 Canadian hospital networks, calibrated Chromogenic Anti-Xa (therapeutic 0.3–0.7 IU/mL) has largely replaced aPTT for UFH monitoring—eliminating aPTT reagent lot variability, baseline Lupus Anticoagulant distortion, and acute-phase elevated Factor VIII pseudo-heparin resistance! Canadian labs enforce CLSI H21 citrate volume adjustment whenever SI Hematocrit exceeds 0.55 L/L, spin UFH tubes within 1 hour to prevent PF4 neutralization, and verify WHO-calibrated ISI/MNPT for every new thromboplastin lot!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (SC-1, SC-4, SC-8, PT-5, PT-7, EI-2, EI-3); CLSI H21 Coagulation Specimen Handling; Harr MLS Review, Kanee OCR & 2026 Canadian Hemostasis Standards.",
    },
  ],
  decisionTrees: [
    {
      id: "hm7-tree-1",
      title: "Pre-Analytical Light-Blue Tube & Isolated PT vs. aPTT vs. Both Prolonged Localization Tree",
      subtitle:
        "Triage 9:1 citrate fill errors and polycythemia (Hct > 0.55 L/L), then localize isolated PT, isolated aPTT, or combined PT/aPTT prolongations down to the exact pathway and test.",
      dacumCodes: ["SC-4", "SC-8", "PT-5", "EI-2", "EI-3"],
      startNodeId: "c1",
      nodes: {
        c1: {
          id: "c1",
          prompt:
            "A light-blue 3.2% sodium citrate tube arrives at the coagulation bench for STAT pre-operative PT/INR and aPTT. You inspect the tube fill line, check for clots/hemolysis, and glance at today's paired CBC Hematocrit. Which pre-analytical situation do you act on?",
          analogyHint:
            "Exact 9:1 citrate ratio is sacred! Underfilled short draws AND polycythemia (Hct > 0.55 L/L) both leave excess citrate chelating Ca²⁺ → falsely prolonged PT & aPTT!",
          options: [
            {
              label:
                "The 4.5 mL blue tube is visibly underfilled (only 3.0 mL blood) — run PT and aPTT in duplicate and report the average so surgery is not delayed",
              nextId: "c_trap",
              isBestPractice: false,
              feedback:
                "CRITICAL PRE-ANALYTICAL TRAP! An underfilled citrate tube violates the exact 9:1 ratio—excess unbound citrate chelates reagent Ca²⁺ and falsely prolongs BOTH PT and aPTT! You MUST reject and recollect!",
            },
            {
              label:
                "The blue tube is filled to the line, yet today's CBC shows Polycythemia Vera with Hct = 0.64 L/L (> 0.55 L/L) — reject standard tube and issue an adjusted-citrate tube!",
              nextId: "c2",
              isBestPractice: true,
              feedback:
                "Textbook CLSI H21 & CAMLPR SC-4 catch! Above SI Hct 0.55 L/L, reduced plasma volume requires a custom reduced-citrate collection tube!",
            },
            {
              label:
                "Exact 9:1 fill verified (≥90%), Hct = 0.43 L/L, room temp, no clots or hemolysis; centrifuged to PPP (< 10 ×10⁹/L PLT) with QC in control — proceed to evaluate PT & aPTT!",
              nextId: "c3",
              isBestPractice: true,
              feedback:
                "Spotless pre-analytical clearance! Now localize the coagulation screening pattern cleanly along the Two Highways.",
            },
          ],
        },
        c_trap: {
          id: "c_trap",
          prompt:
            "PRE-ANALYTICAL 9:1 RATIO TRAP CAUGHT: Never report PT or aPTT from an underfilled light-blue tube (3.0 mL in a 4.5 mL tube), a microclotted tube, or a grossly hemolyzed tube! Excess citrate chelates Ca²⁺ and falsely prolongs clotting times. After rejecting and receiving a properly filled 9:1 specimen (Hct 0.43 L/L, spun to PPP), let us interpret the screening results.",
          analogyHint:
            "Always verify ≥90% nominal fill (9:1 ratio), butterfly discard tube, room-temperature transport, and Hct ≤ 0.55 L/L before trusting any prolonged PT or aPTT!",
          options: [
            {
              label: "Inspect the validated PT/INR and aPTT screening results from the properly collected 9:1 PPP specimen",
              nextId: "c3",
              isBestPractice: true,
              feedback:
                "Clean recovery! Let us trace which coagulation highway is prolonged.",
            },
          ],
        },
        c2: {
          id: "c2",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Polycythemia Pre-Analytical Rescue — Custom Adjusted-Citrate Tube Required (Hct > 0.55 L/L)",
          outcomeAction:
            "Do NOT report PT/aPTT from a standard 3.2% sodium citrate tube when Hct = 0.64 L/L (64%)! Because packed RBCs crowd out plasma volume, excess unbound citrate chelates Ca²⁺ and falsely prolongs PT and aPTT. Calculate reduced citrate volume using CLSI H21: C = (1.85 × 10⁻³)(100 − Hct%)(V). For a 4.5 mL draw at Hct 64%: C = 0.00185 × 36 × 4.5 = 0.30 mL of 3.2% sodium citrate (instead of standard 0.50 mL). Remove excess citrate per SOP, mark fill line clearly, and recollect!",
          canadaRule:
            "2026 Canadian SI Pre-Analytical Rule (SC-4, EI-2): Whenever SI Hematocrit exceeds 0.55 L/L, adjust 3.2% sodium citrate volume via C = (1.85 × 10⁻³)(100 − Hct%)(V) before reporting prolonged clotting times!",
        },
        c3: {
          id: "c3",
          prompt:
            "Your validated PPP specimen yields reproducible clotting times on the analyzer (normal & abnormal controls within 2 SD). Which Two-Highways prolongation pattern appears?",
          analogyHint:
            "Isolated PT = Extrinsic (VII) | Isolated aPTT = Intrinsic (XII, XI, IX, VIII) | Both Prolonged = Common (X, V, II, I) or Multi-Factor (Vit K / Liver / Warfarin)!",
          options: [
            {
              label: "ISOLATED Prolonged PT/INR (PT = 21.8 s, INR = 1.9) with NORMAL aPTT (30 s)",
              nextId: "c4",
              isBestPractice: true,
              feedback:
                "Isolated Extrinsic Highway hit! Factor VII is the only factor unique to the PT lane and has the shortest half-life (~4–6 h)!",
            },
            {
              label: "ISOLATED Prolonged aPTT (aPTT = 74 s) with NORMAL PT/INR (11.9 s, INR = 1.0)",
              nextId: "c5",
              isBestPractice: true,
              feedback:
                "Isolated Intrinsic Highway hit! Check clinical bleeding history immediately to separate harmless Factor XII deficiency from Hemophilia A/B/C or vWD!",
            },
            {
              label: "BOTH PT (24.5 s, INR = 2.2) AND aPTT (58 s) Prolonged",
              nextId: "c6",
              isBestPractice: true,
              feedback:
                "Common Highway or Multi-Factor hit! Immediately check Thrombin Time (TT) and Clauss Fibrinogen to isolate the final fibrin step!",
            },
          ],
        },
        c4: {
          id: "c4",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Extrinsic Highway Localized — Factor VII Deficiency (Early Warfarin / Vit K / Liver or Congenital VII)",
          outcomeAction:
            "An isolated prolonged PT/INR with normal aPTT localizes strictly to Factor VII (Extrinsic Pathway). Because Factor VII has the shortest plasma half-life (~4–6 hours) of all clotting factors, it drops FIRST in early Warfarin therapy, early Vitamin K deficiency (malabsorption/antibiotics/obstructive jaundice), and early hepatic dysfunction! Review medication/liver history; if unexplained and persistent, reflex to a 1:1 PT mixing study and specific Factor VII activity assay (using Factor VII–deficient plasma).",
          canadaRule:
            "CAMLPR EI-1 & EI-3: Factor VII is unique to the Extrinsic PT highway and is the first Vitamin K–dependent factor (II, VII, IX, X) to fall due to its ~4–6 hour half-life!",
        },
        c5: {
          id: "c5",
          prompt:
            "Isolated prolonged aPTT (74 s) with normal PT (11.9 s) is confirmed (heparin contamination excluded by normal Thrombin Time). You review the patient's surgical and bleeding history before reflexing to a 1:1 mixing study and specific factor assays. Which clinical profile matches?",
          analogyHint:
            "Remember the Factor XII Zero-Bleeding Paradox! Contact factors (XII, PK, HMWK) prolong in vitro aPTT dramatically with ZERO clinical bleeding, whereas VIII, IX, XI & vWD bleed!",
          options: [
            {
              label:
                "Asymptomatic 48-year-old who underwent prior wisdom-tooth extractions and appendectomy with ZERO abnormal bleeding",
              nextId: "c7",
              isBestPractice: true,
              feedback:
                "Classic Contact Factor signature (Factor XII, Prekallikrein, or HMWK)! Dramatic in vitro aPTT prolongation with zero in vivo bleeding risk!",
            },
            {
              label:
                "Young male presenting with painful swollen knee hemarthrosis, deep muscle hematomas, or prolonged bleeding after circumcision/surgery",
              nextId: "c8",
              isBestPractice: true,
              feedback:
                "True Intrinsic Highway Bleeding Disorder! Suspect Factor VIII (Hemophilia A), Factor IX (Hemophilia B), Factor XI (Hemophilia C), or vWD!",
            },
          ],
        },
        c6: {
          id: "c6",
          prompt:
            "BOTH PT (24.5 s) and aPTT (58 s) are prolonged, placing the defect in the Common Highway (X, V, II, I) or multiple pathways. You run a Thrombin Time (TT) and Clauss Fibrinogen (SI ref: 2.0–4.0 g/L). What do you observe?",
          analogyHint:
            "TT tests ONLY the final Thrombin → Fibrinogen step! Normal TT = above Fibrinogen (X, V, II or Vit K/Warfarin/Liver); Prolonged TT = Fibrinogen defect, FDPs/DIC, or Heparin (split via Reptilase Time)!",
          options: [
            {
              label:
                "Thrombin Time is NORMAL (15 s) and Clauss Fibrinogen is normal (2.9 g/L)",
              nextId: "c9",
              isBestPractice: true,
              feedback:
                "Fibrinogen conversion is intact! Defect lies in Common Pathway Factors X, V, or II (prothrombin) — OR multi-factor Warfarin, Vitamin K deficiency, or Liver Disease!",
            },
            {
              label:
                "Thrombin Time is markedly PROLONGED (36 s) — check Clauss Fibrinogen & Reptilase Time!",
              nextId: "c10",
              isBestPractice: true,
              feedback:
                "Final fibrin conversion step disrupted! Use Clauss Fibrinogen + heparin-insensitive Reptilase Time to separate Heparin from Hypo-/Dysfibrinogenemia or DIC!",
            },
          ],
        },
        c7: {
          id: "c7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Contact Factor Deficiency (Factor XII, PK, or HMWK) — Marked In Vitro aPTT with ZERO Bleeding",
          outcomeAction:
            "Confirm factor deficiency via 1:1 aPTT mixing study (immediate correction; note Prekallikrein deficiency shortens with prolonged pre-incubation with particulate activator!) and perform a Factor XII activity assay using Factor XII–deficient plasma. Reassure the surgical team per hematologist consult: Factor XII, Prekallikrein, and HMWK are required for surface contact activation in vitro, NOT in vivo (where TF–VIIa initiates clotting via the cell-based model), so deficiency causes ZERO bleeding and does NOT require plasma replacement!",
          canadaRule:
            "CAMLPR EI-1 & EI-3: Factor XII (and PK/HMWK) deficiency is the classic isolated prolonged aPTT with ZERO clinical bleeding history—contrast sharply with Factors VIII, IX, and XI!",
        },
        c8: {
          id: "c8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Intrinsic Bleeding Disorder — Factors VIII (Hemophilia A), IX (Hemophilia B), XI (Hemophilia C), or vWD",
          outcomeAction:
            "Perform a 1:1 aPTT mixing study (immediate + 2-hour 37°C incubated mix to exclude time-dependent Factor VIII inhibitors—expanded in HM-8!) followed by specific one-stage factor activity assays mixing diluted patient plasma with Factor VIII–, IX–, or XI–deficient plasma. Evaluate vWF:Ag and vWF:RCo if mucocutaneous bleeding or family history suggests von Willebrand disease (since vWF stabilizes Factor VIII in plasma). Remember X-linked recessive inheritance for Hemophilia A (VIII) and B (IX) vs. autosomal Hemophilia C (XI).",
          canadaRule:
            "CAMLPR PT-5 & EI-3: Specific factor assays test the ability of diluted patient plasma to correct known factor-deficient substrate plasma; always rule out both vWD and acquired Factor VIII inhibitors!",
        },
        c9: {
          id: "c9",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Common Pathway (X, V, II) or Multi-Factor Deficiency (Warfarin / Vitamin K / Liver Disease)",
          outcomeAction:
            "Normal Thrombin Time and normal Clauss Fibrinogen (2.9 g/L) exclude isolated fibrinogen deficiency and UFH contamination. Review clinical profile: (1) Established Warfarin therapy or Vitamin K deficiency (e.g., obstructive jaundice blocking fat-soluble Vitamin K absorption—parenteral Vitamin K bypasses bile salts!) depletes Factors II, VII, IX, and X; (2) Hepatic failure lowers ALL liver-synthesized factors (except vWF and endothelial/acute-phase Factor VIII, which stays normal/high!); (3) Rare isolated congenital Factor X, V, or II deficiency is confirmed via 1:1 mix and specific factor-deficient plasma assays.",
          canadaRule:
            "CAMLPR EI-1 & EI-3: Both PT & aPTT prolonged + normal TT/Fibrinogen = Common Pathway (X, V, II) or multi-factor Vitamin K/Warfarin/Liver disease (remember Factor V drops in liver disease but stays normal in Vitamin K deficiency!).",
        },
        c10: {
          id: "c10",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Prolonged Thrombin Time — Split Heparin vs. Hypo-/Dysfibrinogenemia via Reptilase Time",
          outcomeAction:
            "Run a REPTILASE TIME (heparin-insensitive venom enzyme) and verify Clauss Fibrinogen (Ref: 2.0–4.0 g/L): (1) Prolonged TT + NORMAL Reptilase Time = Unfractionated Heparin (check line-draw contamination or confirm with heparinase/Anti-Xa!). (2) Prolonged TT + PROLONGED Reptilase Time + low Clauss Fibrinogen (< 1.0 g/L) = Hypofibrinogenemia or consumptive DIC (check PLT & D-dimer µg/L FEU!). (3) Prolonged TT + PROLONGED Reptilase Time + LOW functional Clauss Fibrinogen yet NORMAL immunologic fibrinogen antigen = Dysfibrinogenemia!",
          canadaRule:
            "CAMLPR PT-5 & EI-3: Reptilase Time is completely unaffected by UFH—making TT vs. Reptilase Time the fastest bench differentiator between heparin contamination and true fibrinogen/FDP abnormalities!",
        },
      },
    },
    {
      id: "hm7-tree-2",
      title: "Primary Platelet Adhesion/Aggregation (vWD, Bernard-Soulier, Glanzmann) & Anticoagulant Monitoring Tree",
      subtitle:
        "Differentiate qualitative platelet disorders via PFA-100/200 and LTA, and master Warfarin INR math, 2026 Canadian UFH Chromogenic Anti-Xa, and Fibrinolysis / D-dimer.",
      dacumCodes: ["PT-5", "PT-7", "EI-1", "EI-3", "SC-8"],
      startNodeId: "p1",
      nodes: {
        p1: {
          id: "p1",
          prompt:
            "Two hemostasis bench tasks await your review: (A) A patient with lifelong mucocutaneous bleeding (epistaxis, petechiae, menorrhagia) and a normal PT, and (B) Inpatient anticoagulation / VTE fibrinolysis testing (Warfarin, IV UFH, or ED D-dimer). How do you proceed?",
          analogyHint:
            "Primary hemostasis uses 2026 PFA-100/200 & LTA (NOT obsolete Bleeding Time!); LMWH targets Xa so routine aPTT stays normal!",
          options: [
            {
              label:
                "Primary Hemostasis Branch — Evaluate CBC PLT count, peripheral smear morphology, 2026 PFA-100/200 cartridges, and Light Transmission Aggregometry (LTA)",
              nextId: "p2",
              isBestPractice: true,
              feedback:
                "Modern 2026 Canadian primary hemostasis triage! Let us separate adhesion vs. aggregation defects cleanly.",
            },
            {
              label:
                "Anticoagulant & Fibrinolysis Branch — Calculate Warfarin INR, select 2026 Canadian UFH Anti-Xa vs. aPTT monitoring, or interpret Canadian SI D-dimer (µg/L FEU)",
              nextId: "p3",
              isBestPractice: true,
              feedback:
                "Let us lock down our pharmacologic traffic police and fibrinolysis cleanup crew!",
            },
            {
              label:
                "Perform a manual forearm template Bleeding Time for primary screening and use a routine aPTT to monitor subcutaneous LMWH therapy",
              nextId: "p_trap",
              isBestPractice: false,
              feedback:
                "DOUBLE 2026 BENCH TRAP! Manual template Bleeding Time is obsolete across Canadian hospitals (replaced by PFA-100/200 & LTA), and LMWH selectively inhibits Factor Xa with minimal IIa effect—leaving aPTT normal!",
            },
          ],
        },
        p_trap: {
          id: "p_trap",
          prompt:
            "2026 CANADIAN HEMOSTASIS TRAP CAUGHT: Template Bleeding Time is obsolete (use PFA-100/200 + LTA; verify PLT > 100 ×10⁹/L & Hct > 0.30 L/L!), and LMWH does NOT prolong aPTT reliably (monitor with peak 4-hour Chromogenic Anti-Xa only when clinically indicated in renal failure, pregnancy, or extreme weights). Select your active branch now.",
          analogyHint:
            "Choose Primary Hemostasis (PFA/LTA) or Anticoagulant Monitoring & Fibrinolysis!",
          options: [
            {
              label: "Proceed to Primary Hemostasis Branch (PFA-100/200 & LTA Aggregometry)",
              nextId: "p2",
              isBestPractice: true,
              feedback:
                "Great recovery! Let us inspect the smear and LTA platelet aggregation curves.",
            },
            {
              label: "Proceed to Anticoagulant Monitoring & Fibrinolysis Branch (Warfarin, UFH, D-Dimer)",
              nextId: "p3",
              isBestPractice: true,
              feedback:
                "Great recovery! Let us select the exact anticoagulant or fibrinolysis assay.",
            },
          ],
        },
        p2: {
          id: "p2",
          prompt:
            "The mucocutaneous bleeder has prolonged PFA-100/200 closure times on BOTH Collagen/Epinephrine and Collagen/ADP cartridges (not taking aspirin, which prolongs Col/Epi only!). Light Transmission Aggregometry (LTA) is run with ADP, Collagen, Epinephrine, and Ristocetin. Which LTA profile appears?",
          analogyHint:
            "GpIIb/IIIa (Glanzmann) = ALL agonists flat EXCEPT normal Ristocetin! | GpIb/vWF (Bernard-Soulier vs. vWD) = ONLY Ristocetin abnormal!",
          options: [
            {
              label:
                "NORMAL platelet count (255 ×10⁹/L) and size; ABSENT aggregation to ADP, Collagen, and Epinephrine; yet completely NORMAL Ristocetin agglutination",
              nextId: "p4",
              isBestPractice: true,
              feedback:
                "Unmistakable Glanzmann Thrombasthenia! Adhesion via vWF–GpIb works (normal Ristocetin), while Fibrinogen–GpIIb/IIIa aggregation fails!",
            },
            {
              label:
                "NORMAL aggregation to ADP, Collagen, and Epinephrine; yet ABNORMAL / markedly reduced Ristocetin-induced agglutination",
              nextId: "p5",
              isBestPractice: true,
              feedback:
                "Adhesion bridge defect confirmed (vWF ↔ GpIb/IX/V)! Now separate Bernard-Soulier Syndrome from von Willebrand Disease!",
            },
          ],
        },
        p4: {
          id: "p4",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Glanzmann Thrombasthenia Confirmed — GpIIb/IIIa Fibrinogen-Bridge Aggregation Defect",
          outcomeAction:
            "Report absent platelet aggregation to physiological agonists (ADP, collagen, epinephrine, arachidonic acid) with preserved NORMAL Ristocetin agglutination, normal platelet count (150–400 ×10⁹/L), normal smear morphology, and normal PT/aPTT. Confirm absent/markedly reduced platelet surface GpIIb/IIIa (CD41/CD61) expression by flow cytometry. Clot retraction is also classically absent/impaired because GpIIb/IIIa anchors fibrin strands to the platelet cytoskeleton.",
          canadaRule:
            "CAMLPR EI-1 & EI-3: Glanzmann Thrombasthenia = GpIIb/IIIa deficiency → Normal PLT count + flat ADP/collagen/epi LTA + NORMAL Ristocetin!",
        },
        p5: {
          id: "p5",
          prompt:
            "Ristocetin agglutination is abnormal while ADP, collagen, and epinephrine aggregation are normal. To distinguish Bernard-Soulier Syndrome from von Willebrand Disease, you inspect the peripheral blood smear, platelet count, aPTT, and repeat Ristocetin after adding NORMAL PLASMA (source of vWF). What happens?",
          analogyHint:
            "Adding normal plasma supplies missing vWF tape (corrects vWD!) — it CANNOT replace a missing GpIb platelet handle (Bernard-Soulier fails to correct + GIANT platelets + ↓ PLT)!",
          options: [
            {
              label:
                "Smear shows GIANT PLATELETS (often RBC-sized) with thrombocytopenia (PLT = 52 ×10⁹/L), normal aPTT, and Ristocetin is NOT CORRECTED by adding normal plasma/vWF",
              nextId: "p6",
              isBestPractice: true,
              feedback:
                "Textbook Bernard-Soulier Syndrome! Missing GpIb/IX/V platelet receptor cannot bind added vWF!",
            },
            {
              label:
                "Normal platelet count (240 ×10⁹/L) and normal size, mildly prolonged aPTT (↓ Factor VIII), and Ristocetin IS CORRECTED by adding normal plasma/vWF",
              nextId: "p7",
              isBestPractice: true,
              feedback:
                "Textbook von Willebrand Disease (vWD)! Added vWF restores the adhesion bridge immediately!",
            },
          ],
        },
        p6: {
          id: "p6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Bernard-Soulier Syndrome Confirmed — GpIb/IX/V Adhesion Receptor Defect",
          outcomeAction:
            "Report macrothrombocytopenia (giant platelets + low PLT count—verify manually/optically since impedance analyzers miscount giant platelets as RBCs!), normal ADP/collagen/epinephrine LTA, and abnormal Ristocetin agglutination NOT corrected by normal plasma or purified vWF. Confirm reduced/absent GpIb/IX/V (CD42b/CD42a) via flow cytometry. Remember: normal vWF levels and normal Factor VIII/aPTT further distinguish Bernard-Soulier from vWD!",
          canadaRule:
            "CAMLPR EI-1 & EI-3: Bernard-Soulier Syndrome = GpIb/IX/V deficiency → Giant platelets + thrombocytopenia + abnormal Ristocetin NOT corrected by normal plasma/vWF!",
        },
        p7: {
          id: "p7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "von Willebrand Disease (vWD) Confirmed — vWF Adhesion Bridge & Factor VIII Carrier Defect",
          outcomeAction:
            "Report abnormal Ristocetin agglutination CORRECTED by normal plasma/vWF, normal platelet count/morphology (classic Type 1), and mildly prolonged aPTT reflecting secondary loss of Factor VIII stability (vWF protects Factor VIII from proteolysis). Reflex to the full Canadian vWD workup panel: vWF Antigen (vWF:Ag), vWF Activity (vWF:GPIbM / vWF:RCo), Factor VIII:C activity, and vWF multimer analysis (subtypes expanded in HM-8; remember Blood Group O individuals naturally have ~25% lower baseline vWF!).",
          canadaRule:
            "CAMLPR EI-3 & PT-5: Classic vWD is the most common inherited bleeding disorder—combining primary mucocutaneous adhesion failure (↑ PFA, ↓ Ristocetin corrected by vWF) with secondary ↓ Factor VIII (↑ aPTT)!",
        },
        p3: {
          id: "p3",
          prompt:
            "Anticoagulant Monitoring & Fibrinolysis Bench: Which clinical scenario requires your exact 2026 Canadian calculation or test selection?",
          analogyHint:
            "Warfarin = INR exponent ISI | UFH = 2026 Canadian Chromogenic Anti-Xa + 1-hour spin (PF4!) | Fibrinolysis = D-dimer µg/L FEU from XIII–cross-linked fibrin!",
          options: [
            {
              label:
                "Outpatient on Warfarin for atrial fibrillation: Patient PT = 27.6 s, lab MNPT = 12.0 s, thromboplastin ISI = 1.10",
              nextId: "p8",
              isBestPractice: true,
              feedback:
                "Compute INR = (Patient PT / MNPT)^ISI to standardize thromboplastin sensitivity cleanly!",
            },
            {
              label:
                "Hospitalized ICU patient on IV Unfractionated Heparin (UFH) with severe sepsis inflammation (very high acute-phase Factor VIII) causing erratic, falsely short aPTT",
              nextId: "p9",
              isBestPractice: true,
              feedback:
                "2026 Canadian standard of care! Chromogenic Anti-Xa eliminates acute-phase Factor VIII and lupus anticoagulant interference!",
            },
            {
              label:
                "Low-risk ED patient evaluated for suspected acute DVT/PE (and verifying why D-dimer reflects Factor XIII–cross-linked fibrinolysis)",
              nextId: "p10",
              isBestPractice: true,
              feedback:
                "Quantitative Canadian SI D-dimer (µg/L FEU) delivers high negative predictive value for VTE exclusion!",
            },
          ],
        },
        p8: {
          id: "p8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Warfarin INR Verified — INR = (27.6 / 12.0)^1.10 = 2.50 (Therapeutic 2.0–3.0)",
          outcomeAction:
            "Calculate INR = (Patient PT / MNPT)^ISI = (27.6 / 12.0)^1.10 = (2.30)^1.10 = 2.50, squarely within the standard therapeutic range of 2.0–3.0 for atrial fibrillation or DVT/PE (higher target 2.5–3.5 for mechanical mitral valves). Remember Warfarin inhibits hepatic Vitamin K epoxide reductase, preventing γ-carboxylation of Factors II, VII, IX, X plus natural inhibitors Protein C & Protein S (requiring heparin bridging during initiation due to Protein C's short ~6–8 h half-life). Verify MNPT and ISI whenever changing thromboplastin reagent lots!",
          canadaRule:
            "CAMLPR PT-7 & EI-3: INR = (Patient PT / MNPT)^ISI standardizes Warfarin monitoring across laboratories regardless of thromboplastin reagent sensitivity!",
        },
        p9: {
          id: "p9",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "2026 Canadian UFH Monitoring — Switch to Chromogenic Anti-Xa (0.3–0.7 IU/mL) & Spin Within 1 Hour",
          outcomeAction:
            "Monitor IV Unfractionated Heparin using a heparin-calibrated Chromogenic Anti-Xa assay (therapeutic target 0.3–0.7 IU/mL). Unlike aPTT, Anti-Xa is completely unaffected by elevated acute-phase Factor VIII/fibrinogen (which causes pseudo-heparin resistance on aPTT!), baseline Lupus Anticoagulant, Factor XII deficiency, or aPTT reagent lot variability. CRITICAL PRE-ANALYTICAL RULE: Centrifuge UFH citrate tubes and separate PPP within 1 HOUR of collection so activated platelets do not release Platelet Factor 4 (PF4), which neutralizes heparin and falsely lowers Anti-Xa/aPTT! Reverse major UFH hemorrhage with Protamine Sulfate.",
          canadaRule:
            "2026 Canada Update (PT-5, SC-8): Canadian hospital networks increasingly standardize UFH monitoring on Chromogenic Anti-Xa (0.3–0.7 IU/mL) with mandatory ≤1-hour centrifugation to prevent PF4 heparin neutralization!",
        },
        p10: {
          id: "p10",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Fibrinolysis & Canadian SI Quantitative D-Dimer (µg/L FEU) — High NPV for Low-Risk VTE",
          outcomeAction:
            "D-dimer forms ONLY when Plasmin (activated from Plasminogen by endothelial tPA) cleaves Factor XIII–CROSS-LINKED fibrin clots (plasmin digestion of raw fibrinogen generates FDPs X/Y/D/E, NEVER D-dimer!). In a low clinical-probability (Wells score) ED patient, a negative quantitative D-dimer (< 500 µg/L FEU, or below age-adjusted Age × 10 µg/L FEU for patients >50 yr) safely rules out acute DVT/PE due to its very high Negative Predictive Value (NPV). Positive D-dimer is nonspecific (elevated in surgery, trauma, pregnancy, malignancy, infection, DIC) and requires imaging confirmation!",
          canadaRule:
            "2026 Canadian SI Standard (EI-3, EI-5): Report quantitative D-dimer in Canadian SI µg/L FEU; recognize its high NPV in low-risk VTE exclusion and its mechanistic dependence on Factor XIII cross-linking!",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Primary Hemostasis & Qualitative Platelet Matrix (2026 PFA)",
      rule: "Adhesion = vWF ↔ GpIb/IX/V | Aggregation = Fibrinogen ↔ GpIIb/IIIa | Aspirin irreversibly blocks COX-1 (TXA2) for 7–10 days!",
      siValue:
        "Adult PLT: 150–400 ×10⁹/L | Bernard-Soulier: ↓ PLT, GIANT PLTs, ↓ Ristocetin (NO plasma correction) | Glanzmann: Normal PLT, flat ADP/Col/Epi, NORMAL Ristocetin | vWD: Normal PLT, ↓ Ristocetin (CORRECTED by plasma), ↑ aPTT",
      examTrap:
        "2026 Canada Update: PFA-100/200 replaces obsolete manual Bleeding Time! Aspirin prolongs Col/Epi ONLY (Col/ADP normal); PLT < 100 ×10⁹/L or Hct < 0.30 L/L falsely prolongs PFA closure times!",
      is2026Update: true,
    },
    {
      category: "Two Highways Merging at Factor X (PT vs. aPTT Localization)",
      rule: "Intrinsic (aPTT: XII, XI, IX, VIII) + Extrinsic (PT/INR: TF + VII) merge at Common Highway (X, V, II, I)!",
      siValue:
        "Isolated ↑ PT = Factor VII (shortest ~4–6 h t½!) | Isolated ↑ aPTT = XII (ZERO bleeding!), XI, IX, VIII, or vWD | Both ↑ PT & ↑ aPTT = X, V, II, I, Vit K def, Warfarin, Liver, DIC",
      examTrap:
        "FACTOR XII ZERO-BLEEDING PARADOX: Missing Contact Factors (XII, PK, HMWK) skyrockets in vitro aPTT (>70 s) with ZERO clinical bleeding because in vivo hemostasis starts via TF + VIIa!",
    },
    {
      category: "Fibrinogen (I), Thrombin Time, Reptilase Time & Factor XIII",
      rule: "Factor I (Fibrinogen) bridges BOTH primary platelet aggregation AND secondary fibrin clotting; Factor XIII covalently welds fibrin D-domains!",
      siValue:
        "Clauss Fibrinogen: 2.0–4.0 g/L | TT ↑ + Reptilase NORMAL = Heparin! | TT ↑ + Reptilase ↑ = Hypo-/Dysfibrinogenemia (<1.0 g/L) or FDPs | Factor XIII def: NORMAL PT, aPTT, TT & PLT!",
      examTrap:
        "FACTOR XIII BLIND SPOT: Routine PT/aPTT/TT stop BEFORE cross-linking → all stay NORMAL despite delayed umbilical/surgical bleeding! Classic 5M urea clot dissolves (<24 h); 2026 labs confirm via quantitative Factor XIII activity!",
    },
    {
      category: "Fibrinolysis Cleanup Crew & Canadian SI D-Dimer (µg/L FEU)",
      rule: "Endothelial tPA converts Plasminogen → Plasmin; ONLY cleavage of Factor XIII–CROSS-LINKED fibrin produces D-dimer!",
      siValue:
        "Quantitative D-dimer: < 500 µg/L FEU (2026 age-adjusted cutoff >50 yr: Age × 10 µg/L FEU) | Regulators: PAI-1 (blocks tPA), α₂-antiplasmin (blocks Plasmin), TAFI",
      examTrap:
        "High Negative Predictive Value (NPV) rules out acute DVT/PE in low-risk ED patients, whereas low specificity means positive D-dimer alone NEVER diagnoses VTE (elevated in surgery, pregnancy, sepsis, cancer, DIC)!",
    },
    {
      category: "Natural Anticoagulant Brakes & Factor V Leiden",
      rule: "Three endothelial brakes confine clots to injury sites: TFPI, Antithrombin (AT), and the Protein C + Protein S pathway!",
      siValue:
        "TFPI: blocks VIIa/TF & Xa | Antithrombin: blocks IIa & Xa (1,000× faster with Heparin!) | Protein C + cofactor Protein S (Vit K–dependent): inactivate Va & VIIIa!",
      examTrap:
        "FACTOR V LEIDEN (Arg506Gln): Most common inherited thrombophilia! Mutated Factor Va resists cleavage by Activated Protein C (APC resistance) → recurrent venous thrombosis!",
    },
    {
      category: "Warfarin, Vitamin K γ-Carboxylation & Exact INR Math",
      rule: "Warfarin blocks hepatic Vitamin K epoxide reductase → stops Ca²⁺-binding γ-carboxylation of Factors II, VII, IX, X + Protein C & S!",
      siValue:
        "INR = (Patient PT / MNPT)^ISI | Therapeutic INR: 2.0–3.0 (AFib, DVT, PE) · 2.5–3.5 (mechanical mitral valves) | Factor VII (~6 h) & Protein C (~6–8 h) fall first!",
      examTrap:
        "ISI IS AN EXPONENT — NEVER MULTIPLY! Also: starting Warfarin without heparin bridging causes transient hypercoagulability/skin necrosis because Protein C drops days before Factor II (t½ ~60 h)!",
    },
    {
      category: "2026 Canadian UFH vs. LMWH Monitoring & 1-Hour PF4 Rule",
      rule: "UFH boosts AT against IIa & Xa (reversed by Protamine Sulfate); LMWH selectively boosts AT against Xa (normal aPTT)!",
      siValue:
        "2026 Canadian UFH Chromogenic Anti-Xa Target: 0.3–0.7 IU/mL | Spin UFH blue tubes ≤ 1 hour! | LMWH Anti-Xa (4 h post-dose only in renal failure/pregnancy/extreme weight)",
      examTrap:
        "2026 Canada Update: Chromogenic Anti-Xa replaces aPTT for UFH to bypass reagent variability, Lupus Anticoagulant, and elevated acute-phase Factor VIII resistance! Delayed spin >1 h lets platelets leak PF4 → falsely LOW Anti-Xa/aPTT!",
      is2026Update: true,
    },
    {
      category: "Pre-Analytical Light-Blue 3.2% Citrate Tube & Polycythemia Math",
      rule: "Exact 9:1 blood-to-3.2% (0.109 mol/L) sodium citrate ratio; verify fill ≥90%, Hct ≤ 0.55 L/L, room temp, PPP < 10 ×10⁹/L PLT!",
      siValue:
        "Polycythemia (Hct > 0.55 L/L) Citrate Formula: C = (1.85 × 10⁻³)(100 − Hct%)(V) | RT Stability (18–24°C): PT 24 h · Routine aPTT 4 h · UFH spin ≤ 1 h",
      examTrap:
        "FOUR INSTANT REJECTIONS/TRAPS: (1) Short draw (<90%) → excess citrate chelates Ca²⁺ → falsely ↑ PT/aPTT (REJECT!). (2) Butterfly needs discard tube first! (3) NEVER refrigerate → cold activates Factor VII (↓ PT) & precipitates vWF/VIII! (4) Gross lipemia/icterus → mechanical clot detection!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "hm7-q01",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "A 14-year-old presents with lifelong mucocutaneous bruising and epistaxis. CBC shows Hb = 134 g/L, WBC = 6.8 ×10⁹/L, and PLT = 58 ×10⁹/L (confirmed with GIANT platelets approaching RBC size on peripheral smear). PT (11.8 s) and aPTT (31 s) are normal. Light Transmission Aggregometry shows NORMAL aggregation to ADP, collagen, and epinephrine, but ABSENT agglutination to Ristocetin that is NOT corrected by adding normal plasma. Which primary hemostasis defect is confirmed?",
      options: [
        "Glanzmann thrombasthenia (platelet GpIIb/IIIa deficiency)",
        "Classic Type 1 von Willebrand disease (plasma vWF deficiency)",
        "Bernard-Soulier syndrome (platelet GpIb/IX/V adhesion receptor deficiency)",
        "Delta-storage pool disease (platelet dense granule deficiency)",
      ],
      correctIndex: 2,
      analogyRationale:
        "Lock in the Emergency Sandbag Wall adhesion bridge! Subendothelial collagen binds vWF, which grips the platelet GpIb/IX/V handle. Missing GpIb/IX/V defines autosomal recessive Bernard-Soulier Syndrome: macrothrombocytopenia (GIANT platelets + low PLT count), normal ADP/collagen/epinephrine LTA, and abnormal Ristocetin agglutination that is NOT corrected by adding normal plasma/vWF (because extra vWF tape cannot bind a missing platelet handle!).",
      distractorNotes: [
        "Glanzmann thrombasthenia (GpIIb/IIIa deficiency) presents with a NORMAL platelet count/size, ABSENT aggregation to ADP/collagen/epinephrine, and NORMAL Ristocetin agglutination—the exact inverse LTA pattern.",
        "Classic Type 1 von Willebrand disease typically has a normal platelet count and normal morphology, often prolongs aPTT (↓ Factor VIII), and its abnormal Ristocetin IS corrected by adding normal plasma/vWF.",
        "Delta-storage pool disease lacks dense granules (ADP, Ca²⁺, serotonin), abolishing the secondary wave of aggregation to ADP and epinephrine while leaving Ristocetin agglutination intact.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); Elsevier MLS Review Ch. 4 (Table 4-7 Qualitative Platelet Disorders); Harr MLS Review (Hemostasis 2.2 Q6).",
    },
    {
      id: "hm7-q02",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "applied",
      stem: "A 9-year-old with recurrent severe gingival bleeding and ecchymoses has a NORMAL platelet count (265 ×10⁹/L), normal platelet size on smear, normal PT (12.0 s), and normal aPTT (29 s). Light Transmission Aggregometry reveals ABSENT aggregation to ADP, collagen, and epinephrine, yet completely NORMAL agglutination in response to Ristocetin. Which molecular receptor and bridging ligand are impaired?",
      options: [
        "Platelet GpIIb/IIIa receptor deficiency impairing Fibrinogen-mediated platelet-to-platelet aggregation (Glanzmann thrombasthenia)",
        "Platelet GpIb/IX/V receptor deficiency impairing vWF-mediated adhesion to collagen (Bernard-Soulier syndrome)",
        "Endothelial ADAMTS13 protease deficiency preventing cleavage of ultra-large vWF multimers (TTP)",
        "Platelet cyclooxygenase-1 acetylation blocking thromboxane A2 synthesis (aspirin effect)",
      ],
      correctIndex: 0,
      analogyRationale:
        "Glanzmann Thrombasthenia is the classic disorder of Platelet Aggregation! Deficiency of platelet surface GpIIb/IIIa prevents Fibrinogen from bridging activated platelets together—causing a completely flat LTA response to ADP, collagen, and epinephrine despite a NORMAL platelet count and normal morphology, while Ristocetin agglutination stays NORMAL because the GpIb/IX/V adhesion receptor and plasma vWF remain fully intact!",
      distractorNotes: [
        "Bernard-Soulier syndrome (GpIb/IX/V deficiency) causes giant platelets, thrombocytopenia, normal ADP/collagen/epinephrine LTA, and ABNORMAL Ristocetin.",
        "ADAMTS13 deficiency causes Thrombotic Thrombocytopenic Purpura (TTP) with severe consumptive thrombocytopenia and schistocytic microangiopathic hemolytic anemia—not a normal PLT count of 265 ×10⁹/L.",
        "Aspirin irreversibly inhibits COX-1 (blocking the secondary wave of ADP/epinephrine and impairing arachidonic acid aggregation), but leaves primary ADP wave and high-dose collagen responses partially preserved—unlike Glanzmann's total failure across all physiological agonists.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); Elsevier MLS Review Ch. 4 (Q28–Q29 Glanzmann Thrombasthenia); Harr MLS Review (Hemostasis 2.2 Q8).",
    },
    {
      id: "hm7-q03",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "In 2026 Canadian laboratories, PFA-100/200 replaces the obsolete manual template Bleeding Time for primary hemostasis screening; technologists must verify PLT > 100 ×10⁹/L and Hct > 0.30 L/L before interpreting prolonged closure times.",
      stem: "A 62-year-old man taking daily low-dose acetylsalicylic acid (aspirin) undergoes pre-procedural primary hemostasis screening on a modern PFA-200 analyzer (CBC: Hb = 144 g/L, Hct = 0.43 L/L, PLT = 248 ×10⁹/L). What PFA-200 cartridge pattern and platelet enzyme mechanism are expected, and what CBC finding would invalidate a PFA-200 screen?",
      options: [
        "Normal Collagen/Epinephrine and prolonged Collagen/ADP closure time via reversible inhibition of Fibrinogen; invalid only if WBC > 15 ×10⁹/L",
        "Prolonged Collagen/Epinephrine with NORMAL Collagen/ADP closure time via irreversible acetylation of platelet COX-1 (blocking TXA2); invalid/falsely prolonged if PLT < 100 ×10⁹/L or Hct < 0.30 L/L",
        "Prolonged closure time on BOTH cartridges via inhibition of vWF synthesis; invalid only if INR > 1.5",
        "Normal closure time on BOTH cartridges because aspirin inhibits Factor VII; manual forearm template Bleeding Time must be performed instead",
      ],
      correctIndex: 1,
      analogyRationale:
        "Nail the 2026 Canadian PFA-100/200 bench signature! Aspirin irreversibly acetylates platelet cyclooxygenase-1 (COX-1) for the entire 7–10 day lifespan of the platelet, halting thromboxane A2 (TXA2) generation—producing the hallmark aspirin pattern of PROLONGED Collagen/Epinephrine with NORMAL Collagen/ADP closure time (whereas vWD, Bernard-Soulier, and Glanzmann prolong BOTH cartridges!). Pre-analytically, always check CBC first: PLT < 100 ×10⁹/L or low Hct < 0.30 L/L reduces high-shear plug formation and falsely prolongs PFA closure times!",
      distractorNotes: [
        "Aspirin prolongs Collagen/Epinephrine (NOT isolated Collagen/ADP), irreversibly inhibits COX-1 (not fibrinogen), and mild leukocytosis does not invalidate PFA closure.",
        "Aspirin does not alter vWF synthesis and leaves Collagen/ADP normal; PFA-200 evaluates primary hemostasis rather than secondary Warfarin INR.",
        "Aspirin has no effect on Factor VII, and manual forearm template Bleeding Time is obsolete across 2026 Canadian laboratories due to poor precision and scarring.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-2, EI-3); Elsevier MLS Review Ch. 4 (Acquired Platelet Disorders); Harr MLS Review (2.2 Q3) & 2026 Canadian Hemostasis SOP.",
    },
    {
      id: "hm7-q04",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      stem: "An asymptomatic 46-year-old woman undergoing routine pre-operative screening before elective knee arthroscopy has a properly filled light-blue tube (Hct = 0.41 L/L) showing: PT = 11.8 s (INR 1.0), aPTT = 81.0 s (Ref: 25–35 s), Thrombin Time = 14.5 s (normal), PLT = 275 ×10⁹/L, and complete immediate correction on a 1:1 aPTT mixing study. She has previously undergone a Cesarean section and tonsillectomy with ZERO abnormal bleeding. Which factor deficiency best explains these findings?",
      options: [
        "Factor VIII deficiency (Hemophilia A)",
        "Factor VII deficiency (Extrinsic pathway defect)",
        "Factor X deficiency (Common pathway defect)",
        "Factor XII deficiency (Intrinsic contact factor — marked in vitro aPTT prolongation with ZERO in vivo bleeding)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Classic Factor XII Zero-Bleeding Paradox! Remember the Two Highways: an isolated prolonged aPTT with normal PT, normal TT, and immediate 1:1 mix correction localizes to an Intrinsic Highway factor deficiency (XII, XI, IX, or VIII). Because Contact Factors (Factor XII, Prekallikrein, HMWK) are only required for surface activation inside an in vitro aPTT cuvette—whereas in vivo hemostasis is initiated by Tissue Factor + Factor VIIa—severe Factor XII deficiency markedly prolongs the aPTT with ZERO clinical bleeding!",
      distractorNotes: [
        "Severe Factor VIII deficiency (Hemophilia A) produces marked deep-tissue and surgical bleeding (hemarthroses, hematomas) and is X-linked recessive—incompatible with major surgeries without bleeding.",
        "Factor VII deficiency produces an ISOLATED prolonged PT/INR with a NORMAL aPTT.",
        "Factor X sits in the Common Highway and prolongs BOTH PT and aPTT, accompanied by significant clinical bleeding.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); Elsevier MLS Review Ch. 4 (Intrinsic Contact Factors); Harr MLS Review (Hemostasis 2.1 Q2 & 2.3 Q9).",
    },
    {
      id: "hm7-q05",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      stem: "A 69-year-old patient with obstructive biliary cholestasis preventing fat-soluble vitamin absorption (and 36 hours after initiating oral Warfarin in a separate clinic case) exhibits an ISOLATED prolonged PT of 21.4 s (INR = 1.9) with a completely NORMAL aPTT (31.0 s) and normal Fibrinogen (3.0 g/L). Which coagulation factor dropped first to produce this pattern, and which biochemical step requires Vitamin K?",
      options: [
        "Factor VII (shortest plasma half-life ~4–6 hours; Extrinsic pathway); hepatic γ-carboxylation of glutamic acid residues for Ca²⁺ binding",
        "Factor II / Prothrombin (shortest half-life ~4 hours; Intrinsic pathway); covalent transglutaminase cross-linking",
        "Factor VIII (Vitamin K–dependent; Extrinsic pathway); hepatic glycosylation of vWF binding domains",
        "Factor XII (shortest half-life ~6 hours; Common pathway); proteolytic cleavage of fibrinopeptides A and B",
      ],
      correctIndex: 0,
      analogyRationale:
        "Lock in both gold-standard Extrinsic Highway facts! (1) Factor VII is the ONLY factor exclusive to the Extrinsic PT highway AND has the shortest circulating half-life (~4–6 hours)—making it the very first factor to fall in early Warfarin therapy, early Vitamin K deficiency (such as obstructive jaundice blocking bile-salt fat absorption!), and early liver disease. (2) Vitamin K is the mandatory cofactor for hepatic γ-carboxylation of glutamic acid (Gla) residues on Factors II, VII, IX, X (plus Protein C & S), enabling Ca²⁺-mediated binding to phospholipid membranes!",
      distractorNotes: [
        "Factor II (Prothrombin) sits in the Common pathway and has the LONGEST Vitamin K–dependent half-life (~60–72 hours), and transglutaminase cross-linking is performed by Factor XIII.",
        "Factor VIII is NOT Vitamin K–dependent (synthesized primarily by endothelial/sinusoidal cells) and belongs to the Intrinsic aPTT pathway.",
        "Factor XII is an Intrinsic contact factor (not Vitamin K–dependent or Common pathway), and thrombin cleaves fibrinopeptides A and B from fibrinogen.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); Elsevier MLS Review Ch. 4 (Q10 γ-Carboxylation & Extrinsic Pathway); Harr MLS Review (Hemostasis 2.3 Q3 & Q13).",
    },
    {
      id: "hm7-q06",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      stem: "A 42-year-old woman presents with mucosal bleeding and bruising. Coagulation results on a properly collected 9:1 citrate specimen are: PT = 22.0 s (prolonged), aPTT = 54.0 s (prolonged), Thrombin Time = 31.0 s (prolonged; Ref < 18 s), Reptilase Time = 29.0 s (prolonged), and Clauss Fibrinogen = 0.7 g/L (Canadian SI Ref: 2.0–4.0 g/L). Which diagnosis is most consistent with this complete profile?",
      options: [
        "Isolated Factor X deficiency",
        "Unfractionated Heparin line contamination",
        "Hypofibrinogenemia (Factor I deficiency — uniquely required for both fibrin clotting and platelet aggregation)",
        "Isolated Factor VIII deficiency (Hemophilia A)",
      ],
      correctIndex: 2,
      analogyRationale:
        "Trace the Common Highway straight to the bottom! Prolonged PT + prolonged aPTT + PROLONGED Thrombin Time + PROLONGED Reptilase Time + Clauss Fibrinogen = 0.7 g/L (< 1.0 g/L) confirms Hypofibrinogenemia (Factor I deficiency)! Remember two CAMLPR gems: (1) Because Reptilase Time is completely unaffected by heparin, a prolonged Reptilase Time rules out heparin contamination! (2) Factor I (Fibrinogen) is the unique coagulation protein participating in BOTH secondary fibrin clotting AND primary platelet aggregation (bridging GpIIb/IIIa)!",
      distractorNotes: [
        "Factor X deficiency prolongs PT and aPTT, but Thrombin Time, Reptilase Time, and Clauss Fibrinogen remain completely NORMAL because exogenous thrombin bypasses Factor X.",
        "Unfractionated Heparin contamination markedly prolongs aPTT and Thrombin Time, yet leaves the heparin-insensitive Reptilase Time and Clauss Fibrinogen completely NORMAL!",
        "Factor VIII deficiency causes an isolated prolonged aPTT with normal PT, normal TT, normal Reptilase Time, and normal Fibrinogen.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-3, PT-5); Harr MLS Review (Hemostasis 2.1 Q18 & 2.3 Q11); Polansky Quick Review Cards (Canadian SI Fibrinogen 2.0–4.0 g/L).",
    },
    {
      id: "hm7-q07",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Because the qualitative 5M urea clot solubility screen only detects severe Factor XIII deficiency (<1–2%), 2026 Canadian specialty coagulation labs confirm with quantitative chromogenic/ammonia-release Factor XIII activity assays.",
      stem: "A newborn develops persistent delayed bleeding from the umbilical stump 5 days after birth (and later suffers delayed post-operative hematoma formation despite normal initial hemostasis). Comprehensive screening reveals: PLT = 290 ×10⁹/L, PT = 12.1 s (normal), aPTT = 30.5 s (normal), Thrombin Time = 14.8 s (normal), Clauss Fibrinogen = 2.9 g/L (normal), and normal PFA-200. Which factor is deficient, and what classic screen plus 2026 Canadian confirmatory test identify it?",
      options: [
        "Factor XI deficiency; confirm via kaolin clotting time and Reptilase Time",
        "Factor XIII (fibrin-stabilizing transglutaminase) deficiency; classic 5M urea clot solubility test dissolves the clot within 24 h, confirmed in 2026 by quantitative Factor XIII activity assay",
        "Factor V deficiency; confirm via Dilute Russell Viper Venom Time (dRVVT)",
        "Factor IX deficiency; confirm via Ristocetin Cofactor assay",
      ],
      correctIndex: 1,
      analogyRationale:
        "The #1 coagulation blind-spot exam question! Factor XIII (transglutaminase) covalently cross-links fibrin D-domains AFTER thrombin has already formed a visible fibrin polymer—meaning routine PT, aPTT, Thrombin Time, Fibrinogen, and platelet studies are ALL 100% NORMAL despite severe delayed bleeding (classic umbilical stump bleeding)! Historically screened by the 5M urea clot solubility test (non-cross-linked clot dissolves within 24 hours), 2026 Canadian laboratories confirm suspected deficiency with quantitative chromogenic/ammonia-release Factor XIII activity assays!",
      distractorNotes: [
        "Factor XI deficiency prolongs the aPTT (Intrinsic pathway) and does not dissolve clots in 5M urea.",
        "Factor V deficiency prolongs BOTH PT and aPTT (Common pathway), and dRVVT screens for Lupus Anticoagulant.",
        "Factor IX deficiency (Hemophilia B) causes an isolated prolonged aPTT, and Ristocetin Cofactor measures von Willebrand factor activity.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-1, EI-3); Elsevier MLS Review Ch. 4 (Factor XIII Cross-Linking); 2026 Canadian Hemostasis Testing Standards.",
    },
    {
      id: "hm7-q08",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      difficulty: "applied",
      stem: "A 44-year-old woman with a low clinical probability (Wells score) for deep vein thrombosis undergoes quantitative Canadian SI D-dimer testing in the Emergency Department, returning 210 µg/L FEU (negative cutoff < 500 µg/L FEU). Which molecular substrate MUST be cleaved by Plasmin to generate D-dimer, and what is the primary clinical strength of this negative result?",
      options: [
        "Circulating soluble fibrinogen cleaved by thrombin; high positive predictive value confirming acute venous thrombosis",
        "Uncrosslinked fibrin monomers cleaved by Factor Xa; high specificity diagnosing Disseminated Intravascular Coagulation",
        "Subendothelial collagen cleaved by ADAMTS13; rules out inherited thrombophilia permanently",
        "Factor XIII–cross-linked fibrin cleaved by Plasmin; high Negative Predictive Value (NPV) safely excluding acute VTE in low-risk patients",
      ],
      correctIndex: 3,
      analogyRationale:
        "Lock in the Fibrinolysis Cleanup Crew! Endothelial tPA activates Plasminogen → Plasmin. While Plasmin chopping up raw fibrinogen or uncrosslinked fibrin creates fibrin(ogen) degradation products (fragments X, Y, D, E), ONLY Plasmin digesting a Factor XIII–CROSS-LINKED fibrin clot releases covalently joined D-D fragments (D-dimer)! In low-risk ED patients, a negative quantitative D-dimer (< 500 µg/L FEU, or < Age × 10 µg/L FEU for patients >50 yr) carries a very high Negative Predictive Value (NPV) to exclude acute DVT/PE!",
      distractorNotes: [
        "Thrombin cleaves fibrinopeptides A & B from fibrinogen (forming fibrin monomers, not D-dimer), and D-dimer has LOW specificity/PPV because surgery, pregnancy, infection, and cancer all elevate it.",
        "Uncrosslinked fibrin lacks covalent D–D cross-links and cannot yield D-dimer, and Factor Xa activates prothrombin rather than lysing fibrin.",
        "ADAMTS13 cleaves ultra-large von Willebrand factor multimers (not collagen) and is unrelated to D-dimer VTE exclusion.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-5); Elsevier MLS Review Ch. 4 (Fibrinolysis & D-Dimers); Harr MLS Review (Hemostasis 2.1 Q17) & 2026 Canadian SI µg/L FEU Cutoffs.",
    },
    {
      id: "hm7-q09",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      stem: "A 31-year-old man presents with an unprovoked proximal deep vein thrombosis and a strong family history of venous thromboembolism. Thrombophilia workup reveals Activated Protein C (APC) resistance caused by the Factor V Leiden (Arg506Gln) mutation. In normal physiological hemostasis, which activated coagulation cofactors are proteolytically inactivated by the Activated Protein C + Protein S complex?",
      options: [
        "Activated Factor V (Va) and Activated Factor VIII (VIIIa)",
        "Activated Factor II (Thrombin) and Activated Factor X (Xa)",
        "Activated Factor VII (VIIa) and Tissue Factor (Factor III)",
        "Factor XII (Hageman factor) and Factor XIII (fibrin-stabilizing factor)",
      ],
      correctIndex: 0,
      analogyRationale:
        "Know your three Natural Anticoagulant Brakes cold! (1) Protein C + its Vitamin K–dependent cofactor Protein S (triggered by Thrombin–Thrombomodulin on intact endothelium) proteolytically cleave and INACTIVATE cofactors Factor Va and Factor VIIIa—so Factor V Leiden's Arg506Gln mutation resists APC cleavage and drives hypercoagulability! (2) Antithrombin inhibits serine proteases IIa (Thrombin) and Xa. (3) TFPI inhibits VIIa/TF and Xa!",
      distractorNotes: [
        "Thrombin (IIa) and Factor Xa are the primary serine protease targets of Antithrombin (boosted ~1,000-fold by Heparin)—not Protein C/S.",
        "The VIIa/Tissue Factor complex (along with Xa) is directly inhibited by Tissue Factor Pathway Inhibitor (TFPI).",
        "Factor XII (contact activator) and Factor XIII (transglutaminase) are not the cofactor targets inactivated by Activated Protein C + Protein S.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); Elsevier MLS Review Ch. 4 (Natural Anticoagulants); Harr MLS Review (Inhibitors & Thrombophilia).",
    },
    {
      id: "hm7-q10",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "applied",
      stem: "An outpatient receiving Warfarin for atrial fibrillation (target INR 2.0–3.0) has a properly collected 9:1 citrate specimen analyzed using a thromboplastin reagent with an International Sensitivity Index (ISI) of 1.50 and laboratory Mean Normal PT (MNPT) of 12.0 s. The patient's PT measures 36.0 s. What is the calculated INR, and what clinical action is required?",
      options: [
        "INR = 4.5 (calculated by multiplying PT ratio × ISI); routine non-urgent outpatient follow-up",
        "INR = 2.0 (calculated by dividing PT ratio ÷ ISI); squarely within therapeutic target 2.0–3.0",
        "INR = 5.2 [calculated via (36.0 / 12.0)^1.50 = 3.0^1.50]; supratherapeutic critical elevation requiring immediate physician notification per SOP!",
        "INR = 0.2 [calculated via (12.0 / 36.0)^1.50]; subtherapeutic risk requiring urgent heparin loading",
      ],
      correctIndex: 2,
      analogyRationale:
        "Master the exact Warfarin INR equation! INR = (Patient PT / MNPT)^ISI = (36.0 / 12.0)^1.50 = (3.0)^1.50 = 3.0 × √3.0 = 5.196 → 5.2! Notice why ISI is ALWAYS an EXPONENT (never a simple multiplier—multiplying 3.0 × 1.50 gives a dangerously underestimated 4.5!). An INR of 5.2 far exceeds the 2.0–3.0 therapeutic window (crossing typical Canadian critical INR thresholds ≥ 5.0), signaling high hemorrhage risk and requiring immediate critical-value notification per SOP!",
      distractorNotes: [
        "Multiplying the PT ratio by ISI (3.0 × 1.50 = 4.5) is the classic math error—ISI is an exponent, and INR 5.2 represents a critical bleeding risk, not routine follow-up.",
        "Dividing PT ratio by ISI (3.0 / 1.50 = 2.0) completely misapplies the WHO INR formula and would dangerously mask a critical Warfarin overdose as therapeutic!",
        "Inverting the ratio as (MNPT / Patient PT)^ISI yields 0.19 (0.2), flipping a severely prolonged PT into a bogus subtherapeutic result.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-7, EI-3); Harr MLS Review (Hemostasis 2.1 INR Standardization) & 2026 Canadian Critical Coagulation Reporting Standards.",
    },
    {
      id: "hm7-q11",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "Major 2026 Canadian hospital laboratories have transitioned IV Unfractionated Heparin (UFH) monitoring from aPTT to calibrated Chromogenic Anti-Xa (0.3–0.7 IU/mL) and mandate centrifugation within 1 hour to prevent platelet PF4 heparin neutralization.",
      stem: "An ICU patient with severe bacterial sepsis (causing markedly elevated acute-phase Factor VIII and Fibrinogen) is receiving escalating doses of IV Unfractionated Heparin (UFH), yet their aPTT remains stubbornly short ('pseudo-heparin resistance'). Which 2026 Canadian monitoring assay eliminates elevated Factor VIII and lupus anticoagulant interference, and why MUST UFH light-blue tubes be centrifuged within 1 hour of collection?",
      options: [
        "PT / INR (target 2.0–3.0); spinning within 1 hour prevents cold activation of Factor VII",
        "Chromogenic Anti-Xa assay (UFH target 0.3–0.7 IU/mL); spinning within 1 hour prevents platelets from releasing Platelet Factor 4 (PF4), which neutralizes heparin and falsely lowers Anti-Xa/aPTT",
        "Manual whole-blood clotting time (Lee-White); spinning within 1 hour prevents fibrinogen from polymerizing into D-dimer",
        "PFA-200 Collagen/ADP closure time; spinning within 1 hour prevents Antithrombin from binding vWF",
      ],
      correctIndex: 1,
      analogyRationale:
        "Huge 2026 Canadian hospital bench update! Elevated acute-phase Factor VIII, baseline Lupus Anticoagulant, Factor XII deficiency, and reagent sensitivity all distort aPTT during IV UFH therapy. Switching to heparin-calibrated Chromogenic Anti-Xa (therapeutic target 0.3–0.7 IU/mL) directly measures heparin–Antithrombin inhibition of Factor Xa cleanly! Pre-analytically, UFH citrate tubes MUST be spun and separated to PPP within 1 HOUR of draw—otherwise platelets leak Platelet Factor 4 (PF4), which neutralizes heparin in vitro and falsely underestimates the heparin level!",
      distractorNotes: [
        "PT/INR monitors Warfarin (not UFH), and cold Factor VII activation is prevented by keeping tubes at room temperature—not by the 1-hour UFH spin rule.",
        "Manual Lee-White clotting time is long obsolete, and fibrinogen does not spontaneously polymerize into D-dimer in citrated tubes.",
        "PFA-200 screens primary platelet function (not UFH anticoagulation), and Antithrombin does not bind vWF.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, SC-8, EI-2); CLSI H21 UFH 1-Hour Centrifugation Standard; 2026 Canadian Chromogenic Anti-Xa UFH Transition Guidelines.",
    },
    {
      id: "hm7-q12",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      difficulty: "applied",
      stem: "A standard 4.5 mL light-blue 3.2% sodium citrate tube filled with only 3.0 mL of blood arrives in the laboratory for pre-operative PT/INR and aPTT testing from a patient scheduled for tonsillectomy the next morning. What is the mandatory technologist action, and how does this short draw alter the clotting times?",
      options: [
        "Run both PT and aPTT in duplicate and report the mean values; short draws cause minimal bias",
        "Report the PT only (since extrinsic Factor VII is unaffected by citrate excess) and cancel the aPTT",
        "Add 0.15 mL of sterile normal saline to bring the tube to the 4.5 mL mark before spinning",
        "Reject the specimen and request a fresh properly filled 9:1 sample; excess unbound citrate chelates reagent Ca²⁺ during testing, causing falsely PROLONGED PT and aPTT",
      ],
      correctIndex: 3,
      analogyRationale:
        "Directly grounded in Harr MLS Review Q19 and CAMLPR SC-4! Light-blue 3.2% (0.109 mol/L) sodium citrate tubes require an EXACT 9:1 blood-to-anticoagulant ratio (≥90% nominal fill volume). A 3.0 mL draw in a 4.5 mL tube leaves excess unbound citrate in the plasma, which binds the reagent CaCl₂ added during PT and aPTT recalcification—causing falsely PROLONGED PT and aPTT results! Always reject and recollect immediately!",
      distractorNotes: [
        "Running an invalid short-draw specimen in duplicate merely reproduces the same pre-analytical bias twice and risks canceling surgery unnecessarily.",
        "Excess citrate chelates Ca²⁺ in BOTH PT and aPTT reactions—neither test is valid on a 3.0/4.5 mL short draw.",
        "Adding saline dilutes clotting factors further while leaving the total excess sodium citrate unchanged—strictly prohibited!",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (SC-4, SC-8, EI-2); Harr MLS Review (Hemostasis 2.1 Q19 Short-Draw Citrate Rejection); CLSI H21 Coagulation Specimen Integrity.",
    },
    {
      id: "hm7-q13",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian SI laboratories trigger CLSI H21 adjusted-citrate collection whenever Hematocrit exceeds 0.55 L/L using C = (1.85 × 10⁻³)(100 − Hct%)(V).",
      stem: "A patient with Polycythemia Vera has a properly filled standard 4.5 mL light-blue tube (containing 0.50 mL of 3.2% sodium citrate) yielding unexpectedly prolonged PT (18.9 s) and aPTT (49.0 s) despite taking no anticoagulants. Today's paired CBC shows Hb = 212 g/L and Hct = 0.65 L/L (65%). Applying the CLSI H21 formula C = (1.85 × 10⁻³)(100 − Hct%)(V), what is the correct technologist action and adjusted citrate volume for a 4.5 mL draw?",
      options: [
        "Reject the standard tube and recollect in a custom adjusted-citrate tube containing 0.29 mL of 3.2% sodium citrate (since Hct > 0.55 L/L leaves excess citrate relative to reduced plasma volume)",
        "Report the prolonged PT and aPTT immediately as probable DIC because the tube reached the 4.5 mL fill line",
        "Recollect using an increased citrate volume of 0.85 mL because high red cell mass requires extra anticoagulant to prevent clotting",
        "Centrifuge the original tube a second time at 4°C for 30 minutes to restore normal Ca²⁺ balance",
      ],
      correctIndex: 0,
      analogyRationale:
        "Master the Polycythemia Adjusted-Citrate Math! Whenever Canadian SI Hematocrit exceeds 0.55 L/L (55%), crowded RBCs leave far less liquid plasma per 4.5 mL draw—meaning the standard 0.50 mL of citrate is excessive, chelating reagent Ca²⁺ and falsely prolonging PT and aPTT! Plug Hct% = 65 and V = 4.5 mL into CLSI H21: C = (0.00185)(100 − 65)(4.5) = 0.00185 × 35 × 4.5 = 0.291 mL → 0.29 mL of 3.2% sodium citrate! Reject, remove excess citrate to leave 0.29 mL, and recollect!",
      distractorNotes: [
        "Reporting falsely prolonged clotting times from an unadjusted Hct 0.65 L/L tube misdiagnoses a healthy hemostatic system as DIC or factor deficiency.",
        "Polycythemia requires LESS sodium citrate (0.29 mL, NOT 0.85 mL) because liquid plasma volume is decreased; adding extra citrate would prolong PT/aPTT even further!",
        "Re-spinning at 4°C cannot remove excess dissolved citrate—and chilling triggers cold Factor VII activation and vWF/VIII loss!",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (SC-4, EI-2, PT-7); CLSI H21 Polycythemia Citrate Adjustment Formula (SI Hct > 0.55 L/L).",
    },
    {
      id: "hm7-q14",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "SC",
      dacumCode: "SC-8",
      difficulty: "applied",
      stem: "A phlebotomist uses a winged butterfly collection set to collect ONLY a single light-blue 3.2% sodium citrate tube for PT/INR and aPTT, then places the whole-blood tube into a 4°C refrigerator for 2 hours prior to transport. Identify BOTH pre-analytical errors and their exact analytical consequences.",
      options: [
        "Butterfly tubing requires an EDTA tube drawn first to prime the needle; refrigeration falsely prolongs PT by destroying Factor II",
        "Winged sets cannot be used for coagulation testing under any circumstance; refrigeration increases platelet count above 10 ×10⁹/L",
        "Omitting a preliminary discard tube leaves tubing dead-space air that underfills the blue tube (violating 9:1 → falsely prolonged PT/aPTT); refrigerating whole blood causes COLD ACTIVATION of Factor VII (falsely SHORTENING PT) and loss of vWF/Factor VIII!",
        "Butterfly tubing causes mandatory microclots; refrigeration is the preferred CLSI storage temperature for all whole-blood coagulation tubes",
      ],
      correctIndex: 2,
      analogyRationale:
        "Two high-yield CAMLPR SC-8 traps in one question! (1) Whenever drawing a light-blue citrate tube first through a winged butterfly set, you MUST draw a plain (no-additive) or non-test light-blue DISCARD TUBE first to purge dead-space air from the tubing so the actual test tube achieves its exact 9:1 blood-to-citrate fill! (2) NEVER refrigerate whole-blood coagulation tubes at 4°C before testing: keep at room temperature (18–24°C) because cold triggers kallikrein-mediated COLD ACTIVATION of Factor VII (falsely shortening PT!) and causes cryoprecipitation/loss of vWF and Factor VIII!",
      distractorNotes: [
        "NEVER draw a lavender EDTA tube before a light-blue citrate tube (EDTA chelates Ca²⁺ irreversibly and contaminates coagulation tests!), and refrigeration shortens PT via cold Factor VII activation.",
        "Winged butterfly sets ARE fully acceptable for coagulation draws when preceded by a discard tube, and PPP platelet count (< 10 ×10⁹/L) depends on centrifugation speed/time.",
        "CLSI H21 mandates room-temperature (18–24°C) storage for whole-blood PT/aPTT—never 4°C refrigeration!",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (SC-1, SC-4, SC-8, EI-2); CLSI H21 Butterfly Discard Tube & Room-Temperature Coagulation Stability Standards.",
    },
    {
      id: "hm7-q15",
      discipline: "hematology",
      moduleId: "hm-7",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "applied",
      stem: "During the morning run on an optical photo-detection coagulation analyzer, BOTH the normal PT quality control and consecutive patient PT results abruptly shift upward (+4.5 s above expected means), while aPTT controls remain squarely on target. Separately, a grossly lipemic citrate plasma triggers an 'optical error / no clot curve' flag. What are the correct bench QA and instrumentation actions?",
      options: [
        "Release the patient PT results with a comment noting the QC shift, and dilute the grossly lipemic plasma 1:10 with distilled water before re-running optically",
        "Hold patient PT reporting, troubleshoot the thromboplastin reagent (retest with freshly reconstituted / new lot reagent and verify QC passes before releasing results), and analyze the grossly lipemic plasma using MECHANICAL (electromechanical) clot detection!",
        "Replace the aPTT phospholipid reagent immediately, and switch the lipemic plasma into a lavender EDTA tube",
        "Re-calculate the patient INRs using an artificially lower ISI to compensate for the shifted PT control, and freeze-thaw the lipemic plasma",
      ],
      correctIndex: 1,
      analogyRationale:
        "Grounded directly in Canadian recall QA (Kanee OCR Q141) and CAMLPR PT-7! (1) When BOTH the PT control and patient PT results abruptly prolong while aPTT controls stay in range, suspect a systematic PT thromboplastin reagent issue (degradation, incorrect reconstitution, temperature, or lot error)—NEVER release patient results while QC is out! Hold reporting and retest using freshly reconstituted or a new lot of thromboplastin reagent until QC passes. (2) Optical photo-detection reads increased light scatter/turbidity as fibrin forms—gross lipemia, icterus, or hemolysis blocks light transmission, so re-analyze grossly lipemic/icteric plasmas via MECHANICAL (electromagnetic/steel-ball viscosity) clot detection!",
      distractorNotes: [
        "Releasing patient results when QC fails violates fundamental CAMLPR QA rules, and diluting plasma 1:10 with distilled water destroys clotting factor concentrations and osmolarity.",
        "The shift affects PT specifically (thromboplastin reagent)—not aPTT—and EDTA is completely invalid for routine PT/aPTT testing.",
        "Manipulating ISI to mask a failed QC run is a severe quality falsification violation, and freezing/thawing does not clear chylomicron lipemia interference.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-3, PT-7, EI-2); Kanee Oct 2020 Canadian MLT Recall OCR (Q141 PT Control/Result Shift); Rodak's Coagulation Instrumentation & QA.",
    },
  ],
  sources: [
    "CAMLPR Hematology Field-of-Practice DACUM Competency Profile (Feb 2025): SC-1, SC-3, SC-4, SC-7, SC-8, SC-9, PT-3–5, PT-7, PT-9–10, EI-1–3, EI-5–6",
    "Elsevier's Medical Laboratory Science Examination Review (Ch. 4 Hemostasis — Primary/Secondary Hemostasis, Table 4-7 Qualitative Platelet Disorders, Factor XIII & Fibrinolysis)",
    "Harr Medical Laboratory Science Review (Ch. 2 Hemostasis — Coagulation Factors, INR Standardization, Short-Draw Citrate & Platelet Aggregometry) & Polansky Quick Review Cards",
    "Kanee Oct 2020 Canadian MLT Certification Recall OCR (Coagulation QC Troubleshooting, PT Control Shifts & Mixing Triage)",
    "2026 Canadian Hemostasis & CLSI H21 Standards: Chromogenic Anti-Xa UFH Monitoring (0.3–0.7 IU/mL) & 1-Hour PF4 Spin Rule, PFA-100/200 Replacing Bleeding Time, SI Hct > 0.55 L/L Citrate Adjustment Formula, Quantitative Factor XIII & D-Dimer (µg/L FEU)",
  ],
};
