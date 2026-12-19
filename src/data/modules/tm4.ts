import type { StudyModule } from "@/types/portal";

export const TM4_MODULE: StudyModule = {
  id: "tm-4",
  code: "TM-4",
  discipline: "transfusion",
  order: 4,
  title:
    "Other Major Blood Group Systems (Kell, Duffy, Kidd, MNS, Lewis, P1PK, Ii & Lutheran)",
  subtitle:
    "The Blood Bank Memory Palace: warm IgG danger systems (Kell DTT sensitivity, Duffy enzyme destruction & malaria link, Kidd delayed hemolytic reactions) vs. cold IgM systems (Lewis adsorption, M/N dosage, P1 hydatid neutralization, I/i, and Donath-Landsteiner PCH).",
  status: "ready",
  releasePhase: 3,
  estimatedMinutes: 95,
  dacumDomains: ["PT", "EI"],
  dacumSummary:
    "PT-3, PT-6, PT-7, PT-8 · EI-1, EI-2, EI-3, EI-4, EI-5 (Feb 2025 CAMLPR Transfusion DACUM)",
  audioUrl: "/audio/tm-4.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "The Two-Wing Blood Bank Memory Palace & The Kell Disulfide Vault",
      startSec: 0,
      analogyId: "tm4-a1",
      summary:
        "Warm IgG 37°C/AHG danger systems vs. Cold IgM RT systems, master enzyme and dosage mnemonics, Kell (K/k, Kp, Js) DTT/AET sensitivity, anti-K erythropoiesis-suppressing HDFN, McLeod phenotype (XK/acanthocytes/CGD), and Canadian prophylactic K-negative matching.",
    },
    {
      index: 1,
      title: "Warm Danger Wing: Duffy (Malaria Link), Kidd (DHTR & 2M Urea) & Split MNS",
      startSec: 260,
      analogyId: "tm4-a2",
      summary:
        "Duffy Ficin/Papain destruction and Fy(a-b-) resistance to P. vivax/P. knowlesi, Kidd anamnestic C3d/IgG delayed hemolytic transfusion reactions and 2M urea resistance, and MNS split between Glycophorin A (cold M/N) and Glycophorin B (warm S/s/U).",
    },
    {
      index: 2,
      title: "Bench Detective Strategy: Enzyme (Ficin/Papain) & DTT Reagent Tree",
      startSec: 560,
      analogyId: "tm4-a2",
      treeId: "tm4-tree-1",
      summary:
        "Cracking antibody panels rapidly by enzyme destruction (Duffy, MNS) vs. enhancement (Rh, Kidd, Lewis, P1, I) vs. DTT disulfide cleavage (Kell), plus ZZAP pitfalls and homozygous screening cell dosage rules.",
    },
    {
      index: 3,
      title: "Cold IgM Wing: Lewis Renters, P1PK, Donath-Landsteiner PCH, I/i & Lutheran",
      startSec: 860,
      analogyId: "tm4-a3",
      treeId: "tm4-tree-2",
      summary:
        "Lewis plasma adsorption and Le/Se secretor genetics, pregnancy Le(a-b-) and saliva neutralization, P1 hydatid cyst fluid neutralization, Donath-Landsteiner biphasic IgG anti-P in PCH, anti-I (Mycoplasma) vs. anti-i (EBV), and Lutheran anti-Lu^a mixed-field clumps.",
    },
    {
      index: 4,
      title: "2026 Canada CBS Extended Genotyping, Cold Policy & 5-Question Rapid-Fire Drill",
      startSec: 1140,
      analogyId: "tm4-a1",
      treeId: "tm4-tree-2",
      summary:
        "Canadian Blood Services molecular RBC genotyping (FY GATA-1, JK, KEL, RHCE) for Sickle Cell Disease, avoiding redundant donor typing for cold clinically insignificant antibodies, and a 5-question oral Memory Palace drill.",
    },
  ],
  podcastTranscript: [
    // CHAPTER 0: The Two-Wing Blood Bank Memory Palace & The Kell Disulfide Vault (Turns 1-12)
    {
      id: "tm4-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Transfusion Medicine Module Four! Today we unlock all the major blood group systems beyond A B O and R h: Kell, Duffy, Kidd, M N S, Lewis, P one P K, I and little i, and Lutheran in one unforgettable framework!",
    },
    {
      id: "tm4-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Dr. Maya, thank goodness! Whenever I open a book to these eight systems, my brain turns into alphabet soup. I mix up which ones Ficin destroys, which ones D T T destroys, which ones show dosage, and which ones cause hemolytic transfusion reactions!",
    },
    {
      id: "tm4-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Forget rote memorization, Sam, and step inside our Two-Wing Blood Bank Memory Palace! Turn left into the red-hot Warm I g G Danger Wing at thirty seven degrees Celsius and A H G! Turn right into the chilly blue Cold I g M Wing at room temperature and immediate spin!",
    },
    {
      id: "tm4-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Oh, I see that floor plan clearly! The Warm I g G Danger Wing at thirty seven degrees Celsius and A H G causes hemolytic transfusion reactions and fetal disease. The Cold I g M Wing at room temperature is usually clinically insignificant unless reacting at thirty seven degrees Celsius!",
    },
    {
      id: "tm4-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on! Inside the Warm I g G Danger Wing live Kell, Duffy, Kidd, R h, and the bottom half of M N S: big S, little s, and U. Inside the Cold I g M Wing live Lewis, the top half of M N S meaning M and N, P one, I and little i, and Lutheran L u a, plus one sneaky two-temperature assassin visiting from the P system that we will expose later!",
    },
    {
      id: "tm4-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Before we tour each room, hand me the two master keys on our keychain: the Enzyme Rule and the Dosage Rule! Those two bench tools show up on practically every single C A M L P R antibody panel question.",
    },
    {
      id: "tm4-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Engrave both chants onto your keychain right now! First, the Enzyme Barber chant for Ficin and Papain: Duffy and M N S fall off in Ficin and Papain, while R h, Kidd, Lewis, P one, and I shine brighter! And Kell just stands there completely unaffected by enzymes. Second, the Dosage chant: Kidds Must Eat R h, plus Duffy! That covers Kidd, M N S, R h C, c, E, e, and Duffy, while big D, Kell, Lewis, and P one do NOT show dosage!",
    },
    {
      id: "tm4-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, that ties right back to the classic Transfusion one hundred recall! Why must commercial antibody screening cells carry homozygous expression of antigens like J k a, F y a, M, and little c? Because weak dosage-dependent antibodies may fail to agglutinate heterozygous single-dose cells completely and only react with homozygous double-dose cells!",
    },
    {
      id: "tm4-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Exactly right! Now enter Room One of the Warm Danger Wing: the Kell Disulfide Vault! Big K and little k, also called Cellano, plus K p a, K p b, J s a, and J s b. Big K appears in only about nine percent of White donors and two percent of Black donors, yet it is the second most immunogenic red cell antigen after R h D!",
    },
    {
      id: "tm4-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Second most immunogenic after D! So anti big K is a heavy-hitting warm I g G antibody that causes severe transfusion reactions. Since Ficin and Papain leave Kell completely alone, what reagent actually destroys Kell antigens on the red blood cell?",
    },
    {
      id: "tm4-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Sulfhydryl reagents! Picture Kell antigens as heavy steel padlocks held shut by intramolecular disulfide bonds. Ficin and Papain bounce right off, but thiol bolt-cutters like D T T, two mercaptoethanol, A E T, and Z Z A P snap those disulfide bonds wide open and completely destroy Kell reactivity! And listen to anti big K's unique twist in fetal disease: unlike anti D, which destroys mature circulating fetal red cells, anti big K directly suppresses early fetal erythropoiesis right inside the fetal marrow and liver!",
    },
    {
      id: "tm4-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Whoa, stop and lock that in! Because anti big K suppresses early erythroid progenitors rather than mainly lysing mature circulating cells, the fetus develops severe anemia with surprisingly LOW reticulocytes and LOW amniotic fluid bilirubin! Now tell me about the McLeod phenotype versus Kell null and Canada's twenty twenty six Kell policy!",
    },
    // CHAPTER 1: Warm Danger Wing — McLeod, Duffy, Kidd & Split MNS (Turns 13-24)
    {
      id: "tm4-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Two board favorites! First, the McLeod phenotype is an X-linked absence of the X K protein carrying K x antigen. Without X K, Kell drops sharply, giving spiky acanthocytes, X-linked Chronic Granulomatous Disease, and late-onset neuroacanthocytosis. Contrast that with autosomal recessive K zero null cells, which show enhanced K x and normal red cell morphology! Second, twenty twenty six Canadian guidelines mandate prophylactic K-negative red cells for females of childbearing potential!",
    },
    {
      id: "tm4-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Prophylactic K-negative red cells for females of childbearing potential, disulfide bonds cut by D T T, and X-linked McLeod acanthocytes with C G D! Now take me into Room Two of the Warm Danger Wing: Duffy, F y a and F y b!",
    },
    {
      id: "tm4-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Welcome to the Duffy Conservatory! Remember our Enzyme Barber chant: Duffy falls off in enzymes! Both F y a and F y b stick out prominently on the membrane and get completely destroyed by Ficin and Papain. Anti F y a and anti F y b are warm I g G antibodies reactive at thirty seven degrees Celsius and A H G, show clear dosage, and cause both hemolytic transfusion reactions and hemolytic disease of the fetus and newborn!",
    },
    {
      id: "tm4-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And Duffy carries one of the coolest evolutionary stories in all of hematology and microbiology! Why is the F y a negative b negative phenotype found in about sixty eight percent of African ancestry populations and over ninety five percent in West Africa?",
    },
    {
      id: "tm4-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Because the Duffy glycoprotein acts as the front-door docking receptor that the malaria parasites Plasmodium vivax and Plasmodium knowlesi require to invade red blood cells! Silencing erythroid Duffy through a G A T A one promoter mutation locks those parasites out, giving F y a negative b negative individuals powerful natural resistance to Plasmodium vivax and Plasmodium knowlesi! Notice it does NOT block Plasmodium falciparum, which is a classic C A M L P R distractor!",
    },
    {
      id: "tm4-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Plasmodium vivax and Plasmodium knowlesi use Duffy as their front door, never falciparum! Now open Room Three of the Warm Danger Wing, the creepiest chamber in the whole palace: the Kidd Shadow Chamber!",
    },
    {
      id: "tm4-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Never forget this three-word warning: Kidd hides in the shadows! Anti J k a and anti J k b are the notorious number one cause of severe Delayed Hemolytic Transfusion Reactions! Here is how Kidd ambushes the blood bank: after initial immunization, Kidd plasma titers plummet rapidly below detectable levels within weeks or months, so the patient returns with a completely negative routine antibody screen!",
    },
    {
      id: "tm4-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "So the pre-transfusion screen misses it completely, we transfuse J k a positive units, and five to fourteen days later memory B cells erupt with an anamnestic I g G surge! And Kidd loves activating complement C three d, right?",
    },
    {
      id: "tm4-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Yes! Kidd binds complement C three d aggressively, triggering intravascular and extravascular hemolysis! Eight days post-transfusion, hemoglobin drops twenty to thirty grams per liter, indirect bilirubin spikes, haptoglobin crashes, and D A T turns positive for I g G and C three d! Kidd shows strong dosage, enhances with enzymes, and requires lifelong J k negative red cells!",
    },
    {
      id: "tm4-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And never forget Kidd's famous chemistry party trick! Because the Kidd glycoprotein is a red cell urea transporter, rare J k a negative b negative null cells resist osmotic lysis in two molar urea for up to thirty minutes, whereas normal red cells lyse in just a few minutes!",
    },
    {
      id: "tm4-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Spot on! That two molar urea lysis test screens donors for rare J k a negative b negative units! Now cross the hallway bridge into our Split-Personality M N S Townhouse! Upstairs on tall Glycophorin A live M and N: cold I g M antibodies with dramatic dosage, destroyed by enzymes, and usually clinically insignificant unless reacting at thirty seven degrees Celsius, with some anti M even showing a p H effect reacting strongest around p H six point five!",
    },
    {
      id: "tm4-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And downstairs on shorter Glycophorin B live big S, little s, and U! Unlike cold M and N, anti big S, anti little s, and anti U are warm I g G antibodies at thirty seven degrees Celsius and A H G causing serious transfusion reactions and fetal disease! Big S and little s are enzyme-sensitive while deep U hugs the membrane and resists enzymes, and rare S negative s negative U negative occurs in about one point five percent of African ancestry!",
    },
    // CHAPTER 2: Bench Detective Strategy — Enzyme & DTT Tree (Turns 25-36)
    {
      id: "tm4-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now let us put our Warm Wing knowledge straight to work on our first interactive Decision Tree: the Enzyme and D T T Reagent Detective Tree! Imagine an eleven-cell antibody panel lights up on night shift, so you run Ficin or Papain enzyme-treated panel cells alongside D T T-treated cells. How do proteases alter the red cell membrane?",
    },
    {
      id: "tm4-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Like an aggressive barber! Ficin and Papain shave off negatively charged sialic acid bristles from the red cell surface. That drops the zeta potential so red cells move closer together and deeper antigens react much stronger, while tall outer antigens sitting on the tips get chopped completely off!",
    },
    {
      id: "tm4-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Flawless! So Branch One of our Detective Tree: after Ficin or Papain treatment, every single positive panel reaction suddenly drops to zero! Who just got sheared clean off?",
    },
    {
      id: "tm4-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Duffy and M N S! Specifically F y a, F y b, M, N, and big S or little s! Then thermal phase splits them neatly: warm thirty seven degrees Celsius A H G with dosage points to Duffy or big S and little s, while cold immediate spin or room temperature with screaming dosage points to M or N!",
    },
    {
      id: "tm4-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Remember two tiny exceptions sharp exam writers adore: F y three resists enzymes, and U resists enzymes because it hugs the lipid bilayer! Now give me Branch Two of our Detective Tree: what if weak one plus reactions suddenly jump to crisp three plus or four plus after Ficin or Papain?",
    },
    {
      id: "tm4-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "R h, Kidd, Lewis, P one, and I shine brighter! If an enzyme-enhanced antibody reacts warmly at thirty seven degrees Celsius and A H G, I immediately hunt for R h antibodies like anti E or anti little c, OR sneaky Kidd anti J k a and anti J k b! If it reacts cold at room temperature or immediate spin, I suspect Lewis, P one, or cold auto anti I!",
    },
    {
      id: "tm4-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now Branch Three, our ultimate reagent detective step! Your panel shows crisp three plus reactivity at A H G, and after Ficin or Papain treatment, the reactions stay completely unchanged at three plus: neither destroyed nor dramatically boosted. Which reagent do you grab next?",
    },
    {
      id: "tm4-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Zero point two molar D T T or A E T to test disulfide-bond stability! If reactivity drops flat to zero after D T T while my known K-positive control cell also turns negative, boom, I have proven the Kell blood group system!",
    },
    {
      id: "tm4-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now catch this classic C A M L P R bench trap! What if a junior technologist skips plain Ficin and plain D T T, treats the cells with Z Z A P alone, watches reactivity vanish, and immediately reports it MUST be anti big K?",
    },
    {
      id: "tm4-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Bust that trap immediately! Z Z A P is a dual cocktail containing BOTH D T T AND a proteolytic enzyme like Ficin or Papain! So Z Z A P wipes out Kell via D T T AND simultaneously wipes out Duffy and M N S via the enzyme! You can never claim Kell from Z Z A P alone without testing plain enzymes separately!",
    },
    {
      id: "tm4-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Brilliant catch! And think how valuable Ficin is on complex multi-antibody mixtures: if anti F y a is masking an underlying anti J k a or anti big K, Ficin cleanly erases the anti F y a interference while boosting anti J k a up to four plus and leaving anti big K completely intact!",
    },
    {
      id: "tm4-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Enzymes act like a precision spotlight filter on messy antibody mixtures! And always honor dosage during panel rule-outs: never cross out Kidd, Duffy, M N S, or R h C, c, E, e using a heterozygous single-dose cell!",
    },
    // CHAPTER 3: Cold IgM Wing — Lewis, P1PK, Donath-Landsteiner PCH, I/i & Lutheran (Turns 37-48)
    {
      id: "tm4-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Warm Wing officially mastered! Now zip up your winter coat and enter the chilly blue Cold I g M Wing! Room One is the Lewis Apartment Complex, anchored by three magic words that solve every Lewis question: Renters, not owners!",
    },
    {
      id: "tm4-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Renters, not owners! Meaning Lewis antigens are NOT integral red cell membrane structures made by bone marrow precursors! Instead, soluble Lewis glycosphingolipids are synthesized by gastrointestinal tissue cells, secreted into plasma, and passively adsorbed onto the red cell surface!",
    },
    {
      id: "tm4-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Exactly! And because Lewis depends on the Lewis gene F U T three partnering with the Secretor gene F U T two on chromosome nineteen, memorize all three adult outcomes! Lewis plus Secretor produces L e a negative b positive, our most common adult phenotype! Lewis plus non-secretor produces L e a positive b negative! And double recessive little l e little l e produces L e a negative b negative regardless of secretor status!",
    },
    {
      id: "tm4-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Why do pregnant women so frequently show up in the blood bank typing as L e a negative b negative and forming cold anti L e a or anti L e b, and does that ever threaten the fetus?",
    },
    {
      id: "tm4-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Zero threat to the fetus! Pregnancy raises plasma volume and plasma lipoproteins, pulling those rented Lewis glycolipids off maternal red cells back into the plasma so she transiently types L e a negative b negative! And anti L e a and anti L e b NEVER cause hemolytic disease of the fetus and newborn because they are cold I g M that cannot cross the placenta AND newborn red cells are naturally L e a negative b negative!",
    },
    {
      id: "tm4-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And on the bench, Lewis antibodies enhance with enzymes and get neutralized cleanly by secretor saliva! Just remember to always run a parallel saline dilution control so you prove true neutralization rather than simple dilution, revealing any hidden warm I g G antibodies underneath!",
    },
    {
      id: "tm4-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Smart quality-control habit, Sam! Now glide into Room Two: the P one P K and Globoside Gallery! Benign anti P one is a common cold I g M antibody in P one negative individuals, enhanced by enzymes, and neutralized by the weirdest reagent in laboratory medicine: hydatid cyst fluid from sheep tapeworm Echinococcus granulosus, or pigeon egg white! Bonus neutralization pearls: pooled human plasma neutralizes Chido and Rodgers, and human urine neutralizes anti S d a!",
    },
    {
      id: "tm4-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Saliva neutralizes Lewis, hydatid cyst fluid or pigeon egg white neutralizes P one, pooled plasma neutralizes Chido and Rodgers, and urine neutralizes S d a! Now warn me about the lethal cousin right beside P one: the Donath-Landsteiner hemolysin, plus rare anti P P one P k!",
    },
    {
      id: "tm4-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Meet our Two-Temperature Assassin: auto anti big P, the Donath-Landsteiner biphasic I g G hemolysin causing Paroxysmal Cold Hemoglobinuria, or P C H, classically in children after a viral infection! This biphasic I g G binds red cells and primes complement in the COLD at four degrees Celsius, then LYSES those red cells upon WARMING to thirty seven degrees Celsius! And note that rare little p null women making anti P P one P k suffer early spontaneous abortions!",
    },
    {
      id: "tm4-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "So the Donath-Landsteiner test incubates serum with P-positive cells and complement at four degrees Celsius for thirty minutes, then warms to thirty seven degrees Celsius for thirty minutes to reveal dramatic hemolysis, while the thirty seven degrees Celsius control stays negative! Plus the child's D A T is classically C three d positive only because I g G elutes off at thirty seven degrees Celsius! Now give me Room Three: Big I versus Little i!",
    },
    {
      id: "tm4-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Easiest hook in blood banking: Big I is for Adults, Little i is for Infants and Cord blood! Over the first eighteen months of life, straight linear little i chains branch into Big I chains! So cold I g M auto anti Big I, famously linked to Mycoplasma pneumoniae, clumps ADULT cells four plus and CORD cells zero or weak! Meanwhile cold I g M auto anti little i, famously linked to Epstein-Barr Virus Infectious Mononucleosis, clumps CORD cells four plus and ADULT cells zero or weak!",
    },
    {
      id: "tm4-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Mycoplasma pneumoniae equals anti Big I hitting Adult cells four plus, and E B V Mono equals anti little i hitting Cord cells four plus! Finish our Cold Wing tour with Room Four: Lutheran!",
    },
    // CHAPTER 4: Lutheran, 2026 Canada Updates & 5-Question Rapid-Fire Drill (Turns 49-60)
    {
      id: "tm4-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Anti L u a is the king of loose, shiny, mixed-field agglutinates at room temperature, rarely causing fetal disease, while anti L u b is warm I g G against a ninety nine point eight percent high-prevalence antigen! Now for twenty twenty six Canada Update One: Canadian Blood Services uses extended molecular red cell genotyping for F Y, J K, K E L, G Y P B, and R H C E in Sickle Cell Disease patients, solving recent-transfusion interference AND catching the G A T A one F Y B mutation so tissue-positive patients do not waste scarce F y b negative units!",
    },
    {
      id: "tm4-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Extended molecular genotyping bypassing recent transfusions and protecting scarce F y b negative inventory is pure Canadian gold! Give me twenty twenty six Canada Update Two for cold antibodies before our five-question oral drill!",
    },
    {
      id: "tm4-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Update Two: under twenty twenty six C S T M and Canadian Blood Services standards, do NOT antigen-type donor units for cold anti L e a, anti L e b, anti P one, or cold anti M when non-reactive at thirty seven degrees Celsius and A H G; issue units crossmatch-compatible at thirty seven degrees Celsius and A H G! Now, Rapid-Fire Question One: which warm I g G antibody survives Ficin, vanishes in D T T, suppresses fetal erythropoiesis, and drops in McLeod acanthocytes?",
    },
    {
      id: "tm4-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Kell, specifically anti big K! Disulfide bonds snap in D T T while Ficin leaves Kell intact, anti big K suppresses early fetal marrow progenitors causing severe anemia with low reticulocytes and low bilirubin, and X-linked X K absence causes McLeod phenotype with acanthocytes and C G D! Hit me with Question Two!",
    },
    {
      id: "tm4-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Nailed it! Question Two: eight days post-transfusion, hemoglobin drops thirty grams per liter, D A T turns positive for I g G and C three d, and an enzyme-enhanced dosage antibody surges after a negative pre-transfusion screen! Which system hides in the shadows, and what chemical do its null cells resist?",
    },
    {
      id: "tm4-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Kidd, anti J k a or anti J k b! Number one delayed hemolytic transfusion reaction culprit, activates complement C three d, requires lifelong antigen-negative units flagged permanently in the L I S, and J k a negative b negative urea-transporter null cells resist lysis in two molar urea! Give me Question Three!",
    },
    {
      id: "tm4-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question Three: which two systems fall off in Ficin and Papain, which one resists Plasmodium vivax via F y a negative b negative, and how does M N S split between Glycophorin A and Glycophorin B?",
    },
    {
      id: "tm4-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Duffy and M N S fall off in Ficin and Papain! Duffy F y a negative b negative resists Plasmodium vivax and Plasmodium knowlesi, never falciparum! And M N S splits into cold I g M M and N on Glycophorin A versus warm I g G big S, little s, and enzyme-resistant U on Glycophorin B! Ready for Question Four!",
    },
    {
      id: "tm4-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Unstoppable! Question Four: a pregnant woman types L e a negative b negative with cold anti L e a! Does it cause fetal disease, what neutralizes Lewis versus P one, and should we antigen-type donor units if thirty seven degrees Celsius is negative?",
    },
    {
      id: "tm4-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Zero risk of fetal disease because Lewis is cold I g M and newborns are L e a negative b negative! Secretor saliva neutralizes Lewis, hydatid cyst fluid or pigeon egg white neutralizes P one, and under twenty twenty six Canadian rules we skip donor Lewis typing and issue thirty seven degrees Celsius A H G compatible units! Bring on Question Five!",
    },
    {
      id: "tm4-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Final boss, Question Five! Match these four Cold Wing legends fast: Adult four plus with Mycoplasma, Cord four plus with E B V Mono, loose mixed-field clumps at room temperature, and four degrees Celsius binding with thirty seven degrees Celsius hemolysis in a child post-virus!",
    },
    {
      id: "tm4-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Adult four plus with Mycoplasma is cold anti Big I! Cord four plus with E B V Mono is anti little i! Loose mixed-field clumps at room temperature is Lutheran anti L u a! And biphasic four degrees Celsius binding with thirty seven degrees Celsius hemolysis in a child is Donath-Landsteiner I g G anti big P causing Paroxysmal Cold Hemoglobinuria! Five for five, and the Blood Bank Memory Palace is officially locked in!",
    },
  ],
  analogies: [
    {
      id: "tm4-a1",
      title: "The Two-Wing Blood Bank Memory Palace & The Kell Disulfide Vault",
      metaphorTitle: "Red-Hot 37°C Danger Wing vs. Chilly Cold Wing + Steel Disulfide Padlocks",
      everydayParallel:
        "Picture a two-wing museum: the red-hot Warm IgG Danger Wing (37°C/AHG) houses dangerous heavyweights (Kell, Duffy, Kidd, Rh, S/s/U), while the chilly Cold IgM Wing (RT/IS) houses mostly harmless visitors (Lewis, M/N, P1, I/i, Luᵃ). Inside Room 1 sits the Kell Vault — steel padlocks held shut by disulfide chains that bounce off enzyme scissors (Ficin/Papain) yet snap right open under sulfhydryl bolt-cutters (DTT, 2-ME, AET, ZZAP)!",
      labReality:
        "Warm IgG antibodies reacting at 37°C/AHG cause HTR and HDFN, whereas Cold IgM antibodies reacting only at IS/RT are usually clinically insignificant. K (KEL1) is the 2nd most immunogenic antigen after D; anti-K causes severe HDFN by suppressing fetal erythropoiesis directly (causing low retics/low bilirubin despite severe anemia). Absence of the X-linked XK protein produces the McLeod phenotype (depressed Kell, acanthocytes, CGD, neuroacanthocytosis).",
      svgType: "blood-group-palace",
      keyTakeaways: [
        "Warm IgG Danger Wing (37°C/AHG): Kell, Duffy, Kidd, Rh, and S/s/U → clinically significant (HTR & HDFN).",
        "Kell (K/k, Kpᵃ/Kpᵇ, Jsᵃ/Jsᵇ): UNAFFECTED by Ficin/Papain; DESTROYED by sulfhydryl reagents (DTT, 2-ME, AET, ZZAP).",
        "Anti-K HDFN suppresses early erythroid progenitors → fetal anemia out of proportion to amniotic bilirubin and reticulocyte count!",
        "McLeod phenotype (X-linked XK absence): depressed Kell + acanthocytes + Chronic Granulomatous Disease (CGD) + late-onset chorea/myopathy.",
      ],
      canadaUpdate2026: {
        title: "Prophylactic K-Negative RBCs & CBS Extended Genotyping",
        legacyNote:
          "Older US texts (Harmening 2012) generally waited until after anti-K developed before routinely providing K-negative RBCs to general obstetric patients.",
        modernRule:
          "2026 Canadian guidelines (NAC / CBS / CSTM) mandate prophylactic K-negative RBCs for females of childbearing potential (≤45 yrs) and extended Rh/Kell matching (often guided by CBS molecular genotyping) for Sickle Cell Disease and thalassemia patients.",
      },
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 8 (Kell System); NAC / CBS Clinical Guide to Transfusion (2026); CAMLPR DACUM PT-6, EI-1, EI-5.",
    },
    {
      id: "tm4-a2",
      title: "The Enzyme Barber, Duffy Malaria Lock & Kidd Shadow Ambush",
      metaphorTitle: "Haircut Scissors (Ficin/Papain), Locked Front Door (Fyᵃ⁻ᵇ⁻) & Shadow Stalker (Kidd)",
      everydayParallel:
        "Imagine an aggressive Enzyme Barber (Ficin/Papain) shaving negatively charged bristles off red cells: tall outer hairstyles (Duffy Fyᵃ/Fyᵇ and MNS M/N/S/s) get chopped completely off, while shorter deep badges (Rh, Kidd, Lewis, P1, I) suddenly shine brighter! Meanwhile, Duffy's Fy(a−b−) locks the malaria parasite P. vivax out of the red cell, and Kidd lurks silently in the shadows after its titer drops — only to ambush the patient 5–14 days post-transfusion!",
      labReality:
        "Ficin/Papain destroys Fyᵃ/Fyᵇ and M/N/S/s (while Fy3 and U resist enzymes) and enhances Rh, Kidd, Lewis, P1, and I. Dosage ('Kidds Must Eat Rh' + Duffy) requires homozygous screening cells so weak antibodies aren't missed. Kidd (Jkᵃ/Jkᵇ) is the #1 cause of complement-mediated (C3d/IgG) Delayed Hemolytic Transfusion Reactions (DHTRs), and Jk(a−b−) RBCs lacking the urea transporter resist lysis in 2M urea.",
      svgType: "blood-group-palace",
      keyTakeaways: [
        "Enzyme Mnemonic: 'Duffy & MNS fall off in Ficin/Papain; Rh, Kidd, Lewis, P1 & I shine brighter!' (Kell stays unchanged).",
        "Duffy Fy(a−b−) (~68% African descent; >95% West Africa) confers natural resistance to Plasmodium vivax and P. knowlesi (NOT P. falciparum).",
        "Kidd ('Hides in the shadows'): rapid titer decline → negative pre-transfusion screen → explosive C3d/IgG DHTR 5–14 days later; Jk(a−b−) resists 2M urea lysis!",
        "MNS Split Personality: GPA (M/N) = cold IgM + strong dosage + enzyme-destroyed; GPB (S/s/U) = warm IgG clinically significant (S−s−U− ~1.5% African ancestry).",
      ],
      canadaUpdate2026: {
        title: "CBS Extended RBC Molecular Genotyping (FY GATA-1, JK, KEL, RHCE)",
        legacyNote:
          "Legacy serologic phenotyping fails for up to 3 months after recent RBC transfusion (mixed-field donor cells) and cannot distinguish erythroid-only GATA-1 Fy(b−) silencing from true FY*B deletion.",
        modernRule:
          "Canadian Blood Services (CBS) utilizes extended molecular RBC genotyping (*FY*, *JK*, *KEL*, *GYPB*, *RHCE*) for chronically transfused Sickle Cell Disease patients — confirming true antigen status despite recent transfusions and identifying GATA-1 promoter mutations so Fy(b+) tissue carriers do not needlessly deplete rare Fy(b−) inventory!",
      },
      sourceCitation:
        "Harmening 6th Ed. Ch. 8–9 (Duffy, Kidd, MNS); Transfusion 100 Recall Q85; CBS Extended Genotyping Standards (2026); CAMLPR DACUM PT-3, PT-6, EI-3.",
    },
    {
      id: "tm4-a3",
      title: "Cold Wing Renters, Neutralization Sponges & The Two-Temperature Assassin",
      metaphorTitle: "Lewis Apartment Renters, Saliva/Hydatid Sponges & Biphasic Cold-Warm Ambush",
      everydayParallel:
        "In the Cold IgM Wing, Lewis antigens are 'renters, not owners' — soluble lipids leased from plasma onto RBCs (and flushed off during pregnancy!), sponged up in the lab by secretor saliva. Next door, P1 gets sponged up by hydatid cyst fluid, Big I (Adult) and Little i (Infant/Cord) split by age, Lutheran Luᵃ clumps loosely, and one Two-Temperature Assassin (Donath-Landsteiner IgG anti-P) tags RBCs in icy 4°C toes before detonating them at 37°C!",
      labReality:
        "Lewis depends on Le (FUT3) + Se (FUT2): Le + Se = Le(a−b+); Le + sese = Le(a+b−); lele = Le(a−b−). Pregnancy causes transient Le(a−b−) and IgM anti-Le, which NEVER causes HDFN. Auto anti-I (Mycoplasma pneumoniae) reacts 4+ Adult / 0 Cord; auto anti-i (EBV Infectious Mononucleosis) reacts 4+ Cord / 0 Adult; anti-Luᵃ gives loose mixed-field RT clumps; Donath-Landsteiner biphasic IgG anti-P causes pediatric post-viral Paroxysmal Cold Hemoglobinuria (PCH).",
      svgType: "blood-group-palace",
      keyTakeaways: [
        "Lewis = 'Renters, not owners' (adsorbed from plasma): Le+Se = Le(a−b+), Le+sese = Le(a+b−), lele = Le(a−b−); transient Le(a−b−) in pregnancy; ZERO HDFN risk; neutralized by saliva.",
        "Anti-P1 = cold IgM, enhanced by enzymes, neutralized by hydatid cyst fluid or pigeon egg white.",
        "Anti-I (Adult 4+ / Cord 0) → Mycoplasma pneumoniae; Anti-i (Cord 4+ / Adult 0) → EBV / Infectious Mononucleosis; Anti-Luᵃ → loose mixed-field RT agglutinates.",
        "Donath-Landsteiner Anti-P (PCH): biphasic IgG hemolysin — binds RBCs + complement at 4°C, causes acute intravascular hemolysis upon warming to 37°C!",
      ],
      canadaUpdate2026: {
        title: "2026 CSTM / CBS Policy on Clinically Insignificant Cold Antibodies",
        legacyNote:
          "Older bench habits sometimes delayed surgery to antigen-type donor RBCs for Leᵃ, Leᵇ, or P1 even when the antibody reacted strictly at room temperature.",
        modernRule:
          "Under 2026 CSTM / CBS standards, when anti-Leᵃ, anti-Leᵇ, anti-P1, or cold anti-M is strictly non-reactive at 37°C/AHG (prewarmed), do NOT delay transfusion for donor antigen typing — issue RBC units crossmatch-compatible at 37°C/AHG!",
      },
      sourceCitation:
        "Harmening 6th Ed. Ch. 7 & 9 (Lewis, P1PK/Globoside, Ii, Lutheran); CSTM Standards for Hospital Transfusion Services (2026); CAMLPR DACUM EI-1, EI-4.",
    },
  ],
  decisionTrees: [
    {
      id: "tm4-tree-1",
      title: "Enzyme (Ficin/Papain) & DTT Reagent Reaction Pattern Detective Tree",
      subtitle:
        "Use protease (Ficin/Papain) and sulfhydryl (DTT/AET) reagent shifts to pinpoint Kell, Duffy, Kidd, MNS, Rh, Lewis, P1, and Ii on antibody panels.",
      dacumCodes: ["PT-3", "PT-7", "EI-1", "EI-4"],
      startNodeId: "t1-start",
      nodes: {
        "t1-start": {
          id: "t1-start",
          prompt:
            "An unexpected antibody reacts on your routine 11-cell panel. You treat the panel cells with proteolytic enzymes (Ficin or Papain) to unmask the blood group family. How did the reactions change after Ficin/Papain treatment?",
          analogyHint:
            "Recall the Enzyme Barber chant: 'Duffy & MNS fall off in Ficin/Papain; Rh, Kidd, Lewis, P1 & I shine brighter!' Kell stands completely still!",
          options: [
            {
              label:
                "Reactions COMPLETELY DISAPPEARED (dropped to 0) after Ficin/Papain treatment",
              nextId: "t1-destroyed",
              isBestPractice: true,
              feedback:
                "Protease-sensitive target! Tall outer membrane antigens (Duffy or MNS) were sheared right off.",
            },
            {
              label:
                "Reactions STRENGTHENED dramatically (e.g., 1+ jumped to 3+/4+) after Ficin/Papain treatment",
              nextId: "t1-enhanced",
              isBestPractice: true,
              feedback:
                "Enzyme-enhanced target! Shaving off sialic acid dropped the zeta potential and exposed deeper epitopes.",
            },
            {
              label:
                "Reactions stayed UNCHANGED (remained 3+ at 37°C/AHG) after Ficin/Papain treatment",
              nextId: "t1-unchanged",
              isBestPractice: true,
              feedback:
                "Enzyme-resistant at 37°C/AHG! Time to grab your sulfhydryl bolt-cutters (DTT/AET) to check Kell!",
            },
          ],
        },
        "t1-destroyed": {
          id: "t1-destroyed",
          prompt:
            "Ficin/Papain wiped out the reactivity completely! Now inspect the optimal thermal phase, dosage pattern, and clinical context to separate Duffy from MNS:",
          analogyHint:
            "Duffy = strictly Warm IgG (37°C/AHG) + West African P. vivax link. MNS = Split Personality (Cold IgM M/N on GPA vs. Warm IgG S/s on GPB)!",
          options: [
            {
              label:
                "Warm IgG reacting strictly at 37°C/AHG, shows dosage, and links to Fy(a−b−) West African malaria resistance",
              nextId: "t1-term-duffy",
              isBestPractice: true,
              feedback:
                "Classic Duffy (anti-Fyᵃ or anti-Fyᵇ) signature — destroyed by enzymes, warm IgG, clinically significant!",
            },
            {
              label:
                "MNS family pattern: Cold IgM M/N with strong dosage at IS/RT OR Warm IgG S/s at 37°C/AHG (remember U resists enzymes!)",
              nextId: "t1-term-mns",
              isBestPractice: true,
              feedback:
                "Classic MNS split-personality pattern! Separate cold GPA (M/N) from warm GPB (S/s/U) carefully.",
            },
          ],
        },
        "t1-enhanced": {
          id: "t1-enhanced",
          prompt:
            "Ficin/Papain boosted the reactions sharply! Check the thermal phase, complement binding, and clinical history to separate Warm IgG (Kidd/Rh) from Cold IgM (Lewis/P1/I):",
          analogyHint:
            "Warm 37°C/AHG + C3d/DHTR + dosage = Kidd (or Rh C/c/E/e). Cold IS/RT + neutralization/Adult-vs-Cord = Lewis, P1, or Anti-I!",
          options: [
            {
              label:
                "Warm IgG at 37°C/AHG with strong dosage, complement (C3d) reactivity, or post-transfusion Hb crash 5–14 days later",
              nextId: "t1-term-kidd-rh",
              isBestPractice: true,
              feedback:
                "Warm enzyme-enhanced culprit! Prioritize Kidd (Jkᵃ/Jkᵇ — #1 DHTR!) and Rh (D, C, c, E, e).",
            },
            {
              label:
                "Cold IgM reacting best at IS/RT (may show in-vitro enzyme hemolysis) — test neutralization or Adult vs. Cord cells",
              nextId: "t1-term-cold-enz",
              isBestPractice: true,
              feedback:
                "Cold enzyme-enhanced group: Lewis (saliva-neutralized), P1 (hydatid-neutralized), or Cold Anti-I (Mycoplasma)!",
            },
          ],
        },
        "t1-unchanged": {
          id: "t1-unchanged",
          prompt:
            "Your 37°C/AHG reactivity survived Ficin/Papain unscathed! Now you treat panel cells with a sulfhydryl reagent to test disulfide-bond stability. Which reagent strategy cleanly confirms Kell?",
          analogyHint:
            "Kell padlocks break in DTT/2-ME/AET alone! Watch the ZZAP trap: ZZAP contains BOTH DTT AND Ficin/Papain!",
          options: [
            {
              label:
                "Treat cells with 0.2M DTT (or 2-ME / AET) alone — reactivity drops completely to 0 (with valid K+ control)",
              nextId: "t1-term-kell",
              isBestPractice: true,
              feedback:
                "Bullseye! Intact in enzymes + destroyed by DTT/AET = disulfide-dependent Kell System (K, k, Kpᵃ/ᵇ, Jsᵃ/ᵇ)!",
            },
            {
              label:
                "Skip separate Ficin/Papain testing and use ZZAP alone — assume anything destroyed by ZZAP must be Kell",
              nextId: "t1-destroyed",
              isBestPractice: false,
              feedback:
                "ZZAP TRAP! ZZAP mixes DTT PLUS Ficin/Papain, so it wipes out Kell AND Duffy/MNS together! Re-check the enzyme-destroyed branch (Duffy/MNS) before calling Kell.",
            },
          ],
        },
        "t1-term-duffy": {
          id: "t1-term-duffy",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Duffy System Confirmed (Anti-Fyᵃ / Anti-Fyᵇ) — Warm IgG, Enzyme-Destroyed",
          outcomeAction:
            "Provide Fy(a−) or Fy(b−) crossmatch-compatible RBCs at AHG (remember dosage when crossing out on homozygous screening/panel cells!). Note that Fy(a−b−) occurs in ~68% of African ancestry individuals via a GATA-1 erythroid promoter mutation conferring natural resistance to Plasmodium vivax and P. knowlesi (not P. falciparum), and note that Fy3 resists enzymes.",
          canadaRule:
            "2026 CBS Extended Genotyping & CAMLPR PT-6 / EI-4: Genotyping distinguishes GATA-1 erythroid-only FY*B silencing (patient expresses Fyᵇ in tissues and rarely makes anti-Fyᵇ) from true deletion, preserving scarce Fy(b−) donor units for Sickle Cell Disease patients!",
        },
        "t1-term-mns": {
          id: "t1-term-mns",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "MNS Split-Personality Resolution: Cold GPA (M/N) vs. Warm GPB (S/s/U)",
          outcomeAction:
            "1) Anti-M / Anti-N (Glycophorin A): Cold IgM with dramatic dosage, enzyme-destroyed. If strictly non-reactive at 37°C/AHG (prewarmed), treat as clinically insignificant and issue 37°C/AHG crossmatch-compatible RBCs (no M/N typing needed!). If reactive at 37°C/AHG (rare IgG anti-M), issue antigen-negative RBCs. 2) Anti-S / Anti-s / Anti-U (Glycophorin B): Warm IgG clinically significant (HTR & HDFN) — ALWAYS provide S−, s−, or rare U− RBCs (S−s−U− ~1.5% African ancestry; U resists enzymes!).",
          canadaRule:
            "2026 CSTM / CBS Rare Blood Program & CAMLPR PT-7 / EI-4: Issue AHG-compatible units for cold-only anti-M, provide antigen-negative units for 37°C-reactive anti-M and all anti-S/s, and contact CBS Rare Blood Program immediately for rare U− RBCs!",
        },
        "t1-term-kidd-rh": {
          id: "t1-term-kidd-rh",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Enzyme-Enhanced Warm IgG: Kidd (Jkᵃ/Jkᵇ — #1 DHTR!) vs. Rh (D, C, c, E, e)",
          outcomeAction:
            "Confirm specificity using homozygous rule-out cells (strong dosage in Kidd and Rh C/c/E/e!). For Kidd (anti-Jkᵃ / anti-Jkᵇ), flag the patient PERMANENTLY in the LIS for lifelong Jk-negative RBCs — even if future antibody screens turn completely negative ('Kidd hides in the shadows' and triggers fatal C3d/IgG DHTRs 5–14 days post-transfusion!). Remember Jk(a−b−) null RBCs resist lysis in 2M urea.",
          canadaRule:
            "2026 CSTM / CSA Z902 & CAMLPR EI-3 / EI-4: Always check historical LIS antibody records before issuing blood; once anti-Jkᵃ/Jkᵇ or Rh alloantibody is documented, lifelong antigen-negative RBCs are mandatory and any DHTR must be reported via TTISS!",
        },
        "t1-term-cold-enz": {
          id: "t1-term-cold-enz",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Enzyme-Enhanced Cold IgM Family: Lewis, P1, or Cold Auto Anti-I",
          outcomeAction:
            "Differentiate using the Cold Wing workup (Decision Tree 2): check the Autocontrol first! If AC = 0, run Saliva neutralization (neutralizes Lewis) vs. Hydatid Cyst Fluid neutralization (neutralizes P1). If AC = 4+, test Adult (4+) vs. Cord (0) RBCs to confirm Cold Auto Anti-I (Mycoplasma pneumoniae) and use 37°C prewarmed technique to uncover any hidden warm IgG alloantibodies underneath!",
          canadaRule:
            "2026 CSTM / CBS Standards & CAMLPR EI-1 / EI-4: Do NOT waste time antigen-typing donor units for cold clinically insignificant anti-Leᵃ, anti-Leᵇ, or anti-P1 when non-reactive at 37°C/AHG — issue RBCs crossmatch-compatible at 37°C/AHG!",
        },
        "t1-term-kell": {
          id: "t1-term-kell",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Kell System Confirmed (Anti-K / k / Kp / Js) — DTT-Destroyed, Enzyme-Intact",
          outcomeAction:
            "Provide antigen-negative (e.g., K-negative) crossmatch-compatible RBCs at AHG for life! In pregnancy with anti-K, notify Maternal-Fetal Medicine immediately because anti-K suppresses fetal erythropoiesis directly (fetal anemia with deceptively low reticulocytes and low bilirubin — monitor via MCA-PSV Doppler!). Screen for rare McLeod phenotype (X-linked XK absence, acanthocytes, CGD) whenever depressed Kell antigens appear in a male.",
          canadaRule:
            "2026 Canadian NAC / CBS / CSTM Standards & CAMLPR PT-6 / EI-5: Provide prophylactic K-negative RBCs for ALL females of childbearing potential (≤45 yrs) and chronically transfused Sickle Cell Disease patients to prevent anti-K alloimmunization!",
        },
      },
    },
    {
      id: "tm4-tree-2",
      title:
        "Clinical Significance, Neutralization & Cold Autoantibody (Anti-I vs. Anti-i vs. Donath-Landsteiner) Tree",
      subtitle:
        "Separate benign cold alloantibodies (Lewis saliva, P1 hydatid), cold autoantibodies (Mycoplasma anti-I vs. EBV anti-i), biphasic PCH (anti-P), and lethal Kidd DHTR.",
      dacumCodes: ["EI-1", "EI-2", "EI-3", "EI-4"],
      startNodeId: "t2-start",
      nodes: {
        "t2-start": {
          id: "t2-start",
          prompt:
            "A transfusion workup flags unexpected antibody reactivity or acute/delayed hemolysis. Start by checking thermal phase, Autocontrol, and post-transfusion timing:",
          analogyHint:
            "Cold IS/RT + AC = 0 → Cold Alloantibody (Lewis/P1). Cold IS/RT/4°C + AC = + or post-viral child → Cold Autoantibody (I/i/PCH). 5–14d post-transfusion ↓Hb + DAT+ C3d/IgG → Kidd DHTR!",
          options: [
            {
              label:
                "Reacts at IS/RT only (Cold IgM) with NEGATIVE Autocontrol — suspect cold alloantibody (Lewis or P1)",
              nextId: "t2-cold-allo",
              isBestPractice: true,
              feedback:
                "Cold alloantibody branch! Let us neutralize it with the right soluble substance to unmask any hidden warm IgG antibodies.",
            },
            {
              label:
                "Reacts at IS/RT/4°C with POSITIVE Autocontrol, OR child with sudden post-viral cold hemoglobinuria",
              nextId: "t2-cold-auto",
              isBestPractice: true,
              feedback:
                "Cold autoantibody / cold hemolysin branch! Compare Adult vs. Cord RBCs and evaluate biphasic 4°C → 37°C lysis.",
            },
            {
              label:
                "7 days post-transfusion: Hb dropped 28 g/L, indirect bilirubin & LDH rose, DAT+ (IgG + C3d), pre-transfusion screen was negative!",
              nextId: "t2-term-kidd-dhtr",
              isBestPractice: true,
              feedback:
                "CLASSIC RED ALERT! 'Kidd hides in the shadows' — Delayed Hemolytic Transfusion Reaction (DHTR)!",
            },
          ],
        },
        "t2-cold-allo": {
          id: "t2-cold-allo",
          prompt:
            "Your cold IgM alloantibody (AC = 0) enhances with Ficin/Papain. You perform soluble-antigen neutralization (and check 37°C/AHG prewarmed reactivity). Which neutralization abolishes reactivity?",
          analogyHint:
            "Saliva sponges up Lewis ('Renters' secreted by Le/Se)! Hydatid cyst fluid (or pigeon egg white) sponges up P1!",
          options: [
            {
              label:
                "Neutralized completely by Secretor SALIVA (patient is pregnant and types Le(a−b−))",
              nextId: "t2-term-lewis",
              isBestPractice: true,
              feedback:
                "Confirmed Lewis antibody (anti-Leᵃ or anti-Leᵇ) — soluble Lewis substance in saliva sponged it right up!",
            },
            {
              label:
                "Neutralized completely by HYDATID CYST FLUID (or pigeon egg white)",
              nextId: "t2-term-p1",
              isBestPractice: true,
              feedback:
                "Confirmed Anti-P1 — classic cold IgM antibody in a P2 (P1-negative) individual!",
            },
          ],
        },
        "t2-cold-auto": {
          id: "t2-cold-auto",
          prompt:
            "You test patient serum/plasma against Adult (Group O I+) vs. Cord (Newborn i+) RBCs at RT/4°C AND check the Donath-Landsteiner biphasic hemolysis profile. Which pattern appears?",
          analogyHint:
            "Big I = Adult (Mycoplasma)! Little i = Infant/Cord (EBV Mono)! Biphasic 4°C bind + 37°C lysis = Donath-Landsteiner Anti-P (PCH)!",
          options: [
            {
              label:
                "Adult RBCs = 4+, Cord RBCs = 0/weak at RT/4°C (patient recovering from Mycoplasma pneumoniae pneumonia)",
              nextId: "t2-term-anti-I",
              isBestPractice: true,
              feedback:
                "Textbook Cold Auto Anti-I associated with Mycoplasma pneumoniae!",
            },
            {
              label:
                "Adult RBCs = 0/weak, Cord RBCs = 4+ at RT/4°C (adolescent with EBV Infectious Mononucleosis)",
              nextId: "t2-term-anti-i",
              isBestPractice: true,
              feedback:
                "Textbook Cold Auto Anti-i associated with Epstein-Barr Virus (EBV) Infectious Mononucleosis!",
            },
            {
              label:
                "Child post-viral dark urine: 37°C-only control shows NO lysis, but 4°C incubation followed by 37°C warming triggers massive HEMOLYSIS!",
              nextId: "t2-term-pch",
              isBestPractice: true,
              feedback:
                "POSITIVE Donath-Landsteiner test! Biphasic IgG auto-anti-P causing Paroxysmal Cold Hemoglobinuria (PCH)!",
            },
          ],
        },
        "t2-term-lewis": {
          id: "t2-term-lewis",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Lewis System (Anti-Leᵃ / Anti-Leᵇ) — Saliva-Neutralized, Zero HDFN Risk",
          outcomeAction:
            "Reassure the obstetric/clinical team: Lewis antibodies are cold IgM that NEVER cross the placenta AND fetal/newborn RBCs are Le(a−b−), so anti-Leᵃ/Leᵇ does NOT cause HDFN! Use secretor saliva neutralization (plus a saline dilution control!) or 37°C prewarmed testing to ensure no hidden warm IgG alloantibodies lurk underneath. Remember Le + Se = Le(a−b+), Le + sese = Le(a+b−), lele = Le(a−b−), and pregnancy causes transient Le(a−b−).",
          canadaRule:
            "2026 CSTM / CBS Standards & CAMLPR EI-1 / EI-4: Because soluble Lewis substance in donor plasma neutralizes recipient anti-Le in vivo, DO NOT antigen-type donor units for Leᵃ/Leᵇ — issue RBCs crossmatch-compatible at 37°C/AHG!",
        },
        "t2-term-p1": {
          id: "t2-term-p1",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Anti-P1 Confirmed — Hydatid Cyst Fluid Neutralized, Cold IgM",
          outcomeAction:
            "Use commercial P1 substance (historically hydatid cyst fluid from Echinococcus granulosus or pigeon egg white) with a saline dilution control, or 37°C prewarmed testing, to rule out underlying warm IgG alloantibodies. Anti-P1 is cold IgM, enhanced by enzymes, and almost never causes HTR or HDFN unless reactive at 37°C.",
          canadaRule:
            "2026 CSTM / CBS Standards & CAMLPR EI-1 / EI-4: Skip routine donor P1 antigen typing when anti-P1 is non-reactive at 37°C/AHG; issue crossmatch-compatible RBCs at 37°C/AHG (provide P1-negative RBCs ONLY if reactive at 37°C/AHG).",
        },
        "t2-term-anti-I": {
          id: "t2-term-anti-I",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Cold Auto Anti-I (Mycoplasma pneumoniae / CHAD) — Prewarm Protocol",
          outcomeAction:
            "Adult RBCs carry branched Big I chains (4+), while Cord RBCs carry linear little i chains (0/weak). Resolve Group IV ABO discrepancies by washing patient RBCs in warm 37°C saline and running prewarmed 37°C reverse typing / antibody ID (or cold autoadsorption / rabbit erythrocyte stroma if needed) to exclude underlying warm IgG alloantibodies. Keep patient warm and infuse compatible RBCs via an approved blood warmer if severe Cold Hemagglutinin Disease (CHAD) is present!",
          canadaRule:
            "CAMLPR EI-1, EI-2 & CSTM Standards: Always rule out underlying clinically significant warm alloantibodies beneath cold anti-I via strict 37°C prewarmed technique (never spin/read at RT before washing for AHG!).",
        },
        "t2-term-anti-i": {
          id: "t2-term-anti-i",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Cold Auto Anti-i (EBV / Infectious Mononucleosis) — Cord 4+ / Adult 0",
          outcomeAction:
            "Classic cold IgM autoantibody strongly associated with EBV Infectious Mononucleosis (and alcoholic cirrhosis/myeloid leukemia) reacting 4+ with Cord (infant) RBCs and 0/weak with Adult RBCs. Generally transient and self-limiting; if clinically hemolytic or wide thermal amplitude, keep the patient warm and crossmatch using prewarmed 37°C/AHG technique (adult donor RBCs naturally carry very little i antigen!).",
          canadaRule:
            "CAMLPR EI-1 & EI-2: Correlate Cord 4+ / Adult 0 serology with hematology reactive lymphocytes and EBV status; use prewarmed 37°C/AHG testing to rule out hidden warm alloantibodies.",
        },
        "t2-term-pch": {
          id: "t2-term-pch",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Donath-Landsteiner Biphasic IgG Anti-P — Paroxysmal Cold Hemoglobinuria (PCH)",
          outcomeAction:
            "Positive Donath-Landsteiner test confirms Paroxysmal Cold Hemoglobinuria (PCH): biphasic IgG auto-anti-P binds RBCs + complement at 4°C (cold extremities) and triggers violent complement-mediated intravascular hemolysis upon warming to 37°C (DAT typically C3d-positive only because IgG elutes off at 37°C!). Immediately notify the hematologist, keep the child strictly warm, and transfuse through a blood warmer (random P-positive RBCs are usually acceptable in urgent anemia while rare pp units are reserved for refractory hemolysis).",
          canadaRule:
            "CAMLPR EI-1, EI-2 & Canadian Pediatric Hematology Practice: Never dismiss a pediatric post-viral DAT+ (C3d) dark-urine workup as benign cold agglutinin — order the Donath-Landsteiner biphasic (4°C → 37°C) hemolysis test!",
        },
        "t2-term-kidd-dhtr": {
          id: "t2-term-kidd-dhtr",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Kidd Delayed Hemolytic Transfusion Reaction (DHTR) — #1 Anamnestic Culprit!",
          outcomeAction:
            "Classic 'Kidd hides in the shadows' DHTR (5–14 days post-transfusion)! Perform a full Phase 1/2 transfusion reaction workup immediately: repeat ABO/Rh, DAT (expect positive IgG and/or C3d with mixed-field donor RBCs), eluate identification (reveals anti-Jkᵃ or anti-Jkᵇ!), repeat antibody screen/panel on pre- and post-transfusion samples (enzyme/PEG enhancement), and check hemolysis labs (Hb g/L drop, ↑indirect bilirubin µmol/L, ↑LDH, ↓haptoglobin, hemoglobinuria). Flag patient for LIFELONG Jk-negative RBCs!",
          canadaRule:
            "2026 CSA Z902 / TTISS & CAMLPR EI-3 / EI-4: Report confirmed DHTRs to the Transfusion Medicine Physician and Canadian TTISS hemovigilance program, permanently alert the LIS, and issue Jk-negative RBCs for life even if future screens turn negative!",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Warm IgG vs. Cold IgM Master Table",
      rule: "Warm IgG Danger Wing (37°C/AHG → Clinically Significant HTR & HDFN): Kell (K/k), Duffy (Fyᵃ/Fyᵇ), Kidd (Jkᵃ/Jkᵇ), Rh (D/C/c/E/e), and MNS bottom half (S, s, U). Cold IgM Wing (IS/RT → Usually Clinically Insignificant unless 37°C): Lewis (Leᵃ/Leᵇ), MNS top half (M, N), P1, I/i, and Lutheran (Luᵃ). Exception: Auto-anti-P (Donath-Landsteiner) is a biphasic IgG hemolysin!",
      siValue: "Warm Danger = 37°C / AHG (IgG) · Cold Wing = IS / RT (IgM)",
      examTrap:
        "Don't lump all of MNS into Cold IgM! M and N (Glycophorin A) are usually cold IgM, whereas S, s, and U (Glycophorin B) are warm IgG causing severe HTR and HDFN!",
    },
    {
      category: "Enzyme Destruction vs. Enhancement (Ficin/Papain)",
      rule: "Proteolytic enzymes (Ficin, Papain, Bromelin) cleave sialic acid to drop zeta potential. DESTROYED: Duffy (Fyᵃ, Fyᵇ) and MNS (M, N, S, s — note U & Fy3 resist!). ENHANCED: Rh, Kidd, Lewis, P1, I/i (and ABO). UNAFFECTED: Kell (K, k — survives enzymes cleanly!).",
      siValue: "Destroyed: Fyᵃ/Fyᵇ, M/N/S/s · Enhanced: Rh, Jk, Le, P1, I · Unchanged: Kell",
      examTrap:
        "Mnemonic: 'Duffy and MNS fall off in Ficin/Papain; Rh, Kidd, Lewis, P1 & I shine brighter!' Never confuse Ficin (enzyme) with DTT (sulfhydryl reagent that destroys Kell)!",
    },
    {
      category: "Dosage Systems ('Kidds Must Eat Rh' + Duffy)",
      rule: "Antibodies showing dosage react significantly stronger with HOMOZYGOUS (double-dose, e.g., Jk(a+b−)) RBCs than HETEROZYGOUS (single-dose, e.g., Jk(a+b+)) RBCs. Classic dosage systems: Kidd (Jkᵃ/Jkᵇ), MNS (M, N, S, s), Rh (C, c, E, e — NOT D!), and Duffy (Fyᵃ/Fyᵇ). Kell, Lewis, and P1 generally do NOT show dosage.",
      siValue: "Dosage: Jk, M/N/S/s, Fyᵃ/Fyᵇ, Rh C/c/E/e (NEVER D!)",
      examTrap:
        "Transfusion 100 Q85 classic: Commercial screening cells MUST carry homozygous antigen expression because weakly reacting dosage antibodies (especially anti-Jkᵃ/Jkᵇ) may completely fail to agglutinate heterozygous cells!",
    },
    {
      category: "Kell (K/k), DTT Sensitivity, Anti-K HDFN & McLeod",
      rule: "Big K (~9% White, ~2% Black) is the 2nd most immunogenic RBC antigen after D. UNAFFECTED by enzymes, DESTROYED by sulfhydryl reagents (0.2M DTT, 2-ME, AET, ZZAP) that break disulfide bonds. Anti-K HDFN directly suppresses fetal erythropoiesis (severe anemia with deceptively LOW retics & LOW bilirubin!). McLeod phenotype = X-linked XK absence → depressed Kell + acanthocytes + CGD + neuroacanthocytosis.",
      siValue: "K = 2nd Most Immunogenic · DTT/AET = 0 · Canada: Prophylactic K− (Females ≤45y)",
      examTrap:
        "ZZAP trap: ZZAP contains BOTH DTT AND Ficin/Papain, so ZZAP destroys Kell AND Duffy/MNS! Use DTT/AET alone to prove Kell specifically. Under 2026 Canadian guidelines, give prophylactic K-negative RBCs to females of childbearing potential!",
      is2026Update: true,
    },
    {
      category: "Kidd ('Hides in the Shadows') DHTR & 2M Urea",
      rule: "Anti-Jkᵃ/Jkᵇ are the #1 cause of severe Delayed Hemolytic Transfusion Reactions (DHTRs): plasma titers rapidly drop below detection (negative screen!), then surge anamnestically 5–14 days post-transfusion with complement (C3d) intravascular + extravascular hemolysis, Hb drop (g/L), ↑indirect bilirubin (µmol/L), and DAT+ (IgG/C3d). Enhanced by enzymes + strong dosage. Jk(a−b−) null RBCs lack the urea transporter and RESIST lysis in 2M urea (up to 30 min)!",
      siValue: "DHTR Window: 5–14 Days · Jk(a−b−) Lysis Resistance: 2M Urea",
      examTrap:
        "Once a patient has ANY documented history of anti-Jkᵃ or anti-Jkᵇ in the LIS, they require Jk-negative RBCs FOR LIFE — even if today's antibody screen is completely negative!",
    },
    {
      category: "Duffy (Fyᵃ/Fyᵇ) Malaria Link & CBS Genotyping",
      rule: "Duffy antigens (Fyᵃ, Fyᵇ) are warm IgG, show dosage, and are DESTROYED by Ficin/Papain (Fy3 resists). The Fy(a−b−) phenotype (~68% African descent; >95% West Africa) arises from a GATA-1 erythroid promoter mutation silencing FY*B on RBCs (while preserving Fyᵇ in tissues) and confers natural resistance to Plasmodium vivax & P. knowlesi invasion!",
      siValue: "Fy(a−b−): ~68% Black / >95% West Africa · Resists P. vivax & P. knowlesi",
      examTrap:
        "Exam trap: Fy(a−b−) resists P. vivax and P. knowlesi — NOT P. falciparum! 2026 Canada Update: CBS extended molecular genotyping identifies GATA-1 FY*B mutations in Sickle Cell Disease patients so they do not exhaust scarce Fy(b−) units!",
      is2026Update: true,
    },
    {
      category: "Lewis Secretor Genetics & Pregnancy Le(a−b−)",
      rule: "'Renters, not owners!' Soluble glycosphingolipids passively adsorbed from plasma onto RBCs (depends on Le [FUT3] + Se [FUT2]): Le + Se → Le(a−b+) (~72% White); Le + sese → Le(a+b−) (~22%); lele (Se or sese) → Le(a−b−). Newborns & pregnant women frequently type Le(a−b−) (increased plasma volume/lipoproteins). Enhanced by enzymes, neutralized by secretor SALIVA; NEVER causes HDFN (IgM + newborn Le(a−b−))!",
      siValue: "Le+Se = Le(a−b+) · Le+sese = Le(a+b−) · lele = Le(a−b−)",
      examTrap:
        "2026 CSTM/CBS Update: Do NOT delay transfusion to antigen-type donor units for anti-Leᵃ/Leᵇ (or anti-P1/cold anti-M) when non-reactive at 37°C/AHG — soluble donor plasma Lewis substance neutralizes recipient anti-Le in vivo; issue 37°C/AHG crossmatch-compatible RBCs!",
      is2026Update: true,
    },
    {
      category: "Neutralization, I/i, Lutheran & Donath-Landsteiner PCH",
      rule: "Neutralization: Secretor Saliva → Lewis (and A/B/H); Hydatid Cyst Fluid (or pigeon egg white) → P1; Pooled Human Plasma → Ch/Rg; Urine → Sdᵃ. Cold Autoantibodies: Anti-I (Adult 4+ / Cord 0) → Mycoplasma pneumoniae; Anti-i (Cord 4+ / Adult 0) → EBV Infectious Mononucleosis. Lutheran: Anti-Luᵃ → loose shiny mixed-field agglutinates at RT; Anti-Luᵇ → warm IgG high-prevalence. Donath-Landsteiner Anti-P: biphasic IgG (binds 4°C, lyses 37°C) → pediatric post-viral Paroxysmal Cold Hemoglobinuria (PCH)!",
      siValue: "Anti-I = Mycoplasma (Adult+) · Anti-i = EBV (Cord+) · Anti-P = 4°C→37°C PCH",
      examTrap:
        "Donath-Landsteiner trap: Anti-P in PCH is a biphasic IgG hemolysin (NOT IgM!), and the DAT is often positive for C3d ONLY because IgG elutes off after warming to 37°C!",
    },
  ],
  questions: [
    {
      id: "tm4-q1",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "foundational",
      stem: "An antibody panel demonstrates 3+ reactivity at the 37°C/AHG phase against two panel cells. After treating the panel cells with Ficin, reactivity remains 3+. However, after treating the same panel cells with 0.2M dithiothreitol (DTT), all reactivity drops to 0. Which blood group system does this antibody most likely target?",
      options: [
        "Duffy system (anti-Fyᵃ or anti-Fyᵇ)",
        "Kell system (anti-K, anti-k, anti-Kpᵃ/ᵇ, or anti-Jsᵃ/ᵇ)",
        "Kidd system (anti-Jkᵃ or anti-Jkᵇ)",
        "MNS system (anti-M or anti-N)",
      ],
      correctIndex: 1,
      analogyRationale:
        "Picture the Kell Disulfide Vault! Kell glycoproteins are locked together by intramolecular disulfide bonds: proteolytic enzymes like Ficin and Papain bounce right off (3+ stays 3+), whereas sulfhydryl bolt-cutters (0.2M DTT, 2-ME, AET, or ZZAP) snap those disulfide bonds wide open and completely abolish Kell antigen reactivity (drops to 0)!",
      distractorNotes: [
        "Option A is wrong: Duffy (Fyᵃ/Fyᵇ) is DESTROYED by Ficin/Papain — it would have already dropped to 0 in the Ficin step.",
        "Option C is wrong: Kidd (Jkᵃ/Jkᵇ) is ENHANCED by Ficin/Papain and is NOT destroyed by DTT.",
        "Option D is wrong: M and N (Glycophorin A) are DESTROYED by Ficin/Papain and react primarily as cold IgM antibodies.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 8 (The Kell Blood Group System — Sulfhydryl Reagents); CAMLPR DACUM PT-3, PT-7.",
    },
    {
      id: "tm4-q2",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian guidelines (NAC / CBS / CSTM) mandate prophylactic K-negative RBCs for females of childbearing potential (≤45 years) to prevent anti-K alloimmunization and severe erythropoiesis-suppressing HDFN.",
      stem: "A 29-year-old G2P1 pregnant patient with a history of prior blood transfusion has a 1:64 IgG anti-K titer. Ultrasound Doppler reveals severe fetal anemia (fetal Hb 62 g/L), yet fetal reticulocyte counts and amniotic fluid bilirubin levels are disproportionately LOW compared with anti-D HDFN of equal severity. What explains this mismatch, and what is the 2026 Canadian preventive transfusion policy?",
      options: [
        "Anti-K directly suppresses early fetal erythropoiesis (erythroid progenitors) rather than solely hemolyzing mature RBCs; Canadian guidelines mandate prophylactic K-negative RBCs for all females of childbearing potential.",
        "Anti-K is a cold IgM antibody that cannot cross the placenta, so the fetal anemia must be unrelated to anti-K; Canada only provides K-negative units after anti-K develops.",
        "Anti-K adsorbs onto placental tissue and consumes maternal bilirubin before it reaches the fetus; K-negative blood is restricted exclusively to Group O Rh-negative neonates.",
        "Anti-K destroys only fetal platelets, producing dilutional pseudo-anemia with normal marrow erythropoiesis; no prophylactic K-matching is practiced in Canada.",
      ],
      correctIndex: 0,
      analogyRationale:
        "One of the highest-yield HDFN distinctions on the CAMLPR exam! While anti-D lyses mature circulating fetal RBCs (flooding the circulation with bilirubin and triggering a huge reticulocyte surge), Kell antigens appear very early on erythroid precursors — so anti-K directly suppresses fetal erythropoiesis in the marrow/liver! The result is severe fetal anemia (Hb 62 g/L) with deceptively LOW reticulocytes and LOW bilirubin! That is why 2026 Canadian standards proactively issue K-negative RBCs to females of childbearing potential!",
      distractorNotes: [
        "Option B is false: anti-K is a potent warm IgG antibody (2nd most immunogenic after D) that readily crosses the placenta and causes severe HDFN.",
        "Option C confuses Kell with Lutheran (Lutheran antigens are absorbed by placental tissue and rarely cause severe HDFN).",
        "Option D is incorrect: Kell is expressed on erythroid progenitors/RBCs, not platelets, and causes true severe erythropoietic suppression.",
      ],
      sourceCitation:
        "Harmening 6th Ed. Ch. 8 (Kell HDFN); NAC / Canadian Blood Services Clinical Guide to Transfusion (2026); CAMLPR DACUM EI-1, EI-5.",
    },
    {
      id: "tm4-q3",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "applied",
      stem: "A 38-year-old male with X-linked Chronic Granulomatous Disease (CGD), elevated serum creatine kinase (CK), and progressive choreiform movements exhibits numerous spiky acanthocytes on his peripheral blood film. Extended blood bank phenotyping shows markedly depressed expression of all Kell blood group antigens (k, Kpᵇ, Jsᵇ). Which genetic defect explains this constellation?",
      options: [
        "Homozygous deletion of the FUT1 (H) gene causing Bombay Oh phenotype.",
        "Homozygous inheritance of the silent K0 (Kell-null) allele on chromosome 7, which produces abundant Kx antigen and normal RBC morphology.",
        "McLeod phenotype caused by X-linked absence of the XK protein (Kx antigen), destabilizing membrane Kell expression and causing acanthocytosis and neuroacanthocytosis.",
        "GATA-1 promoter mutation silencing the FY*B gene on erythroid precursors.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Textbook McLeod phenotype! The Kell glycoprotein relies on a disulfide-linked partner protein — XK (carrying the Kx antigen) encoded on the X chromosome (Xp21.1) — for normal RBC membrane expression and stability. When an X-linked deletion removes XK (often spanning the adjacent CYBB gene for CGD!), Kell antigens plunge, RBCs deform into spiky acanthocytes, and patients develop late-onset McLeod neuroacanthocytosis (chorea, myopathy, ↑CK)!",
      distractorNotes: [
        "Option A describes Bombay (Oh, hh), which affects H/ABO expression and has normal Kell antigens and normal RBC morphology.",
        "Option B highlights the exact contrast to remember: autosomal recessive K0 (Kell-null) patients lack Kell antigens yet express ENHANCED Kx antigen and have completely NORMAL RBC morphology without acanthocytes or CGD!",
        "Option D describes the West African Duffy Fy(a−b−) GATA-1 mutation, which has zero link to Kell, acanthocytes, or CGD.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 8 (McLeod Phenotype & Kx); CAMLPR Transfusion DACUM EI-2, PT-6.",
    },
    {
      id: "tm4-q4",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "foundational",
      stem: "Which statement accurately describes the serologic properties and evolutionary significance of the Duffy (Fyᵃ/Fyᵇ) blood group system?",
      options: [
        "Fyᵃ and Fyᵇ are cold IgM antigens enhanced by Ficin/Papain; the Fy(a−b−) phenotype confers resistance to Plasmodium falciparum.",
        "Fyᵃ and Fyᵇ are unaffected by Ficin/Papain but destroyed by DTT; the Fy(a−b−) phenotype occurs primarily in East Asian populations.",
        "Fyᵃ and Fyᵇ are passively adsorbed from plasma lipids onto RBCs; anti-Fyᵃ is clinically insignificant and never causes HDFN.",
        "Fyᵃ and Fyᵇ are warm IgG antigens showing dosage and DESTROYED by Ficin/Papain; the Fy(a−b−) phenotype (~68% African descent) confers resistance to Plasmodium vivax and Plasmodium knowlesi.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Lock in the Duffy Conservatory facts! 'Duffy falls off in enzymes' — Ficin and Papain completely destroy Fyᵃ and Fyᵇ (while Fy3 resists). Anti-Fyᵃ/Fyᵇ are clinically significant warm IgG antibodies showing dosage! And because the Duffy glycoprotein (ACKR1) is the RBC entry receptor for Plasmodium vivax and Plasmodium knowlesi, the Fy(a−b−) phenotype (~68% African ancestry; >95% West Africa) provides powerful natural resistance to those two malaria species!",
      distractorNotes: [
        "Option A fails three rules: Duffy is warm IgG (not cold IgM), enzyme-DESTROYED (not enhanced), and resists P. vivax/P. knowlesi (NOT P. falciparum!).",
        "Option B describes Kell (enzyme-intact, DTT-destroyed), not Duffy.",
        "Option C describes Lewis ('renters' adsorbed from plasma, clinically insignificant IgM), not Duffy.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 8 (The Duffy Blood Group System); CAMLPR DACUM PT-7, EI-1.",
    },
    {
      id: "tm4-q5",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      stem: "A 62-year-old woman receives 2 units of crossmatch-compatible RBCs after an unremarkable pre-transfusion Group & Screen (antibody screen negative). Eight days later, her hemoglobin drops abruptly from 104 g/L to 72 g/L, indirect bilirubin climbs to 58 µmol/L, haptoglobin falls to <0.10 g/L, and her DAT becomes positive (2+ anti-IgG, 2+ anti-C3d) with mixed-field reactivity. Panel testing on the eluate and post-transfusion plasma reveals an enzyme-enhanced antibody showing strong dosage. Which antibody is the #1 classic culprit, and what is the lifelong transfusion rule?",
      options: [
        "Anti-Jkᵃ (or anti-Jkᵇ) from the Kidd system causing a Delayed Hemolytic Transfusion Reaction (DHTR); provide Jk-negative RBCs for life even if future antibody screens become negative.",
        "Anti-Leᵃ from the Lewis system causing a benign delayed serologic reaction; no antigen-negative RBCs are ever needed.",
        "Anti-P1 from the P1PK system causing acute intravascular hemolysis; prewarm future donor units only.",
        "Anti-Fyᵃ from the Duffy system; enzyme enhancement confirms Duffy and no historical LIS flag is needed once titers drop.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Classic 'Kidd hides in the shadows' CAMLPR case! Anti-Jkᵃ and anti-Jkᵇ drop quickly below detection in plasma (yielding a negative pre-transfusion screen!), then ambush the patient 5–14 days after re-exposure with a fierce anamnestic IgG + complement (C3d) surge causing both intravascular and extravascular hemolysis (Hb 104 → 72 g/L, bilirubin 58 µmol/L, haptoglobin <0.10 g/L, DAT+ IgG/C3d)! Kidd is enhanced by enzymes, shows strong dosage, and requires LIFELONG antigen-negative units flagged permanently in the LIS!",
      distractorNotes: [
        "Option B is wrong: Lewis is cold IgM and does not cause a warm IgG/C3d anamnestic DHTR with a 32 g/L Hb crash.",
        "Option C is wrong: Anti-P1 is cold IgM and does not cause classic 8-day IgG/C3d DHTR.",
        "Option D gets enzyme behavior backwards: Duffy is DESTROYED by enzymes (never enhanced!), and any clinically significant warm alloantibody ALWAYS requires a permanent LIS flag and lifelong antigen-negative blood.",
      ],
      sourceCitation:
        "Harmening 6th Ed. Ch. 8 (The Kidd Blood Group System & DHTR); CSA Z902 / TTISS; CAMLPR DACUM EI-3, EI-4.",
    },
    {
      id: "tm4-q6",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "applied",
      stem: "Why do commercial Blood Bank antibody screening cells require homozygous antigen expression (e.g., Jk(a+b−), Fy(a+b−), M+N−, cc), AND what unique laboratory screening test identifies rare Kidd-null Jk(a−b−) donor RBCs?",
      options: [
        "Heterozygous cells react stronger than homozygous cells; Jk(a−b−) RBCs lyse immediately in 0.9% normal saline.",
        "Weak dosage-dependent antibodies may fail to agglutinate heterozygous (single-dose) cells; Jk(a−b−) RBCs lack the RBC urea transporter and resist osmotic lysis in 2M urea (up to 30 minutes).",
        "Homozygous cells prevent complement activation in vitro; Jk(a−b−) RBCs are identified by neutralization with secretor saliva.",
        "Homozygous expression is required solely for Kell and Lewis antibodies; Jk(a−b−) RBCs are screened using Dolichos biflorus lectin.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Grounded directly in Transfusion 100 Q85 and Harmening Ch. 8! Remember our Dosage chant ('Kidds Must Eat Rh' + Duffy): weak anti-Jkᵃ/Jkᵇ, anti-Fyᵃ/Fyᵇ, anti-M/N/S/s, and anti-C/c/E/e may completely miss heterozygous cells and ONLY agglutinate homozygous double-dose screening cells! And Kidd's signature physiology test: because the Kidd glycoprotein is a urea transporter (UT-B1), Jk(a−b−) null RBCs resist rapid osmotic lysis in 2M urea (normal RBCs lyse in ~1–4 min; Jk(a−b−) cells survive up to 30 min)!",
      distractorNotes: [
        "Option A inverts dosage (homozygous cells carry double antigen density and react STRONGER than heterozygous cells) and invents 0.9% saline lysis.",
        "Option C confuses Kidd with Lewis saliva neutralization; homozygous cells do not suppress complement.",
        "Option D picks two systems that do NOT show significant dosage (Kell and Lewis!) and misapplies Dolichos biflorus (anti-A1 lectin).",
      ],
      sourceCitation:
        "OCR-Verified Transfusion 100 Recall Q85 (Homozygous Screening Cells); Harmening 6th Ed. Ch. 8 (Kidd 2M Urea Resistance); CAMLPR DACUM PT-3.",
    },
    {
      id: "tm4-q7",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "applied",
      stem: "Which comparison accurately captures the 'split personality' between the M/N antigens and the S/s/U antigens within the MNS blood group system?",
      options: [
        "M and N sit on Glycophorin B as warm IgG antibodies causing fatal HDFN, whereas S, s, and U sit on Glycophorin A as benign cold IgM antibodies.",
        "All five MNS antigens (M, N, S, s, U) are enhanced by Ficin/Papain and are completely unaffected by dosage.",
        "M and N reside on Glycophorin A (typically cold IgM, strong dosage, enzyme-destroyed, clinically insignificant unless reactive at 37°C), whereas S, s, and U reside on Glycophorin B (warm IgG, clinically significant HTR/HDFN; U resists enzymes, and S−s−U− occurs in ~1.5% of African ancestry).",
        "M and N are adsorbed from plasma like Lewis, whereas S, s, and U are destroyed exclusively by 0.2M DTT.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Picture the Split-Personality MNS Townhouse! Upstairs on tall Glycophorin A sit M and N: classically cold IgM with strong dosage, chopped off by Ficin/Papain, and clinically insignificant unless reacting at 37°C (rare IgG anti-M). Downstairs on shorter Glycophorin B sit S, s, and U: warm IgG reacting at 37°C/AHG that cause serious HTR and HDFN! While S and s are variably cleaved by enzymes, deep U hugs the membrane and resists enzymes — and rare S−s−U− (~1.5% African ancestry) patients who form anti-U require rare U− blood via CBS!",
      distractorNotes: [
        "Option A completely swaps Glycophorin A (M/N) and Glycophorin B (S/s/U), as well as their cold IgM vs. warm IgG behavior.",
        "Option B gets both enzyme effect and dosage backwards: MNS shows classic dosage and M/N/S/s are destroyed (not enhanced) by Ficin/Papain!",
        "Option D confuses MNS with Lewis (plasma adsorption) and Kell (DTT sensitivity).",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 9 (The MNS Blood Group System); CBS Rare Blood Program; CAMLPR DACUM PT-7, EI-1.",
    },
    {
      id: "tm4-q8",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      difficulty: "foundational",
      stem: "Lewis antigens are soluble glycosphingolipids passively adsorbed from plasma onto RBC membranes ('renters, not owners') through interaction between the Lewis (FUT3: Le/le) and Secretor (FUT2: Se/se) genes. What adult RBC Lewis phenotypes correspond respectively to the genotypes (1) Le/le, Se/se, (2) Le/le, se/se, and (3) le/le, Se/Se?",
      options: [
        "(1) Le(a+b−); (2) Le(a−b+); (3) Le(a+b+)",
        "(1) Le(a−b−); (2) Le(a+b−); (3) Le(a−b+)",
        "(1) Le(a+b+); (2) Le(a−b−); (3) Le(a+b−)",
        "(1) Le(a−b+); (2) Le(a+b−); (3) Le(a−b−)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Master the Lewis + Secretor epistatic recipe! (1) Functional Le PLUS functional Secretor (Se) converts Type 1 precursor into H Type 1 and then into Leᵇ → adult phenotype Le(a−b+) (~72% White, most common!). (2) Functional Le PLUS non-secretor (se/se) has no FUT2 fucose, so FUT3 converts Type 1 precursor directly into Leᵃ → adult phenotype Le(a+b−) (~22%). (3) Homozygous le/le lacks FUT3 transferase altogether → Le(a−b−) regardless of whether Se/Se or se/se is inherited!",
      distractorNotes: [
        "Option A swaps Secretor [Le(a−b+)] and Non-Secretor [Le(a+b−)], and wrongly assigns Le(a+b+) to le/le.",
        "Option B wrongly assigns Le(a−b−) to Le + Se and Le(a−b+) to le/le (without Le, NO Lewis antigen can be made!).",
        "Option C is genetically impossible: le/le cannot produce Leᵃ, and typical European/African Le + Se adults type Le(a−b+), not Le(a+b+).",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 7 (The Lewis Blood Group System); CAMLPR DACUM PT-6.",
    },
    {
      id: "tm4-q9",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Under 2026 Canadian CSTM / CBS standards, when cold IgM anti-Leᵃ or anti-Leᵇ is strictly non-reactive at 37°C/AHG, do NOT delay transfusion to antigen-type donor RBCs — issue units that are crossmatch-compatible at 37°C/AHG!",
      stem: "A 31-year-old woman at 34 weeks gestation types as Le(a−b−) and has anti-Leᵃ reacting 2+ at IS/RT and 0 at 37°C/AHG (prewarmed). She asks her obstetrician whether her baby is at risk of severe HDFN, and the lab needs to prepare 2 units of standby RBCs for delivery. Which interpretation and 2026 Canadian transfusion plan are correct?",
      options: [
        "High risk of severe HDFN requiring weekly MCA-PSV Doppler; order Le(a−) rare-donor RBCs from CBS immediately.",
        "Transient Le(a−b−) is common in pregnancy (increased plasma volume/lipoproteins); anti-Leᵃ is cold IgM and fetal/newborn RBCs are Le(a−b−), so HDFN does NOT occur — issue RBCs crossmatch-compatible at 37°C/AHG without wasting time typing donors for Leᵃ!",
        "Anti-Leᵃ is IgG that suppresses fetal erythropoiesis; give RhIG within 72 hours to block maternal Lewis sensitization.",
        "Lewis antigens are covalently integrated into fetal RBC membranes at 12 weeks; transfuse washed Group O RBCs only.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Two classic pregnancy Lewis rules plus the 2026 Canadian efficiency standard! First, pregnant women routinely lose rented Lewis glycolipids off their RBCs into expanded plasma/lipoproteins, transiently typing Le(a−b−) and forming benign cold IgM anti-Leᵃ/Leᵇ. Second, Lewis NEVER causes HDFN for two airtight reasons: IgM does not cross the placenta AND fetal/newborn RBCs are Le(a−b−)! Third, under 2026 CSTM/CBS standards, soluble Lewis substance in transfused donor plasma neutralizes recipient anti-Le in vivo — so skip donor Leᵃ typing and simply issue RBCs crossmatch-compatible at 37°C/AHG!",
      distractorNotes: [
        "Option A confuses harmless cold IgM anti-Leᵃ with dangerous warm IgG anti-K/anti-D and wastes precious time antigen-typing donor units.",
        "Option C confuses anti-Leᵃ with anti-K (erythropoiesis suppression) and RhIG (which ONLY prevents anti-D!).",
        "Option D states the exact opposite of Lewis biology: Lewis antigens are passively adsorbed (not integral) and poorly expressed (Le(a−b−)) on fetal/newborn RBCs.",
      ],
      sourceCitation:
        "Harmening 6th Ed. Ch. 7 (Lewis in Pregnancy); CSTM Standards for Hospital Transfusion Services (2026); CAMLPR DACUM EI-1, EI-4.",
    },
    {
      id: "tm4-q10",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "applied",
      stem: "A technologist uses Ficin-treated reagent RBCs to help resolve a complex plasma sample containing multiple alloantibodies. Which pairing accurately groups the blood group antigens DESTROYED by Ficin versus those ENHANCED by Ficin?",
      options: [
        "Destroyed by Ficin: Fyᵃ, Fyᵇ, M, N, S, s · Enhanced by Ficin: Rh (D, C, c, E, e), Kidd (Jkᵃ, Jkᵇ), Lewis (Leᵃ, Leᵇ), P1, and I/i.",
        "Destroyed by Ficin: Kell (K, k), Kidd (Jkᵃ, Jkᵇ), Rh (D, E) · Enhanced by Ficin: Duffy (Fyᵃ, Fyᵇ), M, N.",
        "Destroyed by Ficin: Lewis (Leᵃ, Leᵇ), P1, I · Enhanced by Ficin: Duffy (Fyᵃ, Fyᵇ), M, N, Kell (K, k).",
        "Destroyed by Ficin: Fy3, U, K, k · Enhanced by Ficin: M, N, Fyᵃ, Fyᵇ.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Chant the Enzyme Barber rule aloud: 'Duffy and MNS fall off in Ficin/Papain; Rh, Kidd, Lewis, P1, and I shine brighter!' Ficin cleaves sialic acid residues, shearing off outer epitopes (Fyᵃ, Fyᵇ, M, N, S, s) while lowering zeta potential to boost reactivity of deeper antigens (Rh, Kidd, Lewis, P1, I/i) — and leaving Kell (plus U and Fy3) completely intact!",
      distractorNotes: [
        "Option B completely inverts destroyed and enhanced — and wrongly puts Kell in the enzyme-destroyed group!",
        "Option C also inverts Lewis/P1/I (enhanced!) with Duffy/M/N (destroyed!).",
        "Option D reverses the exact exceptions: Fy3, U, and Kell RESIST Ficin, while M, N, Fyᵃ, and Fyᵇ are DESTROYED by Ficin!",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 8–9 (Proteolytic Enzyme Effects Summary Table); CAMLPR DACUM PT-3, PT-7.",
    },
    {
      id: "tm4-q11",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "foundational",
      stem: "In the reference Blood Bank, soluble neutralization substances are used alongside a saline dilution control to inhibit interfering antibodies so underlying clinically significant alloantibodies can be identified. Which pairing correctly matches each antibody with its classic soluble neutralization source?",
      options: [
        "Anti-K → Secretor saliva; Anti-Jkᵃ → Hydatid cyst fluid.",
        "Anti-P1 → Human urine; Anti-Leᵃ → Pooled human plasma (C4d).",
        "Anti-Leᵃ / Anti-Leᵇ → Secretor saliva; Anti-P1 → Hydatid cyst fluid (Echinococcus granulosus) or pigeon/turtledove egg white.",
        "Anti-Fyᵃ → Hydatid cyst fluid; Anti-I → Secretor saliva.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Picture the Cold Wing Neutralization Sponges! Secretor saliva carries abundant soluble Lewis (and A/B/H) substances that sponge up anti-Leᵃ and anti-Leᵇ! Meanwhile, commercial P1 neutralization substance comes classically from hydatid cyst fluid (sheep tapeworm Echinococcus granulosus) or pigeon/turtledove egg white! Bonus bench pearls: pooled human plasma neutralizes Chido/Rodgers (C4d), and human urine (Tamm-Horsfall glycoprotein) neutralizes anti-Sdᵃ!",
      distractorNotes: [
        "Option A is wrong: warm IgG anti-K and anti-Jkᵃ are integral RBC membrane protein targets with no soluble saliva/hydatid neutralization.",
        "Option B mismatches the bonus neutralization pairs: human urine neutralizes anti-Sdᵃ (not P1), and pooled plasma neutralizes Ch/Rg (not Lewis).",
        "Option D wrongly assigns hydatid cyst fluid to Duffy and saliva to Anti-I (neither is neutralized by those substances).",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 7 & 9 (Neutralization Techniques — Lewis & P1); CAMLPR DACUM PT-3, PT-7.",
    },
    {
      id: "tm4-q12",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "case",
      stem: "A 5-year-old boy develops sudden dark red urine (hemoglobinuria) and an abrupt drop in hemoglobin (112 g/L to 68 g/L) ten days after a viral upper respiratory tract infection following outdoor winter play. His DAT is positive with anti-C3d ONLY (anti-IgG negative). A Donath-Landsteiner test shows massive hemolysis in the tube incubated at 4°C for 30 minutes and then warmed to 37°C for 30 minutes, with NO hemolysis in the control kept strictly at 37°C. What antibody and condition are confirmed?",
      options: [
        "Cold IgM auto-anti-I causing chronic Cold Hemagglutinin Disease (CHAD).",
        "Cold IgM anti-P1 neutralized by hydatid cyst fluid causing mild extravascular hemolysis.",
        "Warm IgG anti-Jkᵃ causing a Delayed Hemolytic Transfusion Reaction.",
        "Biphasic IgG auto-anti-P (Donath-Landsteiner hemolysin) causing Paroxysmal Cold Hemoglobinuria (PCH).",
      ],
      correctIndex: 3,
      analogyRationale:
        "Meet the Two-Temperature Assassin: Donath-Landsteiner biphasic IgG auto-anti-P causing pediatric post-viral Paroxysmal Cold Hemoglobinuria (PCH)! Notice all four textbook clues: (1) child post-viral illness after cold exposure, (2) acute intravascular hemolysis (Hb 112 → 68 g/L + hemoglobinuria), (3) DAT positive for C3d ONLY (because IgG anti-P binds at 4°C, primes complement, and elutes off upon warming to 37°C!), and (4) positive Donath-Landsteiner biphasic lysis (4°C → 37°C) with negative 37°C-only control!",
      distractorNotes: [
        "Option A is wrong: Anti-I CHAD is caused by a monophasic cold IgM agglutinin (typically older adults or Mycoplasma) and does NOT produce the classic biphasic IgG Donath-Landsteiner hemolysis signature.",
        "Option B confuses benign cold IgM anti-P1 with the lethal biphasic IgG auto-anti-P (globoside).",
        "Option C requires prior transfusion exposure and shows a warm IgG (+C3d) eluate rather than a biphasic cold-to-warm Donath-Landsteiner hemolysin.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 9 (P1PK/Globoside — Paroxysmal Cold Hemoglobinuria & Donath-Landsteiner Test); CAMLPR DACUM EI-1, EI-2.",
    },
    {
      id: "tm4-q13",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "Two patients present to the laboratory with potent cold IgM autoantibodies (positive autocontrol at IS/RT/4°C). Patient A is recovering from Mycoplasma pneumoniae pneumonia, and their serum reacts 4+ with Adult Group O RBCs and 0 with Cord (newborn) Group O RBCs. Patient B is a 19-year-old with EBV Infectious Mononucleosis, and their serum reacts 0/weak with Adult Group O RBCs and 4+ with Cord Group O RBCs. Which specificities match Patient A and Patient B?",
      options: [
        "Patient A = Anti-i; Patient B = Anti-I.",
        "Patient A = Anti-I (Mycoplasma pneumoniae, branched adult chains); Patient B = Anti-i (EBV Infectious Mononucleosis, linear infant/cord chains).",
        "Patient A = Anti-Luᵃ; Patient B = Anti-P1.",
        "Patient A = Anti-H (Bombay Oh); Patient B = Anti-Leᵇ.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Never mix up I and i again: 'Big I = Adults (branched chains); Little i = Infants/Cord blood (linear chains)!' Over the first 18 months of life, linear little i chains branch into Big I chains. Therefore, Mycoplasma pneumoniae triggers cold IgM auto-anti-I (Adult 4+ / Cord 0), whereas Epstein-Barr Virus (EBV) Infectious Mononucleosis triggers cold IgM auto-anti-i (Cord 4+ / Adult 0/weak)!",
      distractorNotes: [
        "Option A reverses Adult (Big I) and Cord (Little i) along with their classic infectious triggers.",
        "Option C is wrong: Neither anti-Luᵃ nor anti-P1 produces a positive autocontrol with classic Adult-vs-Cord inversion tied to Mycoplasma/EBV.",
        "Option D is wrong: Bombay anti-H has a NEGATIVE autocontrol and reacts 4+ with both adult and cord Group O cells.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 9 (The Ii Blood Group System); CAMLPR Transfusion DACUM EI-1, EI-2.",
    },
    {
      id: "tm4-q14",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "foundational",
      stem: "While reading a room-temperature antibody panel, an MLT observes a distinctive microscopic appearance on one panel cell: loose, shiny, mixed-field agglutinates surrounded by numerous unagglutinated free red cells. Which antibody is classically famous for this loose mixed-field RT appearance, and how does its antithetical partner behave?",
      options: [
        "Anti-Luᵃ (Lutheran system) gives classic loose mixed-field agglutinates at RT and rarely causes HDFN; anti-Luᵇ is a warm IgG antibody against a high-prevalence antigen (>99.8%) that can cause mild-to-moderate delayed HTR.",
        "Anti-K gives loose mixed-field agglutinates at RT; anti-k is a cold IgM antibody neutralized by saliva.",
        "Anti-Jkᵃ gives loose mixed-field agglutinates at RT; anti-Jkᵇ is destroyed by Ficin/Papain.",
        "Anti-Fyᵃ gives loose mixed-field agglutinates at RT; anti-Fyᵇ resists Ficin/Papain and causes PCH.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Room 4 of the Cold Wing: Lutheran (Luᵃ/Luᵇ)! Anti-Luᵃ is the all-time textbook buzzword for 'loose, shiny, mixed-field agglutinates surrounded by free cells' at immediate spin/room temperature! It rarely causes severe HDFN because Lutheran antigens are poorly developed at birth and absorbed by placental tissue. Its antithetical partner, anti-Luᵇ, is a warm IgG antibody directed against a very high-prevalence (~99.8%) antigen!",
      distractorNotes: [
        "Option B mischaracterizes Kell: anti-K and anti-k are both warm IgG antibodies reacting at 37°C/AHG, never saliva-neutralized cold IgM.",
        "Option C mischaracterizes Kidd: anti-Jkᵃ/Jkᵇ are warm IgG antibodies enhanced by enzymes, not RT mixed-field agglutinins.",
        "Option D mischaracterizes Duffy: Fyᵃ/Fyᵇ are warm IgG, destroyed by Ficin/Papain, and unrelated to PCH (Donath-Landsteiner anti-P).",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 9 (The Lutheran Blood Group System); CAMLPR Transfusion DACUM PT-7.",
    },
    {
      id: "tm4-q15",
      discipline: "transfusion",
      moduleId: "tm-4",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian Blood Services (CBS) utilizes extended RBC molecular genotyping (FY, JK, KEL, GYPB, RHCE) for chronically transfused Sickle Cell Disease and thalassemia patients to overcome recent-transfusion serologic interference and detect GATA-1 erythroid-only FY*B silencing.",
      stem: "A 24-year-old man of West African ancestry with Sickle Cell Disease received 3 units of RBCs two weeks ago and now requires a chronic transfusion program in Canada. Routine serologic RBC phenotyping yields unreadable mixed-field reactions due to circulating donor cells. Molecular RBC genotyping performed via Canadian Blood Services reveals a GATA-1 promoter mutation on his FY*B allele (serologic Fy(a−b−)). What is the major clinical advantage of this 2026 Canadian molecular genotyping result?",
      options: [
        "It confirms he has the Bombay Oh phenotype and must only receive Oh units for life.",
        "It replaces the need for routine ABO forward/reverse typing and AHG crossmatching prior to transfusion.",
        "It determines his true extended RBC genotype (KEL, JK, FY, RHCE) despite recent transfusion AND confirms he expresses normal Fyᵇ in non-erythroid tissues (GATA-1 mutation), meaning he is unlikely to make anti-Fyᵇ and does NOT require scarce Fy(b−) units!",
        "It proves his RBCs will resist osmotic lysis in 2M urea and guarantees he cannot make anti-K or anti-E.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Pure 2026 Canadian Transfusion Medicine gold! In chronically transfused Sickle Cell Disease patients, circulating donor RBCs stay in the bloodstream for up to 3 months, ruining standard serologic phenotyping with mixed-field results. CBS extended molecular RBC genotyping reads the patient's own leukocyte DNA directly — giving accurate KEL, JK, FY, GYPB, and RHCE matching! Even smarter: detecting the classic West African GATA-1 promoter mutation on FY*B proves the patient still expresses Fyᵇ on endothelial/non-erythroid tissues, so his immune system recognizes Fyᵇ as self and does NOT need scarce Fy(b−) donor units!",
      distractorNotes: [
        "Option A confuses the Duffy FY*B GATA-1 mutation with Bombay Oh (FUT1 hh).",
        "Option B is dangerously false: molecular RBC genotyping supplements phenotyping for extended matching — it NEVER replaces routine serologic ABO/Rh verification or compatibility testing!",
        "Option D mixes up three systems: 2M urea resistance is Jk(a−b−) (Kidd), and a GATA-1 FY*B mutation offers zero protection against forming anti-K or anti-E!",
      ],
      sourceCitation:
        "Canadian Blood Services (CBS) Molecular RBC Genotyping & Sickle Cell Transfusion Guidelines (2026); CSTM Standards; CAMLPR DACUM PT-6, EI-5.",
    },
  ],
  sources: [
    "CAMLPR Transfusion Medicine DACUM Competency Profile (Feb 2025): PT-3, PT-6, PT-7, PT-8, EI-1, EI-2, EI-3, EI-4, EI-5",
    "Harmening D.M., Modern Blood Banking & Transfusion Practices, 6th Ed. (2012) — Chapters 7, 8 & 9 (Lewis, Kell, Duffy, Kidd, MNS, P1PK/Globoside, Ii & Lutheran)",
    "Canadian Blood Services (CBS) Clinical Guide to Transfusion, NAC Prophylactic Kell Matching & Extended Molecular RBC Genotyping Standards (2025–2026)",
    "CSA Z902: Blood and Blood Components, CSTM Standards for Hospital Transfusion Services & Canadian TTISS Hemovigilance Guidelines (2026)",
    "OCR-Verified Transfusion 100 Exam Recalls (Q85 Homozygous Screening Cells & Dosage) and ML7111 Transfusion Science Syllabus",
  ],
};
