import type { StudyModule } from "@/types/portal";

export const MB4_MODULE: StudyModule = {
  id: "mb-4",
  code: "MB-4",
  discipline: "microbiology",
  order: 4,
  title:
    "Aerobic Gram-Positive Bacilli (Bacillus, Corynebacterium, Listeria, Erysipelothrix & Nocardia)",
  subtitle:
    "MI905 GP rods: Bacillus anthracis RG3 sentinel rule-out vs. B. cereus, C. diphtheriae Elek toxin & tellurite, Listeria tumbling/umbrella motility & neonatal alerts, H2S-positive Erysipelothrix, and modified acid-fast Nocardia.",
  status: "ready",
  releasePhase: 3,
  estimatedMinutes: 95,
  dacumDomains: ["PT", "EI", "SF", "RC"],
  dacumSummary:
    "Maps directly to CAMLPR Clinical Microbiology DACUM (Feb 2025) Preparation & Testing (PT-3, PT-4, PT-5, PT-6, PT-10), Evaluation & Interpretation (EI-1, EI-2, EI-5, EI-6, EI-7), Safety (SF-1, SF-3, SF-4, SF-6, SF-8), and Reporting & Communication (RC-1, RC-3, RC-5, RC-7, RC-8), integrated with Michener Institute MI905 Module 5 Unit 2 (Aerobic and Facultative Gram-Positive Rods, 2023), PHAC Canadian Biosafety Standard (3rd Ed.), Transport Canada TDG Category A (UN 2814), and NML Winnipeg / Canadian provincial public health reporting protocols.",
  audioUrl: "/audio/mb-4.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title:
        "The Red Stop-Sign Security Perimeter: Bacillus anthracis RG3 Sentinel Rule-Out vs. B. cereus",
      startSec: 0,
      analogyId: "mb4-a1",
      treeId: "mb4-tree-1",
      summary:
        "MI905 four-group GP rod classification, Bacillus vs. aerotolerant Clostridium (catalase & aerobic spores), 3% KOH string test, Wirtz-Conklin spore stain, B. anthracis RG3 sentinel STOP/BSC/TDG Cat A (UN 2814) referral vs. B. cereus food intoxication and endophthalmitis.",
    },
    {
      index: 1,
      title:
        "Cold-Weather Acrobat Under an Umbrella: Listeria monocytogenes & STAT Neonatal Alerts",
      startSec: 260,
      analogyId: "mb4-a2",
      treeId: "mb4-tree-2",
      summary:
        "Listeria vs. Group B Streptococcus (catalase-positive!), narrow beta-hemolysis underneath colonies, 25°C tumbling and semi-solid umbrella motility, bile esculin, block CAMP, 4°C cold enrichment, ampicillin therapy, STAT critical calls, and mandatory Canadian public health notification.",
    },
    {
      index: 2,
      title:
        "Chinese-Character Calligraphy & Black-Halo Paint: C. diphtheriae & Nondiphtherial Coryneforms",
      startSec: 560,
      analogyId: "mb4-a2",
      treeId: "mb4-tree-2",
      summary:
        "Pleomorphic clubs/V-L Chinese letters, Babes-Ernst metachromatic granules on Loeffler/methylene blue, black CTBA & brown-halo Tinsdale (cystinase+, PYZ−, urease−), Elek immunoprecipitation & NML tox PCR, MDR C. jeikeium, rapid urease+ C. urealyticum, and reverse-CAMP+ Arcanobacterium.",
    },
    {
      index: 3,
      title:
        "Fisherman's Hand Sulfur-Smell & Chalky Soil Threads: Erysipelothrix, Lactobacillus, Gardnerella & Nocardia",
      startSec: 860,
      analogyId: "mb4-a3",
      treeId: "mb4-tree-2",
      summary:
        "H2S-positive catalase-negative Erysipelothrix rhusiopathiae erysipeloid, Lactobacillus normal vaginal flora, Gardnerella vaginalis Nugent BV scoring, and partially acid-fast (1% H2SO4) lysozyme-resistant Nocardia vs. Streptomyces, Rhodococcus equi, and anaerobic Actinomyces.",
    },
    {
      index: 4,
      title:
        "Canadian 2026 Bench Wrap-Up & 5-Question Oral Rapid-Fire GP Bacilli Drill",
      startSec: 1140,
      analogyId: "mb4-a1",
      treeId: "mb4-tree-1",
      summary:
        "PHAC CBS 3rd Ed. sentinel safety, MALDI-TOF formic-acid extraction in Class II BSC, Canadian notifiable disease alerts, and Sam's five-question oral rapid-fire exam drill across every aerobic Gram-positive rod.",
    },
  ],
  podcastTranscript: [
    // ==================== CHAPTER 0 (12 turns) ====================
    {
      id: "mb4-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to Clinical Microbiology Module Four! I am Dr. Maya, sitting across from Sam as we move from Gram-positive cocci into the Aerobic and Facultative Gram-Positive Bacilli. Using Michener M I nine zero five Module Five Unit Two and twenty twenty-six Canadian biosafety rules, we are separating harmless skin flora from a Risk Group Three bioterrorism pathogen.",
    },
    {
      id: "mb4-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Maya, this group always felt chaotic to me because some Gram-positive rods are normal flora we barely blink at, while others can shut down a lab or cause fatal neonatal meningitis. How does Michener organize them so my brain never scrambles them on the CAMLPR exam?",
    },
    {
      id: "mb4-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Michener sorts every aerobic Gram-positive rod into four crisp buckets using just two microscopic questions: does it make endospores, and what is its cell shape? Group One is regular, straight-sided spore-formers, meaning genus Bacillus. Group Two is regular, straight-sided non-spore-formers: Listeria, Erysipelothrix, Lactobacillus, and Kurthia. Group Three is irregular, curved club-shaped non-spore-formers, our coryneforms like Corynebacterium and Arcanobacterium. Group Four is branching filamentous aerobic actinomycetes like Nocardia.",
    },
    {
      id: "mb4-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Four buckets based on spores and shape makes total sense! Let us start with Group One, genus Bacillus. Wait, before I even separate Bacillus anthracis from Bacillus cereus, how do I make sure an aerobic spore-forming plate is really Bacillus and not an aerotolerant Clostridium like Clostridium tertium?",
    },
    {
      id: "mb4-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Brilliant bench catch! Both Bacillus and Clostridium make endospores, and aerotolerant Clostridium species can sneak onto aerobic blood agar. Three Michener tests split them instantly. Bacillus is catalase-positive, grows larger colonies aerobically, and forms endospores aerobically. Clostridium is catalase-negative, grows larger colonies anaerobically, and forms endospores anaerobically. Also, if an old Bacillus culture over-decolorizes and looks Gram-negative, mix it in three percent potassium hydroxide: true Bacillus stays smooth, while Gram-negative rods pull a sticky viscous DNA string.",
    },
    {
      id: "mb4-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And if we specifically want to stain those unstained oval gaps inside the rod, we use the Wirtz-Conklin spore stain with malachite green and safranin, giving green spores inside red rods. Plus a twenty twenty-six Canadian update: the biological spore indicator for steam autoclaves is now named Geobacillus stearothermophilus, no longer Bacillus stearothermophilus!",
    },
    {
      id: "mb4-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Love that taxonomy update! Now picture our first giant memory image for Bacillus anthracis: the Red Stop-Sign Security Perimeter. On five percent sheep blood agar at twenty-four hours, Bacillus anthracis forms flat gray ground-glass colonies with swirling comma-shaped edges called Medusa head and a sticky beaten egg-white texture. On Gram stain you see massive square-ended boxcar rods lined up like bamboo chains with central or subterminal spores that do not swell the cell.",
    },
    {
      id: "mb4-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Hold on! Both Bacillus anthracis and Bacillus cereus are large catalase-positive boxcar rods with unswollen spores. What two rapid sentinel clues flash the giant Red Stop-Sign Security Perimeter for Bacillus anthracis?",
    },
    {
      id: "mb4-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Lock these two negatives into muscle memory: Bacillus anthracis is NON-hemolytic and NON-motile! It is also penicillin-susceptible and grows poorly on phenylethyl alcohol agar. The very second you see large boxcar Gram-positive rods that are catalase-positive, non-hemolytic, and non-motile, you hit the Red Stop-Sign! Under the Public Health Agency of Canada Canadian Biosafety Standard Third Edition, Bacillus anthracis is a Risk Group Three pathogen. Freeze everything on the open bench immediately!",
    },
    {
      id: "mb4-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, so I do NOT spot it onto the open-bench MALDI-TOF target, I do NOT run an automated Vitek card, and I do NOT set up a Kirby-Bauer penicillin disk on the open bench to prove it is susceptible?",
    },
    {
      id: "mb4-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Never! Open-bench MALDI-TOF or vortexing aerosolizes spores, and routine commercial libraries can misidentify Bacillus anthracis as Bacillus cereus! Tape plates shut inside a certified Class Two biological safety cabinet, alert your supervisor and medical microbiologist, and ship to your provincial Public Health Laboratory under Transport Canada Dangerous Goods Category A, U N two eight one four. Clinically, cutaneous black eschar causes ninety-five to ninety-nine percent of human anthrax, while untreated pulmonary anthrax approaches one hundred percent mortality.",
    },
    {
      id: "mb4-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Whereas Bacillus cereus clears the stop-sign: strongly beta-hemolytic, motile, and penicillin-resistant! It causes two food intoxications where we culture leftover food rather than stool: short-incubation emetic vomiting in one to five hours from heat-stable toxin in reheated fried rice, and diarrheal illness in eight to twelve hours from heat-labile toxin. Never dismiss pure Bacillus cereus from vitreous humor or blood, because post-traumatic endophthalmitis blinds rapidly and requires vancomycin!",
    },

    // ==================== CHAPTER 1 (12 turns) ====================
    {
      id: "mb4-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Flawless Bacillus work, Sam! Let us glide into Group Two, our regular non-spore-forming facultative Gram-positive rods, starting with a neonatal emergency every Canadian technologist must catch in seconds: Listeria monocytogenes. Imagine our second analogy, the Cold-Weather Acrobat Under an Umbrella. Picture a tiny gymnast flipping head-over-heels in a chilly snowstorm beneath an open umbrella, right inside your kitchen refrigerator!",
    },
    {
      id: "mb4-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Wait, why inside a kitchen refrigerator? That links right to how Canadians actually catch listeriosis, does it not?",
    },
    {
      id: "mb4-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exactly! Listeria monocytogenes is psychrotrophic, multiplying right at four degrees Celsius in refrigerated ready-to-eat deli meats, unpasteurized soft cheeses, raw milk, and coleslaw! In the lab, cold enrichment at four degrees Celsius lets Listeria divide while competing flora stalls. Highest-risk patients include pregnant individuals, neonates, older adults, transplant recipients, and people on corticosteroids.",
    },
    {
      id: "mb4-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "I remember the pregnancy and neonatal presentations are devastating. Pregnant patients get a mild flu-like bacteremia, yet transplacental spread can trigger miscarriage, stillbirth, or early-onset granulomatosis infantiseptica with organ abscesses. Babies exposed during delivery develop late-onset neonatal meningitis days to weeks later. And in immunocompromised adults, Listeria is a top cause of community-acquired meningitis and brainstem cerebritis!",
    },
    {
      id: "mb4-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Spot on! Now step onto the bench at midnight. A neonatal cerebrospinal fluid plate grows tiny gray-white translucent colonies on sheep blood agar with a narrow, subtle zone of beta-hemolysis. You nudge a colony aside with your loop and see clear lysis right underneath it. Which other neonatal meningitis pathogen looks virtually identical on blood agar?",
    },
    {
      id: "mb4-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Group B Streptococcus, Streptococcus agalactiae! That exact question shows up in Canadian microbiology exam banks! Both cause neonatal meningitis, both show narrow beta-hemolysis, both are hippurate-positive, and both are CAMP-positive! So how do I separate Listeria monocytogenes from Group B Strep in thirty seconds?",
    },
    {
      id: "mb4-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Reach for your Gram stain and three percent hydrogen peroxide! Group B Streptococcus is a Gram-positive coccus in chains and CATALASE-NEGATIVE. Listeria monocytogenes is a short Gram-positive rod or coccobacillus and CATALASE-POSITIVE! Watch out on direct cerebrospinal fluid Gram stains, though: paired coccobacilli can mimic Streptococcus pneumoniae, palisades can mimic harmless diphtheroids, and over-decolorized cells can mimic Haemophilus influenzae!",
    },
    {
      id: "mb4-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now bring back the Cold-Weather Acrobat Under an Umbrella! Why is temperature the number-one exam trap on Listeria motility testing?",
    },
    {
      id: "mb4-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Because Listeria builds its peritrichous flagella briskly at room temperature, twenty-two to twenty-five degrees Celsius, NOT at thirty-five to thirty-seven degrees! If you incubate motility broth at thirty-five degrees Celsius, you can get a false non-motile result! Grown at twenty-five degrees Celsius, a hanging drop wet mount shows our gymnast doing unmistakable end-over-end tumbling motility, and a semi-solid motility agar stab forms a crisp umbrella-shaped cloud just half a centimeter beneath the surface!",
    },
    {
      id: "mb4-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Let me lock in the rest of Listeria's biochemical scorecard from Michener! Catalase-positive, twenty-five-degree tumbling and umbrella motility, bile esculin-positive, Voges-Proskauer positive, methyl red positive, and a rectangular block or shovel-shaped CAMP reaction with Staphylococcus aureus. And to separate pathogenic Listeria monocytogenes from the two other beta-hemolytic species, Listeria monocytogenes is xylose-negative and alpha-methyl-D-mannoside positive, while Listeria ivanovii has wide hemolysis and is CAMP-negative and xylose-positive, and Listeria seeligeri is xylose-positive!",
    },
    {
      id: "mb4-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Ten out of ten on Michener Table Four! Now finish the clinical loop under CAMLPR Reporting and Communication. When you isolate Listeria monocytogenes from blood or cerebrospinal fluid, what two actions happen immediately, and why does antibiotic choice matter?",
    },
    {
      id: "mb4-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "First, make an immediate STAT critical telephone call to the physician with documented read-back in the L I S, because Listeria is intrinsically resistant to cephalosporins like ceftriaxone and requires ampicillin, often paired with gentamicin! Second, invasive listeriosis is mandatorily notifiable across Canada, so report it promptly to provincial Public Health and submit the isolate for outbreak surveillance!",
    },

    // ==================== CHAPTER 2 (12 turns) ====================
    {
      id: "mb4-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "That neonatal call literally saves lives. Let us pivot to Group Three: the irregular, curved, non-spore-forming Gram-positive rods called coryneforms or diphtheroids. Most clinical coryneforms belong to genus Corynebacterium, named from the Greek word for club. They are catalase-positive, non-motile, non-acid-fast, and carry short mycolic acid chains in their cell walls. Our third vivid analogy for Corynebacterium diphtheriae is Chinese-Character Calligraphy and Black-Halo Paint!",
    },
    {
      id: "mb4-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "I can picture that ink-brush painting immediately! On Gram stain, snapping cell division makes pleomorphic club-shaped rods line up like picket-fence palisades and sharp V, L, and Y angles resembling Chinese letters. Clinically, Corynebacterium diphtheriae is carried only by humans and causes respiratory diphtheria with a leathery, bleeding gray pharyngeal pseudomembrane that can suffocate the airway, plus cutaneous ulcers!",
    },
    {
      id: "mb4-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Yes, and its lethal systemic damage, myocarditis with fatal arrhythmias and peripheral nerve paralysis, comes strictly from diphtheria exotoxin, which shuts down host protein synthesis. Crucial exam rule: ONLY strains infected by a specific bacteriophage carrying the tox gene produce diphtheria exotoxin! Non-toxigenic strains can cause sore throat or endocarditis, but never systemic toxin disease.",
    },
    {
      id: "mb4-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Because diphtheria is rare in Canada thanks to childhood vaccines, routine hospital throat cultures only screen for Group A Strep. So if a physician suspects diphtheria, they MUST notify the laboratory ahead of time and submit BOTH a throat swab taken from underneath the pseudomembrane AND a nasopharyngeal swab in Amies transport medium, or silica gel if transport exceeds twenty-four hours!",
    },
    {
      id: "mb4-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Exactly! And remember, a direct throat Gram stain alone can NEVER diagnose diphtheria because healthy throats are loaded with harmless normal-flora diphtheroids. Instead, we inoculate specialized media that bring our Calligraphy and Black-Halo Paint analogy to life. First, on a Loeffler serum slant stained with alkaline methylene blue, Corynebacterium diphtheriae displays vivid dark-blue polyphosphate beads called metachromatic or Babes-Ernst granules!",
    },
    {
      id: "mb4-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And now here comes the Black-Halo Paint! On Cystine-Tellurite Blood Agar, called C T B A, potassium tellurite suppresses normal throat flora and turns Corynebacterium diphtheriae colonies gray to jet-black across its four biotypes: gravis, mitis, intermedius, and belfanti. Then on Tinsdale agar, black colonies get painted with a brown-black halo caused by cystinase enzyme producing hydrogen sulfide from L-cystine!",
    },
    {
      id: "mb4-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Brilliant! Watch how Michener separates the three potential toxigenic diphtheriae-group species from harmless corynebacteria. Corynebacterium diphtheriae, Corynebacterium ulcerans, and Corynebacterium pseudotuberculosis are all cystinase-positive and pyrazinamidase-negative, whereas ordinary skin diphtheroids are cystinase-negative and pyrazinamidase-positive. Then run one simple urea slant: Corynebacterium diphtheriae is UREASE-NEGATIVE, while Corynebacterium ulcerans and Corynebacterium pseudotuberculosis are UREASE-POSITIVE!",
    },
    {
      id: "mb4-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Once we identify Corynebacterium diphtheriae, we are STILL not finished, right? Because identifying the species does not prove it carries and expresses the diphtheria toxin!",
    },
    {
      id: "mb4-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Gold-star clinical thinking! Reference labs confirm toxigenicity using the modified Elek immunoprecipitation test: a filter strip soaked in diphtheria antitoxin crosses isolate and control streaks on agar, forming white precipitin lines of identity if toxin is secreted. Under twenty twenty-six Canadian practice, provincial labs and the National Microbiology Laboratory in Winnipeg pair rapid real-time P C R for the tox gene with phenotypic Elek confirmation! Give diphtheria antitoxin immediately plus penicillin or erythromycin, and notify Canadian Public Health!",
    },
    {
      id: "mb4-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "What about the two high-yield nondiphtherial Corynebacterium species that CAMLPR loves to test in hospital patients: Corynebacterium jeikeium and Corynebacterium urealyticum?",
    },
    {
      id: "mb4-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Both are lipophilic, meaning their tiny colonies grow much better when blood agar is supplemented with one percent Tween eighty lipid, and BOTH are notorious for multidrug resistance, making VANCOMYCIN the drug of choice! Corynebacterium jeikeium colonizes skin of prolonged-stay hospitalized patients and causes central-line septicemia and prosthetic valve endocarditis in neutropenic immunocompromised hosts; it is strict aerobic, pyrazinamidase-positive, and urease-negative. Corynebacterium urealyticum is a RAPID, blazingly strong UREASE-POSITIVE pathogen causing alkaline encrusted cystitis with urine p H above eight and struvite kidney stones!",
    },
    {
      id: "mb4-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Three quick coryneform gems! Corynebacterium minutissimum causes erythrasma glowing coral-red under a Wood's ultraviolet lamp. Arcanobacterium haemolyticum causes teenage exudative pharyngitis mimicking strep throat: tiny pitting beta-hemolytic colonies, CATALASE-NEGATIVE, and REVERSE-CAMP POSITIVE, blocking Staphylococcus aureus beta-lysin! And twenty twenty-six taxonomy renamed Propionibacterium acnes to Cutibacterium acnes, an aerotolerant anaerobic diphtheroid that is catalase-positive and indole-positive in shunt and prosthetic joint infections!",
    },

    // ==================== CHAPTER 3 (12 turns) ====================
    {
      id: "mb4-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "That coryneform sweep was razor-sharp! Now let us visit the remaining catalase-negative regular rods and our branching actinomycetes. Picture our fourth analogy, the Fisherman's Hand Sulfur-Smell, for Erysipelothrix rhusiopathiae. A commercial fish handler or butcher pricks a finger on a fish spine or pig bone and days later develops a raised, sharply bordered, painful purplish-red plaque on the hand with ZERO pus!",
    },
    {
      id: "mb4-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "That localized non-suppurative hand cellulitis is called erysipeloid, not to be confused with Streptococcus pyogenes erysipelas! And because Erysipelothrix hides deep in the subcutaneous dermis, a superficial skin swab often comes back falsely negative, so the ideal specimen is a full-thickness skin biopsy taken from the advancing edge of the lesion!",
    },
    {
      id: "mb4-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Spot on! Now lock in the single most famous biochemical fact in Group Two: Erysipelothrix rhusiopathiae is the ONLY clinically significant catalase-negative, non-spore-forming Gram-positive rod that produces HYDROGEN SULFIDE on Triple Sugar Iron agar, painting a black streak along the stab line! Remember that sulfur-smell on the fisherman's hand! It is also alpha- or non-hemolytic, non-motile, esculin-negative, makes a classic test-tube brush growth pattern in gelatin at room temperature, is intrinsically resistant to vancomycin, and is treated with PENICILLIN!",
    },
    {
      id: "mb4-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Whereas Lactobacillus sits right next to it on the catalase-negative side as a helpful guardian! Lactobacilli are long slender rods in chains, best seen from thioglycollate broth, catalase-negative, hydrogen sulfide NEGATIVE, esculin-negative, and also intrinsically vancomycin-resistant! In reproductive-age women, vaginal Lactobacilli make lactic acid to keep vaginal p H acidic and block bacterial vaginosis.",
    },
    {
      id: "mb4-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "And speaking of bacterial vaginosis, that leads straight to Gardnerella vaginalis! Because forty percent of healthy women carry Gardnerella normally, Canadian laboratories NEVER recommend routine vaginal culture for Gardnerella vaginalis to diagnose bacterial vaginosis. Instead, the gold standard is a direct vaginal smear Gram stain graded with the Nugent score from zero to ten! Normal flora with abundant Lactobacilli scores zero to three; loss of Lactobacilli plus overgrowth of thin Gram-variable Gardnerella coccobacilli and curved Mobiluncus rods gives a Nugent score of seven to ten, confirming bacterial vaginosis alongside clue cells, vaginal p H above four point five, and a fishy potassium hydroxide whiff test!",
    },
    {
      id: "mb4-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Awesome distinction! Now let us enter Group Four, the branching filamentous aerobic Gram-positive rods, with our fifth and final analogy: Chalky Soil Threads Wearing a Wax Coat for genus Nocardia! Why a wax coat, and why chalky soil threads?",
    },
    {
      id: "mb4-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Because Nocardia lives in soil decomposing plant matter and grows as long, fine, beaded Gram-positive filaments branching crisply at RIGHT ANGLES! On blood agar, Sabouraud dextrose agar, or selective Buffered Charcoal Yeast Extract agar, its aerial hyphae give mature colonies a dry, wrinkled, chalky-white look and a strong freshly-plowed earthy basement odor. And its cell wall wears a medium-length mycolic-acid wax coat!",
    },
    {
      id: "mb4-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Aha! Because Nocardia's wax coat is shorter than Mycobacterium tuberculosis, harsh three percent hydrochloric acid-alcohol strips the red dye right out! So on a standard Ziehl-Neelsen stain, Nocardia looks negative. Instead, we use the MODIFIED Kinyoun acid-fast stain with gentle ONE percent sulfuric acid as the decolorizer, so Nocardia holds the pink-red carbol fuchsin and reads PARTIALLY or weakly acid-fast!",
    },
    {
      id: "mb4-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Yes! Patients with T-cell defects, such as organ transplants, steroids, or H I V, inhale soil dust and develop cavitary pneumonia that disseminates in half of cases to BRAIN ABSCESSES, while skin inoculation causes actinomycetoma. Three Michener Nocardia rules: never refrigerate suspected specimens because cold kills some strains; prepare duplicate Gram and modified Kinyoun smears; and seal plates up to four weeks!",
    },
    {
      id: "mb4-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And what is the classic treatment of choice plus the key bench test separating Nocardia from look-alike Streptomyces, Rhodococcus, and Actinomyces?",
    },
    {
      id: "mb4-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Trimethoprim-sulfamethoxazole, or sulfonamides, is the mainstay treatment for nocardiosis! Now nail the four-way exam table. Nocardia is STRICTLY AEROBIC, catalase-positive, forms aerial hyphae, is modified acid-fast POSITIVE, and is LYSOZYME-RESISTANT, meaning it grows inside lysozyme broth! Streptomyces also grows aerobically with dry chalky musty aerial hyphae, yet Streptomyces is modified acid-fast NEGATIVE and LYSOZYME-SUSCEPTIBLE!",
    },
    {
      id: "mb4-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Then Rhodococcus equi infects H I V or immunocompromised hosts exposed to horses and soil, forming pale SALMON-PINK mucoid slimy colonies with NO aerial hyphae, weakly acid-fast zigzag coccobacilli, and a positive CAMP equi-factor test! Finally, the biggest trap of all: Actinomyces israelii forms branching filaments and yellow sulfur granules in lumpy jaw, yet Actinomyces is ANAEROBIC, CATALASE-NEGATIVE, and MODIFIED ACID-FAST NEGATIVE! Nocardia is aerobic, catalase-positive, and modified acid-fast positive!",
    },

    // ==================== CHAPTER 4 (12 turns) ====================
    {
      id: "mb4-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Sam, you just dismantled every single aerobic Gram-positive rod trap in the CAMLPR syllabus! Before our five-question rapid-fire oral drill, let us summarize the twenty twenty-six Canadian laboratory workflow upgrades tying this whole module together.",
    },
    {
      id: "mb4-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "First, modern Canadian hospital laboratories identify routine Corynebacterium, Listeria, Erysipelothrix, and Nocardia rapidly with MALDI-TOF mass spectrometry. Because Nocardia and Corynebacterium have waxy mycolic-acid walls, we perform ethanol and formic-acid protein extraction inside a Class Two biological safety cabinet to get high-confidence scores, and refer complex Nocardia isolates for molecular sequencing and broth microdilution susceptibility!",
    },
    {
      id: "mb4-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Second, NEVER apply open-bench MALDI-TOF to a large, non-hemolytic, non-motile, catalase-positive boxcar Gram-positive rod! Tape the plate inside a Class Two B S C, stop testing, call your supervisor and provincial Public Health Laboratory, and ship via Transport Canada Category A, U N two eight one four! Third, remember your Canadian mandatory public health reporting trio from this module: suspected anthrax, diphtheria, and invasive listeriosis! Ready for the five-question rapid-fire drill, Sam?",
    },
    {
      id: "mb4-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Born ready, Maya! Fire all five CAMLPR sprints at me!",
    },
    {
      id: "mb4-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Question One! A blood culture from a tannery worker grows large boxcar Gram-positive rods in chains with flat gray ground-glass Medusa-head colonies on sheep blood agar. They are catalase-positive, NON-hemolytic, and NON-motile. What do you suspect, and what is your immediate Canadian bench action?",
    },
    {
      id: "mb4-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Red Stop-Sign Security Perimeter! Suspect Risk Group Three Bacillus anthracis! Immediately STOP all open-bench work, do NOT run open-bench MALDI-TOF or automated susceptibility cards, tape the plates shut inside a certified Class Two B S C, notify my supervisor and provincial Public Health Laboratory, and ship under Transport Canada T D G Category A, U N two eight one four!",
    },
    {
      id: "mb4-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Boom, one for one! Question Two! A newborn's cerebrospinal fluid grows tiny narrow beta-hemolytic colonies that look just like Group B Streptococcus. Your rapid catalase test bubbles furiously, and a twenty-five-degree Celsius wet mount shows end-over-end tumbling with an umbrella in semi-solid agar. Name the pathogen, the antibiotic regimen, and the two urgent reporting steps!",
    },
    {
      id: "mb4-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Cold-Weather Acrobat Under an Umbrella: Listeria monocytogenes! Catalase-positive instantly separates it from Group B Strep! Treatment is ampicillin with or without gentamicin because cephalosporins fail intrinsically. Urgently phone a STAT critical result to the physician with documented L I S read-back AND report it to provincial Public Health as a Canadian notifiable disease!",
    },
    {
      id: "mb4-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question Three! A throat and nasopharyngeal swab from an unvaccinated traveler with a gray pharyngeal pseudomembrane grows black colonies on C T B A and brown-halo colonies on Tinsdale agar. It is catalase-positive, cystinase-positive, pyrazinamidase-negative, and urease-negative. How do we confirm toxigenic Corynebacterium diphtheriae, and which drug treats multidrug-resistant Corynebacterium jeikeium line sepsis?",
    },
    {
      id: "mb4-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Confirm diphtheria toxin by referring immediately for the modified Elek immunoprecipitation test and National Microbiology Laboratory Winnipeg real-time P C R for the tox gene, while giving antitoxin plus penicillin or erythromycin! And for multidrug-resistant lipophilic Corynebacterium jeikeium line sepsis, VANCOMYCIN is the drug of choice!",
    },
    {
      id: "mb4-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Close with Questions Four and Five! Question Four: a fisherman has a purple non-suppurative hand plaque; biopsy grows catalase-negative Gram-positive rods turning T S I black with hydrogen sulfide. Name the organism and drug of choice! Question Five: a transplant patient with lung cavitation and a brain abscess has aerobic beaded right-angle branching rods, red on one percent sulfuric acid modified Kinyoun and lysozyme-resistant. Name the genus, treatment, and contrast with Actinomyces!",
    },
    {
      id: "mb4-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Question Four: Fisherman's Hand Sulfur-Smell, Erysipelothrix rhusiopathiae, treated with penicillin because it is intrinsically vancomycin-resistant! Question Five: Chalky Soil Threads Wearing a Wax Coat, Nocardia species, treated with trimethoprim-sulfamethoxazole! Nocardia is aerobic, catalase-positive, lysozyme-resistant, and modified acid-fast positive, whereas Actinomyces is anaerobic, catalase-negative, and modified acid-fast negative! Five for five! Review the analogies, decision trees, cheat sheet, and fifteen exam questions below before we tackle Enterobacterales in Module Five!",
    },
  ],
  analogies: [
    {
      id: "mb4-a1",
      title: "Bacillus anthracis RG3 Sentinel Rule-Out vs. B. cereus & Clostridium",
      metaphorTitle: "The Red Stop-Sign Security Perimeter",
      everydayParallel:
        "Picture a high-security airport checkpoint scanning oversized cargo boxes rolling down a conveyor belt. Most large boxes belong to noisy, fast-moving tourist luggage (Bacillus cereus—motile, hemolytic, loud, and resistant to ordinary penicillin locks). But the instant a silent, completely motionless, non-hemolytic boxcar chain with swirling Medusa-head wrapping rolls onto the belt, flashing red stop-signs drop across the entire hall: nobody opens it on the counter, nobody scans it on the open desk, you seal the perimeter inside a containment vault and call federal HazMat!",
      labReality:
        "Per Michener MI905 Module 5 Unit 2 and CPHLN/PHAC sentinel algorithms, Bacillus species are separated from aerotolerant Clostridium by being catalase-positive with larger aerobic colonies and aerobic endospore formation (Wirtz-Conklin stain: green unswollen central/subterminal spores inside red cells; 3% KOH string test stays smooth for aged Gram-variable Bacillus). Large boxcar GP rods in bamboo chains that are NON-hemolytic (γ), NON-motile, catalase-positive, with gray ground-glass 'Medusa head' colonies ('beaten egg-white' tenacity) trigger immediate Risk Group 3 B. anthracis rule-out: STOP all open-bench testing, tape plates inside a certified Class II BSC, and refer via TDG Cat A (UN 2814). In contrast, B. cereus is β-hemolytic, motile, and penicillin-resistant—causing emetic (1–5 hr, heat-stable toxin, fried rice) and diarrheal (8–12 hr, heat-labile toxin) food intoxications (culture implicated food, not stool) plus sight-threatening post-traumatic endophthalmitis (treat with vancomycin).",
      svgType: "gp-bacilli-sentinel",
      keyTakeaways: [
        "Bacillus vs. aerotolerant Clostridium: Bacillus = catalase+, larger colonies & endospores AEROBICALLY; Clostridium = catalase−, larger colonies & endospores ANAEROBICALLY.",
        "B. anthracis RG3 Sentinel Trigger: Large boxcar GP rods in chains + Catalase(+) + NON-hemolytic + NON-motile + Medusa-head ground-glass colonies → STOP! Tape plate, Class II BSC only!",
        "NEVER run open-bench MALDI-TOF, Vitek/MicroScan, or Kirby-Bauer on suspect B. anthracis (aerosolizes spores & commercial MALDI-TOF libraries may misID as B. cereus!).",
        "B. cereus: β-hemolytic, motile, penicillin-R; Emetic (1–5h heat-stable, fried rice) vs. Diarrheal (8–12h heat-labile); pure ocular vitreous isolate = sight-threatening endophthalmitis (vancomycin!).",
        "Cutaneous black eschar = 95–99% of human anthrax cases; untreated pulmonary anthrax carries ~100% mortality.",
      ],
      canadaUpdate2026: {
        title:
          "2026 PHAC CBS 3rd Ed. RG3 Sentinel Rule-Out, TDG Cat A (UN 2814) & Autoclave Taxonomy",
        legacyNote:
          "Older textbooks suggested hospital labs perform subcultures onto PEA or penicillin disk testing to rule out B. anthracis, and named the autoclave spore indicator Bacillus stearothermophilus.",
        modernRule:
          "Under PHAC Canadian Biosafety Standard (3rd Ed.) & CPHLN sentinel guidelines, frontline Canadian labs STOP immediately upon seeing large catalase+, non-hemolytic, non-motile GP rods—zero open-bench MALDI-TOF or propagation! Seal inside a Class II BSC and ship via Transport Canada TDG Category A (UN 2814, P620) to the provincial PHL. Steam autoclave biological indicators are now classified as Geobacillus stearothermophilus.",
      },
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 12–18, Tables 1–2); PHAC Canadian Biosafety Standard (3rd Ed.); Transport Canada TDG P620; CAMLPR DACUM SF-3, SF-4, RC-7.",
    },
    {
      id: "mb4-a2",
      title: "Listeria monocytogenes & Corynebacterium diphtheriae / Coryneforms",
      metaphorTitle: "The Cold-Weather Acrobat Under an Umbrella & Chinese-Character Black-Halo Paint",
      everydayParallel:
        "Two unforgettable portraits separate our biggest catalase-positive non-spore-formers. First, picture Listeria as a Cold-Weather Acrobat flipping end-over-end beneath an open umbrella in a chilly 25°C breeze—and thriving right inside your 4°C refrigerator deli drawer! Second, picture Corynebacterium diphtheriae as a calligraphy master painting angular V- and L-shaped Chinese characters dotted with dark ink beads (Babes-Ernst granules), stamping jet-black tellurite ink with a dramatic brown cystinase halo across Tinsdale canvas!",
      labReality:
        "Listeria monocytogenes (short regular GP coccobacilli) produces small translucent colonies with narrow β-hemolysis mimicking Group B Streptococcus—instantly separated by CATALASE-POSITIVE (GBS is catalase− GP cocci!), 22–25°C end-over-end tumbling wet-mount motility (sluggish/absent at 35°C!), semi-solid 'umbrella' motility, bile esculin+, VP/MR+, block/shovel CAMP+, and 4°C cold enrichment. Treat with ampicillin ± gentamicin (intrinsically cephalosporin-resistant!) and trigger STAT neonatal/pregnancy alerts. Corynebacterium diphtheriae shows club-shaped pleomorphic V/L Chinese letters and palisades, metachromatic Babes-Ernst granules on Loeffler slant/methylene blue, black colonies on CTBA, brown halos on Tinsdale (cystinase+, PYZ−, urease− vs. urease+ C. ulcerans/C. pseudotuberculosis), requiring Elek immunoprecipitation and PCR tox confirmation. Nondiphtherial pathogens include MDR lipophilic C. jeikeium (vancomycin!) and rapid urease+ C. urealyticum (alkaline encrusted cystitis & struvite stones), plus catalase− reverse-CAMP+ Arcanobacterium haemolyticum.",
      svgType: "gp-bacilli-sentinel",
      keyTakeaways: [
        "Listeria vs. GBS (Exam #1!): Both narrow β-hemolytic, hippurate+, CAMP+, neonatal meningitis—Listeria = CATALASE(+) GP rods, 25°C tumbling/umbrella motility, bile esculin(+); GBS = CATALASE(−) GP cocci!",
        "Listeria temperature trap: ALWAYS test motility at 22–25°C (NOT 35°C)! Cold enrichment at 4°C recovers Listeria from contaminated non-sterile samples.",
        "C. diphtheriae ID triad: Babes-Ernst granules (Loeffler/MB) + Black CTBA / Brown-halo Tinsdale (cystinase+, PYZ−, UREASE−) + Elek / PCR tox confirmation (only phage-lysogenized tox+ strains make exotoxin!).",
        "Opportunistic Corynebacterium: C. jeikeium (neutropenic catheter sepsis, lipophilic Tween 80+, MDR → VANCOMYCIN) vs. C. urealyticum (rapid urease+, urine pH >8, struvite stones, MDR).",
        "Arcanobacterium haemolyticum: Teenage pharyngitis, tiny pitting β-hemolytic colonies, CATALASE(−), REVERSE-CAMP(+) (inhibits S. aureus β-lysin).",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian Public Health Alerts, NML Winnipeg tox PCR & Cutibacterium Taxonomy",
        legacyNote:
          "Legacy curricula relied solely on slow guinea pig/Elek virulence tests for diphtheria, overlooked mandatory federal foodborne WGS tracking for Listeria, and called anaerobic skin diphtheroids Propionibacterium acnes.",
        modernRule:
          "Both invasive listeriosis and diphtheria require mandatory reporting to provincial Canadian Public Health authorities (with Listeria isolates forwarded for PulseNet Canada WGS outbreak surveillance). Suspect C. diphtheriae/C. ulcerans isolates go to NML Winnipeg for rapid real-time tox gene PCR paired with phenotypic Elek confirmation. Propionibacterium acnes is now Cutibacterium acnes (catalase+, indole+).",
      },
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 19–25, 28–41, Tables 3–7); Microbiology 100 Q62; PHAC / NML Winnipeg Diphtheria & Listeriosis Guidelines.",
    },
    {
      id: "mb4-a3",
      title: "Erysipelothrix, Lactobacillus, Gardnerella & Nocardia Aerobic Actinomycetes",
      metaphorTitle: "Fisherman's Hand Sulfur-Smell & Chalky Soil Threads Wearing a Wax Coat",
      everydayParallel:
        "Imagine two outdoor clues you can practically smell and touch. First, a fisherman who pricked his thumb on a fish spine walks in with a purple, pus-free finger plaque trailing a rotten-egg sulfur smell (Erysipelothrix—the ONLY catalase-negative GP rod turning TSI jet-black with H₂S!). Second, picture Nocardia as dry, chalky white soil threads sprouting tiny aerial cobwebs while wearing a medium-thick wax raincoat: harsh acid-alcohol strips the coat clean, yet gentle 1% sulfuric acid lets the pink wax coat shine!",
      labReality:
        "Erysipelothrix rhusiopathiae causes occupational erysipeloid (violaceous non-suppurative hand plaque in fish/meat handlers; collect full-thickness advancing-edge biopsy); it is the ONLY catalase-negative, non-spore-forming GP rod producing H₂S on TSI, forms a test-tube brush in gelatin, is vancomycin-resistant, and responds to penicillin. Lactobacillus (catalase−, H₂S−, vancomycin-R chains) maintains protective acidic vaginal flora; its loss with overgrowth of Gram-variable Gardnerella vaginalis and clue cells defines Bacterial Vaginosis via the gold-standard Nugent Gram-stain score (7–10 = BV; do NOT culture G. vaginalis!). Nocardia (aerobic, catalase+, beaded right-angle branching filaments, chalky white earthy colonies with aerial hyphae) causes cavitary pneumonia disseminating to brain abscesses in T-cell immunocompromised hosts; it is partially/modified acid-fast positive (1% H₂SO₄ Kinyoun), lysozyme-resistant, sensitive to refrigeration (do NOT store at 4°C!), held sealed 2–4 weeks (BCYE/SBA), and treated with TMP-SMX.",
      svgType: "biosafety-levels",
      keyTakeaways: [
        "Erysipelothrix rhusiopathiae: ONLY catalase(−), non-spore-forming GP rod that is H₂S(+) on TSI! Test-tube brush in gelatin, vancomycin-R, PENICILLIN drug of choice.",
        "BV Diagnosis (Canadian Gold Standard): Direct vaginal Gram stain Nugent Score (0–3 Normal, 4–6 Intermediate, 7–10 BV) + Amsel (clue cells, pH >4.5, KOH whiff+); NEVER routine culture for Gardnerella vaginalis!",
        "Nocardia vs. Streptomyces: Both aerobic chalky branching rods with aerial hyphae—Nocardia = Modified AFB(+) [1% H₂SO₄] & LYSOZYME-RESISTANT; Streptomyces = Modified AFB(−) & LYSOZYME-SUSCEPTIBLE!",
        "Nocardia vs. Actinomyces: Nocardia = AEROBIC, catalase(+), modified AFB(+) (TMP-SMX); Actinomyces = ANAEROBIC, catalase(−), modified AFB(−) (penicillin; sulfur granules).",
        "Rhodococcus equi: HIV/immunocompromised + horse exposure; pale salmon-pink mucoid colonies, NO aerial hyphae, weakly AFB(+), CAMP(+) equi factor.",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian MALDI-TOF Formic-Acid Extraction in Class II BSC & Reference Nocardia AST",
        legacyNote:
          "Older bench algorithms relied on weeks-long manual casein, tyrosine, xanthine, and urea hydrolysis plates to speciate Nocardia and lacked standardized susceptibility panels.",
        modernRule:
          "Canadian labs now identify Nocardia and Corynebacterium rapidly using MALDI-TOF MS after ethanol/formic-acid extraction inside a Class II BSC (to disrupt waxy mycolic-acid cell walls and contain aerosols), backed by 16S rRNA / secA1 sequencing and CLSI M24 broth microdilution AST at provincial/NML reference labs (critical since N. farcinica carries distinct resistance profiles).",
      },
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 25–27, 41–49, Table 8); CLSI M24 Aerobic Actinomycetes; Canadian STI/BV Nugent Scoring Guidelines; CAMLPR DACUM PT-3, PT-5, SF-4.",
    },
  ],
  decisionTrees: [
    {
      id: "mb4-tree-1",
      title:
        "Large Spore-Forming GP Rod on SBA — Bacillus anthracis RG3 Rule-Out vs. B. cereus Tree",
      subtitle:
        "Stepwise PHAC CBS 3rd Ed. / Michener MI905 sentinel safety workflow separating Risk Group 3 Bacillus anthracis, Bacillus cereus, and aerotolerant Clostridium.",
      dacumCodes: ["PT-4", "PT-6", "EI-1", "SF-3", "SF-4", "SF-8", "RC-5", "RC-7"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "A blood culture or cutaneous lesion swab yields large, flat, gray ground-glass colonies on 5% Sheep Blood Agar at 24 hours. Direct colony Gram stain reveals large square-ended 'boxcar' Gram-positive rods in chains with central/subterminal unstained endospores. What is your IMMEDIATE first bench action?",
          analogyHint:
            "Red Stop-Sign Security Perimeter! Treat every large boxcar spore-forming GP rod with containment respect BEFORE generating aerosols.",
          options: [
            {
              label:
                "Move the plate immediately into a certified Class II Biological Safety Cabinet (BSC) before any further testing; assess catalase and aerobic vs. anaerobic growth/sporulation inside containment.",
              nextId: "catalase-aero",
              isBestPractice: true,
              feedback:
                "100% compliant PHAC CBS 3rd Ed. sentinel safety! All manipulations of suspect large GP spore-formers belong inside a Class II BSC.",
            },
            {
              label:
                "Spot a colony directly onto the open-bench MALDI-TOF MS steel target and prepare a vortexed saline suspension for automated Vitek ID/AST.",
              nextId: "start",
              isBestPractice: false,
              feedback:
                "CRITICAL RG3 BIOSAFETY BREACH! Never run open-bench MALDI-TOF or vortex suspect Bacillus anthracis—you risk aerosolizing spores and commercial MALDI-TOF databases can misID B. anthracis as B. cereus! Move inside the Class II BSC first.",
            },
          ],
        },
        "catalase-aero": {
          id: "catalase-aero",
          prompt:
            "Inside the Class II BSC, you verify catalase (3% H₂O₂) and compare aerobic vs. anaerobic subculture growth and endospore production (plus note that aged Gram-variable Bacillus remains smooth in 3% KOH while true GN rods string). What result do you observe?",
          analogyHint:
            "Michener Table 1 separates Bacillus from aerotolerant Clostridium (C. tertium / C. histolyticum) using catalase + aerobic preference!",
          options: [
            {
              label:
                "Catalase-POSITIVE; produces larger colonies and endospores AEROBICALLY → Genus Bacillus (proceed to RG3 sentinel hemolysis & motility screen inside BSC).",
              nextId: "hemolysis-motility",
              isBestPractice: true,
              feedback:
                "Confirmed genus Bacillus! Now immediately evaluate beta-hemolysis and motility inside the Class II BSC to rule out RG3 B. anthracis.",
            },
            {
              label:
                "Catalase-NEGATIVE; produces larger colonies and endospores ANAEROBICALLY → Aerotolerant Clostridium species.",
              nextId: "terminal-clostridium",
              isBestPractice: true,
              feedback:
                "Excellent differentiation! Aerotolerant Clostridia like C. tertium grow weakly in air yet prefer anaerobic conditions and are catalase-negative.",
            },
          ],
        },
        "hemolysis-motility": {
          id: "hemolysis-motility",
          prompt:
            "Inspect the 5% Sheep Blood Agar plate inside the Class II BSC for hemolysis and colonial morphology, and safely check motility (wet mount / semi-solid tube inside BSC):",
          analogyHint:
            "Remember the two flashing red negatives for B. anthracis: NON-hemolytic + NON-motile + Medusa-head!",
          options: [
            {
              label:
                "NON-HEMOLYTIC (γ), gray-white flat ground-glass 'Medusa head' colonies ('beaten egg-white' tenacity when lifted) AND NON-MOTILE!",
              nextId: "anthracis-stop",
              isBestPractice: true,
              feedback:
                "RED STOP-SIGN TRIGGERED! Suspect Risk Group 3 Bacillus anthracis! Choose the exact Canadian sentinel containment response next.",
            },
            {
              label:
                "BETA-HEMOLYTIC (wide transparent clearing around frosted-glass 3–8 mm colonies) AND MOTILE (penicillin-resistant).",
              nextId: "cereus-triage",
              isBestPractice: true,
              feedback:
                "RG3 Bacillus anthracis ruled out! Consistent with Bacillus cereus (or non-anthracis Bacillus)—now match clinical significance!",
            },
          ],
        },
        "anthracis-stop": {
          id: "anthracis-stop",
          prompt:
            "SENTINEL ALERT: Large boxcar GP rods in bamboo chains, catalase-positive, NON-HEMOLYTIC, NON-MOTILE, Medusa-head colonies = SUSPECT RG3 Bacillus anthracis! Select your required 2026 Canadian CPHLN / PHAC action:",
          analogyHint:
            "Frontline sentinel labs RULE OUT or REFER—they NEVER propagate or run open-bench confirmatory tests on RG3 anthrax!",
          options: [
            {
              label:
                "STOP all testing immediately! Tape all plates shut inside the Class II BSC, perform zero open-bench MALDI-TOF/AST/subcultures, notify supervisor & medical microbiologist, alert provincial Public Health Lab (PHL), and ship via TDG Category A (UN 2814) P620 triple packaging.",
              nextId: "terminal-anthracis",
              isBestPractice: true,
              feedback:
                "Textbook 2026 Canadian sentinel containment! Zero exposure, immediate escalation, legal TDG Cat A UN 2814 transport.",
            },
            {
              label:
                "Subculture onto PEA agar and run a 10-unit penicillin disk Kirby-Bauer on the open bench to confirm penicillin susceptibility before bothering Public Health.",
              nextId: "anthracis-stop",
              isBestPractice: false,
              feedback:
                "UNSAFE SENTINEL VIOLATION! Never propagate or run open-bench disk diffusion on suspect B. anthracis. STOP immediately, seal inside the BSC, and refer to the provincial PHL!",
            },
          ],
        },
        "cereus-triage": {
          id: "cereus-triage",
          prompt:
            "The isolate is beta-hemolytic, motile, and penicillin-resistant (Bacillus cereus). Evaluate the clinical specimen scenario to determine proper Canadian reporting and testing:",
          analogyHint:
            "Don't dismiss sterile-site B. cereus as a contaminant—and don't culture stool for food-poisoning intoxication!",
          options: [
            {
              label:
                "Pure/predominant growth from vitreous humor (penetrating eye trauma) OR multiple positive blood cultures in an immunocompromised/central-line patient.",
              nextId: "terminal-cereus-invasive",
              isBestPractice: true,
              feedback:
                "Clinically critical opportunistic B. cereus infection! Post-traumatic endophthalmitis causes rapid permanent blindness unless treated immediately.",
            },
            {
              label:
                "Outbreak query: vomiting 2 hours after reheated fried rice (emetic) OR watery diarrhea 10 hours after meat sauce (diarrheal)—clinician requests patient stool culture.",
              nextId: "terminal-cereus-food",
              isBestPractice: true,
              feedback:
                "Classic Michener MI905 food-intoxication pearl! Stool culture is low-yield because healthy people carry B. cereus—implicated food is cultured by public health!",
            },
          ],
        },
        "terminal-clostridium": {
          id: "terminal-clostridium",
          prompt: "Aerotolerant Clostridium differentiation complete.",
          isTerminal: true,
          outcomeTitle: "Aerotolerant Clostridium Species (Catalase−, Anaerobic Spores)",
          outcomeAction:
            "Subculture onto anaerobic Brucella blood agar and incubate under verified 0% O₂ anaerobic conditions (5–10% CO₂ / 5–10% H₂ / 80–90% N₂). Aerotolerant Clostridia (e.g., C. tertium, C. histolyticum) grow larger colonies and sporulate strictly anaerobically while remaining catalase-negative—separating them cleanly from aerobic catalase-positive Bacillus.",
          canadaRule:
            "Michener MI905 Module 5 Unit 2 (Table 1, p. 16) & CAMLPR PT-6: Always compare catalase plus aerobic vs. anaerobic colony size and sporulation for spore-forming GP rods.",
        },
        "terminal-anthracis": {
          id: "terminal-anthracis",
          prompt: "Suspect RG3 Bacillus anthracis sentinel referral workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "STOP! Suspect RG3 Bacillus anthracis — Sealed BSC Containment & TDG Cat A (UN 2814)",
          outcomeAction:
            "Maintain plates sealed with tape inside the certified Class II BSC; perform ZERO open-bench MALDI-TOF, automated ID, or susceptibility testing. Notify laboratory supervisor, medical microbiologist, and provincial Public Health Laboratory (CPHLN) immediately (anthrax is a mandatory Canadian notifiable disease). Package and ship strictly as Transport Canada TDG Category A Infectious Substance Affecting Humans (UN 2814, P620 triple packaging) by a TDG-certified shipper. Decontaminate BSC with validated sporicidal disinfectant per SOP.",
          canadaRule:
            "PHAC Canadian Biosafety Standard (3rd Ed.), Transport Canada TDG (UN 2814), & CAMLPR SF-3, SF-4, SF-8, RC-7.",
        },
        "terminal-cereus-invasive": {
          id: "terminal-cereus-invasive",
          prompt: "Invasive Bacillus cereus clinical reporting workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Clinically Significant Invasive Bacillus cereus — Alert Clinician (Penicillin-R!)",
          outcomeAction:
            "Do NOT dismiss pure or predominant Bacillus cereus from normally sterile sites (vitreous humor, blood, CSF) or serial cultures as a lab contaminant! Call the clinical team promptly: B. cereus is the second most common cause of post-traumatic endophthalmitis (after S. epidermidis) and causes rapid irreversible vision loss. Note B. cereus produces beta-lactamase (penicillin/cephalosporin resistant)—empiric treatment relies on vancomycin (intravitreal vancomycin + amikacin for endophthalmitis; systemic vancomycin/clindamycin).",
          canadaRule:
            "Michener MI905 Module 5 Unit 2 (pp. 14, 17–18) & CAMLPR EI-1, RC-3: Speciate and urgently report sterile-site or serial Bacillus isolates.",
        },
        "terminal-cereus-food": {
          id: "terminal-cereus-food",
          prompt: "Bacillus cereus food-poisoning stewardship guidance complete.",
          isTerminal: true,
          outcomeTitle:
            "Bacillus cereus Food Intoxication — Culture Implicated Food (NOT Routine Stool!)",
          outcomeAction:
            "Advise the clinician that both B. cereus food-poisoning syndromes are toxin-mediated intoxications: Emetic (1–5 hr onset, heat-stable toxin, classic reheated fried rice/starch) and Diarrheal (8–12 hr onset, heat-labile toxin, meat/sauces). Routine patient stool culture is NOT diagnostic because healthy individuals frequently carry B. cereus in normal gut flora; epidemiologic confirmation relies on quantitative culture/toxin testing of the implicated food by public health laboratories.",
          canadaRule:
            "Michener MI905 Module 5 Unit 2 (pp. 13–15) & CAMLPR EI-1, PT-5: Recognize intoxication vs. infection and avoid low-yield stool testing for B. cereus.",
        },
      },
    },
    {
      id: "mb4-tree-2",
      title:
        "Non-Spore-Forming GP Rod Differentiation Tree (Listeria vs. Corynebacterium vs. Erysipelothrix vs. Nocardia)",
      subtitle:
        "Systematic Canadian bench identification starting from Catalase, branching through 25°C motility, CTBA/Tinsdale/Elek, TSI H₂S, and modified Kinyoun 1% H₂SO₄ acid-fastness.",
      dacumCodes: ["PT-3", "PT-5", "PT-6", "EI-1", "EI-6", "RC-3", "RC-7"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "A clinical culture yields non-spore-forming Gram-positive bacilli on 5% Sheep Blood Agar. What is your FIRST decisive biochemical branch point (using 3% hydrogen peroxide safely away from blood agar RBCs)?",
          analogyHint:
            "Catalase splits the non-spore-forming GP rods cleanly down the middle—and immediately separates Listeria from GBS and Erysipelothrix!",
          options: [
            {
              label:
                "Catalase-POSITIVE (brisk oxygen bubbling) → Evaluate morphology, narrow β-hemolysis, 25°C motility, and branching (Listeria, Corynebacterium, Nocardia).",
              nextId: "cat-pos-branch",
              isBestPractice: true,
              feedback:
                "Catalase-positive narrows the field immediately to Listeria, Corynebacterium, and aerobic actinomycetes (Nocardia/Rhodococcus)!",
            },
            {
              label:
                "Catalase-NEGATIVE (no bubbling) → Inoculate TSI agar for H₂S, review hemolysis, and check patient history (Erysipelothrix, Lactobacillus, Arcanobacterium).",
              nextId: "cat-neg-branch",
              isBestPractice: true,
              feedback:
                "Catalase-negative points directly to Erysipelothrix (H₂S+), Lactobacillus (H₂S−), or Arcanobacterium haemolyticum (reverse-CAMP+)!",
            },
          ],
        },
        "cat-pos-branch": {
          id: "cat-pos-branch",
          prompt:
            "Your non-spore-forming GP rod is CATALASE-POSITIVE. Match the Gram morphology, SBA hemolysis, and motility profile:",
          analogyHint:
            "Acrobat at 25°C (Listeria) vs. Chinese-letter clubs (Corynebacterium) vs. chalky soil threads (Nocardia)!",
          options: [
            {
              label:
                "Short regular GP coccobacilli; small translucent colonies with NARROW β-hemolysis (mimicking GBS!); end-over-end TUMBLING motility at 25°C (NOT 35°C!), UMBRELLA in semi-solid agar, bile esculin(+), block CAMP(+).",
              nextId: "terminal-listeria",
              isBestPractice: true,
              feedback:
                "Cold-Weather Acrobat Under an Umbrella = Listeria monocytogenes! Trigger STAT critical call and Canadian public health notification.",
            },
            {
              label:
                "Pleomorphic 'club-shaped' GP rods in V/L Chinese letters and palisades; NON-motile, non-branching coryneform.",
              nextId: "coryne-tox-check",
              isBestPractice: true,
              feedback:
                "Genus Corynebacterium! Now check specialized tellurite/Tinsdale media, urease, and toxigenicity rules.",
            },
            {
              label:
                "Fine, beaded, RIGHT-ANGLE BRANCHING filaments; dry, wrinkled, chalky-white colonies with aerial hyphae and earthy basement odor; PARTIALLY ACID-FAST with 1% H₂SO₄ modified Kinyoun & LYSOZYME-RESISTANT.",
              nextId: "terminal-nocardia",
              isBestPractice: true,
              feedback:
                "Chalky Soil Threads Wearing a Wax Coat = Nocardia species! Hold plates 2–4 weeks, never refrigerate, and extract in a BSC for MALDI-TOF.",
            },
          ],
        },
        "coryne-tox-check": {
          id: "coryne-tox-check",
          prompt:
            "A throat and nasopharyngeal swab (under a gray pseudomembrane) yields catalase+, non-motile clubbed rods with Babes-Ernst metachromatic granules on Loeffler/methylene blue, black colonies on CTBA, and brown halos on Tinsdale (cystinase+, PYZ−, urease−). How do you confirm toxigenic Corynebacterium diphtheriae?",
          analogyHint:
            "Black-Halo Paint identifies the species—ONLY Elek or tox PCR proves the bacteriophage toxin gene!",
          options: [
            {
              label:
                "Notify physician and Public Health immediately; refer the isolate urgently to the provincial PHL / NML Winnipeg for real-time tox gene PCR paired with modified Elek immunoprecipitation confirmation (note: urease+ = C. ulcerans; MDR lipophilic line sepsis = C. jeikeium; rapid urease+ alkaline UTI = C. urealyticum).",
              nextId: "terminal-diphtheriae",
              isBestPractice: true,
              feedback:
                "100% textbook 2026 Canadian diphtheria confirmation! Species ID alone never distinguishes toxigenic from non-toxigenic C. diphtheriae.",
            },
            {
              label:
                "Report 'Confirmed Toxigenic Diphtheria' solely from the direct throat Gram stain and black CTBA colonies without Elek or tox PCR testing.",
              nextId: "coryne-tox-check",
              isBestPractice: false,
              feedback:
                "EXAM TRAP! Direct Gram stains cannot distinguish C. diphtheriae from normal oral diphtheroids, and CTBA growth alone does NOT prove toxin production—re-select the Elek + NML PCR tox confirmation path!",
            },
          ],
        },
        "cat-neg-branch": {
          id: "cat-neg-branch",
          prompt:
            "Your non-spore-forming GP rod is CATALASE-NEGATIVE. Examine the Triple Sugar Iron (TSI) agar stab for H₂S blackening, SBA hemolysis, and clinical presentation:",
          analogyHint:
            "Fisherman's Hand Sulfur-Smell = H₂S(+) black streak on TSI!",
          options: [
            {
              label:
                "H₂S-POSITIVE (blackening along TSI stab line!), α/γ-hemolytic, non-motile, esculin(−), 'test-tube brush' in gelatin, vancomycin-R—full-thickness biopsy from a butcher/fisherman's purple non-suppurative finger plaque.",
              nextId: "terminal-erysipelothrix",
              isBestPractice: true,
              feedback:
                "Unmistakable Erysipelothrix rhusiopathiae—the ONLY catalase-negative, non-spore-forming GP rod producing H₂S on TSI!",
            },
            {
              label:
                "H₂S-NEGATIVE on TSI: either long slender GP rods in chains (α/γ-hemolytic, vancomycin-R normal vaginal flora) OR small pitting β-hemolytic curved rods from teenage pharyngitis (REVERSE-CAMP positive!).",
              nextId: "terminal-lactobacillus",
              isBestPractice: true,
              feedback:
                "Cleanly separates H₂S-negative Lactobacillus (normal acidic vaginal flora) and reverse-CAMP+ Arcanobacterium haemolyticum from Erysipelothrix!",
            },
          ],
        },
        "terminal-listeria": {
          id: "terminal-listeria",
          prompt: "Listeria monocytogenes STAT clinical and public health workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Listeria monocytogenes — STAT Neonatal/Pregnancy Critical Call & PHAC Reporting",
          outcomeAction:
            "Telephone an IMMEDIATE STAT critical result to the clinician (document name, date/time, and read-back in LIS): Listeria is intrinsically resistant to cephalosporins (ceftriaxone fails!) and requires ampicillin (± gentamicin). Differentiate from other β-hemolytic Listeria by D-xylose(−), α-methyl-D-mannoside(+), and block CAMP(+). Mandatory Canadian notification to provincial Public Health with isolate submission for PulseNet WGS foodborne outbreak surveillance.",
          canadaRule:
            "Michener MI905 Module 5 Unit 2 (pp. 19–25, Table 4) & CAMLPR RC-3, RC-7: Invasive listeriosis is nationally notifiable in Canada and requires immediate STAT clinician contact.",
        },
        "terminal-diphtheriae": {
          id: "terminal-diphtheriae",
          prompt: "Corynebacterium diphtheriae and nondiphtherial coryneform workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Suspect C. diphtheriae — Urgent NML tox PCR + Elek Confirmation & Public Health Alert",
          outcomeAction:
            "Report presumptive C. diphtheriae immediately to the clinician (diphtheria antitoxin [DAT] must be given on clinical suspicion plus penicillin/erythromycin) and provincial Public Health (mandatory notifiable disease). Forward the isolate urgently to the provincial PHL / NML Winnipeg for real-time tox gene PCR and modified Elek immunoprecipitation. For nondiphtherial hospital isolates: C. jeikeium (lipophilic, strict aerobe, PYZ+, urease−, MDR line sepsis) and C. urealyticum (lipophilic, rapid urease+, alkaline encrusted cystitis/struvite stones, MDR) both require VANCOMYCIN.",
          canadaRule:
            "Michener MI905 Module 5 Unit 2 (pp. 34–40, Table 7) & NML Winnipeg Diphtheria Reference Protocol; CAMLPR PT-10, RC-5, RC-7.",
        },
        "terminal-nocardia": {
          id: "terminal-nocardia",
          prompt: "Nocardia aerobic actinomycete differentiation workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Nocardia Species — Modified Kinyoun (1% H₂SO₄) AFB+ & Lysozyme-Resistant (TMP-SMX)",
          outcomeAction:
            "Do NOT refrigerate clinical specimens suspected for Nocardia; prepare duplicate direct smears (Gram + modified Kinyoun 1% H₂SO₄) and incubate sealed SBA/BCYE plates at 30–35°C (5–10% CO₂) for up to 4 weeks. Perform ethanol/formic-acid extraction inside a Class II BSC for MALDI-TOF MS and refer clinically significant isolates for 16S/secA1 sequencing & CLSI M24 broth microdilution AST (TMP-SMX mainstay therapy). Contrast: Streptomyces = modified AFB(−), lysozyme-S; Rhodococcus equi = salmon-pink mucoid, no aerial hyphae, CAMP(+); Actinomyces = ANAEROBIC, catalase(−), modified AFB(−)!",
          canadaRule:
            "Michener MI905 Module 5 Unit 2 (pp. 42–49, Table 8) & CLSI M24; CAMLPR PT-3, PT-5, SF-4.",
        },
        "terminal-erysipelothrix": {
          id: "terminal-erysipelothrix",
          prompt: "Erysipelothrix rhusiopathiae erysipeloid workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Erysipelothrix rhusiopathiae — ONLY Catalase(−), H₂S(+) GP Rod on TSI (Penicillin!)",
          outcomeAction:
            "Confirm H₂S blackening along the TSI stab line, negative catalase, negative motility, negative esculin, and classic 'test-tube brush' growth in gelatin stab (22–25°C). Report E. rhusiopathiae promptly: it causes occupational erysipeloid (purple non-suppurative hand lesions in fish/meat handlers; deep full-thickness biopsy preferred over surface swabs) and rare endocarditis. Alert clinicians that E. rhusiopathiae is intrinsically VANCOMYCIN-RESISTANT—PENICILLIN is the drug of choice!",
          canadaRule:
            "Michener MI905 Module 5 Unit 2 (pp. 25–26, Table 3) & CAMLPR PT-6, EI-1, EI-5.",
        },
        "terminal-lactobacillus": {
          id: "terminal-lactobacillus",
          prompt: "H2S-negative catalase-negative GP rod evaluation complete.",
          isTerminal: true,
          outcomeTitle:
            "Lactobacillus spp. (Normal Flora / Nugent BV) vs. Arcanobacterium haemolyticum",
          outcomeAction:
            "Long slender catalase(−), H₂S(−), esculin(−), vancomycin-resistant GP rods in chains (best seen from Thioglycollate broth) represent Lactobacillus—normal protective acid-producing vaginal flora (loss of Lactobacilli with Gram-variable Gardnerella vaginalis and clue cells gives Nugent score 7–10 for Bacterial Vaginosis; do NOT culture G. vaginalis!). Conversely, tiny (<0.5 mm at 48h) β-hemolytic pitting colonies of curved catalase(−) GP rods from teenage pharyngitis showing a clear non-hemolytic triangle next to S. aureus (REVERSE-CAMP POSITIVE) identify Arcanobacterium haemolyticum!",
          canadaRule:
            "Michener MI905 Module 5 Unit 2 (pp. 26–27, 40–41, Tables 3 & 5) & Canadian BV Nugent Scoring Standards; CAMLPR EI-1, EI-2.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Bacillus anthracis (RG3) vs. B. cereus & Clostridium (MI905)",
      rule: "Bacillus vs. Clostridium: Bacillus = catalase+, larger colonies & endospores AEROBICALLY (Clostridium = catalase−, anaerobic). B. anthracis (RG3): large boxcar GP rods in bamboo chains, unswollen central/subterminal spores, gray flat 'Medusa head' colonies ('beaten egg-white'), NON-hemolytic (γ), NON-motile, penicillin-S. B. cereus: wide β-hemolytic, MOTILE, penicillin-R; food intoxications—Emetic (1–5h, heat-stable, fried rice) vs. Diarrheal (8–12h, heat-labile); post-traumatic endophthalmitis (vancomycin!).",
      siValue:
        "Anthracis: γ-Hem, Non-Motile, Pen-S | Cereus: β-Hem, Motile, Pen-R",
      examTrap:
        "NEVER run open-bench MALDI-TOF, Vitek, or penicillin disks on suspect B. anthracis—STOP, tape plate in Class II BSC, ship TDG Cat A UN 2814! Autoclave spore control = Geobacillus stearothermophilus (2026).",
      is2026Update: true,
    },
    {
      category: "Listeria monocytogenes vs. Group B Streptococcus (Catalase!)",
      rule: "Both cause neonatal meningitis, show narrow β-hemolysis on SBA (lift colony to see lysis underneath!), and are hippurate+ & CAMP+. SEPARATE IMMEDIATELY: Listeria = CATALASE-POSITIVE short GP rods/coccobacilli, 22–25°C end-over-end TUMBLING wet-mount motility, semi-solid UMBRELLA motility, bile esculin+, VP/MR+, block/shovel CAMP+, 4°C cold enrichment. GBS = CATALASE-NEGATIVE GP cocci in chains, non-motile, bile esculin−. Treat Listeria with ampicillin (± gentamicin).",
      siValue: "Motility @ 22–25°C (NOT 35°C!) | Cold Enrich: 4°C | Xylose (−)",
      examTrap:
        "Testing Listeria motility at 35°C causes a FALSE non-motile result! Listeria is intrinsically resistant to cephalosporins (ceftriaxone fails!)—call STAT critical result & report to Canadian Public Health!",
      is2026Update: true,
    },
    {
      category: "Corynebacterium diphtheriae: Loeffler, CTBA, Tinsdale & Elek",
      rule: "Pleomorphic club-shaped GP rods in palisades & V/L 'Chinese letters'; catalase+, non-motile. Collect BOTH throat (under pseudomembrane) + NP swabs & notify lab! Loeffler slant + methylene blue → metachromatic Babes-Ernst granules. CTBA → gray-black colonies. Tinsdale → black colonies + BROWN HALO (cystinase+). Screening: cystinase(+), PYZ(−), UREASE(−) (vs. urease+ C. ulcerans & C. pseudotuberculosis). Confirm toxin via Elek immunoprecipitation & NML Winnipeg real-time tox PCR! Give DAT antitoxin + penicillin/erythromycin.",
      siValue: "Cystinase (+) · PYZ (−) · Urease (−) · Elek / NML tox PCR (+)",
      examTrap:
        "Direct Gram stain & black CTBA colonies NEVER prove toxigenic diphtheria—ONLY strains carrying bacteriophage tox gene produce exotoxin (must confirm via Elek / NML PCR tox!).",
      is2026Update: true,
    },
    {
      category: "Nondiphtherial Coryneforms: C. jeikeium, C. urealyticum & Arcanobacterium",
      rule: "C. jeikeium (CDC JK): strict aerobe, lipophilic (enhanced by 1% Tween 80), PYZ+, urease−, MULTIDRUG-RESISTANT catheter bacteremia/prosthetic endocarditis in neutropenic hosts → VANCOMYCIN! C. urealyticum (CDC D-2): pinpoint slow-growing lipophilic rods, RAPID UREASE-POSITIVE, MDR alkaline encrusted cystitis (urine pH >8.0) & struvite stones → VANCOMYCIN! C. minutissimum: erythrasma (coral-red Wood's UV lamp). Arcanobacterium haemolyticum: teenage pharyngitis, tiny pitting β-hemolytic colonies, CATALASE(−), REVERSE-CAMP(+).",
      siValue: "C. jeikeium & C. urealyticum = Lipophilic (1% Tween 80) + MDR → Vanc",
      examTrap:
        "Do NOT discard alkaline urine plates (pH >8) with pure diphtheroids at 24h—C. urealyticum is pinpoint and slow-growing! And Propionibacterium acnes is now Cutibacterium acnes (catalase+, indole+).",
    },
    {
      category: "Erysipelothrix rhusiopathiae (H₂S+) vs. Lactobacillus (H₂S−)",
      rule: "Erysipelothrix rhusiopathiae: occupational 'erysipeloid' (raised purple non-suppurative hand/finger plaque in fishermen, butchers, vets; collect full-thickness advancing-edge biopsy). ONLY catalase-negative, non-spore-forming GP rod producing H₂S (black stab line) in TSI! Non-motile, α/γ-hemolytic, esculin−, 'test-tube brush' in gelatin (22°C), vancomycin-R → PENICILLIN! Lactobacillus: catalase−, H₂S−, esculin−, vancomycin-R long GP rods in chains (Thioglycollate broth); maintains acidic normal vaginal pH ≤4.5.",
      siValue: "Erysipelothrix: Cat (−), H₂S (+) TSI, Vanc-R, Pen-S | Lacto: H₂S (−)",
      examTrap:
        "Do NOT confuse Erysipelothrix erysipeloid (purple non-suppurative hand lesion, H₂S+ GP rod) with S. pyogenes erysipelas, and NEVER treat Erysipelothrix endocarditis with vancomycin (intrinsically resistant!).",
    },
    {
      category: "Nocardia (Modified AFB+ & Lysozyme R) vs. Streptomyces, Rhodococcus & Actinomyces",
      rule: "Nocardia: strict aerobe, catalase+, beaded right-angle branching GP filaments, chalky white dry earthy colonies (aerial hyphae), PARTIALLY ACID-FAST with 1% H₂SO₄ modified Kinyoun, LYSOZYME-RESISTANT, cavitary lung → brain abscess in T-cell immunocompromised hosts; treat with TMP-SMX. Specimen: do NOT refrigerate, duplicate smears (Gram + mod Kinyoun), BCYE/SBA sealed 2–4 wk. Contrast: Streptomyces (aerobic, mod AFB−, lysozyme-S); Rhodococcus equi (salmon-pink mucoid, no aerial hyphae, weakly AFB+, CAMP+, HIV/horse); Actinomyces (ANAEROBIC, catalase−, mod AFB−).",
      siValue: "Mod Kinyoun: 1% H₂SO₄ | Hold Sealed 2–4 wk | Tx: TMP-SMX",
      examTrap:
        "Standard 3% HCl acid-alcohol DECOLORIZES Nocardia (false negative!)—always use 1% H₂SO₄ modified Kinyoun! And never confuse aerobic catalase+ AFB+ Nocardia with anaerobic catalase− AFB− Actinomyces!",
      is2026Update: true,
    },
    {
      category: "Gardnerella vaginalis & Bacterial Vaginosis (Nugent Score)",
      rule: "Gardnerella vaginalis is a thin, pleomorphic Gram-variable coccobacillus (catalase−, oxidase−) colonizing ~40% of healthy women—therefore routine vaginal culture for G. vaginalis is NOT recommended for BV! Canadian gold standard = Direct Vaginal Smear Gram Stain Nugent Score (0–10): scores loss of large GP Lactobacillus rods + overgrowth of small Gram-variable G. vaginalis/Bacteroides + curved Mobiluncus (0–3 Normal, 4–6 Intermediate, 7–10 Bacterial Vaginosis). Amsel criteria (≥3/4): thin gray discharge, pH >4.5, 10% KOH fishy whiff+, >20% clue cells.",
      siValue: "Nugent: 0–3 Normal · 4–6 Intermediate · 7–10 BV | Vaginal pH >4.5",
      examTrap:
        "Clue cells are vaginal squamous epithelial cells stippled with Gram-variable coccobacilli obscuring their borders—NEVER culture vaginal swabs for G. vaginalis to diagnose BV!",
    },
    {
      category: "2026 Canadian PHAC / NML Reporting, MALDI-TOF Extraction & TDG Cat A",
      rule: "Mandatory Canadian Public Health Notification: suspected Bacillus anthracis, Corynebacterium diphtheriae (refer to NML Winnipeg for tox PCR + Elek), and invasive Listeria monocytogenes (STAT critical call + PulseNet WGS). TDG Category A (UN 2814, P620 triple packaging) is REQUIRED for shipping suspect/confirmed B. anthracis cultures—never Cat B UN 3373! Modern MALDI-TOF MS requires ethanol/formic-acid extraction inside a Class II BSC for waxy-walled Nocardia/Corynebacterium, and is STRICTLY FORBIDDEN on open benches for suspect B. anthracis.",
      siValue: "Anthrax Ship: TDG Cat A UN 2814 (P620) | BSC Formic-Acid MALDI-TOF",
      examTrap:
        "Commercial MALDI-TOF libraries can misidentify B. anthracis as B. cereus while aerosolizing spores on the open bench—sentinel rule-out (non-hemolytic + non-motile) ALWAYS precedes MALDI-TOF!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "mb4-q1",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "SF",
      dacumCode: "SF-4",
      stem: "A blood culture drawn from an acutely febrile wool-processing worker with a widened mediastinum flags positive at 14 hours. Gram stain shows large square-ended 'boxcar' Gram-positive bacilli in chains. At 24 hours on 5% Sheep Blood Agar, colonies are 4 mm, flat, gray-white, ground-glass with irregular 'Medusa head' edges, tenacious 'beaten egg-white' consistency, NON-HEMOLYTIC, catalase-positive, and NON-MOTILE. What is the IMMEDIATE required Canadian sentinel laboratory action?",
      options: [
        "STOP all open-bench testing immediately (zero open-bench MALDI-TOF, automated Vitek, or disk diffusion); tape all plates shut inside a certified Class II BSC, notify the supervisor/medical microbiologist and provincial Public Health Laboratory, and prepare referral via Transport Canada TDG Category A (UN 2814)",
        "Spot an isolated colony directly onto the open-bench MALDI-TOF MS target and set up a 10-unit penicillin Kirby-Bauer disk on Mueller-Hinton agar to confirm susceptibility",
        "Report the isolate as 'Bacillus species — probable skin contaminant' and discard the plates in routine autoclave waste",
        "Subculture onto Phenylethyl Alcohol (PEA) agar and MacConkey agar on the open bench and incubate in 5% CO₂ for 48 hours",
      ],
      correctIndex: 0,
      analogyRationale:
        "Red Stop-Sign Security Perimeter! Large boxcar GP rods in bamboo chains that are catalase-positive, NON-hemolytic, and NON-motile with gray ground-glass Medusa-head colonies represent the textbook sentinel trigger for Risk Group 3 Bacillus anthracis. Under PHAC Canadian Biosafety Standard (3rd Ed.) and CPHLN protocols, frontline labs STOP immediately, seal plates inside a Class II BSC, avoid open-bench MALDI-TOF or aerosolizing work, alert leadership and provincial Public Health, and ship via TDG Category A (UN 2814)!",
      distractorNotes: [
        "Open-bench MALDI-TOF and disk diffusion risk aerosolizing RG3 spores, and standard commercial MALDI-TOF libraries frequently misidentify B. anthracis as B. cereus!",
        "Never dismiss non-hemolytic, non-motile large boxcar GP rods—especially in a wool-worker with pulmonary anthrax (widened mediastinum, ~100% untreated mortality)!",
        "Frontline sentinel labs must NEVER propagate or subculture suspect B. anthracis on the open bench.",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 13–18, Table 2); PHAC Canadian Biosafety Standard (3rd Ed.); CPHLN Sentinel Rule-Out Protocol; CAMLPR SF-3, SF-4, SF-8.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian sentinel laboratories prohibit open-bench MALDI-TOF or automated ID on suspect RG3 B. anthracis—seal inside a Class II BSC and ship TDG Cat A (UN 2814) to the provincial PHL.",
      difficulty: "case",
    },
    {
      id: "mb4-q2",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A metalworker suffers a penetrating eye injury at a fabrication shop and develops rapidly progressive severe endophthalmitis within 18 hours. Vitreous humor culture grows large, raised, gray-green frosted-glass colonies on 5% SBA exhibiting a WIDE zone of beta-hemolysis. The organism is a large catalase-positive, MOTILE, spore-forming Gram-positive rod resistant to penicillin. What is the organism, and which clinical fact is TRUE?",
      options: [
        "Bacillus anthracis; treat empirically with intravenous penicillin G and report as a cutaneous anthrax exposure",
        "Bacillus cereus; treat aggressively with vancomycin (e.g., intravitreal vancomycin + amikacin) because B. cereus is a leading cause of sight-threatening post-traumatic endophthalmitis, produces beta-lactamase, and also causes short-incubation (1–5 hr) heat-stable emetic fried-rice food intoxication",
        "Clostridium perfringens; double-zone beta-hemolysis and penicillin susceptibility confirm anaerobic gas gangrene of the globe",
        "Bacillus cereus; dismiss as a normal conjunctival contaminant because B. cereus only causes diarrheal illness diagnosed by routine patient stool culture",
      ],
      correctIndex: 1,
      analogyRationale:
        "Clear the sentinel stop-sign: wide β-hemolysis + motility + penicillin resistance = Bacillus cereus! Per Michener MI905, B. cereus is the second most common cause of post-traumatic endophthalmitis (after S. epidermidis) and destroys vision rapidly unless treated with vancomycin/clindamycin (it makes beta-lactamase so penicillins fail!). It also causes two food intoxications (emetic 1–5h heat-stable fried rice vs. diarrheal 8–12h heat-labile) diagnosed by culturing implicated food, NOT stool!",
      distractorNotes: [
        "B. anthracis is NON-hemolytic, NON-motile, and penicillin-susceptible—the exact opposite of this isolate.",
        "Clostridium perfringens is an obligate anaerobe that is catalase-negative and non-motile.",
        "Pure B. cereus from sterile vitreous humor is a sight-threatening ocular emergency (never a contaminant!), and patient stool culture is NOT recommended for B. cereus food poisoning.",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 13–18, Table 2); CAMLPR Clinical Microbiology DACUM EI-1, RC-3.",
      difficulty: "case",
    },
    {
      id: "mb4-q3",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A 48-hour culture of large regular spore-forming bacilli grows on BOTH aerobic and anaerobic blood agar plates, and several aged rods stain faintly pink (Gram-variable). Following Michener MI905 guidelines, which combination of findings confirms the isolate is a true Gram-positive Bacillus species rather than an aerotolerant Clostridium species or a Gram-negative rod?",
      options: [
        "Catalase-negative, larger colonies anaerobically, endospores produced only anaerobically, and viscous sticky string formation in 3% KOH",
        "Catalase-negative, larger colonies aerobically, green spores on Wirtz-Conklin stain, and viscous sticky string formation in 3% KOH",
        "Catalase-positive, larger colonies aerobically, endospores formed aerobically (green unswollen spores inside red cells on Wirtz-Conklin stain), and a smooth non-viscous suspension in 3% KOH",
        "Catalase-positive, strictly anaerobic sporulation, red spores inside green cells on Wirtz-Conklin stain, and lactose fermentation on MacConkey agar",
      ],
      correctIndex: 2,
      analogyRationale:
        "Pure Michener MI905 Table 1 & p. 16 bench mastery! Bacillus is separated from aerotolerant Clostridium (e.g., C. tertium) by being CATALASE-POSITIVE with larger colonies and endospore production under AEROBIC conditions. On the Wirtz-Conklin spore stain (malachite green + safranin), spores stain GREEN inside RED vegetative rods. In the 3% KOH string test, aged Gram-variable Bacillus cells resist lysis and stay a SMOOTH suspension (whereas true Gram-negative walls lyse, releasing sticky viscous DNA strings)!",
      distractorNotes: [
        "Catalase-negative with larger anaerobic colonies and anaerobic sporulation describes aerotolerant Clostridium, while a viscous 3% KOH string indicates a true Gram-negative bacillus.",
        "Bacillus is catalase-positive (not negative) and does NOT form a sticky string in 3% KOH.",
        "Bacillus sporulates aerobically (not strictly anaerobically), Wirtz-Conklin stains spores green (not red), and Bacillus grows poorly or not at all on MacConkey agar.",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 15–16, Table 1); CAMLPR DACUM PT-3, PT-6.",
      difficulty: "foundational",
    },
    {
      id: "mb4-q4",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A 9-day-old neonate presents with fever and lethargy. CSF analysis shows WBC 0.85 × 10⁹/L, glucose 1.4 mmol/L, and protein 1.8 g/L. At 24 hours on 5% Sheep Blood Agar, small translucent gray-white colonies with a narrow zone of beta-hemolysis appear, closely resembling Streptococcus agalactiae (Group B Strep). Which set of bench results IMMEDIATELY distinguishes Listeria monocytogenes from Group B Streptococcus?",
      options: [
        "Gram-positive cocci in chains, catalase-negative, non-motile, bile esculin-negative, and arrowhead CAMP-positive",
        "Gram-negative coccobacilli, oxidase-positive, catalase-positive, requiring Factors X and V on Chocolate agar",
        "Gram-positive branching filaments, catalase-positive, non-motile, and modified acid-fast positive with 1% H₂SO₄",
        "Short regular Gram-positive rods/coccobacilli, CATALASE-POSITIVE, end-over-end tumbling motility at 25°C, umbrella motility in semi-solid agar, bile esculin-positive, and rectangular block/shovel CAMP-positive",
      ],
      correctIndex: 3,
      analogyRationale:
        "Cold-Weather Acrobat Under an Umbrella (Microbiology 100 Q62 classic)! On SBA, Listeria monocytogenes colonies look virtually identical to Group B Streptococcus (narrow β-hemolysis, both hippurate+ and CAMP+, both neonatal meningitis pathogens!). Two immediate tests blow the case wide open: Gram stain (short GP rods vs. GP cocci in chains) and CATALASE-POSITIVE (GBS is catalase−!), confirmed by 25°C tumbling/umbrella motility, bile esculin(+), and block/shovel CAMP(+)!",
      distractorNotes: [
        "Describes Group B Streptococcus (Streptococcus agalactiae)—catalase-negative GP cocci in chains, non-motile, bile esculin-negative.",
        "Describes Haemophilus influenzae (note: over-decolorized Listeria can mimic H. influenzae on direct CSF Gram stain, but H. influenzae does not grow on SBA!).",
        "Describes Nocardia species, not short non-branching beta-hemolytic Listeria monocytogenes.",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q62); Michener MI905 Module 5 Unit 2 (pp. 22–24, Tables 3–4); CAMLPR DACUM EI-1, PT-6.",
      difficulty: "case",
    },
    {
      id: "mb4-q5",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      stem: "A blood culture from a 29-week pregnant patient with fever and myalgias after eating unpasteurized soft cheese grows short catalase-positive, bile esculin-positive, narrow beta-hemolytic Gram-positive rods. A junior technologist incubates a semi-solid motility tube at 35°C and reports the isolate as 'non-motile.' What technical error occurred, and what Canadian clinical and public health actions are REQUIRED?",
      options: [
        "Listeria motility MUST be tested at 22–25°C (not 35°C, where flagellar expression is suppressed) to reveal tumbling/umbrella motility; phone a STAT critical alert immediately (ampicillin ± gentamicin—Listeria is intrinsically cephalosporin-resistant!) AND notify provincial Public Health as a Canadian mandatorily notifiable disease",
        "Listeria requires 42°C microaerophilic incubation for motility; routine non-urgent LIS posting is sufficient because ceftriaxone provides optimal maternal-fetal coverage",
        "Non-motility at 35°C confirms Corynebacterium diphtheriae; refer immediately for Elek toxin testing and start erythromycin",
        "Listeria is non-motile at all temperatures; refrigerate the blood bottle at 4°C for 72 hours before reporting a preliminary result",
      ],
      correctIndex: 0,
      analogyRationale:
        "Temperature-dependent motility trap + STAT Canadian reporting! Listeria monocytogenes expresses flagella optimally at 22–25°C (yielding tumbling wet-mount and semi-solid umbrella motility) and becomes sluggish/non-motile at 35–37°C! Because maternal bacteremia crosses the placenta (causing stillbirth or fatal neonatal granulomatosis infantiseptica) and Listeria is intrinsically resistant to cephalosporins, technologists MUST place an immediate STAT critical call (ampicillin ± gentamicin) with documented read-back AND report invasive listeriosis to Canadian Public Health!",
      distractorNotes: [
        "42°C microaerophilic incubation is for Campylobacter jejuni, and cephalosporins like ceftriaxone are INEFFECTIVE against Listeria!",
        "Corynebacterium diphtheriae is non-hemolytic, bile esculin-negative, and club-shaped—not a narrow β-hemolytic bile esculin-positive coccobacillus.",
        "Listeria is distinctly motile at 22–25°C, and delaying a critical maternal blood culture report for 72 hours could be fatal to the fetus.",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 21–25); PHAC Nationally Notifiable Diseases (Invasive Listeriosis); CAMLPR DACUM EI-6, RC-3, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "Invasive listeriosis is nationally notifiable in Canada; isolates are submitted to provincial PHLs / PulseNet Canada for whole-genome sequencing (WGS) foodborne outbreak linkage.",
      difficulty: "case",
    },
    {
      id: "mb4-q6",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A reference technologist isolates a beta-hemolytic Listeria species after performing 4°C cold enrichment on a contaminated food/tissue specimen. Using Michener MI905 Table 4, which biochemical profile confirms pathogenic Listeria monocytogenes rather than Listeria ivanovii or Listeria seeligeri?",
      options: [
        "Wide/strong beta-hemolysis, S. aureus CAMP-negative, alpha-methyl-D-mannoside negative, D-xylose positive",
        "Narrow/weak beta-hemolysis, S. aureus CAMP-positive (rectangular block), alpha-methyl-D-mannoside POSITIVE, and D-xylose NEGATIVE",
        "Narrow/weak beta-hemolysis, S. aureus CAMP-positive, alpha-methyl-D-mannoside NEGATIVE, and D-xylose POSITIVE",
        "Gamma (non-hemolytic), catalase-negative, H₂S-positive in TSI, and D-xylose negative",
      ],
      correctIndex: 1,
      analogyRationale:
        "Michener MI905 Table 4 exact speciation key! Only three Listeria species are beta-hemolytic: L. monocytogenes (weak/narrow β-hemolysis, CAMP+ with S. aureus, alpha-methyl-D-mannoside+, D-xylose−), L. ivanovii (wide/strong β-hemolysis, CAMP− with S. aureus, alpha-methyl-D-mannoside−, D-xylose+), and L. seeligeri (weak/narrow β-hemolysis, CAMP+, alpha-methyl-D-mannoside−, D-xylose+). Remember cold enrichment at 4°C works because L. monocytogenes is psychrotrophic and multiplies in the cold while competing flora does not!",
      distractorNotes: [
        "Wide β-hemolysis, CAMP− (with S. aureus), and D-xylose+ characterizes Listeria ivanovii (rarely human pathogenic).",
        "Weak β-hemolysis, CAMP+, alpha-methyl-D-mannoside−, and D-xylose+ characterizes Listeria seeligeri (non-pathogenic).",
        "Catalase-negative, non-hemolytic, and H₂S-positive in TSI describes Erysipelothrix rhusiopathiae, not Listeria.",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 22–24, Table 4); CAMLPR DACUM PT-5, PT-6.",
      difficulty: "applied",
    },
    {
      id: "mb4-q7",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "PT",
      dacumCode: "PT-10",
      stem: "An unvaccinated traveler returns to Canada with severe sore throat, low-grade fever, cervical lymphadenopathy, and an adherent gray pharyngeal pseudomembrane that bleeds when touched. The physician alerts the microbiology lab before collecting throat (underneath the pseudomembrane) and nasopharyngeal swabs. Which laboratory combination identifies and CONFIRMS toxigenic Corynebacterium diphtheriae?",
      options: [
        "Direct throat Gram stain showing pleomorphic V/L Gram-positive rods alone is diagnostic of toxigenic diphtheria",
        "Growth on MacConkey agar and Bacitracin 'A' disk susceptibility on Sheep Blood Agar",
        "Loeffler slant/methylene blue showing metachromatic Babes-Ernst granules, gray-black colonies on Cystine-Tellurite Blood Agar (CTBA), brown halo on Tinsdale agar (cystinase+, PYZ−, urease−), PLUS urgent toxigenicity confirmation via modified Elek immunoprecipitation and NML Winnipeg real-time tox gene PCR",
        "Growth on Modified Thayer-Martin agar in 5% CO₂ with positive oxidase and rapid urease production",
      ],
      correctIndex: 2,
      analogyRationale:
        "Chinese-Character Calligraphy & Black-Halo Paint! Routine throat screens miss C. diphtheriae, so clinician pre-notification + throat (under pseudomembrane) and NP swabs are vital. Loeffler slant with methylene blue highlights metachromatic Babes-Ernst granules; CTBA yields black tellurite-reduced colonies; Tinsdale produces brown cystinase halos (cystinase+, PYZ−, urease−). Crucially, ONLY bacteriophage tox+ strains cause systemic myocarditis/neuropathy—so toxigenicity MUST be confirmed by modified Elek immunoprecipitation and real-time tox PCR at the provincial PHL / NML Winnipeg!",
      distractorNotes: [
        "Direct throat Gram stain can NEVER confirm diphtheria because normal oral flora contains abundant harmless diphtheroids!",
        "Corynebacterium does NOT grow on MacConkey agar, and Bacitracin 'A' disk screens for Streptococcus pyogenes (GAS).",
        "Modified Thayer-Martin/oxidase selects Neisseria gonorrhoeae, and C. diphtheriae is UREASE-NEGATIVE (urease+ suggests C. ulcerans or C. urealyticum).",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 34–38, Table 7); NML Winnipeg Diphtheria Reference Guidelines; CAMLPR PT-10, RC-5, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian reference laboratories (provincial PHLs and NML Winnipeg) pair rapid real-time PCR for the tox gene with phenotypic modified Elek testing to confirm expressed diphtheria toxin.",
      difficulty: "case",
    },
    {
      id: "mb4-q8",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "Compare three clinically significant Corynebacterium isolates recovered at a Canadian tertiary hospital:\n• Isolate A (neutropenic AML patient, 3/3 central-line blood cultures): tiny dry gray lipophilic (Tween 80+) colonies, strict aerobe, PYZ+, urease−, resistant to penicillins, cephalosporins, and clindamycin.\n• Isolate B (urology patient, urine pH 8.5, >100 × 10⁶ CFU/L, bladder wall calcifications/struvite stones): pinpoint slow-growing lipophilic colonies, RAPID strong urease+, MDR.\n• Isolate C (cattle farmer with diphtheria-like sore throat): cystinase+, PYZ−, UREASE-POSITIVE, reverse-CAMP+.\nWhich identification and treatment pairing is CORRECT?",
      options: [
        "Isolate A = C. diphtheriae (penicillin); Isolate B = C. minutissimum (erythromycin); Isolate C = C. jeikeium (ampicillin)",
        "Isolate A = C. striatum (ceftriaxone); Isolate B = Lactobacillus spp. (vancomycin); Isolate C = C. diphtheriae (antitoxin only)",
        "Isolate A = C. urealyticum (penicillin); Isolate B = C. jeikeium (gentamicin); Isolate C = Arcanobacterium haemolyticum (vancomycin)",
        "Isolate A = C. jeikeium (vancomycin drug of choice); Isolate B = C. urealyticum (vancomycin drug of choice); Isolate C = C. ulcerans (test for diphtheria tox gene!)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Master all three nondiphtherial Corynebacterium powerhouses! Isolate A is Corynebacterium jeikeium (formerly CDC JK)—the top opportunistic Corynebacterium causing neutropenic central-line bacteremia/prosthetic endocarditis; lipophilic (Tween 80+), urease−, MDR → VANCOMYCIN! Isolate B is Corynebacterium urealyticum (formerly CDC D-2)—pinpoint lipophilic, RAPID UREASE-POSITIVE causing alkaline encrusted cystitis (pH >8) and struvite calculi; also MDR → VANCOMYCIN! Isolate C is Corynebacterium ulcerans (cattle exposure, cystinase+, PYZ−, UREASE-POSITIVE, reverse-CAMP+—can carry the tox gene!).",
      distractorNotes: [
        "C. diphtheriae is urease− and penicillin-susceptible (not MDR), while C. minutissimum causes coral-red Wood's-lamp erythrasma (not alkaline urease+ UTI).",
        "Lactobacillus is catalase-negative, urease-negative, and vancomycin-resistant; C. diphtheriae is urease-negative (not urease+).",
        "Swaps C. jeikeium (urease− line sepsis) with C. urealyticum (rapid urease+ alkaline UTI), and Arcanobacterium haemolyticum is catalase-negative and urease-negative.",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 33–40, Tables 6–7); CAMLPR Clinical Microbiology DACUM EI-1, EI-5.",
      difficulty: "case",
    },
    {
      id: "mb4-q9",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A 19-year-old university student presents with exudative pharyngitis and a scarlatiniform rash. Routine rapid Group A Streptococcus screen is negative, but at 48 hours on 5% Sheep Blood Agar, tiny (<0.5 mm) beta-hemolytic colonies appear that leave small PITS in the agar when scraped off. Gram stain reveals thin, curved club-shaped Gram-positive rods in V-formations. The isolate is CATALASE-NEGATIVE and produces a clear triangular zone of hemolysis INHIBITION next to a beta-lysin-producing Staphylococcus aureus streak (Reverse-CAMP positive). What is the organism?",
      options: [
        "Arcanobacterium haemolyticum",
        "Corynebacterium diphtheriae",
        "Listeria monocytogenes",
        "Streptococcus agalactiae",
      ],
      correctIndex: 0,
      analogyRationale:
        "Classic Michener MI905 coryneform exam gem! Arcanobacterium haemolyticum causes exudative pharyngitis (sometimes with a diphtheria-like pseudomembrane and rash) in adolescents/young adults. Look for its unmistakable quartet: tiny (<0.5 mm at 48h) beta-hemolytic colonies that PIT the agar, thin curved V-shaped GP rods, CATALASE-NEGATIVE (immediately separates it from catalase+ Corynebacterium!), and REVERSE-CAMP POSITIVE (its phospholipase D inhibits S. aureus beta-lysin, creating a clean non-hemolytic triangle)!",
      distractorNotes: [
        "Corynebacterium diphtheriae is CATALASE-POSITIVE, non-hemolytic, and reverse-CAMP negative.",
        "Listeria monocytogenes is CATALASE-POSITIVE, motile at 25°C, and classic CAMP-POSITIVE (enhances hemolysis rather than inhibiting it).",
        "Streptococcus agalactiae (GBS) is a Gram-positive coccus in chains with classic arrowhead CAMP enhancement (not reverse-CAMP inhibition) and does not pit agar.",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 29–30, 40, Table 5); CAMLPR DACUM PT-6, EI-1.",
      difficulty: "applied",
    },
    {
      id: "mb4-q10",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A Nova Scotia commercial lobster and fish handler develops a raised, sharply demarcated, painful, violaceous-purple plaque on his right index finger 4 days after a minor puncture wound; there is NO pus (non-suppurative). A full-thickness skin biopsy from the advancing edge grows pinpoint alpha-hemolytic colonies at 24–48 hours showing slender Gram-positive rods and long filaments. Biochemical testing shows: CATALASE-NEGATIVE, non-motile, esculin-negative, test-tube brush growth in gelatin, and BLACKENING (H₂S-POSITIVE) along the stab line in Triple Sugar Iron (TSI) agar. Identify the organism and its drug of choice:",
      options: [
        "Streptococcus pyogenes (erysipelas); treat with vancomycin",
        "Erysipelothrix rhusiopathiae (erysipeloid); treat with penicillin (note: intrinsically resistant to vancomycin!)",
        "Listeria monocytogenes (cutaneous listeriosis); treat with ceftriaxone",
        "Lactobacillus species; treat with vancomycin",
      ],
      correctIndex: 1,
      analogyRationale:
        "Fisherman's Hand Sulfur-Smell! Erysipelothrix rhusiopathiae causes occupational erysipeloid (violaceous non-suppurative hand cellulitis in fish handlers, butchers, and veterinarians; full-thickness advancing-edge biopsy is the specimen of choice). It is the ONLY clinically significant catalase-negative, non-spore-forming Gram-positive rod that produces H₂S in TSI agar! It forms a 'test-tube brush' in gelatin, is intrinsically VANCOMYCIN-RESISTANT, and responds readily to PENICILLIN!",
      distractorNotes: [
        "S. pyogenes causes human erysipelas (not erysipeloid), is a beta-hemolytic GP coccus in chains, and is H₂S-negative on TSI.",
        "Listeria monocytogenes is catalase-positive, beta-hemolytic, motile at 25°C, esculin-positive, H₂S-negative, and cephalosporin-resistant.",
        "Lactobacillus is H₂S-negative on TSI and intrinsically vancomycin-resistant (and does not cause erysipeloid).",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 20, 25–26, Table 3); CAMLPR Clinical Microbiology DACUM EI-1, PT-6.",
      difficulty: "case",
    },
    {
      id: "mb4-q11",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      stem: "A 28-year-old woman presents with thin gray-white vaginal discharge (pH 5.3) that emits a strong fishy amine odor upon addition of 10% KOH. Direct Gram stain of vaginal secretions shows complete absence of large Gram-positive rods (Lactobacillus morphotypes), abundant small Gram-variable coccobacilli (Gardnerella/Bacteroides), curved Gram-negative rods (Mobiluncus), and squamous epithelial cells heavily coated with bacteria obscuring their borders ('clue cells'). What is the Canadian gold-standard diagnostic method and reporting conclusion?",
      options: [
        "Culture the vaginal swab on Sheep Blood Agar and MacConkey agar to isolate and perform full AST on Gardnerella vaginalis",
        "Reject the smear because clue cells represent normal menstrual desquamation protected by vancomycin-susceptible Lactobacilli",
        "Grade the direct vaginal Gram stain using the Nugent Scoring System (score 7–10 confirms Bacterial Vaginosis); do NOT perform routine vaginal culture for Gardnerella vaginalis because ~40% of healthy women carry it as normal flora",
        "Perform a modified Kinyoun 1% H₂SO₄ acid-fast stain and report cutaneous Nocardia vaginitis",
      ],
      correctIndex: 2,
      analogyRationale:
        "Protect the normal acidic Lactobacillus barrier! Per Michener MI905 and Canadian STI/BV guidelines, Lactobacillus species (catalase−, H₂S−, vancomycin-R chains) keep vaginal pH ≤4.5; when they vanish and Gardnerella vaginalis (thin Gram-variable coccobacilli) plus anaerobes/Mobiluncus overgrow, Bacterial Vaginosis ensues. Because ~40% of healthy women harbor G. vaginalis, culture is NOT recommended—the direct Gram stain Nugent Score (0–3 Normal, 4–6 Intermediate, 7–10 BV) is the Canadian gold standard!",
      distractorNotes: [
        "Vaginal culture for G. vaginalis is explicitly discouraged because asymptomatic carriage in healthy women (~40%) yields high false positives; moreover, G. vaginalis does not grow on MacConkey.",
        "Clue cells are a hallmark diagnostic sign of BV (Amsel criteria), and Lactobacilli are intrinsically vancomycin-resistant (not susceptible) and absent in BV.",
        "Neither Gardnerella nor Lactobacillus is acid-fast, and Nocardia is not a cause of bacterial vaginosis.",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 26–27, 41); Canadian Bacterial Vaginosis Nugent Scoring Standards; CAMLPR DACUM PT-4, EI-2.",
      difficulty: "applied",
    },
    {
      id: "mb4-q12",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      stem: "A kidney transplant recipient on tacrolimus and prednisone presents with cavitary pneumonia and a ring-enhancing brain abscess. Direct bronchoalveolar lavage (BAL) Gram stain shows fine (0.5–1.0 µm), beaded, right-angle branching Gram-positive filaments. A standard Ziehl-Neelsen stain using 3% HCl acid-alcohol appears negative, whereas a modified Kinyoun stain using 1% H₂SO₄ shows pink-red branching filaments against a blue background. At 7 days, dry chalky-white colonies with aerial hyphae and an earthy odor grow on BCYE and SBA. Which handling, identification, and treatment profile is CORRECT?",
      options: [
        "Actinomyces israelii; refrigerate specimen at 4°C, incubate anaerobically for 48 hours, and treat with metronidazole",
        "Mycobacterium tuberculosis; standard 3% HCl acid-alcohol is always negative in TB, so confirm with lysozyme sensitivity",
        "Streptomyces somaliensis; partially acid-fast positive, lysozyme-susceptible, and treat with oral vancomycin",
        "Nocardia species; do NOT refrigerate suspected specimens, seal plates and hold 2–4 weeks, confirm lysozyme resistance (growth in lysozyme broth), and treat with trimethoprim-sulfamethoxazole (TMP-SMX)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Chalky Soil Threads Wearing a Wax Coat! Nocardia infects T-cell immunocompromised hosts (transplants, steroids, HIV), causing cavitary lung lesions that disseminate to brain abscesses in ~50% of pulmonary cases. Its shorter mycolic acids decolorize under harsh 3% HCl acid-alcohol yet stay pink-red under gentle 1% H₂SO₄ modified Kinyoun ('partially acid-fast'). Per Michener MI905: NEVER refrigerate specimens suspected for Nocardia, seal BCYE/SBA plates for 2–4 weeks, verify lysozyme resistance, and treat with TMP-SMX (sulfonamides)!",
      distractorNotes: [
        "Actinomyces israelii is an ANAEROBE, catalase-negative, and modified acid-fast NEGATIVE (does not grow chalky aerial hyphae aerobically on BCYE).",
        "Mycobacterium tuberculosis is strongly acid-fast (resists 3% HCl acid-alcohol!) and does NOT produce right-angle branching chalky aerial hyphae.",
        "Streptomyces is modified acid-fast NEGATIVE (lacks mycolic acids) and lysozyme-susceptible.",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 42–48, Table 8); CAMLPR Clinical Microbiology DACUM PT-3, PT-6, PT-10.",
      difficulty: "case",
    },
    {
      id: "mb4-q13",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A technologist constructs a rapid CAMLPR bench chart contrasting four Gram-positive filamentous or weakly acid-fast pathogens: Nocardia, Streptomyces, Rhodococcus equi, and Actinomyces israelii. Which row is 100% ACCURATE?",
      options: [
        "Nocardia = Aerobic, Catalase+, Modified AFB+, Lysozyme-R; Streptomyces = Aerobic, Modified AFB−, Lysozyme-S; Rhodococcus equi = Aerobic, Salmon-pink mucoid, NO aerial hyphae, Weakly AFB+, CAMP+; Actinomyces = Anaerobic, Catalase−, Modified AFB−",
        "Nocardia = Anaerobic, Catalase−, Modified AFB−; Streptomyces = Aerobic, Modified AFB+, Lysozyme-R; Rhodococcus equi = Black CTBA colonies, Urease−; Actinomyces = Strict aerobe, Modified AFB+",
        "Nocardia = Aerobic, Catalase+, Modified AFB+, Lysozyme-S; Streptomyces = Anaerobic, Lysozyme-R; Rhodococcus equi = Aerial hyphae+, H₂S+ on TSI; Actinomyces = Catalase+, Modified AFB+",
        "Nocardia = Strict aerobe, Modified AFB−, Penicillin drug of choice; Streptomyces = Aerobic, Salmon-pink mucoid; Rhodococcus equi = Catalase−, Test-tube brush gelatin; Actinomyces = Aerobic, Lysozyme-R",
      ],
      correctIndex: 0,
      analogyRationale:
        "Memorize this 4-way Michener Table 8 goldmine! Nocardia = aerobic, catalase+, aerial hyphae+, modified AFB+ (1% H₂SO₄), LYSOZYME-RESISTANT. Streptomyces = aerobic, chalky musty aerial hyphae+, modified AFB−, LYSOZYME-SUSCEPTIBLE. Rhodococcus equi (HIV/equine pneumonia) = aerobic, NO aerial hyphae, weakly AFB+, pale SALMON-PINK mucoid colonies, CAMP+ (equi factor). Actinomyces israelii (lumpy jaw/sulfur granules) = ANAEROBIC, catalase−, modified AFB−!",
      distractorNotes: [
        "Completely swaps aerobic catalase+ AFB+ Nocardia with anaerobic catalase− AFB− Actinomyces, and misassigns CTBA to Rhodococcus.",
        "Nocardia is lysozyme-RESISTANT (not susceptible), Streptomyces is aerobic and lysozyme-susceptible, and Rhodococcus produces NO aerial hyphae and is H₂S-negative.",
        "Nocardia is modified AFB+ and treated with TMP-SMX (not penicillin), salmon-pink mucoid belongs to Rhodococcus equi, and test-tube brush gelatin belongs to Erysipelothrix.",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 2 (pp. 44–49, Table 8); CAMLPR DACUM EI-1, PT-6.",
      difficulty: "applied",
    },
    {
      id: "mb4-q14",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "SF",
      dacumCode: "SF-3",
      stem: "A regional Ontario hospital laboratory has isolated a sealed culture plate containing suspect Risk Group 3 Bacillus anthracis and arranged urgent referral to the provincial Public Health Laboratory. Which Transport Canada Transportation of Dangerous Goods (TDG) classification and packaging standard is LEGALLY MANDATED?",
      options: [
        "UN 3373 — Biological Substance, Category B (P650 packaging) shipped via regular hospital courier",
        "UN 2814 — Infectious Substance, Affecting Humans, Category A (P620 certified rigid triple packaging, 24-hour emergency contact, Shipper's Declaration, packaged by a TDG-certified person)",
        "Exempt Human Specimen wrapped in a biohazard Ziploc bag inside a padded envelope",
        "UN 2900 — Infectious Substance, Affecting Animals Only, transported on dry ice without outer rigid packaging",
      ],
      correctIndex: 1,
      analogyRationale:
        "Canadian TDG Safety Rule! Cultured isolates of Risk Group 3 Bacillus anthracis are classified as Category A Infectious Substances Affecting Humans — UN 2814 (never Category B UN 3373!). Transport Canada TDG regulations mandate certified P620 triple packaging (leak-proof primary receptacle, leak-proof secondary packaging with absorbent, rigid certified outer box), dangerous goods diamond label, Shipper's Declaration with 24-hour emergency telephone number, and handling by a TDG-certified shipper!",
      distractorNotes: [
        "UN 3373 (Category B, P650) is for routine diagnostic clinical specimens—cultures of high-consequence RG3 agents like B. anthracis MUST ship as Category A UN 2814!",
        "Exempt Human Specimen rules apply only to minimal-risk specimens (e.g., routine cholesterol/wellness samples), NEVER to RG3 cultures.",
        "UN 2900 is for animal-only pathogens (e.g., foot-and-mouth disease) that do not infect humans, and dry ice without rigid P620 packaging violates TDG law.",
      ],
      sourceCitation:
        "Transport Canada TDG Regulations (Part 2 & P620); PHAC Canadian Biosafety Standard (3rd Ed.); CAMLPR DACUM SF-3, SF-6.",
      is2026Update: true,
      canadaUpdateNote:
        "Under Transport Canada TDG, cultured isolates of Bacillus anthracis (and other listed RG3/RG4 agents) MUST ship as Category A UN 2814 in certified P620 triple packaging.",
      difficulty: "case",
    },
    {
      id: "mb4-q15",
      discipline: "microbiology",
      moduleId: "mb-4",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      stem: "A Canadian tertiary clinical microbiology laboratory uses MALDI-TOF mass spectrometry to rapidly identify aerobic Gram-positive bacilli. Which combination of 2026 operational safety, extraction protocol, and updated Canadian taxonomy is CORRECT?",
      options: [
        "Run direct open-bench MALDI-TOF smears on all large non-hemolytic, non-motile boxcar GP rods first because MALDI-TOF always distinguishes B. anthracis from B. cereus safely",
        "Never use formic acid on Gram-positive rods because it destroys protein spectra; keep reporting Bacillus stearothermophilus for autoclave QC and Propionibacterium acnes for shunt infections",
        "Perform ethanol/formic-acid protein extraction inside a Class II BSC to disrupt thick waxy mycolic-acid cell walls and improve MALDI-TOF scores for Nocardia and Corynebacterium (never open-bench MALDI-TOF on suspect B. anthracis!), and apply modern taxonomy: Geobacillus stearothermophilus and Cutibacterium acnes",
        "Replace modified Kinyoun staining and NML tox PCR entirely with direct MALDI-TOF because MALDI-TOF directly detects diphtheria exotoxin expression and antibiotic MICs",
      ],
      correctIndex: 2,
      analogyRationale:
        "2026 Canadian MALDI-TOF & Taxonomy Mastery! Thick, waxy mycolic-acid cell walls in Nocardia and Corynebacterium yield poor direct-smear MALDI-TOF spectra—performing ethanol/formic-acid extraction inside a Class II BSC dramatically improves identification confidence while containing aerosols! Meanwhile, suspect B. anthracis MUST NEVER be run on open-bench MALDI-TOF (aerosol hazard + misID as B. cereus). Finally, embrace 2026 taxonomy: Geobacillus stearothermophilus (autoclave spore indicator) and Cutibacterium acnes (formerly Propionibacterium acnes)!",
      distractorNotes: [
        "CRITICAL ERROR! Open-bench MALDI-TOF on suspect B. anthracis is strictly forbidden (spore aerosol risk + routine commercial libraries frequently misidentify B. anthracis as B. cereus).",
        "Formic-acid extraction is specifically RECOMMENDED (not harmful) to break tough GP/mycolic-acid cell walls, and both legacy organism names are outdated in 2026 Canadian reporting.",
        "Routine clinical MALDI-TOF MS identifies ribosomal proteins (species ID)—it does NOT replace modified Kinyoun microscopy or Elek/PCR toxigenicity testing for C. diphtheriae!",
      ],
      sourceCitation:
        "CAMLPR Clinical Microbiology DACUM (Feb 2025) PT-5, SF-4; PHAC CBS 3rd Ed.; 2026 Canadian Microbiology MALDI-TOF & Nomenclature Standards.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian bench standard: perform ethanol/formic-acid MALDI-TOF extraction inside a Class II BSC for Nocardia/Corynebacterium, exclude suspect RG3 B. anthracis from open-bench MALDI-TOF, and use Geobacillus stearothermophilus & Cutibacterium acnes.",
      difficulty: "applied",
    },
  ],
  sources: [
    "CAMLPR Clinical Microbiology Competency Profile / DACUM (Feb 2025) — PT-3 to PT-10, EI-1 to EI-7, SF-1 to SF-8, RC-1 to RC-8",
    "Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 5 Unit 2: Aerobic and Facultative Gram-Positive Rods (2023)",
    "Public Health Agency of Canada (PHAC) — Canadian Biosafety Standard (3rd Edition) & Nationally Notifiable Diseases (Anthrax, Diphtheria, Invasive Listeriosis)",
    "Transport Canada — Transportation of Dangerous Goods (TDG) Regulations, Category A Infectious Substances (UN 2814, P620)",
    "National Microbiology Laboratory (NML Winnipeg) / CPHLN — Sentinel Rule-Out Guidelines (B. anthracis) & Diphtheria tox PCR / Elek Reference Protocols",
    "Canadian Microbiology 100 Verified Q&A Recall Bank (Q62) & Canadian Bacterial Vaginosis Nugent Scoring Guidelines",
    "CLSI M24 — Susceptibility Testing of Mycobacteria, Nocardia spp., and Other Aerobic Actinomycetes",
  ],
};
