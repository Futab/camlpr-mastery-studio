import type { StudyModule } from "@/types/portal";

export const TM5_MODULE: StudyModule = {
  id: "tm-5",
  code: "TM-5",
  discipline: "transfusion",
  order: 5,
  title: "Antibody Screening, 11-Cell Panel ID, Selected Cells & Autoantibodies",
  subtitle:
    "Rule-out cross-out strategy, Rule of Three statistical confirmation, cold vs. warm autoantibody workups.",
  status: "ready",
  releasePhase: 4,
  estimatedMinutes: 90,
  dacumDomains: ["PT", "EI", "QA"],
  dacumSummary:
    "PT-3, PT-6, PT-7, PT-8 · EI-1, EI-2, EI-4 · QA-4, QA-5, QA-8 (Feb 2025 CAMLPR Transfusion DACUM)",
  audioUrl: "/audio/tm-5.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title: "The Antibody Screen & The 5-Step Panel Detective Board",
      startSec: 0,
      analogyId: "tm5-a1",
      summary:
        "Why commercial 2-cell and 3-cell Group O screening cells require homozygous dosage expression, IgG Check Cell validation, Autocontrol triage, and mandatory Canadian CSA Z902 historical LIS checks.",
    },
    {
      index: 1,
      title: "Homozygous Rule-Outs, Rule of Three & Patient Phenotyping",
      startSec: 260,
      analogyId: "tm5-a1",
      treeId: "tm5-tree-1",
      summary:
        "Crossing out strictly homozygous antigens in dosage systems (Rh C/c/E/e, Kidd, Duffy, MNS), proving p ≤ 0.05 with the Rule of Three (≥3+ and ≥3−), confirming patient Ag-negative status, and CBS genotyping after recent transfusion.",
    },
    {
      index: 2,
      title: "Selected Cells, Enzymes, Neutralization & Sulfhydryl Decoders",
      startSec: 520,
      analogyId: "tm5-a2",
      treeId: "tm5-tree-1",
      summary:
        "Separating multiple alloantibodies (Anti-E + Anti-K; Anti-c + Anti-Fyᵃ) using selected cells, Ficin/Papain shifts, soluble neutralization with mandatory saline controls, DTT/AET vs. ZZAP, and combined donor compatibility math.",
    },
    {
      index: 3,
      title: "Positive Autocontrols: Cold Autoantibodies vs. Warm Autoantibodies",
      startSec: 780,
      analogyId: "tm5-a3",
      treeId: "tm5-tree-2",
      summary:
        "Cold auto-anti-I prewarming, cold autoadsorption, and REST versus Warm AIHA elution, negative screen with positive DAT/eluate, and the 3-month transfusion gate separating warm autoadsorption from differential alloadsorption.",
    },
    {
      index: 4,
      title: "2026 Canada Update: Anti-CD38 (Daratumumab), DTT & CSA Z902 Rules",
      startSec: 1040,
      analogyId: "tm5-a3",
      treeId: "tm5-tree-2",
      summary:
        "Recognizing Daratumumab/Isatuximab panreactive IAT with negative autocontrol, resolving with 0.2M DTT-treated reagent RBCs, the mandatory K-negative RBC rule, 96-hour specimen validity, and Canadian irradiated RBC expiry.",
    },
    {
      index: 5,
      title: "5-Question CAMLPR Rapid-Fire Antibody Detective Drill",
      startSec: 1300,
      analogyId: "tm5-a1",
      treeId: "tm5-tree-2",
      summary:
        "Five high-yield oral bench scenarios testing homozygous rule-outs, Rule of Three selected cells, Ficin separation, warm autoantibody adsorption selection, and Daratumumab DTT K-negative blood safety.",
    },
  ],
  podcastTranscript: [
    // CHAPTER 0: The Antibody Screen & The 5-Step Panel Detective Board (Turns 1-10)
    {
      id: "tm5-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Transfusion Medicine Module Five! Today we step onto the Canadian blood bank bench to crack unexpected antibody screens, solve eleven-cell identification panels, separate dual antibodies with selected cells, and untangle panreactive autoantibodies and anti-C D thirty-eight interference. Grab your red pen and think like a detective!",
    },
    {
      id: "tm5-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I love this analogy already, Dr. Maya! Whenever an eleven-cell antigram lands on my bench with all those pluses and zeros, my heart races. Let us start right at the front door with the two-cell or three-cell antibody screen. Why are screening cells always Group O?",
    },
    {
      id: "tm5-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Great opening question, Sam! Screening cells are Group O so natural anti-A and anti-B do not mask unexpected non-A B O alloantibodies. Even more important for the C A M L P R exam: commercial screening cells must carry homozygous double-dose expression of key dosage-sensitive antigens!",
    },
    {
      id: "tm5-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I remember that from our Transfusion one hundred recall! Weak dosage-dependent antibodies, especially Kidd anti-J k a or Duffy anti-F y a, might give a false negative on heterozygous single-dose cells, whereas double-dose homozygous screening cells catch them cleanly!",
    },
    {
      id: "tm5-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on! Think of the antibody screen as your airport metal detector. You test patient plasma with Group O screening cells across immediate spin, thirty-seven degrees Celsius, and anti-human globulin, or A H G, using L I S S to speed antibody uptake, P E G to concentrate antibodies in solution, or gel microcolumns. In manual tube A H G, what goes into every single negative tube?",
    },
    {
      id: "tm5-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I g G-sensitized Check Cells, also called Coombs Control Cells! They must agglutinate at least one plus to prove A H G was added, stayed active, and was not neutralized by poorly washed plasma. If check cells stay zero, the test is invalid and must be repeated!",
    },
    {
      id: "tm5-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Textbook quality assurance! Now suppose Screening Cell Two reacts three plus at A H G. You pull an eleven-cell identification panel plus an autocontrol, and before touching a pipette, you check the patient's historical L I S record and clinical chart under Canadian C S A Z nine oh two standards!",
    },
    {
      id: "tm5-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Why check the historical L I S record first? Because evanescent antibodies like Kidd anti-J k a or anti-E can fade below detection over time, hiding silently while today's panel shows only a newer antibody. Under C S A Z nine oh two, we honor historical clinically significant antibodies for life!",
    },
    {
      id: "tm5-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Exactly! Pin our Five Golden Steps of the Detective Elimination Board above your bench. Step One: check the autocontrol. Step Two: check thermal phase and reaction strengths. Step Three: perform homozygous rule-outs on zero cells. Step Four: match suspects and prove the Rule of Three. Step Five: confirm patient phenotype and selected cells!",
    },
    {
      id: "tm5-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Five steps, zero panic! Let us inspect Step One right now. If the autocontrol is negative, meaning patient plasma does not react with patient red cells, we are hunting an alloantibody. If the autocontrol is positive, we immediately suspect an autoantibody or a recent transfusion within the past three months!",
    },

    // CHAPTER 1: Homozygous Rule-Outs, Rule of Three & Patient Phenotyping (Turns 11-20)
    {
      id: "tm5-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "You nailed Step One! In Step Two, inspect temperature and strength. Reactions only at immediate spin or room temperature point to cold I g M antibodies like Lewis, P one, M, or N. Reactions at thirty-seven degrees Celsius and A H G signal clinically significant warm I g G antibodies like Rh, Kell, Kidd, Duffy, or S and s!",
    },
    {
      id: "tm5-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And what if reaction strengths vary across the panel, like one plus on Cell Three and three plus on Cell Seven at A H G? That signals one of two classic stories: either a single antibody showing dosage, or two separate antibodies sharing the panel!",
    },
    {
      id: "tm5-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Now here comes Step Three, where most exam mistakes happen: the Rule-Out Cross-Out Strategy! Imagine every non-reactive zero panel cell as an airtight alibi letting you cross innocent suspects off the top header. What is the ironclad dosage rule?",
    },
    {
      id: "tm5-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Never cross out a heterozygous antigen in a dosage-sensitive system! Remember our chant: Kidds Must Eat Rh, plus Duffy! For Rh big C, little c, big E, little e, Kidd J k a and J k b, Duffy F y a and F y b, and M N S M, N, big S, and little s, cross out ONLY on homozygous double-dose cells!",
    },
    {
      id: "tm5-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Give us a concrete bench example! Suppose Panel Cell Two reacts zero at every phase and types J k a positive, J k b positive, F y a positive, F y b negative, and big K positive, little k positive. Which antigens can you safely cross off on Cell Two?",
    },
    {
      id: "tm5-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Let me walk right down the row! F y a is homozygous because F y b is negative, so I cross out F y a! Big K does not show dosage and K positive little k negative cells are rare, so standard procedure crosses out big K on a heterozygous cell. But J k a and J k b are heterozygous in a dosage system, so I NEVER cross either one out!",
    },
    {
      id: "tm5-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Perfection! Remember big D in the Rh system has no antithetical allele, so any D positive zero cell rules out anti-D. Also remember that a single non-reactive cell can never rule out a low-prevalence antigen if that cell lacks it. After crossing out across all zero cells, Step Four matches the remaining uncrossed antigens and proves statistical confidence using the famous Rule of Three!",
    },
    {
      id: "tm5-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Remind me why it is called the Rule of Three! We need at least three antigen-positive cells that react positively AND at least three antigen-negative cells that react negatively. That gives a Fisher exact probability value less than or equal to zero point zero five, meaning ninety-five percent confidence that the match is not chance!",
    },
    {
      id: "tm5-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "One divided by twenty equals zero point zero five, the exact math behind three positives and three negatives! Next comes Step Five: Patient Red Cell Phenotype Confirmation. Why must you phenotype the patient's own red cells for the antigen matching an identified alloantibody?",
    },
    {
      id: "tm5-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Because of Landsteiner's rule: a patient cannot make an alloantibody against an antigen they carry, so they MUST type antigen-negative! The big exception is transfusion within the past three months: circulating donor cells cause mixed-field serologic typing, so Canadian Blood Services Reference Labs perform molecular red cell genotyping on leukocyte D N A instead!",
    },

    // CHAPTER 2: Selected Cells, Enzymes, Neutralization & Sulfhydryl Decoders (Turns 21-30)
    {
      id: "tm5-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Brilliant Canadian update! Now let us raise the stakes to authentic C A M L P R cases: multiple antibodies on one panel! Suppose after homozygous rule-outs, both big E and big K remain uncrossed, with varying one plus to three plus A H G reactions. How do Selected Cells save the day?",
    },
    {
      id: "tm5-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Selected Cells put each suspect into its own separate interrogation room! You pull a second panel lot and hand-pick cells carrying ONLY one suspect antigen while lacking the other: E positive K negative cells to confirm anti-E independently, AND E negative K positive cells to confirm anti-K independently, until EACH antibody meets the Rule of Three and every other clinically significant antibody is cleanly excluded!",
    },
    {
      id: "tm5-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "You also use selected cells whenever an uncrossed suspect lacked enough homozygous zero cells on Panel One. Now pair Selected Cells with our Chemical Decoder Kit: proteolytic enzymes like Ficin and Papain. What happens when panel cells get treated with Ficin or Papain?",
    },
    {
      id: "tm5-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Never forget the Enzyme Barber chant! Ficin and Papain cleave sialic acid, dropping zeta potential. Duffy F y a and F y b, M N S meaning M, N, big S, and little s, plus X g a get DESTROYED! Rh, Kidd, Lewis, P one, and big I get ENHANCED, while Kell, big U, and F y three stay unchanged!",
    },
    {
      id: "tm5-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Watch enzymes split a dual-antibody panel wide open! Suppose a patient has both anti-little c and anti-F y a. On an untreated panel, seven cells react at A H G. Run a Ficin panel: cells carrying F y a alone drop to zero, while every little c positive cell jumps to four plus! Instant separation!",
    },
    {
      id: "tm5-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Pure bench magic! Now open Drawer Two of our Chemical Decoder Kit: Soluble Antigen Neutralization. When a pesky room-temperature antibody like anti-Lewis, anti-P one, or high-titer low-avidity anti-Chido or anti-Rodgers clutters the panel, how do we sponge it out safely?",
    },
    {
      id: "tm5-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Match each target to its liquid sponge! Secretor saliva neutralizes Lewis and A B H. Hydatid cyst fluid or pigeon egg white neutralizes anti-P one. Pooled human plasma neutralizes Chido and Rodgers on complement C four d. Human urine neutralizes anti-S d a. Now give me the mandatory Q A trap on EVERY neutralization!",
    },
    {
      id: "tm5-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "The Saline Dilution Control! Mix patient plasma with an equal volume of normal saline in parallel. For valid neutralization, the test tube drops to zero while the saline control STAYS POSITIVE! If the saline control ALSO drops to zero, the test is invalid because you simply diluted out a weak antibody!",
    },
    {
      id: "tm5-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Every Q A examiner smiles at that! Now Drawer Three: sulfhydryl reagents like D T T and A E T. Zero point two molar D T T on red cells breaks disulfide bonds, destroying Kell, Lutheran, L W, Dombrock, and C D thirty-eight. Meanwhile, zero point zero one molar D T T on plasma cleaves pentameric I g M so hidden I g G shines through!",
    },
    {
      id: "tm5-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And remember Z Z A P mixes D T T plus Ficin or Papain, wiping out Kell AND Duffy and M N S together! Once anti-E and anti-K are confirmed, multiply antigen-negative frequencies to estimate donor screening: E negative seventy percent times K negative ninety-one percent equals sixty-four percent compatible. Two units divided by zero point six four is three point one, so screen at least four units!",
    },

    // CHAPTER 3: Positive Autocontrols: Cold Autoantibodies vs. Warm Autoantibodies (Turns 31-40)
    {
      id: "tm5-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Flawless donor math! Now face the scenario that scares new technologists: panreactivity across all eleven cells PLUS a positive autocontrol! Picture driving through thick fog on a Canadian highway. The fogged-up windshield is the autoantibody blocking your view, and the real danger is a hidden alloantibody truck lurking behind the fog!",
    },
    {
      id: "tm5-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "I love that fogged-up windshield metaphor! We divide panreactive positive-autocontrol workups straight down the middle by temperature: Cold Autoantibodies strongest at immediate spin and room temperature versus Warm Autoantibodies at thirty-seven degrees Celsius and A H G. Let us defrost the Cold Autoantibody first!",
    },
    {
      id: "tm5-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Classic cold autoantibody is I g M anti-Big I after Mycoplasma pneumoniae infection or in Cold Hemagglutinin Disease, contrasting with cold anti-little i after Epstein-Barr virus infectious mononucleosis. With anti-Big I, all eleven adult cells react four plus at immediate spin, the autocontrol is positive, newborn cord cells are negative or weak, and the D A T is often C three d positive only! Worse, complement bound at room temperature carries over into polyspecific A H G!",
    },
    {
      id: "tm5-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "How do we clear that frost to hunt hidden warm I g G alloantibodies? Start with strict thirty-seven degree Celsius Prewarming Technique! Warm plasma and reagent cells separately at thirty-seven degrees before mixing, omit immediate spin and room temperature reads, wash with warm thirty-seven degree saline, and use monospecific anti-I g G!",
    },
    {
      id: "tm5-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Note that prewarming can slightly weaken some weak warm alloantibodies, so follow validated procedure. If a potent cold autoantibody still breaks through, run Cold Autoadsorption at four degrees Celsius with enzyme-treated autologous cells, ONLY if not transfused in three months, OR use Rabbit Erythrocyte Stroma, R E S T, to sponge up cold anti-I quickly!",
    },
    {
      id: "tm5-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Remember R E S T can also adsorb anti-B or rare weak antibodies, so interpret carefully! Now crank the thermostat to thirty-seven degrees Celsius: Warm Autoantibodies, or Warm Autoimmune Hemolytic Anemia! Every cell is three plus at A H G, the autocontrol is three plus, and the D A T is strongly I g G positive!",
    },
    {
      id: "tm5-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Lock in THREE huge C A M L P R rules on Warm Autoantibodies! Rule One: Elution! Acid glycine elution strips bound I g G off patient red cells; in Warm A I H A, the eluate reacts panreactively across the panel. Now recall Transfusion one hundred Question forty-four: why can a Warm A I H A patient have a positive D A T and panreactive eluate yet a NEGATIVE antibody screen?",
    },
    {
      id: "tm5-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Because all circulating warm autoantibody has already bound onto the patient's own red blood cells in vivo, leaving zero free unbound autoantibody floating in the plasma! And remember to always run a last-wash supernatant negative control on every acid elution to prove that the antibody in your eluate truly came off the red cell membrane rather than leftover unwashed plasma!",
    },
    {
      id: "tm5-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Boom! Now Rule Two from Transfusion one hundred Questions sixty-five and sixty-six: what is the primary purpose of performing adsorption in a warm autoantibody workup? Is it to find units negative with the autoantibody, or to remove autoantibody from plasma so we can uncover underlying clinically significant alloantibodies?",
    },
    {
      id: "tm5-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Always to remove autoantibody from plasma and uncover hidden underlying alloantibodies! And Rule Three is the Three-Month Transfusion Gate! If NOT transfused in the past three months, run Warm Autoadsorption using Z Z A P or enzyme-treated autologous cells. If TRANSFUSED within three months, run Differential Alloadsorption with three phenotyped donor cell sets so circulating donor cells never falsely adsorb a real alloantibody, and issue phenotypically matched units when indicated!",
    },

    // CHAPTER 4: 2026 Canada Update: Anti-CD38 (Daratumumab), DTT & CSA Z902 Rules (Turns 41-50)
    {
      id: "tm5-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "That three-month gate between warm autoadsorption and differential alloadsorption is exam gold! Now enter our biggest Twenty Twenty Six Canadian spotlight: the Anti-C D thirty-eight Imposter! Picture a Multiple Myeloma patient whose antibody screen and all eleven panel cells react one plus to two plus at A H G, yet something unexpected happens on the autocontrol!",
    },
    {
      id: "tm5-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Wait! Unlike a warm autoantibody where the autocontrol and D A T are strongly positive, a Multiple Myeloma patient taking Daratumumab or Isatuximab, monoclonal antibodies targeting C D thirty-eight, shows panreactivity at A H G while the autocontrol and D A T are typically NEGATIVE, and A B O and Rh typing stay normal!",
    },
    {
      id: "tm5-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Bingo! Normal reagent red blood cells express low levels of C D thirty-eight on their surface, so circulating Daratumumab or Isatuximab binds every panel cell and A H G crossmatch cell! Meanwhile, the patient's own circulating red cells downregulate or shed C D thirty-eight during therapy, leaving the autocontrol and D A T negative! Compare that with a panreactive A H G panel and negative autocontrol when there is NO anti-C D thirty-eight drug history: that screams an alloantibody to a high-prevalence antigen like anti-little k or anti-U, requiring immediate Canadian Blood Services Rare Blood referral!",
    },
    {
      id: "tm5-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "What an unforgettable signature: panreactive I A T plus negative autocontrol in a Multiple Myeloma patient! Walk me through the exact Twenty Twenty Six Canadian Blood Services and C S T M bench protocol to defeat Daratumumab interference!",
    },
    {
      id: "tm5-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Treat your reagent screening and panel cells with zero point two molar D T T! Because C D thirty-eight contains critical disulfide bonds, D T T denatures C D thirty-eight and erases all Daratumumab and Isatuximab panreactivity, letting underlying alloantibodies shine clearly! Now, Sam, spring the single biggest safety trap in modern blood banking!",
    },
    {
      id: "tm5-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "THE KELL TRAP! Zero point two molar D T T ALSO destroys Kell antigens on the treated reagent cells! That means a negative D T T panel CANNOT rule out anti-big K! Therefore, Canadian hospitals MUST issue K-negative red cells to patients on anti-C D thirty-eight therapy UNLESS the patient is confirmed K-positive by pre-therapy phenotype or C B S genotype!",
    },
    {
      id: "tm5-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Loud and clear! And how do you quality-control your zero point two molar D T T reagent cells? Run paired Q C: a known big K positive treated cell tested with anti-K MUST drop to zero to prove disulfide cleavage, while a known big E positive or D positive treated cell tested with anti-E or anti-D MUST stay strongly positive to confirm membrane integrity!",
    },
    {
      id: "tm5-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Proactively, Canadian oncology teams and blood banks perform baseline extended red cell phenotyping or C B S molecular genotyping BEFORE the very first dose of Daratumumab or Isatuximab, and give the patient a medication alert card for any hospital visit! Before our rapid-fire drill, cement the two other strict Canadian C S A Z nine oh two operational timelines that trip up people reading older American books!",
    },
    {
      id: "tm5-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Rule One: Pre-transfusion specimen validity! Older American texts cite seventy-two hours, whereas Canadian C S A Z nine oh two standards allow up to NINETY-SIX hours, or four days, when a patient was transfused or pregnant within the past three months or history is unknown! Zero-tolerance specimen labeling still applies, and never relabel an improper tube!",
    },
    {
      id: "tm5-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Rule Two is the Canadian Irradiated Red Cell Expiry rule for Myeloma or stem-cell transplant patients! Under C S A Z nine oh two and Canadian Blood Services standards, irradiated red cells expire FOURTEEN days post-irradiation OR TWENTY-EIGHT days from collection, whichever comes FIRST! So an eighteen-day-old unit irradiated today expires in ten days on Day twenty-eight, NOT Day thirty-two!",
    },

    // CHAPTER 5: 5-Question CAMLPR Rapid-Fire Antibody Detective Drill (Turns 51-60)
    {
      id: "tm5-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Time for our Five-Question C A M L P R Rapid-Fire Antibody Detective Drill! Question One: Panel Cell Five reacts zero at all phases and types C positive, little c positive, J k a positive, J k b negative, and F y a positive, F y b positive. Which single dosage antigen can you safely cross out on Cell Five?",
    },
    {
      id: "tm5-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Only J k a! Because J k a is homozygous on Cell Five, meaning J k a positive and J k b negative. Rh C and little c are heterozygous, and Duffy F y a and F y b are heterozygous, so crossing them out on a zero cell risks missing a weak dosage antibody!",
    },
    {
      id: "tm5-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "One for one! Question Two: An untreated panel leaves both big E and F y a uncrossed at A H G. On a Ficin-treated panel, cells carrying F y a alone drop to zero, while big E positive cells jump to four plus! What two antibodies are present, and how do you confirm them statistically?",
    },
    {
      id: "tm5-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Anti-big E plus anti-F y a! Ficin destroyed Duffy F y a and enhanced Rh big E! Confirm both with selected cells carrying E positive F y a negative and E negative F y a positive until each meets the Rule of Three, at least three positives and three negatives for p less than or equal to zero point zero five, then verify the patient types E negative and F y a negative!",
    },
    {
      id: "tm5-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Two for two! Question Three: You neutralize a suspected anti-Lewis antibody using commercial Lewis substance. The test tube drops from two plus to zero, AND the parallel saline dilution control ALSO drops from two plus to zero! What is your Q A interpretation?",
    },
    {
      id: "tm5-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Invalid neutralization! Because the saline dilution control also dropped to zero, the loss of reactivity came purely from diluting a weak antibody rather than specific antigen neutralization. You cannot confirm anti-Lewis from that run!",
    },
    {
      id: "tm5-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Three for three! Question Four: A Warm A I H A patient has a three plus panreactive panel, three plus autocontrol, three plus I g G D A T, and received two units of red cells twelve days ago. Why do we adsorb, and which adsorption method is required?",
    },
    {
      id: "tm5-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "We adsorb to strip the warm autoantibody from plasma and unmask underlying clinically significant alloantibodies! Because she was transfused within the past three months, we MUST perform Differential Alloadsorption with phenotyped donor cells, NEVER warm autoadsorption, because circulating donor cells could falsely adsorb a real alloantibody!",
    },
    {
      id: "tm5-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Final Boss, Question Five! A Multiple Myeloma patient on Daratumumab has one plus panreactivity at A H G with a NEGATIVE autocontrol. Zero point two molar D T T clears all panel reactivity to zero, and his pre-therapy Kell status is unknown. What specific red cell requirement applies in Canada?",
    },
    {
      id: "tm5-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Issue K-negative red blood cells! Because zero point two molar D T T destroys Kell antigens alongside C D thirty-eight, a negative D T T panel never rules out anti-big K, so Canadian standards mandate K-negative units unless the patient is confirmed K-positive by pre-therapy phenotype or C B S genotype! Five for five, and Module Five is officially locked in!",
    },
  ],
  analogies: [
    {
      id: "tm5-a1",
      title: "The 5-Step Detective Elimination Board (Screen, Rule-Outs & Rule of Three)",
      metaphorTitle: "Alibi Cross-Outs, Double-Dose Fingerprints & 95% Courtroom Proof",
      everydayParallel:
        "Solving an 11-cell antibody panel is like working a detective suspect board! Every non-reactive (0) panel cell gives an alibi that lets you cross innocent suspects off the top banner — EXCEPT for quiet 'dosage' suspects (Rh C/c/E/e, Kidd, Duffy, MNS), who only leave reliable fingerprints on double-dose (homozygous) cells! Once one or two suspects remain, you need 3 positive witnesses and 3 negative alibis (Rule of Three = 95% proof), confirm the victim doesn't own the suspect's badge (patient phenotype Ag−), and put dual suspects into separate interrogation rooms (Selected Cells)!",
      labReality:
        "Routine 2- or 3-cell Group O screening cells must express homozygous dosage-sensitive antigens so weak antibodies (e.g., anti-Jkᵃ) are not missed, and every negative tube AHG reaction requires IgG Check Cells. On an 11-cell panel: (1) inspect Autocontrol (0 = alloantibody; + = autoantibody or recent transfusion <3 mo); (2) note thermal phase (IS/RT vs. 37°C/AHG) and reaction strengths; (3) cross out ONLY homozygous antigens on 0 cells for dosage systems (Rh C/c/E/e, Jkᵃ/Jkᵇ, Fyᵃ/Fyᵇ, M/N/S/s); (4) confirm ≥3 Ag+ reactive and ≥3 Ag− non-reactive cells (Rule of Three, p ≤ 0.05); and (5) confirm patient RBCs are Ag-negative (unless transfused within 3 months) and use Selected Cells (e.g., E+ K− and E− K+) to prove multiple antibodies.",
      svgType: "antibody-panel-detective",
      keyTakeaways: [
        "Group O screening cells carry HOMOZYGOUS dosage antigens (Transfusion 100 Q85); add IgG Check Cells to EVERY negative manual tube AHG (if check cells = 0 → INVALID, repeat!).",
        "Homozygous Rule-Out Rule: NEVER cross out heterozygous antigens on 0 cells in dosage systems — Rh (C/c/E/e, NOT D), Kidd (Jkᵃ/Jkᵇ), Duffy (Fyᵃ/Fyᵇ), and MNS (M/N/S/s)!",
        "Rule of Three (p ≤ 0.05 / 95% confidence): requires ≥3 Ag-positive reactive cells AND ≥3 Ag-negative non-reactive cells (1/20 = 0.05).",
        "Confirm patient RBCs are Ag-negative for every identified alloantibody (skip serologic phenotyping if transfused within 3 months!) and use Selected Cells (e.g., E+ K− / E− K+) to isolate dual antibodies.",
      ],
      canadaUpdate2026: {
        title: "CSA Z902 Historical Antibody Mandate & CBS Molecular RBC Genotyping",
        legacyNote:
          "Relying solely on a current negative antibody screen misses evanescent antibodies (especially anti-Jkᵃ/Jkᵇ), and serologic phenotyping fails with mixed-field reactions for up to 3 months after transfusion.",
        modernRule:
          "Under 2026 CSA Z902 / CSTM standards, ALWAYS check historical LIS records and provide lifelong antigen-negative RBCs + full AHG crossmatch for ANY past clinically significant antibody — even when today's screen is negative! When recently transfused (<3 mo) or DAT+, Canadian Blood Services Reference Labs use molecular RBC genotyping on leukocyte DNA rather than unreliable serologic phenotyping.",
      },
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 11 (Detection & Identification of Antibodies); OCR Transfusion 100 Q67 & Q85; CSA Z902 / CBS (2026); CAMLPR DACUM PT-6, PT-7, EI-4, QA-8.",
    },
    {
      id: "tm5-a2",
      title: "The Chemical Decoder Kit: Enzymes, Neutralization Sponges & DTT Bolt-Cutters",
      metaphorTitle: "Enzyme Barber (Ficin), Liquid Sponges (Saliva/Hydatid) & Disulfide Bolt-Cutters (DTT)",
      everydayParallel:
        "When multiple antibodies tangle together on one panel, pull out your 3-drawer Chemical Decoder Kit! Drawer 1 holds the Enzyme Barber (Ficin/Papain) who shaves off tall outer antennas (Duffy Fyᵃ/Fyᵇ, M/N/S/s, Xgᵃ) while polishing deeper badges (Rh, Kidd, Lewis, P1, I) to a mirror shine — instantly splitting anti-c + anti-Fyᵃ! Drawer 2 holds Liquid Sponges (Saliva for Lewis, Hydatid for P1, Plasma for Ch/Rg, Urine for Sdᵃ) — always paired with a plain-water (saline) control so dilution doesn't fool you! Drawer 3 holds Sulfhydryl Bolt-Cutters (DTT/AET) that snap disulfide padlocks on Kell and CD38!",
      labReality:
        "Ficin/Papain cleaves membrane sialic acid (reducing zeta potential): ENHANCES Rh, Kidd, Lewis, I/i, and P1; DESTROYS Duffy (Fyᵃ/Fyᵇ — Fy3 resists), MNS (M/N/S/s — U resists), and Xgᵃ; SPARES Kell (K/k). Soluble antigen neutralization requires a parallel Saline Dilution Control (if saline control also drops to 0, neutralization is INVALID due to dilution!). Sulfhydryl 0.2M DTT/AET on RBCs destroys Kell (and Lutheran/LW/Dombrock/CD38), while 0.01M DTT on plasma cleaves pentameric IgM into monomers to unmask IgG. ZZAP combines DTT + Ficin/Papain (destroys Kell + Duffy/MNS + strips bound IgG). Combined compatible donor frequency = product of each Ag-negative frequency (e.g., 70% E− × 91% K− = 64%).",
      svgType: "blood-group-palace",
      keyTakeaways: [
        "Ficin / Papain: ENHANCE Rh, Kidd, Lewis, P1, I · DESTROY Duffy (Fyᵃ/Fyᵇ), M, N, S, s, Xgᵃ · SPARE Kell (K/k), U, Fy3.",
        "Neutralization + Mandatory Saline Dilution Control: Saliva → Lewis/ABH; Hydatid Cyst Fluid → P1; Pooled Plasma → Ch/Rg (C4d); Urine → Sdᵃ.",
        "0.2M DTT / AET on RBCs destroys Kell & CD38 (QC: K+ cell drops to 0; E+ or D+ control stays +); 0.01M DTT on plasma destroys IgM to reveal IgG.",
        "Combined Donor Compatibility Math: multiply individual Ag-negative frequencies (%Ag1− × %Ag2−), then divide units required by the combined decimal!",
      ],
      canadaUpdate2026: {
        title: "CSA Z902 96-Hour Specimen Validity & Irradiated RBC Expiry Standards",
        legacyNote:
          "Older US textbooks (Harmening 2012 / AABB) cite a 72-hour specimen validity window after recent transfusion/pregnancy and 28 days post-irradiation for irradiated RBCs.",
        modernRule:
          "Under 2026 Canadian CSA Z902 / CSTM standards: (1) pre-transfusion specimen validity is up to 96 HOURS (4 days) if transfused or pregnant within the past 3 months (or history unknown); and (2) gamma-irradiated RBCs expire 14 DAYS post-irradiation OR 28 DAYS from collection, whichever comes FIRST!",
      },
      sourceCitation:
        "Harmening 6th Ed. Ch. 11 (Special Techniques: Enzymes, Neutralization, DTT/ZZAP); CSA Z902 & CBS Clinical Guide (2026); CAMLPR DACUM PT-3, PT-7, QA-4.",
    },
    {
      id: "tm5-a3",
      title: "Fogged-Up Windshields (Cold vs. Warm Autoantibodies) & The Anti-CD38 Imposter",
      metaphorTitle: "Icy Frost (Cold Anti-I) vs. Warm Fog (WAA) vs. Stealth Myeloma Drug Mask (Daratumumab)",
      everydayParallel:
        "When every single panel cell lights up (panreactivity), your windshield is fogged over — and your #1 job is seeing whether a dangerous alloantibody truck is hiding behind the fog! Icy Frost (Cold Auto-Anti-I at IS/RT, AC+) clears right up with the defroster (37°C Prewarming or REST). Thick Warm Fog (Warm Autoantibody at 37°C/AHG, AC+, DAT+ IgG) needs chemical wipers (Warm Autoadsorption if no transfusion in 3 months, or Differential Alloadsorption if recently transfused). And watch for the Stealth Imposter: Multiple Myeloma drug Daratumumab (anti-CD38) fogs every panel cell at AHG while leaving the autocontrol crystal clear (NEGATIVE)!",
      labReality:
        "Cold Autoantibodies (IgM anti-I/anti-i; IS/RT panreactivity, AC+, DAT often C3d+ only) are resolved via strict 37°C Prewarming (separate warming, omit IS/RT reads, warm saline wash, monospecific anti-IgG), Cold Autoadsorption (no transfusion <3 mo), or Rabbit Erythrocyte Stroma (REST). Warm Autoantibodies (IgG at 37°C/AHG, AC+, DAT+ IgG ± C3d, panreactive acid eluate) require adsorption strictly to unmask underlying alloantibodies: use Warm Autoadsorption (ZZAP/enzyme-treated patient RBCs) ONLY if not transfused in past 3 months, or Differential Alloadsorption (3 phenotyped donor RBC sets) if transfused within 3 months, and provide phenotypically matched RBCs. Anti-CD38 monoclonal therapies (Daratumumab/Isatuximab) cause 1+–2+ panreactive IAT with NEGATIVE AC/DAT and normal ABO/Rh — resolved with 0.2M DTT-treated reagent RBCs + mandatory K-negative RBCs unless confirmed K-positive!",
      svgType: "ahg-coombs",
      keyTakeaways: [
        "Cold Autoantibody (IS/RT, AC+, DAT C3d+): resolve with 37°C Prewarming (+ monospecific anti-IgG), Cold Autoadsorption (no Tx <3 mo), or REST.",
        "Warm Autoantibody (37°C/AHG, AC+, DAT+ IgG, panreactive eluate): adsorption's #1 goal is detecting UNDERLYING ALLOANTIBODIES (Transfusion 100 Q65 & Q66)!",
        "The 3-Month WAA Gate: No transfusion in past 3 months → Warm Autoadsorption; Transfused within past 3 months → Differential Alloadsorption (NEVER autoadsorption!).",
        "Negative screen + DAT+ + panreactive eluate in Warm AIHA happens when ALL circulating autoantibody is already bound to patient RBCs in vivo (Transfusion 100 Q44)!",
      ],
      canadaUpdate2026: {
        title: "Anti-CD38 Monoclonal Therapy (Daratumumab / Isatuximab) Protocol (CBS / CSTM 2026)",
        legacyNote:
          "Harmening 6th Ed. (2012) predates widespread anti-CD38 monoclonal antibody therapy (Daratumumab / Isatuximab) for Multiple Myeloma, which now causes frequent panreactive IAT referrals across Canadian blood banks.",
        modernRule:
          "Recognize the classic signature: 1+–2+ IAT panreactivity with NEGATIVE Autocontrol & DAT in a Multiple Myeloma patient! Treat reagent RBCs with 0.2M DTT to denature CD38 and unmask alloantibodies — AND because 0.2M DTT ALSO destroys Kell antigens, ALWAYS issue K-negative RBCs unless the patient is confirmed K-positive by pre-therapy extended phenotype or CBS molecular genotype!",
      },
      sourceCitation:
        "Harmening 6th Ed. Ch. 11 & 20 (Autoantibodies & Elution); OCR Transfusion 100 Q44, Q65, Q66, Q88; CBS / CSTM Anti-CD38 (Daratumumab) Transfusion Guidelines (2026); CAMLPR DACUM PT-3, EI-1, EI-2, EI-4.",
    },
  ],
  decisionTrees: [
    {
      id: "tm5-tree-1",
      title: "11-Cell Antibody Panel Investigation & Selected-Cell Resolution Tree",
      subtitle:
        "Navigate homozygous rule-outs, single vs. multiple antibody patterns, Ficin/selected-cell separation, Rule of Three confirmation, and recent-transfusion genotyping.",
      dacumCodes: ["PT-3", "PT-6", "PT-7", "EI-1", "EI-4", "QA-8"],
      startNodeId: "t1-start",
      nodes: {
        "t1-start": {
          id: "t1-start",
          prompt:
            "A patient's antibody screen is positive (2+ at AHG on Screening Cell II). You pull the patient's historical LIS record (CSA Z902), check transfusion/medication history, and run an 11-cell panel with an Autocontrol (AC). What initial pattern do you see?",
          analogyHint:
            "Step 1 & 2 of the Detective Board: AC = 0 → Alloantibody (split by IS/RT vs. 37°C/AHG). AC = (+) OR 11/11 panreactivity → switch to Autoantibody / Anti-CD38 protocol!",
          options: [
            {
              label:
                "Autocontrol is NEGATIVE (0); selective panel cells react 1+ to 3+ at 37°C/AHG (Warm IgG alloantibody suspected)",
              nextId: "t1-ruleout",
              isBestPractice: true,
              feedback:
                "Classic clinically significant warm IgG alloantibody signature! Proceed directly to strict homozygous rule-outs.",
            },
            {
              label:
                "Autocontrol is NEGATIVE (0); selective panel cells react strictly at IS/RT only (Cold IgM alloantibody suspected)",
              nextId: "t1-term-cold-allo",
              isBestPractice: true,
              feedback:
                "Cold IgM alloantibody branch (e.g., anti-Leᵃ/Leᵇ, anti-P1, cold anti-M) — confirm neutralization/prewarm exclusion of hidden warm IgG!",
            },
            {
              label:
                "Autocontrol is POSITIVE (+), OR ALL 11/11 panel cells react uniformly (even with a negative AC!)",
              nextId: "t1-term-panreactive",
              isBestPractice: true,
              feedback:
                "Panreactive / AC+ alert! Remember: AC+ points to cold/warm autoantibody or recent transfusion, while panreactive IAT + AC = 0 flags anti-CD38 (Daratumumab) or high-prevalence alloantibody!",
            },
          ],
        },
        "t1-ruleout": {
          id: "t1-ruleout",
          prompt:
            "Step 3 — Rule-Out Cross-Out Strategy: Panel Cell #2 reacts 0 across all phases (IS, 37°C, AHG, Check Cells 2+) and carries D+, C+c+, E−e+, K+k+, Fy(a+b−), Jk(a+b+), M+N+, S−s+. Which antigens may you safely cross out on Cell #2?",
          analogyHint:
            "Dosage Chant: 'Kidds Must Eat Rh, plus Duffy!' Cross out ONLY homozygous double-dose antigens in dosage systems (e.g., Fy(a+b−), e+E−, s+S−) plus non-dosage antigens (D, K)!",
          options: [
            {
              label:
                "Cross out D, e, K, Fyᵃ, and s ONLY — keep C, c, Jkᵃ, Jkᵇ, M, and N uncrossed because they are heterozygous!",
              nextId: "t1-pattern",
              isBestPractice: true,
              feedback:
                "100% textbook cross-out! You protected weak dosage-dependent antibodies (Rh C/c, Kidd, M/N) from false elimination.",
            },
            {
              label:
                "Cross out ALL present antigens on Cell #2 (including heterozygous C, c, Jkᵃ, Jkᵇ, M, and N) because Cell #2 reacted 0",
              nextId: "t1-dosage-recheck",
              isBestPractice: false,
              feedback:
                "DOSAGE TRAP! Never cross out heterozygous antigens in Rh (C/c/E/e), Kidd, Duffy, or MNS — weak antibodies frequently fail to react with single-dose cells!",
            },
          ],
        },
        "t1-dosage-recheck": {
          id: "t1-dosage-recheck",
          prompt:
            "Stop and audit your panel sheet! Crossing out heterozygous Jk(a+b+) or C+c+ on a non-reactive cell can erase a real weak anti-Jkᵃ or anti-c — risking a severe Delayed Hemolytic Transfusion Reaction (DHTR). How do you correct the panel workup?",
          analogyHint:
            "Double-dose homozygous cells leave reliable alibis; single-dose heterozygous cells in dosage systems CANNOT rule out weak antibodies!",
          options: [
            {
              label:
                "Restore heterozygous dosage antigens (C, c, Jkᵃ, Jkᵇ, M, N) as uncrossed suspects and finish homozygous rule-outs across all remaining 0 cells",
              nextId: "t1-pattern",
              isBestPractice: true,
              feedback:
                "Audit complete! Now examine the true pattern of uncrossed suspects.",
            },
          ],
        },
        "t1-pattern": {
          id: "t1-pattern",
          prompt:
            "Step 4 — Pattern Recognition: You completed strict homozygous rule-outs across every 0 cell on the 11-cell panel. How do the remaining uncrossed antigens align with the reactive cells?",
          analogyHint:
            "Uniform strength + exact 1:1 column match = Single Alloantibody. Varying strengths (1+ to 3+) or NO single column explains every + cell = Multiple Alloantibodies!",
          options: [
            {
              label:
                "Clean 1:1 match to ONE antigen (e.g., all E+ cells react 3+ at AHG; all E− cells are 0; all other major suspects cleanly ruled out)",
              nextId: "t1-confirm-single",
              isBestPractice: true,
              feedback:
                "Single alloantibody pattern! Next, confirm the Rule of Three (p ≤ 0.05) and verify patient RBC antigen status.",
            },
            {
              label:
                "Varying strengths (1+ to 3+) and TWO suspects remain uncrossed (e.g., E and K, or c and Fyᵃ) with neither explaining all + cells alone",
              nextId: "t1-multiple-tools",
              isBestPractice: true,
              feedback:
                "Multiple alloantibodies on the same panel! Time to deploy Ficin/Papain enzymes and Selected Cells!",
            },
          ],
        },
        "t1-multiple-tools": {
          id: "t1-multiple-tools",
          prompt:
            "Multiple suspects remain uncrossed (e.g., E + K, or c + Fyᵃ). How do you definitively separate and confirm EACH individual antibody before issuing RBCs?",
          analogyHint:
            "Selected Cells put each suspect in its own interrogation room (E+ K− and E− K+), while Ficin/Papain destroys Fyᵃ/MNS and enhances Rh/Kidd!",
          options: [
            {
              label:
                "Run Ficin/Papain enzyme panel (if separating enzyme-sensitive Fyᵃ/MNS from Rh/Kidd) AND test Selected Cells (e.g., E+ K− and E− K+) to satisfy Rule of Three for EACH antibody",
              nextId: "t1-term-multi-confirmed",
              isBestPractice: true,
              feedback:
                "Gold-standard multi-antibody resolution! Every suspect is independently confirmed to p ≤ 0.05 and all other major clinically significant antibodies are excluded.",
            },
            {
              label:
                "Report only the stronger-reacting suspect (anti-E) and ignore the second uncrossed suspect (anti-K) since E+ units will be avoided",
              nextId: "t1-confirm-single",
              isBestPractice: false,
              feedback:
                "HIGH-RISK ERROR! Failing to resolve and exclude a second warm IgG suspect like anti-K can result in transfusing K+ RBCs and triggering a severe HTR! Always resolve ALL uncrossed suspects via Selected Cells.",
            },
          ],
        },
        "t1-confirm-single": {
          id: "t1-confirm-single",
          prompt:
            "Step 5 — Statistical Confirmation & Patient Phenotype: You verified ≥3 Ag+ reactive cells and ≥3 Ag− non-reactive cells (Rule of Three, p ≤ 0.05; using extra selected cells if the 11-cell panel only had 2 Ag+ cells!). Check the patient's transfusion history before phenotyping their own RBCs:",
          analogyHint:
            "A patient MUST be Ag− for any alloantibody they make — UNLESS donor RBCs transfused within the past 3 months are still circulating!",
          options: [
            {
              label:
                "Patient has NOT been transfused within the past 3 months → Perform serologic RBC phenotyping on patient cells (with valid +/- controls)",
              nextId: "t1-term-single-confirmed",
              isBestPractice: true,
              feedback:
                "Perfect! Confirming the patient types Ag-negative (with negative AC/DAT control) completes serologic verification!",
            },
            {
              label:
                "Patient WAS transfused with RBCs 3 weeks ago (mixed-field serologic typing!) → Do NOT rely on serologic phenotyping",
              nextId: "t1-term-recent-tx",
              isBestPractice: true,
              feedback:
                "Smart catch! Circulating donor RBCs persist up to 3 months and invalidate serologic phenotyping — route to CBS molecular RBC genotyping!",
            },
          ],
        },
        "t1-term-single-confirmed": {
          id: "t1-term-single-confirmed",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Single Warm Alloantibody Confirmed (Rule of Three + Patient Ag− Verified)",
          outcomeAction:
            "All 5 steps are complete: (1) ≥3 Ag+ reactive and ≥3 Ag− non-reactive cells confirmed (p ≤ 0.05); (2) all other common clinically significant antibodies ruled out on homozygous cells; (3) patient RBCs typed Ag-negative. Permanently flag the antibody in the LIS, select Ag-negative donor RBCs, and perform a FULL AHG crossmatch (electronic crossmatch is contraindicated!).",
          canadaRule:
            "2026 CSA Z902 / CSTM & CAMLPR PT-7 / EI-4 / QA-8: Once any clinically significant alloantibody is confirmed, permanently enter it into the LIS and honor it for LIFE with Ag-negative RBCs and full AHG crossmatch — even if future antibody screens become negative!",
        },
        "t1-term-recent-tx": {
          id: "t1-term-recent-tx",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Alloantibody Confirmed Despite Recent Transfusion — Use CBS Molecular Genotyping",
          outcomeAction:
            "Confirm Rule of Three (≥3 Ag+ reactive & ≥3 Ag− non-reactive) on the plasma panel and exclude other major antibodies with selected cells. Skip standard serologic phenotyping (donor RBCs stay in circulation up to 3 months causing false mixed-field typing!), issue Ag-negative AHG-crossmatched RBCs immediately if needed, and submit EDTA whole blood for molecular RBC genotyping (which analyzes patient leukocyte DNA unaffected by donor RBCs!).",
          canadaRule:
            "2026 Canadian Blood Services (CBS) Reference Lab Standards & CAMLPR PT-6: Extended molecular RBC genotyping replaces serologic phenotyping for patients transfused within 3 months or with a strongly positive DAT, and specimen validity is 96 hours under CSA Z902!",
        },
        "t1-term-multi-confirmed": {
          id: "t1-term-multi-confirmed",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Multiple Alloantibodies Separated & Confirmed via Selected Cells + Enzymes",
          outcomeAction:
            "Each antibody (e.g., anti-E + anti-K, or anti-c + anti-Fyᵃ) met the Rule of Three (≥3+ and ≥3− cells lacking the partner antigen) via Selected Cells and/or Ficin-treated panel cells, and the patient was confirmed negative for BOTH antigens (serologically or via CBS genotyping). Calculate combined donor compatibility by multiplying Ag-negative frequencies (e.g., 70% E− × 91% K− = 64% → screen ≥4 ABO-compatible units for 2 units needed) and perform full AHG crossmatches!",
          canadaRule:
            "2026 CBS / CSTM Standards & CAMLPR PT-7 / EI-4: Contact Canadian Blood Services Reference Laboratory / Rare Blood Program early whenever multiple alloantibodies push combined donor compatibility below ~1–2%!",
        },
        "t1-term-cold-allo": {
          id: "t1-term-cold-allo",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Cold IgM Alloantibody (AC = 0, IS/RT) — Neutralize / Prewarm to Exclude Hidden Warm IgG",
          outcomeAction:
            "Identify the cold specificity (e.g., anti-Leᵃ/Leᵇ neutralized by Secretor Saliva; anti-P1 neutralized by Hydatid Cyst Fluid; always run a parallel Saline Dilution Control — if saline control drops to 0, neutralization is INVALID!). Perform strict 37°C prewarmed testing to prove NO hidden warm IgG alloantibodies lurk underneath. If strictly non-reactive at 37°C/AHG, do NOT delay transfusion for donor antigen typing!",
          canadaRule:
            "2026 CSTM / CBS Standards & CAMLPR EI-1 / QA-4: For strictly room-temperature clinically insignificant cold alloantibodies (anti-Leᵃ/Leᵇ, anti-P1, cold anti-M non-reactive at 37°C/AHG), issue RBCs crossmatch-compatible at 37°C/AHG without wasting time on donor antigen typing.",
        },
        "t1-term-panreactive": {
          id: "t1-term-panreactive",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Panreactivity or Positive Autocontrol Detected — Pivot to Decision Tree 2!",
          outcomeAction:
            "Do NOT attempt standard homozygous rule-outs when all 11 panel cells react or the Autocontrol is positive! Immediately inspect thermal phase (IS/RT vs. 37°C/AHG), monospecific DAT (anti-IgG vs. anti-C3d), recent transfusion history (<3 months), and Multiple Myeloma medication history (Daratumumab / Isatuximab), and run the Panreactive & Autoantibody Resolution Tree (Tree 2)!",
          canadaRule:
            "2026 CSTM / CBS Standards & CAMLPR EI-2: Always separate Cold Autoantibody (Prewarm/REST), Warm Autoantibody (Eluate + Auto/Alloadsorption), Anti-CD38 therapy (0.2M DTT + K-negative rule), and High-Prevalence Alloantibody (CBS Rare Blood referral).",
        },
      },
    },
    {
      id: "tm5-tree-2",
      title: "Panreactive Panel, Positive Autocontrol & Anti-CD38 (Daratumumab) Resolution Tree",
      subtitle:
        "Untangle Cold Autoantibodies (Prewarm/REST), Warm Autoantibodies (Eluate + Auto- vs. Allo-adsorption), and 2026 Anti-CD38 Monoclonal Therapy (DTT + K-Negative Rule).",
      dacumCodes: ["PT-3", "PT-6", "EI-1", "EI-2", "EI-4", "QA-4"],
      startNodeId: "t2-start",
      nodes: {
        "t2-start": {
          id: "t2-start",
          prompt:
            "All 11 panel cells are uniformly reactive (panagglutination)! Before selecting a special resolution technique, check the Autocontrol (AC), monospecific DAT, optimal thermal phase, and medication chart. Which pattern fits your patient?",
          analogyHint:
            "Icy IS/RT + AC(+) = Cold AutoAb! 37°C/AHG + AC(+) + DAT IgG(+) = Warm AutoAb! 37°C/AHG 1+–2+ + AC(0) in Myeloma = Daratumumab (Anti-CD38)!",
          options: [
            {
              label:
                "Panreactive at IS/RT (possible C3d carryover at AHG), AC = POSITIVE, DAT = C3d+ only (Cold Autoantibody)",
              nextId: "t2-cold-auto",
              isBestPractice: true,
              feedback:
                "Cold Autoantibody (e.g., anti-I in Mycoplasma/CHAD)! Defrost the interference at 37°C to unmask any hidden warm IgG alloantibodies.",
            },
            {
              label:
                "Panreactive at 37°C/AHG, AC = POSITIVE, DAT = strongly POSITIVE for IgG (± C3d) (Warm Autoantibody)",
              nextId: "t2-warm-auto",
              isBestPractice: true,
              feedback:
                "Warm Autoantibody (WAA / Warm AIHA)! Run an acid eluate and check the critical 3-month transfusion gate.",
            },
            {
              label:
                "Panreactive (1+ to 2+) at 37°C/AHG (IAT), YET Autocontrol & DAT are NEGATIVE, ABO/Rh normal — Multiple Myeloma patient!",
              nextId: "t2-anti-cd38",
              isBestPractice: true,
              feedback:
                "2026 Canada Spotlight! Classic Anti-CD38 monoclonal antibody interference (Daratumumab or Isatuximab)!",
            },
            {
              label:
                "Panreactive at 37°C/AHG, AC = NEGATIVE, DAT = NEGATIVE, and NO anti-CD38 drug therapy",
              nextId: "t2-term-high-freq",
              isBestPractice: true,
              feedback:
                "Suspect an alloantibody to a High-Prevalence Antigen (e.g., anti-k, anti-Kpᵇ, anti-U, anti-Vel, anti-Luᵇ) or multiple alloantibodies!",
            },
          ],
        },
        "t2-cold-auto": {
          id: "t2-cold-auto",
          prompt:
            "Cold Autoantibody (AC+, DAT C3d+ only; Adult 4+ / Cord 0 confirms anti-I). How do you clear the cold interference to safely detect any underlying warm IgG alloantibodies?",
          analogyHint:
            "Start with the 37°C defroster (Prewarming + monospecific anti-IgG)! If potent high-titer cold agglutinins still persist, adsorb them out cold or with REST.",
          options: [
            {
              label:
                "Perform strict 37°C Prewarming Technique (prewarm plasma & cells separately, skip IS/RT reads, wash with warm 37°C saline, use monospecific anti-IgG AHG)",
              nextId: "t2-term-cold-prewarm",
              isBestPractice: true,
              feedback:
                "First-line bench resolution! Eliminates cold IgM attachment and complement binding at RT while detecting warm IgG alloantibodies.",
            },
            {
              label:
                "High-titer cold autoantibody still breaks through prewarming → Perform Cold Autoadsorption (if no transfusion <3 mo) OR Rabbit Erythrocyte Stroma (REST) adsorption",
              nextId: "t2-term-cold-adsorb",
              isBestPractice: true,
              feedback:
                "Spot-on escalation! Cold autoadsorption or REST strips potent cold anti-I completely so underlying alloantibodies are revealed.",
            },
          ],
        },
        "t2-warm-auto": {
          id: "t2-warm-auto",
          prompt:
            "Warm Autoantibody Confirmed: DAT is 3+ anti-IgG and the acid eluate reacts 3+ with all 11 panel cells. Before performing adsorption to uncover hidden underlying alloantibodies, what is the #1 deciding question?",
          analogyHint:
            "The 3-Month Transfusion Gate! Never run Warm Autoadsorption if donor RBCs transfused within the past 3 months are still circulating!",
          options: [
            {
              label:
                "Patient has NOT been transfused within the past 3 months (and has sufficient RBC volume) → Run Warm Autoadsorption (ZZAP- or enzyme-treated autologous RBCs)",
              nextId: "t2-term-warm-auto-adsorb",
              isBestPractice: true,
              feedback:
                "Gold standard! Autologous RBCs adsorb ONLY the autoantibody, leaving EVERY possible alloantibody (even against high-prevalence antigens) intact in plasma!",
            },
            {
              label:
                "Patient HAS been transfused within the past 3 months (or severe anemia Hb <70 g/L) → Run Differential Alloadsorption (3 phenotyped donor RBC sets: e.g., R₁R₁, R₂R₂, rr)",
              nextId: "t2-term-warm-allo-adsorb",
              isBestPractice: true,
              feedback:
                "Mandatory safe pathway! Using known phenotyped donor cells avoids losing an alloantibody to circulating transfused donor RBCs.",
            },
            {
              label:
                "Skip adsorption altogether and simply screen random donor units until you find one that reacts negative with the warm autoantibody",
              nextId: "t2-waa-trap",
              isBestPractice: false,
              feedback:
                "CLASSIC EXAM TRAP! Almost all donor RBCs react with WAA — skipping adsorption leaves deadly underlying alloantibodies completely hidden!",
            },
          ],
        },
        "t2-waa-trap": {
          id: "t2-waa-trap",
          prompt:
            "Pause and lock in Transfusion 100 Q65 & Q66! The purpose of warm adsorption is NEVER to match the warm autoantibody — it is strictly to remove the autoantibody from plasma so you can detect clinically significant UNDERLYING ALLOANTIBODIES. Choose the correct adsorption method based on transfusion history:",
          analogyHint:
            "No transfusion in past 3 months → Warm Autoadsorption. Transfused within past 3 months → Differential Alloadsorption!",
          options: [
            {
              label:
                "No RBC transfusion in past 3 months → Perform Warm Autoadsorption (ZZAP/enzyme-treated patient RBCs)",
              nextId: "t2-term-warm-auto-adsorb",
              isBestPractice: true,
              feedback:
                "Corrected! Warm autoadsorption cleanly removes WAA while keeping all alloantibodies detectable.",
            },
            {
              label:
                "Transfused within the past 3 months → Perform Differential Alloadsorption (3 phenotyped allogeneic RBC sets)",
              nextId: "t2-term-warm-allo-adsorb",
              isBestPractice: true,
              feedback:
                "Corrected! Differential alloadsorption safely uncovers common warm alloantibodies after recent transfusion.",
            },
          ],
        },
        "t2-anti-cd38": {
          id: "t2-anti-cd38",
          prompt:
            "Pharmacy confirms the Multiple Myeloma patient receives Daratumumab (anti-CD38). You treat reagent screening/panel cells with 0.2M DTT (verified with K+ = 0 and E+ = 3+ QC controls!), and all panreactivity vanishes to 0. The patient's pre-therapy Kell status is UNKNOWN. What critical rule governs RBC selection?",
          analogyHint:
            "Sulfhydryl bolt-cutters (0.2M DTT) snap disulfide bonds on BOTH CD38 AND Kell! Can a DTT-treated panel rule out anti-K?",
          options: [
            {
              label:
                "Issue K-NEGATIVE ABO/Rh-compatible RBCs (because 0.2M DTT destroys Kell antigens on reagent cells, anti-K cannot be excluded unless the patient is confirmed K-positive!)",
              nextId: "t2-term-dara-dtt",
              isBestPractice: true,
              feedback:
                "100% 2026 Canadian CBS/CSTM bullseye! Never forget the mandatory K-negative RBC rule with DTT-treated anti-CD38 panels!",
            },
            {
              label:
                "Because all 11 DTT-treated panel cells are negative, anti-K is excluded and random K-positive RBCs can be issued freely",
              nextId: "t2-term-dara-dtt",
              isBestPractice: false,
              feedback:
                "DANGEROUS KELL TRAP! 0.2M DTT destroys Kell right alongside CD38 — so a negative DTT panel CANNOT rule out anti-K! Review the mandatory 2026 Canadian K-negative rule below.",
            },
          ],
        },
        "t2-term-cold-prewarm": {
          id: "t2-term-cold-prewarm",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Cold Autoantibody Resolved via 37°C Prewarming Technique",
          outcomeAction:
            "Prewarmed plasma and reagent RBCs combined at 37°C, washed with warm 37°C saline, and tested with monospecific anti-IgG AHG prevent cold IgM anti-I attachment and RT complement fixation. Interpret any remaining 37°C/AHG reactivity as a clinically significant warm alloantibody. If severe Cold Hemagglutinin Disease (CHAD) requires transfusion, infuse compatible RBCs through an approved blood warmer and keep the patient warm.",
          canadaRule:
            "2026 CSTM Standards & CAMLPR EI-1 / PT-3: Prewarming is preferred first-line for routine cold autoantibodies, but recognize its limitation (may weaken some low-affinity warm IgG antibodies) and avoid routine RT testing phases.",
        },
        "t2-term-cold-adsorb": {
          id: "t2-term-cold-adsorb",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Potent Cold Autoantibody Resolved via Cold Autoadsorption or REST",
          outcomeAction:
            "When high-titer cold autoantibodies interfere despite prewarming: (1) use Cold Autoadsorption (4°C with enzyme/ZZAP-treated autologous RBCs) ONLY if the patient has NOT been transfused in the past 3 months; OR (2) use Rabbit Erythrocyte Stroma (REST) to rapidly adsorb cold anti-I/IH (note: REST can also adsorb anti-B and occasional weak alloantibodies, so validate per SOP!). Test the adsorbed plasma at 37°C/AHG to exclude underlying warm alloantibodies.",
          canadaRule:
            "2026 CSTM / CBS Standards & CAMLPR PT-3 / EI-1: Always verify recent transfusion history (<3 months) before cold autoadsorption and test adsorbed plasma strictly for clinically significant warm IgG alloantibodies.",
        },
        "t2-term-warm-auto-adsorb": {
          id: "t2-term-warm-auto-adsorb",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Warm Autoantibody Resolved via Warm Autoadsorption (No Transfusion <3 Months)",
          outcomeAction:
            "Treat autologous RBCs with ZZAP (DTT + enzyme) or ficin/chloroquine to dissociate bound IgG and expose antigen sites, then incubate with patient plasma at 37°C to strip the WAA. Test the autoadsorbed plasma against an 11-cell panel at AHG to identify/rule out ALL underlying warm alloantibodies! If transfusion is clinically indicated, provide RBCs negative for any detected alloantibodies (and phenotypically matched for Rh/Kell/Kidd/Duffy/Ss when feasible) — never withhold urgent blood in life-threatening anemia!",
          canadaRule:
            "2026 CSTM / CBS Standards & CAMLPR PT-3 / EI-4: Warm autoadsorption is the gold standard when transfusion-free for ≥3 months; remember that in Warm AIHA with a positive DAT + panreactive eluate, a negative screen simply reflects in vivo binding of all autoantibody to patient RBCs!",
        },
        "t2-term-warm-allo-adsorb": {
          id: "t2-term-warm-allo-adsorb",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Warm Autoantibody Resolved via Differential Alloadsorption (Transfused <3 Months)",
          outcomeAction:
            "Because circulating donor RBCs (<3 months) would falsely adsorb real alloantibodies during autoadsorption, incubate separate aliquots of patient plasma with 3 enzyme- or ZZAP-treated phenotyped allogeneic RBC sets (e.g., R₁R₁, R₂R₂, rr varying in Jkᵃ/Jkᵇ, K, S/s; note enzyme/ZZAP destroys Fyᵃ/Fyᵇ/MNS on adsorbing cells so anti-Fyᵃ/S remain in adsorbed plasma!). Test each adsorbed aliquot on a panel to detect common alloantibodies (limitation: cannot detect antibodies to high-prevalence antigens!). Submit sample for CBS molecular RBC genotyping to guide phenotypically matched units!",
          canadaRule:
            "2026 CBS Reference Lab Standards & CAMLPR PT-6 / EI-4: For recently transfused Warm AIHA patients, combine Differential Alloadsorption with CBS molecular RBC genotyping to provide phenotypically matched RBCs safely and prevent further alloimmunization!",
        },
        "t2-term-dara-dtt": {
          id: "t2-term-dara-dtt",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Anti-CD38 (Daratumumab / Isatuximab) Resolved — 0.2M DTT Panel + K-Negative RBC Rule!",
          outcomeAction:
            "1) Run 0.2M DTT-treated screening/panel cells with mandatory paired QC (K+ cell with anti-K = 0; E+ or D+ cell with anti-E/D = positive) to detect underlying non-Kell alloantibodies. 2) Because DTT ALSO destroys Kell antigens, ALWAYS issue K-negative ABO/Rh-compatible RBCs unless the patient is confirmed K-positive! 3) If pre-therapy extended phenotype/genotype is known, provide phenotypically matched units (and remember CSA Z902 irradiated RBC expiry = 14 days post-irradiation OR 28 days from collection, whichever comes first, if the Myeloma patient is on stem-cell transplant protocol!).",
          canadaRule:
            "2026 CBS / CSTM Anti-CD38 Guidelines & CAMLPR EI-2 / QA-4: Obtain baseline extended RBC phenotype or CBS molecular genotype BEFORE starting Daratumumab/Isatuximab, treat reagent cells with 0.2M DTT once therapy starts, and enforce K-negative RBCs unless confirmed K-positive!",
        },
        "t2-term-high-freq": {
          id: "t2-term-high-freq",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Suspected Antibody to High-Prevalence Antigen (or Multiple Alloantibodies) — Refer to CBS!",
          outcomeAction:
            "Panreactive 37°C/AHG panel with a NEGATIVE Autocontrol and NO anti-CD38 therapy strongly signals an alloantibody to a high-prevalence antigen (e.g., anti-k, anti-Kpᵇ, anti-Jsᵇ, anti-U, anti-Luᵇ, anti-Vel, anti-Fy3) or a combination of multiple warm alloantibodies! Test enzyme (Ficin/Papain) and 0.2M DTT panels to narrow the family (e.g., DTT-destroyed + enzyme-intact → Kell high-frequency anti-k/Kpᵇ/Jsᵇ!), check siblings as potential matched donors, and immediately refer the specimen to Canadian Blood Services Reference Laboratory & Rare Blood Program!",
          canadaRule:
            "2026 CBS Rare Blood Program & CAMLPR PT-6 / EI-4: Notify the Transfusion Medicine Physician and CBS Reference Lab immediately for rare phenotype/genotype identification and access to the Canadian frozen rare RBC inventory.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Antibody Screen, Homozygous Dosage & Check Cells",
      rule: "Commercial 2- or 3-cell screening panels use Group O RBCs (preventing anti-A/B interference) carrying HOMOZYGOUS expression of dosage-sensitive antigens (Jkᵃ/Jkᵇ, Fyᵃ/Fyᵇ, M/N/S/s, Rh C/c/E/e — NOT D!). Add IgG-sensitized Check Cells (Coombs Control Cells) to EVERY negative manual tube AHG reaction; agglutination (≥1+) validates active AHG and adequate washing!",
      siValue: "Group O Homozygous Cells · Manual Tube AHG Negative → Mandatory IgG Check Cells (≥1+)",
      examTrap:
        "If IgG Check Cells fail to agglutinate (0) on a negative tube AHG test, you CANNOT report 'Negative' — the test is INVALID (underwashing neutralized AHG, omitted AHG, or inactive reagent) and MUST be repeated!",
    },
    {
      category: "11-Cell Panel 5-Step Rule-Out & Rule of Three",
      rule: "1) Check AC (0 = alloAb; + = autoAb or recent Tx <3 mo). 2) Check Phase/Strength (IS/RT cold IgM vs. 37°C/AHG warm IgG). 3) Cross out ONLY HOMOZYGOUS antigens on non-reactive (0) cells for dosage systems (Rh C/c/E/e, Kidd, Duffy, MNS). 4) Match remaining suspects & verify RULE OF THREE (≥3 Ag+ reactive AND ≥3 Ag− non-reactive cells → p ≤ 0.05 / 95% confidence). 5) Confirm patient RBCs are Ag-negative (skip serology if transfused <3 mo!).",
      siValue: "Rule of Three: ≥3 Ag+ Reactive AND ≥3 Ag− Non-Reactive (p ≤ 0.05)",
      examTrap:
        "NEVER cross out heterozygous Jk(a+b+), Fy(a+b+), C+c+, E+e+, M+N+, or S+s+ on a 0 cell — weak dosage antibodies can miss heterozygous cells and cause a fatal DHTR!",
    },
    {
      category: "Selected Cells & Combined Donor Compatibility Math",
      rule: "When 2+ suspects remain uncrossed (e.g., anti-E + anti-K) or a suspect lacks 3+ reactive cells, choose SELECTED CELLS from a second panel lot carrying ONLY one target antigen while lacking the other (e.g., E+ K− and E− K+) until EACH antibody meets the Rule of Three! Estimate donor units to screen by multiplying individual Ag-negative frequencies: %Compatible = %Ag1− × %Ag2− (e.g., 0.70 E− × 0.91 K− = 0.637 ≈ 64%; Units to screen = Units Needed ÷ 0.637).",
      siValue: "Units to Screen = Units Needed ÷ (%Ag1− × %Ag2−)",
      examTrap:
        "Always check that the selected cell used to prove Antibody A is NEGATIVE for Antigen B (and vice versa), otherwise you haven't truly separated the two antibodies!",
    },
    {
      category: "Proteolytic Enzymes (Ficin/Papain), Neutralization & DTT",
      rule: "Enzymes (Ficin/Papain): ENHANCE Rh, Kidd, Lewis, P1, I; DESTROY Duffy (Fyᵃ/Fyᵇ), M, N, S, s, Xgᵃ; SPARE Kell (K/k), U, Fy3. Neutralization (ALWAYS run Saline Dilution Control!): Secretor Saliva → Lewis/ABH; Hydatid Cyst Fluid → P1; Pooled Plasma → Ch/Rg (C4d); Urine → Sdᵃ. Sulfhydryl Reagents: 0.2M DTT/AET on RBCs destroys Kell & CD38; 0.01M DTT on plasma cleaves pentameric IgM to reveal IgG; ZZAP = DTT + Ficin/Papain!",
      siValue: "Enzymes ↓: Fyᵃ/Fyᵇ, M/N/S/s, Xgᵃ · ↑: Rh, Jk, Le, P1, I · 0.2M DTT ↓: Kell & CD38",
      examTrap:
        "Saline Dilution Control QA Trap: If BOTH the neutralized tube AND the saline dilution control drop to 0, neutralization is INVALID (the weak antibody simply diluted out)!",
    },
    {
      category: "Cold Autoantibody Workup (Anti-I / Prewarm / REST)",
      rule: "Cold Autoantibodies (e.g., IgM anti-I in Mycoplasma pneumoniae / CHAD; Adult 4+ / Cord 0) show IS/RT panreactivity, positive AC, and DAT often C3d+ only (may cause RT complement carryover to AHG!). Resolve via: (1) strict 37°C Prewarming Technique (separate warming, omit IS/RT, warm saline wash, monospecific anti-IgG AHG); (2) Cold Autoadsorption (4°C, ONLY if no transfusion <3 mo); or (3) Rabbit Erythrocyte Stroma (REST).",
      siValue: "Cold AutoAb = IS/RT + AC(+) + DAT C3d+ → Prewarm 37°C (+ Monospecific IgG) / REST",
      examTrap:
        "Prewarming may slightly weaken some weak warm IgG alloantibodies (use per validated SOP), and REST can adsorb anti-B alongside anti-I!",
    },
    {
      category: "Warm Autoantibody (WAA): Elution & 3-Month Adsorption Gate",
      rule: "Warm Autoantibodies (Warm AIHA) give 37°C/AHG panreactivity, AC+, DAT+ (IgG ± C3d), and a panreactive acid eluate. #1 purpose of adsorption = REMOVE WAA from plasma to detect UNDERLYING ALLOANTIBODIES! 3-Month Gate: NOT transfused in past 3 months → Warm Autoadsorption (ZZAP/enzyme-treated autologous RBCs); TRANSFUSED within past 3 months → Differential Alloadsorption (3 phenotyped donor RBC sets, e.g., R₁R₁, R₂R₂, rr) + CBS genotyping / phenotypically matched units.",
      siValue: "No Tx <3 mo → Warm Autoadsorption · Tx <3 mo → Differential Alloadsorption",
      examTrap:
        "OCR Q44 Trap: A Warm AIHA patient can have DAT+ (3+ IgG) and a panreactive eluate YET a NEGATIVE plasma antibody screen when all circulating autoantibody is soaked up onto patient RBCs in vivo!",
    },
    {
      category: "2026 Canada Update: Anti-CD38 (Daratumumab / Isatuximab) Protocol",
      rule: "Anti-CD38 monoclonal antibodies (Daratumumab, Isatuximab) for Multiple Myeloma bind CD38 on all reagent RBCs → 1+–2+ panreactivity at IAT (screen, panel, AHG crossmatch) with NEGATIVE Autocontrol & DAT and normal ABO/Rh! Resolve using 0.2M DTT-treated reagent RBCs (QC: K+ cell drops to 0; E+/D+ control stays +). Because 0.2M DTT ALSO destroys Kell, ALWAYS issue K-NEGATIVE RBCs unless the patient is confirmed K-positive by pre-therapy phenotype/genotype!",
      siValue: "Panreactive IAT + AC(0) → 0.2M DTT Reagent RBCs + Mandatory K-Negative RBCs!",
      examTrap:
        "Exam favorite! Never assume a negative 0.2M DTT panel rules out anti-K — DTT destroys Kell antigens right alongside CD38! Always perform extended RBC phenotyping/genotyping BEFORE starting Daratumumab!",
      is2026Update: true,
    },
    {
      category: "2026 Canadian CSA Z902 / CBS Operational & Specimen Rules",
      rule: "1) Historical LIS Antibodies: ALWAYS check prior records and honor ANY past clinically significant antibody for LIFE (Ag-negative RBCs + full AHG crossmatch, even if current screen = 0!). 2) Specimen Validity: up to 96 HOURS (4 days) under CSA Z902 when transfused/pregnant in past 3 months (replaces US 72h!). 3) Molecular Genotyping: CBS leukocyte DNA genotyping replaces serologic phenotyping after recent transfusion (<3 mo) or strong DAT+. 4) Irradiated RBC Expiry: 14 days post-irradiation OR 28 days from collection, whichever comes FIRST!",
      siValue: "Specimen Validity: 96 h · Irradiated RBC: 14 d Post-Irr OR 28 d Collection (Earlier!)",
      examTrap:
        "Don't fall for US textbook numbers (72h specimen validity or 28 days post-irradiation)! On the 2026 Canadian CAMLPR exam, CSA Z902 enforces 96-hour specimens and 14d post-irradiation / 28d collection cap!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "tm5-q01",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "foundational",
      stem: "An MLT performs a manual tube antibody screen using Group O screening cells carrying homozygous antigen expression (e.g., Jk(a+b−), Fy(a+b−), cc). Both screening tubes read 0 at AHG. The MLT adds IgG-sensitized Check Cells (Coombs Control Cells), centrifuges, and reads 0 (no agglutination) in both tubes. What is the correct bench action and underlying reason?",
      options: [
        "Report the antibody screen as 'Negative' immediately because a 0 Check Cell reaction proves zero patient antibody was present.",
        "Declare the antibody screen INVALID and repeat the test from the beginning — a 0 Check Cell reaction indicates neutralized AHG (underwashing), omitted AHG, or inactive AHG reagent.",
        "Add two additional drops of patient plasma to the tubes and re-centrifuge to force Check Cell agglutination.",
        "Re-run the screen using Group AB screening cells instead of Group O cells so anti-A and anti-B enhance the Check Cells.",
      ],
      correctIndex: 1,
      analogyRationale:
        "IgG Check Cells are the mandatory quality-control smoke detector on EVERY negative manual tube AHG test! When Check Cells agglutinate (≥1+), they prove active anti-IgG AHG reagent was added and unbound plasma globulins were thoroughly washed away. If Check Cells stay 0, AHG was either omitted, inactive, or neutralized by residual unwashed plasma — meaning a true warm IgG alloantibody could have been falsely missed! You MUST invalidate and repeat the entire test!",
      distractorNotes: [
        "Option A is dangerously false: releasing a negative screen after failed Check Cells can miss a lethal warm IgG alloantibody.",
        "Option C makes the problem worse: adding MORE patient plasma introduces unbound IgG that neutralizes AHG even further!",
        "Option D violates fundamental screening cell design: screening cells MUST be Group O specifically so naturally occurring anti-A and anti-B do NOT interfere!",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 11 (Antibody Detection & Antiglobulin QC); OCR Transfusion 100 Q85; CAMLPR DACUM PT-7, QA-4.",
    },
    {
      id: "tm5-q02",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      stem: "While working up a 37°C/AHG alloantibody (Autocontrol = 0) on an 11-cell panel, Panel Cell #4 reacts 0 at IS, 37°C, and AHG (Check Cells = 2+). Cell #4 has the following antigen profile: D+, C+, c+, E−, e+, K+, k+, Fy(a+b−), Jk(a+b+), M+, N+, S−, s+. Applying strict homozygous rule-out rules for dosage systems, which set of antigens may safely be crossed out using Cell #4?",
      options: [
        "D, e, K, Fyᵃ, and s ONLY (keep C, c, Jkᵃ, Jkᵇ, M, and N uncrossed because they are heterozygous in dosage systems).",
        "D, C, c, e, K, Fyᵃ, Jkᵃ, Jkᵇ, M, N, and s (every antigen present on a non-reactive cell is automatically ruled out).",
        "C, c, Jkᵃ, Jkᵇ, M, and N ONLY (heterozygous cells always react stronger than homozygous cells).",
        "None of the antigens can be crossed out because Cell #4 is Group O.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Apply the Dosage Chant ('Kidds Must Eat Rh, plus Duffy!'): Rh C/c/E/e, Kidd (Jkᵃ/Jkᵇ), Duffy (Fyᵃ/Fyᵇ), and MNS (M/N/S/s) exhibit dosage and MUST ONLY be crossed out on HOMOZYGOUS non-reactive cells! On Cell #4: e (E−e+), Fyᵃ (Fy(a+b−)), and s (S−s+) are homozygous; D has no antithetical allele; and K does not show significant dosage (K+k− cells are rare, so K+k+ standardly rules out anti-K per SOP). Meanwhile, C/c, Jkᵃ/Jkᵇ, and M/N are heterozygous and MUST stay uncrossed!",
      distractorNotes: [
        "Option B commits the #1 antibody panel error: crossing out heterozygous dosage antigens risks eliminating a weak anti-Jkᵃ, anti-c, or anti-M!",
        "Option C reverses basic immunology: homozygous double-dose cells carry twice the antigen density and react STRONGER than heterozygous cells!",
        "Option D is incorrect: ALL commercial antibody screening and panel cells are Group O specifically to permit clean non-ABO rule-outs.",
      ],
      sourceCitation:
        "Harmening 6th Ed. Ch. 11 (Panel Rule-Out & Dosage Guidelines); OCR Transfusion 100 Q67 & Q85; CAMLPR DACUM EI-1, PT-7.",
    },
    {
      id: "tm5-q03",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      difficulty: "applied",
      stem: "An 11-cell antibody panel (Autocontrol = 0) yields 3+ reactivity at AHG on Cells #3 and #8 only. After strict homozygous rule-outs across all nine 0 cells, only the K antigen remains uncrossed — and Cells #3 and #8 are the ONLY two K+ cells on this panel lot. The patient has never been transfused. What is required next to satisfy the Rule of Three (p ≤ 0.05) and confirm anti-K?",
      options: [
        "Nothing further is needed — two reactive K+ cells and nine non-reactive K− cells already exceed 99% statistical confidence.",
        "Re-test the same two K+ cells from the original panel a second time to count them as four positive reactions.",
        "Test at least ONE additional K+ selected cell (from a different panel/donor lot) to reach ≥3 Ag+ reactive and ≥3 Ag− non-reactive cells (p ≤ 0.05), AND phenotype the patient's own RBCs to verify K-negative status.",
        "Treat Cells #3 and #8 with Ficin; if reactivity disappears completely, anti-K is statistically confirmed.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Lock in the Rule of Three! Reaching p ≤ 0.05 (95% confidence via Fisher's exact test: 1/20 = 0.05) requires at least THREE independent antigen-positive reactive cells AND at least THREE antigen-negative non-reactive cells! Because the first panel only had two K+ cells, you must test at least one additional independent K+ selected cell (from another panel/donor source) to hit ≥3+ / ≥3−, AND phenotype the untransfused patient's RBCs to verify K-negative status!",
      distractorNotes: [
        "Option A is statistically false: 2 reactive positives out of 11 cells does NOT satisfy the 3+ / 3− Rule of Three threshold (p ≤ 0.05).",
        "Option B violates statistical independence: re-testing the exact same donor cell twice does not create a third independent K+ cell!",
        "Option D gets enzyme serology wrong: Kell antigens are UNAFFECTED by Ficin (0.2M DTT destroys Kell, not Ficin!).",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 11 (Rule of Three & Statistical Probability p ≤ 0.05); CAMLPR DACUM EI-4, PT-7.",
    },
    {
      id: "tm5-q04",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian Blood Services (CBS) Reference Laboratories use extended molecular RBC genotyping on leukocyte DNA when recent transfusion (<3 months) or a positive DAT invalidates standard serologic phenotyping.",
      stem: "A 58-year-old man (Hb 86 g/L) who received 4 units of RBCs three weeks ago for GI bleeding develops a newly confirmed warm IgG anti-E (Rule of Three satisfied at AHG; AC = 0). When the bench MLT attempts routine serologic anti-E phenotyping on the patient's RBCs to verify E-negative status, mixed-field (1+ / mf) agglutination appears. What explains this result, and what is the 2026 Canadian reference solution?",
      options: [
        "Mixed-field typing confirms the patient truly possesses the E antigen and therefore must have an autoanti-E instead of an alloantibody.",
        "Mixed-field reactivity is caused by cold IgM anti-I interference and is fixed by testing the RBCs at 4°C.",
        "Mixed-field typing proves the commercial anti-E reagent is expired; repeat phenotyping with undiluted patient plasma.",
        "Circulating E-positive donor RBCs from his transfusion 3 weeks ago persist for up to 3 months and invalidate serologic phenotyping; use Canadian Blood Services (CBS) molecular RBC genotyping on patient leukocyte DNA instead.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Classic Step 5 phenotyping trap! Donor red cells circulate in the recipient's bloodstream for up to 3 months (~120-day lifespan), creating mixed-field serologic phenotyping reactions (the patient's E− cells stay free while surviving transfused E+ donor cells clump!). Under 2026 Canadian Blood Services practice, never trust serologic phenotyping within 3 months of RBC transfusion — molecular RBC genotyping extracts the patient's own leukocyte DNA and determines true RHCE/KEL/JK/FY/GYPB genotype accurately!",
      distractorNotes: [
        "Option A jumps to a false autoantibody conclusion despite a negative Autocontrol and a textbook 3-week transfusion history!",
        "Option B confuses donor-cell mixed-field typing with cold agglutinins — testing at 4°C would worsen cold interference, not resolve donor RBCs.",
        "Option C is nonsensical: donor cells (not expired reagent) caused the mixed-field appearance, and patient plasma is never substituted for commercial antisera.",
      ],
      sourceCitation:
        "Canadian Blood Services (CBS) Molecular RBC Genotyping Guidelines (2026); Harmening 6th Ed. Ch. 11; CAMLPR DACUM PT-6, EI-2.",
    },
    {
      id: "tm5-q05",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "case",
      stem: "After completing homozygous rule-outs on an 11-cell panel (Autocontrol = 0), two clinically significant warm IgG suspects remain uncrossed: E and K, with varying AHG reaction strengths (1+ to 3+). On the original panel, two of the reactive cells happened to carry BOTH E and K together. Which pair of Selected Cells from a second panel lot cleanly separates and confirms BOTH anti-E and anti-K?",
      options: [
        "Select cells that are E+ K+ and E− K− only, so both antibodies react together on the same cells.",
        "Select E+ K− cells (to confirm anti-E independently) AND E− K+ cells (to confirm anti-K independently) until each antibody satisfies the Rule of Three (≥3+ / ≥3−) while lacking the partner antigen.",
        "Select E+ Fy(a+) cells treated with secretor saliva to neutralize anti-K selectively.",
        "Select cord blood Group O cells at immediate spin to separate anti-E from anti-K.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Selected Cells put each suspect into its own separate interrogation room! If a panel cell carries BOTH E and K, a 3+ reaction cannot prove whether anti-E, anti-K, or both caused it. By pulling E+ K− cells (reactive → proves anti-E!) and E− K+ cells (reactive → proves anti-K!) until EACH specificity independently meets the Rule of Three (≥3 Ag+ reactive and ≥3 Ag− non-reactive while negative for the other suspect), both antibodies are rigorously confirmed!",
      distractorNotes: [
        "Option A fails to separate the two antibodies: E+ K+ cells react with either antibody alone and prove nothing about the second suspect!",
        "Option C misapplies neutralization: secretor saliva neutralizes Lewis/ABH, NOT Kell!",
        "Option D confuses warm IgG Rh/Kell antibodies with cold IgM anti-I/anti-i (Adult vs. Cord testing).",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 11 (Resolution of Multiple Antibodies — Selected Cells); CAMLPR DACUM PT-3, PT-7, EI-4.",
    },
    {
      id: "tm5-q06",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "applied",
      stem: "An untreated 11-cell panel (Autocontrol = 0) demonstrates 1+ to 2+ AHG reactivity across 7 cells, leaving both c and Fyᵃ uncrossed after homozygous rule-outs. The MLT then tests patient plasma against a Ficin-treated 11-cell panel: the 3 cells that were c− Fy(a+) drop completely to 0, while the 4 cells carrying the c antigen jump dramatically from 2+ to 4+! Which interpretation is correct?",
      options: [
        "The patient has BOTH anti-c (Rh system, ENHANCED by Ficin to 4+) and anti-Fyᵃ (Duffy system, DESTROYED by Ficin to 0); confirm each with selected cells and patient phenotype.",
        "The patient has ONLY anti-Fyᵃ because Ficin enhances Duffy antigens to 4+ and destroys Rh c to 0.",
        "The patient has ONLY anti-c; the 3 cells that dropped to 0 must have been clerical pipetting errors.",
        "The patient has anti-K plus anti-Jkᵃ because Ficin destroys Kell and enhances Kidd.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Pure Enzyme Barber magic! Ficin and Papain cleave outer membrane sialic acid, completely DESTROYING Duffy (Fyᵃ, Fyᵇ) and MNS (M, N, S, s) while strongly ENHANCING Rh (D, C, c, E, e) and Kidd (Jkᵃ, Jkᵇ)! So the 3 c− Fy(a+) cells vanished to 0 (confirming enzyme-sensitive anti-Fyᵃ!) while the 4 c+ cells surged to 4+ (confirming enzyme-enhanced anti-c!).",
      distractorNotes: [
        "Option B reverses the Enzyme Barber rule completely: Ficin DESTROYS Duffy (never enhances) and ENHANCES Rh (never destroys)!",
        "Option C ignores the unmistakable enzyme-destruction fingerprint of Duffy on all three c− Fy(a+) cells — missing anti-Fyᵃ causes severe HTR!",
        "Option D gets Kell wrong: Ficin leaves Kell completely UNAFFECTED (DTT destroys Kell, not Ficin!).",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 11 (Enzyme Panels for Multiple Antibody Identification); CAMLPR DACUM PT-7, EI-1.",
    },
    {
      id: "tm5-q07",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "QA",
      dacumCode: "QA-4",
      difficulty: "applied",
      stem: "An MLT suspects a cold IgM anti-Leᵃ (2+ at RT, AC = 0) is masking an underlying warm antibody and performs soluble antigen neutralization by mixing patient plasma with commercial Lewis substance alongside a parallel Saline Dilution Control (patient plasma + equal volume of 0.9% normal saline). Upon testing against Le(a+) cells, the Lewis-substance test tube reads 0, AND the Saline Dilution Control ALSO reads 0! What is the valid QA interpretation?",
      options: [
        "Valid positive neutralization — anti-Leᵃ is confirmed because both tubes became non-reactive.",
        "Valid neutralization confirming anti-P1 instead of anti-Leᵃ.",
        "INVALID neutralization test — because the saline dilution control also dropped to 0, reactivity disappeared purely from plasma dilution of a weak antibody rather than true antigen neutralization.",
        "The patient must have a warm autoantibody because saline neutralizes IgG autoantibodies.",
      ],
      correctIndex: 2,
      analogyRationale:
        "One of the sharpest Quality Assurance bench traps on the CAMLPR exam! Every soluble neutralization procedure (Saliva for Lewis, Hydatid for P1, Pooled Plasma for Ch/Rg, Urine for Sdᵃ) requires a parallel Saline Dilution Control at the exact same plasma dilution. For neutralization to be VALID, the test tube must drop to 0 while the Saline Dilution Control STAYS POSITIVE! If the saline control also drops to 0, you simply diluted out a weak antibody — INVALID test!",
      distractorNotes: [
        "Option A fails fundamental QA control logic: a negative saline control proves dilution caused the loss of reactivity, NOT specific Lewis antigen binding!",
        "Option B is false: a failed saline control invalidates the entire run — it never identifies a different specificity.",
        "Option D is immunologically false: 0.9% saline does not neutralize IgG warm autoantibodies.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 11 (Neutralization Techniques & Mandatory Saline Control); CAMLPR DACUM QA-4, PT-3.",
    },
    {
      id: "tm5-q08",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "applied",
      stem: "A 69-year-old woman (Hb 68 g/L) has confirmed clinically significant warm IgG anti-E and anti-K, and her physician orders 2 units of crossmatch-compatible RBCs. In the Canadian donor population, the E-negative frequency is approximately 70% (0.70) and the K-negative frequency is approximately 91% (0.91). What is the combined probability of an ABO-compatible random donor unit being both E− and K−, and at least how many units should the MLT plan to antigen-screen to find 2 compatible units?",
      options: [
        "Combined compatibility = 161% (0.70 + 0.91); screen 1 unit.",
        "Combined compatibility = 21% (0.91 − 0.70); screen at least 10 units.",
        "Combined compatibility = 30% (0.30 × 0.09); screen at least 7 units.",
        "Combined compatibility ≈ 64% (0.70 × 0.91 = 0.637); screen at least 4 units (2 ÷ 0.637 = 3.14 → round up to 4 units).",
      ],
      correctIndex: 3,
      analogyRationale:
        "Because Rh (chromosome 1) and Kell (chromosome 7) inherit independently, multiply their individual antigen-negative probabilities: 0.70 (E−) × 0.91 (K−) = 0.637 (~64% of random ABO-compatible donor units are E− K−!). Next, divide the number of units needed (2) by 0.637 = 3.14 units — always round UP to ensure you find at least 2 compatible units, so pull and type at least 4 units!",
      distractorNotes: [
        "Option A adds probabilities instead of multiplying them (a probability can never exceed 100%!).",
        "Option B subtracts probabilities instead of multiplying independent antigen-negative frequencies.",
        "Option C multiplies the antigen-POSITIVE frequencies (0.30 × 0.09 = 0.027, not 30%) instead of the antigen-NEGATIVE frequencies!",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 11 (Calculating Frequency of Compatible Donor Units); CAMLPR DACUM PT-7, PT-8.",
    },
    {
      id: "tm5-q09",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A 47-year-old man recovering from Mycoplasma pneumoniae pneumonia (Hb 92 g/L, initial pre-warmed MCHC 384 g/L) has a Group & Screen showing 4+ reactivity across all 11 adult panel cells at IS/RT, a 3+ Autocontrol, 0 reactivity with Group O cord cells, and weak 1+ polyspecific AHG reactivity. Monospecific DAT is 0 with anti-IgG and 2+ with anti-C3d. Which first-line blood bank technique best eliminates this cold autoantibody interference to detect underlying warm IgG alloantibodies?",
      options: [
        "Strict 37°C Prewarming Technique (prewarm plasma and reagent RBCs separately at 37°C, omit IS/RT reading phases, wash with warm 37°C saline, and test with monospecific anti-IgG AHG).",
        "Treat reagent panel cells with Ficin and read at 4°C to weaken anti-I reactivity.",
        "Perform an acid glycine elution on the patient's RBCs to recover the cold IgM autoantibody for panel testing.",
        "Add PEG potentiator and read immediately at room temperature using polyspecific AHG.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Classic Cold Auto-Anti-I (Adult 4+ / Cord 0, Mycoplasma pneumoniae, high cold-agglutinin MCHC artifact, DAT C3d+ only)! At room temperature, cold IgM anti-I binds RBCs and fixes complement C3d, which carries over into polyspecific AHG! Strict 37°C Prewarming (warming plasma and cells separately before mixing, skipping IS/RT, washing in warm 37°C saline, and using monospecific anti-IgG) prevents anti-I attachment and complement binding so any true warm IgG alloantibody shines through cleanly!",
      distractorNotes: [
        "Option B makes cold anti-I dramatically WORSE: Ficin ENHANCES anti-I, and 4°C is the optimal binding temperature of cold agglutinins!",
        "Option C is inappropriate: the DAT is anti-IgG NEGATIVE (C3d only), and acid elution recovers IgG (not C3d or cold IgM)!",
        "Option D worsens interference: PEG and RT reading with polyspecific AHG amplify cold IgM/complement reactivity instead of eliminating it!",
      ],
      sourceCitation:
        "Harmening 6th Ed. Ch. 11 & 20 (Cold Autoantibodies & Prewarming Technique); OCR Transfusion 100 Q88; CAMLPR DACUM EI-1, PT-3.",
    },
    {
      id: "tm5-q10",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "applied",
      stem: "A 61-year-old woman with Warm Autoimmune Hemolytic Anemia (Hb 74 g/L, indirect bilirubin 64 µmol/L, LDH 890 U/L, haptoglobin <0.10 g/L) has a strongly positive DAT (3+ anti-IgG, 1+ anti-C3d), and an acid eluate prepared from her RBCs reacts 3+ uniformly across all 11 panel cells. Surprisingly, her routine plasma antibody screen is completely NEGATIVE (0). What explains the negative antibody screen?",
      options: [
        "Polyspecific AHG cannot detect warm IgG autoantibodies in patient plasma.",
        "The patient's warm autoantibody is strictly IgM and therefore cannot react at AHG.",
        "All circulating warm autoantibody has already bound onto the patient's own RBCs in vivo, leaving no free unbound autoantibody detectable in plasma.",
        "Acid elution artificially creates panreactive antibodies out of normal plasma albumin.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Grounded directly in OCR Transfusion 100 Q44! In Warm AIHA, the patient's own RBCs act like giant sponges soaking up autoantibody straight out of circulation. When antigen binding sites on circulating RBCs exceed the rate of autoantibody production, ALL warm autoantibody binds to patient RBCs in vivo (giving a 3+ IgG DAT and a 3+ panreactive eluate!), leaving virtually zero free autoantibody in plasma — hence a completely negative routine antibody screen!",
      distractorNotes: [
        "Option A is false: polyspecific AHG contains anti-IgG and readily detects free warm IgG antibodies whenever present in plasma.",
        "Option B is false: Warm AIHA is mediated by warm-reactive IgG (3+ anti-IgG DAT!), not IgM.",
        "Option D is false: acid elution simply lowers pH to dissociate already-bound IgG antibodies off sensitized RBCs (always validated with a last-wash supernatant negative control!).",
      ],
      sourceCitation:
        "OCR-Verified Transfusion 100 Recall Q44 (Warm Autoantibody Negative Screen / Positive DAT & Eluate); Harmening 6th Ed. Ch. 20; CAMLPR DACUM EI-2.",
    },
    {
      id: "tm5-q11",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "case",
      stem: "A 52-year-old woman with severe Warm AIHA (Hb 71 g/L) has 3+ panreactivity across all 11 panel cells at AHG, a 3+ Autocontrol, a 3+ IgG DAT, and a panreactive acid eluate. Chart review reveals she received 2 units of RBCs 10 days ago at a referring hospital. What is the primary clinical purpose of performing adsorption on her plasma, and WHICH adsorption method MUST be used?",
      options: [
        "Purpose: identify warm autoantibody specificity; Method: Warm Autoadsorption using ZZAP-treated autologous RBCs.",
        "Purpose: remove the warm autoantibody from plasma to detect clinically significant underlying alloantibodies; Method: Differential Alloadsorption using 3 phenotyped allogeneic donor RBC sets (NEVER autoadsorption because she was transfused within 3 months!).",
        "Purpose: find donor RBC units that react negative with the warm autoantibody; Method: Cold Autoadsorption at 4°C.",
        "Purpose: remove complement C3d from plasma; Method: Secretor saliva neutralization.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Two classic board rules combined into one case (OCR Transfusion 100 Q65 & Q66 + the 3-Month Gate)! First, the #1 purpose of adsorption in Warm AIHA is ALWAYS to strip out the warm autoantibody so you can detect and rule out hidden clinically significant UNDERLYING ALLOANTIBODIES! Second, because she was transfused 10 days ago (within the past 3 months!), circulating donor RBCs in her blood could accidentally adsorb out a real alloantibody if you attempted autoadsorption — so you MUST perform Differential Alloadsorption with 3 phenotyped donor RBC sets (e.g., R₁R₁, R₂R₂, rr)!",
      distractorNotes: [
        "Option A violates the 3-month rule: Warm Autoadsorption is strictly CONTRAINDICATED when a patient received RBCs within the past 3 months!",
        "Option C gets both the goal and method wrong: WAA reacts with almost all donor RBCs, and 4°C cold adsorption targets cold IgM anti-I, not 37°C warm IgG WAA.",
        "Option D misapplies Lewis saliva neutralization to Warm AIHA.",
      ],
      sourceCitation:
        "Harmening 6th Ed. Ch. 11 & 20 (Autoadsorption vs. Alloadsorption); OCR Transfusion 100 Q65 & Q66; CAMLPR DACUM PT-3, EI-4.",
    },
    {
      id: "tm5-q12",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian Blood Services / CSTM Anti-CD38 (Daratumumab / Isatuximab) Guidelines mandate 0.2M DTT-treated reagent RBCs for antibody detection AND K-negative RBC transfusion unless the patient is confirmed K-positive!",
      stem: "A 66-year-old man with Multiple Myeloma receiving Daratumumab (anti-CD38 monoclonal antibody) requires 2 units of RBCs for symptomatic anemia (Hb 72 g/L). His ABO/Rh typing is normal, yet his antibody screen and all 11 panel cells react 1+ to 2+ at AHG while his Autocontrol and DAT are NEGATIVE. Treating reagent panel cells with 0.2M DTT eliminates all reactivity (0 across all 11 cells). His pre-therapy Kell status is unknown. Under 2026 Canadian CBS/CSTM guidelines, what RBC selection rule is mandatory?",
      options: [
        "Issue random ABO/Rh-compatible units via Electronic Crossmatch because the negative DTT panel rules out all warm alloantibodies including anti-K.",
        "Refuse RBC transfusion until Daratumumab clears from circulation over the next 6 months.",
        "Issue Fy(a−b−) RBCs exclusively because 0.2M DTT selectively destroys Duffy antigens while leaving Kell intact.",
        "Issue K-NEGATIVE ABO/Rh-compatible RBCs (crossmatch-compatible via DTT or phenotypically matched per protocol) because 0.2M DTT destroys Kell antigens alongside CD38, making it impossible to rule out anti-K unless the patient is confirmed K-positive!",
      ],
      correctIndex: 3,
      analogyRationale:
        "The single hottest modern Transfusion Medicine update for 2026! Daratumumab and Isatuximab (anti-CD38) cause 1+–2+ panreactivity in IAT with a characteristically NEGATIVE Autocontrol & DAT! Treating reagent cells with 0.2M DTT denatures CD38 disulfide bonds and clears the fog — BUT 0.2M DTT ALSO destroys Kell antigens! Therefore, anti-K can NEVER be ruled out by a DTT-treated panel alone, so Canadian standards mandate issuing K-negative RBCs unless pre-therapy phenotyping or CBS molecular genotyping confirms the patient is K-positive!",
      distractorNotes: [
        "Option A falls straight into the lethal Kell trap: 0.2M DTT destroys Kell, so anti-K is NOT ruled out and Electronic Crossmatch is unsafe without confirmed K+ status / validated protocol!",
        "Option B endangers a severely symptomatic anemic patient (Hb 72 g/L) — DTT resolution and K-negative/phenotypically matched units allow safe, timely transfusion!",
        "Option C confuses DTT with Ficin: Ficin destroys Duffy and spares Kell, whereas 0.2M DTT destroys Kell and spares Duffy!",
      ],
      sourceCitation:
        "Canadian Blood Services (CBS) & CSTM Guidelines for Patients Receiving Anti-CD38 Monoclonal Antibody Therapy (2025–2026); CAMLPR DACUM EI-2, EI-4.",
    },
    {
      id: "tm5-q13",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "QA",
      dacumCode: "QA-8",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian CSA Z902 standards permit up to 96 hours (4 days) pre-transfusion specimen validity (vs. US 72 hours) AND mandate lifelong honoring of historical clinically significant antibodies in the LIS!",
      stem: "A 54-year-old woman (Hb 76 g/L; transfused 6 weeks ago) has a properly labeled EDTA Group & Screen specimen collected 84 hours ago that shows a NEGATIVE current antibody screen. However, a mandatory LIS historical check reveals a confirmed anti-Jkᵃ documented 2 years ago. Under 2026 Canadian CSA Z902 standards, which action is strictly correct?",
      options: [
        "Accept the 84-hour specimen (valid up to 96 hours under CSA Z902), honor the historical anti-Jkᵃ FOR LIFE, select Jk(a−) RBCs, and perform a full AHG crossmatch (do NOT use Electronic Crossmatch!).",
        "Reject the 84-hour specimen immediately because CSA Z902 enforces a strict 72-hour maximum validity limit.",
        "Accept the 84-hour specimen and issue random ABO-compatible RBCs via Electronic Crossmatch because today's antibody screen is completely negative.",
        "Ignore the 2-year-old anti-Jkᵃ record because Kidd antibodies permanently vanish after 12 months and do not cause secondary responses.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Double Canadian CSA Z902 mastery! First, unlike older US AABB textbooks (72 hours), Canadian CSA Z902 grants up to **96 hours (4 days)** of pre-transfusion specimen validity when a patient was transfused or pregnant within the past 3 months — so an 84-hour specimen is completely VALID! Second, Kidd ('hides in the shadows') notoriously fades below detection yet triggers explosive C3d/IgG DHTRs on re-exposure; therefore, ANY historical clinically significant antibody in the LIS MUST be honored for life with Ag-negative RBCs and a FULL AHG crossmatch!",
      distractorNotes: [
        "Option B applies the outdated US 72-hour textbook rule instead of the 2026 Canadian CSA Z902 96-hour specimen validity rule!",
        "Option C violates both CSA Z902 electronic crossmatch exclusion criteria and basic Kidd safety — Electronic Crossmatch is strictly forbidden if ANY current OR historical clinically significant antibody exists!",
        "Option D is dead opposite to reality: Kidd antibodies are the #1 cause of fatal anamnestic Delayed Hemolytic Transfusion Reactions!",
      ],
      sourceCitation:
        "CSA Z902: Blood and Blood Components (96-Hour Specimen Validity & Historical Antibody Rules); CSTM Standards (2026); CAMLPR DACUM QA-8, EI-4.",
    },
    {
      id: "tm5-q14",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "QA",
      dacumCode: "QA-5",
      difficulty: "applied",
      stem: "An MLT prepares a batch of 0.2M DTT-treated reagent RBCs to resolve Daratumumab (anti-CD38) interference on an 11-cell antibody panel. Which paired Quality Control (QC) check validates that the 0.2M DTT treatment successfully cleaved disulfide bonds WITHOUT damaging non-target RBC antigens?",
      options: [
        "Test a K+ treated cell with anti-K (must stay 4+) and an Fy(a+) treated cell with anti-Fyᵃ (must drop to 0).",
        "Test a known K+ treated cell with anti-K (MUST drop to 0, proving disulfide cleavage succeeded) AND a known E+ (or D+) treated cell with anti-E (or anti-D) (MUST stay strongly positive, proving membrane/Rh integrity was preserved).",
        "Test patient plasma with Group A1 cells and Group B cells at immediate spin only.",
        "Test a Jk(a+b−) treated cell in 2M urea for 30 minutes to confirm resistance to osmotic lysis.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Textbook Canadian blood bank reagent QC! Whenever you chemically modify reagent RBCs with 0.2M DTT, you must validate BOTH sides of the reaction: (1) Denaturation/Positive-action control — a known K+ cell treated with 0.2M DTT MUST lose reactivity (0) with anti-K, proving disulfide cleavage worked (which mirrors CD38 denaturation!); and (2) Integrity control — a known E+ or D+ treated cell MUST stay strongly positive with anti-E or anti-D, proving the DTT did not cause non-specific hemolysis or destroy enzyme/DTT-resistant target antigens!",
      distractorNotes: [
        "Option A has both controls backwards: 0.2M DTT destroys Kell (must drop to 0, not stay 4+) and leaves Duffy intact (Ficin destroys Duffy, not DTT!).",
        "Option C checks ABO reverse typing, which gives zero validation of DTT disulfide cleavage on reagent panel RBCs.",
        "Option D describes the 2M urea screening test for rare Kidd-null Jk(a−b−) RBCs, unrelated to DTT reagent QC!",
      ],
      sourceCitation:
        "Canadian Blood Services / CSTM 0.2M DTT Reagent Cell SOP & QC Standards (2026); Harmening 6th Ed. Ch. 11; CAMLPR DACUM QA-5, PT-2.",
    },
    {
      id: "tm5-q15",
      discipline: "transfusion",
      moduleId: "tm-5",
      dacumDomain: "QA",
      dacumCode: "QA-4",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "CRITICAL Canadian vs. US distinction: CSA Z902 / CBS enforces irradiated RBC expiry at 14 days post-irradiation OR 28 days from collection, whichever comes FIRST (stricter than US AABB 28 days post-irradiation!).",
      stem: "A Multiple Myeloma patient on Daratumumab therapy with confirmed anti-E is preparing for an autologous hematopoietic stem-cell transplant and requires irradiated, E-negative, K-negative RBCs. The blood bank selects a compatible E− K− RBC unit that was collected 18 days ago (Day 18) and gamma-irradiates it today. Under 2026 Canadian CSA Z902 / CBS standards, what is the maximum remaining shelf life and exact expiry day of this irradiated RBC unit?",
      options: [
        "28 days from today (expires on Day 42 from collection — original CPD/SAGM expiry).",
        "14 days from today (expires on Day 32 from collection).",
        "10 days from today (expires on Day 28 from collection — because CSA Z902 enforces 14 days post-irradiation OR 28 days from collection, whichever comes FIRST!).",
        "24 hours from today (all irradiated RBCs in Canada expire within 24 hours regardless of age).",
      ],
      correctIndex: 2,
      analogyRationale:
        "Never miss this classic Canadian CSA Z902 math question! Gamma irradiation damages the RBC membrane Na⁺/K⁺-ATPase pump, accelerating potassium leakage into the supernatant. Canadian CSA Z902 / CBS standards enforce a strict dual cap: **14 days post-irradiation OR 28 days from collection, whichever comes FIRST**! Here: Day 18 + 14 days = Day 32, which EXCEEDS the 28-day collection cap! Therefore, Day 28 from collection governs — giving exactly **10 days** of remaining shelf life (28 − 18 = 10 days)!",
      distractorNotes: [
        "Option A applies the US AABB rule (28 days post-irradiation up to original Day 42 expiry) — WRONG in Canada under CSA Z902!",
        "Option B checks only the 14-day post-irradiation clock (18 + 14 = 32) and forgets the strict 28-day-from-collection cap!",
        "Option D confuses routine adult irradiated RBC expiry (14d post-irr / 28d collection) with washed RBCs (24 hours) or neonatal intrauterine/large-volume hyperkalemia precautions.",
      ],
      sourceCitation:
        "CSA Z902: Blood and Blood Components (Irradiated RBC Expiry); Canadian Blood Services Clinical Guide to Transfusion (2026); CAMLPR DACUM QA-4, PT-9.",
    },
  ],
  sources: [
    "CAMLPR Transfusion Medicine DACUM Competency Profile (Feb 2025): PT-3, PT-6, PT-7, PT-8, EI-1, EI-2, EI-4, QA-4, QA-5, QA-8",
    "Harmening D.M., Modern Blood Banking & Transfusion Practices, 6th Ed. (2012) — Chapters 11 & 20 (Antibody Detection/ID, Special Techniques, Autoantibodies & Elution)",
    "Canadian Blood Services (CBS) Clinical Guide to Transfusion, Extended Molecular RBC Genotyping & Anti-CD38 (Daratumumab/Isatuximab) Guidelines (2025–2026)",
    "CSA Z902: Blood and Blood Components & CSTM Standards for Hospital Transfusion Services (96-Hour Specimen Validity, Historical Antibodies, 14d/28d Irradiated RBC Expiry)",
    "OCR-Verified Transfusion 100 Exam Recalls (Q44, Q65, Q66, Q67, Q85, Q88) and ML7111 Transfusion Science Syllabus",
  ],
};
