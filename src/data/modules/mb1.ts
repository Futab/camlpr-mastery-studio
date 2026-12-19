import type { StudyModule } from "@/types/portal";

export const MB1_MODULE: StudyModule = {
  id: "mb-1",
  code: "MB-1",
  discipline: "microbiology",
  order: 1,
  title: "Canadian Biosafety (PHAC), BSC Mechanics, TDG, Sterilization & Lab QA",
  subtitle:
    "PHAC Canadian Biosafety Standard (3rd Ed.), Risk Groups 1–4, Containment Levels 1–3, Class II Type A2 BSC airflow, TDG UN 2814/3373 shipping, autoclave QC, and Canadian public health reporting.",
  status: "ready",
  releasePhase: 1,
  estimatedMinutes: 90,
  dacumDomains: ["SF", "QA", "ER", "PR", "RC"],
  dacumSummary:
    "Maps directly to CAMLPR Clinical Microbiology DACUM (Feb 2025) Safety (SF-1 to SF-10), Quality Assurance (QA-1 to QA-10), Equipment & Resources (ER-1 to ER-3), Professionalism (PR-1 to PR-7), and Reporting & Communication (RC-1 to RC-8), integrated with PHAC Canadian Biosafety Standard (3rd Ed.), Transport Canada TDG Regulations, CLSI M22-A3, and Michener MI905 Module 1 Unit 1.",
  audioUrl: "/audio/mb-1.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "Airport Security Clearance: PHAC Risk Groups 1–4 & Containment Levels",
      startSec: 0,
      analogyId: "mb1-a2",
      treeId: "mb1-tree-1",
      summary:
        "Microbiology foundations (MI905), PHAC Canadian Biosafety Standard 3rd Ed., Risk Group vs. Containment Level, RG3 sentinel threats, and why CSF goes inside a BSC.",
    },
    {
      index: 1,
      title: "The Invisible Air Curtain: Class II Type A2 BSC Mechanics & Airflow",
      startSec: 260,
      analogyId: "mb1-a1",
      treeId: "mb1-tree-1",
      summary:
        "Class I vs. II (Type A2 vs. B2) vs. III cabinets, 70% recirculated / 30% exhausted HEPA (0.3 µm) airflow, banning Bunsen burners, and clean-to-dirty bench discipline.",
    },
    {
      index: 2,
      title: "Hazmat Armored Truck vs. Standard Courier: TDG Shipping & Spill Response",
      startSec: 560,
      analogyId: "mb1-a2",
      treeId: "mb1-tree-2",
      summary:
        "TDG Category A (UN 2814/2900, P620) vs. Category B (UN 3373, P650) triple packaging, inside-BSC vs. outside-BSC spill containment, and IPAC hand hygiene for C. difficile.",
    },
    {
      index: 3,
      title: "Pressure-Cooker Spore Tests, Disinfection, CLSI M22 Media QC & Equipment",
      startSec: 860,
      analogyId: "mb1-a3",
      treeId: "mb1-tree-2",
      summary:
        "Autoclave 121°C/15 psi/15 min with Geobacillus stearothermophilus, 0.22 µm filtration for carbohydrates, 1:10 bleach vs. 70% ethanol, CLSI M22 exempt vs. non-exempt media, EQA, and Gram stain QC.",
    },
    {
      index: 4,
      title: "Smoke Detector Alarms: Canadian Critical Values, Public Health & Rapid-Fire Quiz",
      startSec: 1140,
      analogyId: "mb1-a3",
      treeId: "mb1-tree-1",
      summary:
        "STAT read-back protocols, PHAC notifiable pathogens, CPE reference lab referral, Canadian privacy & amended reports, plus a 5-question oral rapid-fire review.",
    },
  ],
  podcastTranscript: [
    // ==================== CHAPTER 0 (11 turns) ====================
    {
      id: "mb1-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Clinical Microbiology Module One. I am Dr. Maya, and right across the desk with a fresh mug of coffee is Sam. If it has been fifteen years since you last walked out of a microbiology lab, take a slow breath. Everything you learned back then is still sitting in your memory, and today we are going to dust it off with everyday analogies and Canadian exam precision so you walk into January twenty fifth feeling completely ready.",
    },
    {
      id: "mb1-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I really need that pep talk, Maya! Right now, phrases like Risk Group three, Containment Level two, and U N twenty eight fourteen sound like an airport control tower manual. Before we dive into biosafety cabinets and shipping boxes, where should we plant our feet first?",
    },
    {
      id: "mb1-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Start with Michener M I nine zero five. Medical microbiology covers four disciplines: bacteriology, mycology for fungi, parasitology for protozoa and helminths, and virology. Watch the size scale too. Bacteria like Staphylococcus aureus are roughly one micrometer wide, seen at one thousand times light microscopy. Viruses are measured in nanometers, a thousand times smaller, requiring electron microscopy.",
    },
    {
      id: "mb1-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And I remember tripping over definitions like colonization versus infection, or sterilization versus disinfection and antisepsis. Give me the crisp bench distinction I will never forget on exam day.",
    },
    {
      id: "mb1-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Colonization means microbes live peacefully on a host without tissue harm, while infection means invasion causing harm or an immune response. Sterilization destroys every single form of microbial life, including tough bacterial endospores. Disinfection kills pathogens on inanimate bench surfaces, usually sparing spores unless sporicidal. Antisepsis reduces microbes on living skin, like prepping an arm before a blood culture. Asepsis is the workflow keeping sterile sites uncontaminated.",
    },
    {
      id: "mb1-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "That already clicks right back into place! Now bring on the Canadian biosafety framework. How should I picture Public Health Agency of Canada Risk Groups one through four?",
    },
    {
      id: "mb1-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture Airport Security Clearance Tiers under the PHAC Canadian Biosafety Standard, Third Edition, enforced by Canada's Human Pathogens and Toxins Act. Risk Group one is the open public terminal: low risk to you and low risk to the community, like harmless lab strains of Escherichia coli K twelve or Bacillus subtilis. Risk Group two is standard airport security screening: moderate risk to an individual, low risk to the community, and effective treatments exist. That covers the daily workhorses of a Canadian hospital lab: Staphylococcus aureus, non-typhoidal Salmonella, Streptococcus pyogenes, Escherichia coli O one fifty seven H seven, and Neisseria meningitidis.",
    },
    {
      id: "mb1-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Hold on! Neisseria meningitidis is classified as Risk Group two in Canada, even though it causes devastating meningitis? Then what earns a pathogen Risk Group three or Risk Group four?",
    },
    {
      id: "mb1-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Good eye! Neisseria meningitidis is Risk Group two in Canada, yet we still work its specimens inside a biosafety cabinet because of serious aerosol meningitis risk. Risk Group three is the restricted vault: high individual risk via infectious aerosols with tiny infectious doses, including Mycobacterium tuberculosis, Brucella, Francisella tularensis, Bacillus anthracis, Yersinia pestis, H I V, and dimorphic mold phases like Coccidioides, Blastomyces, and Histoplasma. Risk Group four is the maximum-security bunker for lethal untreatable viruses like Ebola or Marburg, handled strictly in Containment Level four at Winnipeg's National Microbiology Laboratory.",
    },
    {
      id: "mb1-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Here is a huge exam trap I keep hearing warnings about: does working with a Risk Group three pathogen always force you into a full Containment Level three room?",
    },
    {
      id: "mb1-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Not automatically! Risk Group describes inherent pathogen hazard, whereas Containment Level describes the facility barriers required for your specific task. H I V is Risk Group three, yet routine diagnostic bloodwork runs safely at Containment Level two with Routine Practices because you are not propagating virus. Culturing H I V or Mycobacterium tuberculosis requires full Containment Level three with negative pressure and HEPA exhaust. Also remember Micro one hundred question fourteen: process cerebrospinal fluid inside a biosafety cabinet primarily to reduce technologist exposure to aerosol lab-acquired pathogens like Neisseria meningitidis while protecting the sterile fluid.",
    },

    // ==================== CHAPTER 1 (12 turns) ====================
    {
      id: "mb1-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "That airport security clearance analogy separates Risk Groups and Containment Levels cleanly in my head. Now let us walk up to the stainless steel cabinet humming in every hospital microbiology lab: the Class two Type A2 biosafety cabinet. How does the air actually flow inside it?",
    },
    {
      id: "mb1-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Think of a Class two Type A2 biosafety cabinet as an Invisible Air Curtain paired with a Cleanroom Shower. Right across the open front sash, room air gets pulled smoothly inward at about one hundred linear feet per minute, or zero point five meters per second, and drops straight down the front intake grille. That invisible air curtain acts like a security bouncer, blocking infectious droplets inside the workspace from ever escaping toward your face. That first shield is personnel protection.",
    },
    {
      id: "mb1-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Okay, inward air at the front grille protects me. Now how does the Cleanroom Shower protect my open culture plates?",
    },
    {
      id: "mb1-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Overhead, a supply HEPA filter pushes sterile vertical laminar air straight down across the work deck so dust and splashes cannot contaminate your open plates. That is product protection. Air then splits down the front and rear grilles, rises up the back plenum, and here is the golden Type A2 ratio: seventy percent recirculates through the supply HEPA filter, and thirty percent exhausts out the top through an exhaust HEPA filter, giving you environmental protection.",
    },
    {
      id: "mb1-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Seventy percent recirculated, thirty percent exhausted, and triple protection for personnel, product, and environment! Give me the exact HEPA filter specification because exams love testing that number.",
    },
    {
      id: "mb1-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Memorize this number cold: a HEPA filter removes at least ninety nine point nine seven percent of airborne particles measuring zero point three micrometers in diameter. Zero point three micrometers is known as the most penetrating particle size, which means particles both larger and smaller than zero point three micrometers are trapped even more efficiently. Bacteria, mycobacteria, and fungal spores do not stand a chance. Just remember one crucial limitation: HEPA filters capture tiny solid and liquid particulates only, NEVER chemical vapors or toxic gases.",
    },
    {
      id: "mb1-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Aha! Like a fine screen door stopping mosquitoes while letting kitchen smoke drift right through! So that is why you can never use volatile toxic chemicals inside a Class two Type A2 cabinet, since seventy percent of the air recirculates back down!",
    },
    {
      id: "mb1-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Spot on! Whenever biohazards combine with volatile toxic chemicals or radionuclides, switch to a Class two Type B2 cabinet: one hundred percent total exhaust hard-ducted outdoors with zero recirculation. To finish the family, Class one protects personnel and environment only, NOT product, because unfiltered room air crosses your plate. Class three is a sealed gas-tight glove box for Risk Group four.",
    },
    {
      id: "mb1-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now talk to me about Bunsen burners! Fifteen years ago, flaming metal wire loops over a blue flame felt like the most iconic move in microbiology. Is a Bunsen burner ever permitted inside a Class two Type A2 biosafety cabinet today?",
    },
    {
      id: "mb1-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Absolutely never! Under the PHAC Canadian Biosafety Standard Third Edition and C S A Z three sixteen point three, open Bunsen burner flames are strictly prohibited inside biosafety cabinets. First, rising thermal heat wrecks the smooth downward laminar cleanroom shower and destroys containment. Second, hot rising exhaust can melt the adhesive holding the overhead HEPA filter together. Third, because seventy percent of the air recirculates in a Type A2 cabinet, even a minor gas leak can accumulate inside the plenum and trigger an explosion. Instead, use disposable sterile plastic loops or an electric microincinerator positioned toward the rear.",
    },
    {
      id: "mb1-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "No Bunsen burners, ever. What other daily bench habits and equipment checks inside a biosafety cabinet show up on CAMLPR troubleshooting questions?",
    },
    {
      id: "mb1-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Purge the blower five to fifteen minutes pre and post-use, keep the sash at its certified height near twenty centimeters, and check the Magnehelic gauge daily. If pressure spikes with an airflow alarm, suspect a blocked grille or clogged HEPA filter, cap cultures immediately, and never mute an alarm to keep working. Keep forearms and supplies off front and rear grilles, work clean-to-dirty, open sealed centrifuge cups inside the cabinet, and certify annually per C S A Z three sixteen point three.",
    },

    // ==================== CHAPTER 2 (12 turns) ====================
    {
      id: "mb1-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Every single biosafety cabinet rule clicks logically once you see that invisible air curtain and cleanroom shower. Now let us move specimens outside our hospital doors. Transport Canada Transportation of Dangerous Goods regulations, or T D G, used to tie my brain in knots with all those U N codes.",
    },
    {
      id: "mb1-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Picture a Hazmat Armored Truck versus a Standard Courier. Under Transport Canada T D G Part two and the Canadian packaging standard C G S B forty three point one two five, regulated infectious shipments fall into two main dangerous goods tiers: Category A and Category B. Category A is the Hazmat Armored Truck, reserved for infectious substances shipped in a form capable of causing permanent disability or life-threatening fatal disease in otherwise healthy humans or animals upon exposure.",
    },
    {
      id: "mb1-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Give me the exact U N numbers for Category A so I never confuse human and animal shipments on the exam.",
    },
    {
      id: "mb1-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Category A affecting humans is U N twenty eight fourteen. Category A affecting animals only, like foot and mouth disease virus, is U N twenty nine hundred. Now underline this classic CAMLPR exam trap in bright neon: pure propagated cultures of high-consequence pathogens such as Mycobacterium tuberculosis, Brucella species, Francisella tularensis, Bacillus anthracis, or Ebola MUST ship as Category A, U N twenty eight fourteen! Shipping Category A requires certified Type P six twenty triple packaging, a Class six point two infectious substance diamond label, a formal Shipper's Declaration shipping document, a T D G-certified shipper, and a twenty-four-hour emergency phone number such as CANUTEC.",
    },
    {
      id: "mb1-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Got it! U N twenty eight fourteen is the human Hazmat Armored Truck. So what travels in the Standard Courier, Category B?",
    },
    {
      id: "mb1-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Category B is U N thirty three seventy three, Biological substance Category B, covering almost all routine primary diagnostic patient specimens like sputum, urine, blood, stool, and swabs. It uses Type P six fifty triple packaging: leak-proof primary tube, leak-proof secondary container with enough absorbent for the entire liquid volume, and a rigid outer box marked with the U N thirty three seventy three diamond, without needing a full Shipper's Declaration. Low-risk wellness blood ships as an Exempt human specimen, still triple-packaged.",
    },
    {
      id: "mb1-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Now suppose a broth culture tube tips over and shatters right inside our lab before anything ever gets packed! Walk me through a biohazard spill INSIDE a biosafety cabinet versus OUTSIDE on the open floor.",
    },
    {
      id: "mb1-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "This side-by-side contrast is pure CAMLPR gold, so picture both scenes clearly! First, suppose a liquid culture shatters INSIDE your running Class two Type A2 biosafety cabinet. Rule number one: keep the cabinet blower ON! Technologists under stress often want to shut the switch off, which instantly collapses negative-pressure containment and lets infectious aerosols drift out toward your face. While the blower stays running, gently lay absorbent paper towels over the puddle, then slowly pour freshly diluted one to ten household bleach, which equals zero point five percent sodium hypochlorite, over the towels.",
    },
    {
      id: "mb1-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Why pour gently instead of spraying from a bottle, and how long do we let that bleach work?",
    },
    {
      id: "mb1-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Never spray disinfectant directly onto a liquid spill because the pressurized mist launches live droplets straight into the air! Allow ten to thirty minutes of contact time for zero point five percent bleach to neutralize bacteria, viruses, and spores. Pick up broken glass strictly with forceps into a puncture-resistant sharps container, never with gloved fingers. Bag contaminated towels for autoclaving, check the drain catch pan underneath if liquid ran through the grilles, and here is the finishing step exams love: wipe the stainless steel deck afterward with seventy percent ethanol or sterile water so residual chlorine does not pit and corrode the metal!",
    },
    {
      id: "mb1-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Blower ON, fresh bleach ten to thirty minutes, forceps for glass, and ethanol rinse to protect the steel! Now what if that same broth shatters OUTSIDE the biosafety cabinet on the open lab floor?",
    },
    {
      id: "mb1-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Do NOT rush in! Warn nearby staff, evacuate the room, post a warning sign, and wait about thirty minutes for infectious aerosols to settle. Then don full personal protective equipment, cover the spill with absorbent pads, gently pour fresh zero point five percent bleach working outside-in for ten to thirty minutes, collect glass with forceps or a brush and dustpan, autoclave waste, wash hands, and file an incident report. Also remember I P A C Canada hand hygiene: for visibly soiled hands OR Clostridioides difficile spores, scrub with soap and water because alcohol rub does NOT kill spores!",
    },

    // ==================== CHAPTER 3 (12 turns) ====================
    {
      id: "mb1-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "That thirty-minute aerosol settling rule and the Clostridioides difficile soap-and-water rule are locked tight. Now let us dive into sterilization, disinfection, C L S I M twenty two media quality control, and lab equipment assurance. How should I anchor steam autoclave rules?",
    },
    {
      id: "mb1-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Use the Pressure-Cooker Spore Test analogy. Just like a kitchen pressure cooker traps steam to reach far higher temperatures than an open boiling pot, a laboratory steam autoclave runs at one hundred twenty one degrees Celsius under fifteen pounds per square inch, or one hundred three kilopascals, for fifteen minutes on clean media or instruments, and thirty to sixty minutes for dense biohazard waste bags so pressurized steam penetrates to the very center. Moist heat sterilizes reliably by denaturing and coagulating microbial proteins.",
    },
    {
      id: "mb1-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Okay, if the diagonal stripes on the external autoclave tape turn dark black after a run, does that confirm the waste load is completely sterile?",
    },
    {
      id: "mb1-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Never! Autoclave tape is only a chemical indicator proving external heat exposure, NOT steam penetration or sterility. True sterility requires a biological indicator containing Geobacillus stearothermophilus endospores, updated from the legacy name Bacillus stearothermophilus. Incubate at fifty five to sixty degrees Celsius; no growth passes. If it turns yellow and grows, quarantine the load immediately, tag the autoclave out of service, re-autoclave items in a validated unit, and file a non-conforming event report. Also know the Bowie-Dick test verifies air removal in pre-vacuum autoclaves.",
    },
    {
      id: "mb1-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "What about dry heat ovens and heat-sensitive media ingredients that would get ruined in a steam autoclave?",
    },
    {
      id: "mb1-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Dry heat ovens sterilize glassware, oils, and powders by cellular oxidation at one hundred sixty to one hundred seventy degrees Celsius for two hours, verified biologically with Bacillus atrophaeus spores. Now lock in a verified recall from the Micro one hundred bank, question twenty four: how should heat-labile carbohydrate fermentation medium, urea broth, or antibiotic supplements be sterilized? Membrane filtration through a sterile zero point two two micrometer filter! Autoclaving delicate sugars hydrolyzes and caramelizes them, destroying your biochemical identification reactions.",
    },
    {
      id: "mb1-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Zero point two two micrometer membrane filtration for heat-labile sugars, urea, and antibiotics! Now give me a fast side-by-side on our three everyday bench disinfectants.",
    },
    {
      id: "mb1-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Freshly diluted one to ten household bleach gives roughly zero point five percent sodium hypochlorite, or five thousand parts per million available chlorine. It is our sporicidal champion for blood spills and Clostridioides difficile, though heavy organic debris weakens it and working dilutions lose strength fast so prepare them fresh per S O P. Seventy percent ethanol or isopropanol beats one hundred percent alcohol because that thirty percent water is required to penetrate and denature microbial proteins, yet alcohol is NOT sporicidal. Quaternary ammonium compounds are gentle low-level surface cleaners, but they fail against Mycobacterium and spores, and Pseudomonas can even survive inside contaminated bottles.",
    },
    {
      id: "mb1-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Now clear up C L S I M twenty two commercial culture media quality control! When new boxes of commercial agar arrive, which plates need A T C C control organisms?",
    },
    {
      id: "mb1-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Picture a restaurant inspecting deliveries. Under C L S I M twenty two, reliable commercial media like Sheep Blood Agar, MacConkey, and P E A are EXEMPT from routine user performance testing once you keep the vendor quality certificate and visually inspect every lot for cracks, hemolysis, dehydration, lot numbers, and expiry. However, NON-exempt fastidious commercial media, specifically Chocolate agar, Modified Thayer-Martin, and Campylobacter agar, plus ALL in-house media, MUST pass user A T C C control testing before patient use!",
    },
    {
      id: "mb1-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Exempt commercial staples versus non-exempt fastidious plates plus all in-house media! Wrap up External Quality Assessment proficiency testing, daily equipment logs, and Gram stain Q C for me.",
    },
    {
      id: "mb1-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Under CAMLPR Q A one, run External Quality Assessment proficiency swabs identically to routine patient samples using the same workflow and staff rotation. Never give extra repeats, never refer them out, and never compare answers with peer labs, though a second qualified technologist verifies transcription. Log daily incubator, fridge, freezer, and carbon dioxide readings. Include Gram stain controls with Staphylococcus aureus and Escherichia coli. Recall Micro one hundred question six: if a sputum smear shows blue polymorphs and blue bacilli, human neutrophils must stain pink, so it was under-decolorized and must be repeated!",
    },

    // ==================== CHAPTER 4 (16 turns, including 5-question oral rapid-fire quiz) ====================
    {
      id: "mb1-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Blue neutrophils equal under-decolorized smear, repeat immediately! That connects right back to my microscope days. Let us close strong with the Canadian communication and regulatory layer: critical alerts, public health reporting, and professional ethics.",
    },
    {
      id: "mb1-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Picture a Smoke Detector Alarm. Critical microbiology values include any positive blood culture, cerebrospinal fluid, or sterile body fluid Gram stain, a positive acid-fast bacilli sputum smear, a positive Plasmodium malaria smear, or any suspected Risk Group three agent. Under CAMLPR R C three, never release a critical value silently into the computer. Phone the ordering clinician immediately, perform mandatory verbal read-back, and log the recipient's full name, exact result, date, and time in the Laboratory Information System.",
    },
    {
      id: "mb1-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And which pathogens trigger mandatory Canadian public health notification or referral to a Provincial Public Health Reference Lab?",
    },
    {
      id: "mb1-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Provincial Public Health Acts and PHAC require reporting invasive Neisseria meningitidis, Mycobacterium tuberculosis, Salmonella Typhi, Shigella, E coli O one fifty seven H seven, Neisseria gonorrhoeae, Corynebacterium diphtheriae, malaria, and Risk Group three agents. Also remember Micro one hundred question four: refer imipenem or carbapenem-resistant Enterobacterales, suspected carbapenemase producers or C P E, to your Provincial Public Health Lab such as Public Health Ontario, B C C D C, L S P Q, or Alberta ProvLab. Under privacy laws like PHIPA, results are strictly need-to-know, and errors demand a transparent amended report with clinician notification, never deleting history.",
    },
    {
      id: "mb1-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "I genuinely feel like fifteen years of rust just vanished! Fire off a lively five-question oral rapid-fire quiz right now to test my reflexes before I dive into the decision trees and practice bank.",
    },
    {
      id: "mb1-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Let us roll! Question one: In a Class two Type A2 biosafety cabinet, what percentage of air recirculates versus exhausts, and why can you never light a Bunsen burner inside it?",
    },
    {
      id: "mb1-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Seventy percent recirculates through the supply HEPA filter and thirty percent exhausts through the exhaust HEPA filter! No Bunsen burners because heat wrecks the laminar air curtain, risks melting HEPA filter adhesive, and recirculating gas can explode! Hit me with question two!",
    },
    {
      id: "mb1-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Spot on! Question two: You are shipping a routine diagnostic sputum sample and a separate pure culture slant of Mycobacterium tuberculosis to the provincial reference lab. Give me the exact T D G category and U N number for each!",
    },
    {
      id: "mb1-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Routine patient sputum is Category B, U N thirty three seventy three, in Type P six fifty triple packaging with enough absorbent for the entire liquid volume. The pure culture of Mycobacterium tuberculosis is Category A, U N twenty eight fourteen, requiring certified Type P six twenty packaging, a Class six point two diamond, a Shipper's Declaration, and a twenty-four-hour emergency phone number! Question three!",
    },
    {
      id: "mb1-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question three: What is the modern name of the steam autoclave biological indicator organism, and how must you sterilize a heat-labile carbohydrate fermentation broth?",
    },
    {
      id: "mb1-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Geobacillus stearothermophilus, formerly Bacillus stearothermophilus, proves steam autoclave sterility at one hundred twenty one degrees Celsius and fifteen pounds per square inch. And heat-labile carbohydrate broth must be sterilized by zero point two two micrometer membrane filtration so the sugars do not break down! Bring on question four!",
    },
    {
      id: "mb1-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Question four: On the open bench, a forty-eight-hour blood culture subculture shows slow-growing tiny faint Gram-negative coccobacilli looking like fine sand. What is your immediate first move?",
    },
    {
      id: "mb1-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Suspected Brucella or Francisella tularensis! Stop open-bench work instantly, tape the plates shut, transfer everything into a certified Class two biosafety cabinet, do NOT sniff the plate or run open catalase or open MALDI-TOF, and notify my supervisor and public health! Last question!",
    },
    {
      id: "mb1-t61",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Final question, number five: A broth tube shatters INSIDE your running Class two Type A2 biosafety cabinet. Do you switch the blower off or keep it on, what disinfectant do you use, and what is your final wipe on the stainless steel?",
    },
    {
      id: "mb1-t62",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Keep the blower ON! Lay paper towels gently over the spill, slowly pour freshly diluted one to ten household bleach at zero point five percent sodium hypochlorite for ten to thirty minutes without spraying, use forceps for glass, and wipe the stainless steel afterward with seventy percent ethanol so bleach does not corrode it!",
    },
    {
      id: "mb1-t63",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Five for five, Sam! You crushed Clinical Microbiology Module One. Head straight into the two interactive decision trees below, review the eight-point cheat sheet, and challenge yourself on all fifteen Canadian CAMLPR exam questions. We will see you in Module Two for specimen management and Gram stain mastery!",
    },
  ],
  analogies: [
    {
      id: "mb1-a1",
      title: "Class II Type A2 Biosafety Cabinet Airflow & Bench Discipline",
      metaphorTitle: "The Invisible Air Curtain & Cleanroom Shower",
      everydayParallel:
        "Imagine walking into a bustling airport kitchen doorway with a downward air-curtain blower that keeps flies outside, combined with a gentle overhead shower of ultra-pure filtered air washing straight down over the prep table. If you light a camp stove underneath or pile towels across the floor drains, the invisible air curtain collapses immediately.",
      labReality:
        "A Class II Type A2 BSC protects Personnel (inward air curtain at ~100 LFM / 0.5 m/s through the front grille), Product (HEPA-filtered sterile laminar downflow bathing open plates), and Environment (exhaust HEPA filter). HEPA filters trap ≥99.97% of 0.3 µm particles (MPPS). Type A2 recirculates ~70% of HEPA-filtered air and exhausts ~30%, so volatile toxic chemicals and Bunsen burners are strictly prohibited. Use Class II Type B2 (100% hard-ducted total exhaust) when volatile toxic chemicals or radionuclides are required.",
      svgType: "bsc-airflow",
      keyTakeaways: [
        "Class II Type A2 = 70% recirculated + 30% exhausted (HEPA 99.97% @ 0.3 µm) → Protects Personnel, Product & Environment.",
        "Class I protects Personnel & Environment ONLY (no product protection); Class II Type B2 = 100% total exhaust for volatile toxic chemicals.",
        "NEVER use open-flame Bunsen burners inside a BSC (disrupts laminar flow, damages HEPA glue, explosion risk from recirculated gas).",
        "Keep front & rear intake grilles completely clear; purge blower 5–15 min pre/post-use; open sealed centrifuge safety cups inside the BSC.",
        "Annual field certification (NSF/ANSI 49 & CSA Z316.3) and daily sash-height + Magnehelic pressure gauge checks are mandatory.",
      ],
      canadaUpdate2026: {
        title: "PHAC Canadian Biosafety Standard (3rd Ed., 2022–2026) & CSA Z316.3",
        legacyNote:
          "Older teaching labs routinely flamed nichrome loops with Bunsen burners inside cabinets and relied solely on UV lamps for surface disinfection.",
        modernRule:
          "PHAC CBS 3rd Ed. prohibits open flames inside BSCs (use disposable sterile loops or electric microincinerators), requires chemical surface disinfection (UV is only an adjunct, never primary decontamination), and mandates annual certification plus after relocation or HEPA replacement.",
      },
      sourceCitation:
        "PHAC Canadian Biosafety Standard (3rd Ed., 2022–2026); NSF/ANSI 49; CSA Z316.3; CAMLPR DACUM SF-4, ER-1, ER-2.",
    },
    {
      id: "mb1-a2",
      title: "PHAC Risk Groups 1–4, Containment Levels 1–3 & TDG Specimen Shipping",
      metaphorTitle: "Airport Security Clearance Tiers & Hazmat Armored Truck vs. Standard Courier",
      everydayParallel:
        "Airport security matches the barrier to the threat: public lobby (RG1), standard screening (RG2), restricted tarmac vault (RG3), and classified airlock bunker (RG4). Similarly, mailing a routine diagnostic swab uses a reinforced leak-proof courier box (Category B), whereas transporting a live concentrated biothreat culture requires a certified hazmat armored truck with manifests and a 24-hour hotline (Category A).",
      labReality:
        "Under Canada's Human Pathogens and Toxins Act (HPTA) and PHAC CBS 3rd Ed., Risk Group reflects pathogen hazard while Containment Level reflects the facility/operational barriers required for the specific procedure (e.g., HIV is RG3, yet routine diagnostic bloodwork occurs at CL2 with Routine Practices, whereas viral propagation requires CL3). Under Transport Canada TDG Regulations (CAN/CGSB-43.125), routine patient specimens ship as Category B (UN 3373, P650 triple packaging), whereas cultures of RG3 pathogens (M. tuberculosis, Brucella, Francisella, B. anthracis) ship as Category A (UN 2814 for humans; UN 2900 for animals only) in certified Type P620 packaging with a Shipper's Declaration and 24-hour emergency contact (CANUTEC).",
      svgType: "biosafety-levels",
      keyTakeaways: [
        "RG1 (E. coli K-12, B. subtilis) → CL1; RG2 (S. aureus, Salmonella, N. meningitidis*) → CL2 (*use BSC for CSF/isolates!).",
        "RG3 sentinel threats: M. tuberculosis, Brucella spp., Francisella tularensis, Bacillus anthracis, Y. pestis, dimorphic fungal molds → CL3 for propagation; hospital CL2 performs rule-out only inside a BSC.",
        "Risk Group ≠ automatic Containment Level: routine diagnostic HIV blood testing runs at CL2 (no propagation); culturing HIV requires CL3.",
        "TDG Category A (UN 2814 human / UN 2900 animal): Type P620 certified triple packaging + Class 6.2 label + Shipper's Declaration + 24-hr emergency phone (CANUTEC).",
        "TDG Category B (UN 3373): Type P650 triple packaging (leak-proof primary + leak-proof secondary with full-volume absorbent + rigid outer with UN 3373 diamond); no full Shipper's Declaration.",
      ],
      canadaUpdate2026: {
        title: "PHAC CBS 3rd Ed. (2022–2026) & Transport Canada TDG CGSB-43.125",
        legacyNote:
          "Legacy US-centric study guides reference CDC/NIH 'BSL-1 to BSL-4' terminology and older UN 2814 rules without distinguishing Canadian PHAC Risk Group vs. Containment Level (CL1–CL4) and HPTA Security-Sensitive Biological Agents (SSBAs).",
        modernRule:
          "CAMLPR tests Canadian PHAC terminology (Containment Levels CL1–CL4 under HPTA/HPTR) and Transport Canada TDG Part 2 (UN 2814/2900 Category A P620 vs. UN 3373 Category B P650 + Exempt human specimens).",
      },
      sourceCitation:
        "PHAC Canadian Biosafety Standard (3rd Ed.) & ePATHogen; Transport Canada TDG Regulations Part 2 & CAN/CGSB-43.125; CAMLPR DACUM SF-1, SF-3, SF-6.",
    },
    {
      id: "mb1-a3",
      title: "Sterilization, Disinfection, CLSI M22 Media QC & Canadian Critical/Notifiable Reporting",
      metaphorTitle: "Pressure-Cooker Spore Test, Kitchen Prep Inspection & Smoke Detector Alarm",
      everydayParallel:
        "A pressure cooker only proves food is fully cooked by testing the center—not just checking if the outside pot feels hot (autoclave tape). A restaurant trusts inspected staple ingredients (exempt media) but taste-tests delicate sauces before serving (non-exempt media). And when the smoke detector blares (critical Gram stain or notifiable bug), you call the fire department directly with read-back—never leave a sticky note on the counter.",
      labReality:
        "Moist heat autoclaving (121°C, 15 psi / 103 kPa, 15 min) kills all microbes and spores via protein denaturation, verified biologically using Geobacillus stearothermophilus endospores. Heat-labile carbohydrate media, urea, and antibiotics require 0.22 µm membrane filtration. Fresh 1:10 household bleach (~0.5% NaOCl) is sporicidal (essential for C. difficile and spills), whereas 70% ethanol is NOT sporicidal. Under CLSI M22-A3, reliable commercial media (SBA, MAC, PEA) are exempt from user ATCC testing with vendor certificates, whereas Chocolate, Modified Thayer-Martin, Campylobacter, and all in-house media MUST pass user ATCC QC. Critical alerts (blood/CSF/sterile fluid Gram stains, AFB, malaria) require immediate phone notification + read-back + LIS log; notifiable diseases and carbapenemase-producing Enterobacterales (CPE) require Provincial Public Health Lab reporting/referral.",
      svgType: "biosafety-levels",
      keyTakeaways: [
        "Steam autoclave (121°C, 15 psi, 15 min) = Geobacillus stearothermophilus biological indicator; Dry heat (160–170°C, 2 hr) = Bacillus atrophaeus; Heat-labile sugars/urea = 0.22 µm filtration.",
        "Autoclave tape indicates heat exposure ONLY (never sterility); Bowie-Dick verifies air removal in pre-vacuum autoclaves.",
        "CLSI M22-A3 Exempt commercial media: SBA, MAC, PEA (inspect + hold vendor QC cert). Non-exempt (user ATCC QC required): Chocolate, Modified Thayer-Martin, Campylobacter & all in-house media.",
        "EQA / Proficiency Testing must run inside routine patient workflow—never refer out or share answers with peer labs (QA-1).",
        "Critical values (positive blood/CSF Gram stain, AFB, malaria) require immediate verbal phone call + mandatory read-back + LIS documentation; refer CPE (imipenem-resistant Enterobacterales) to Provincial Public Health Lab.",
      ],
      canadaUpdate2026: {
        title: "2026 Canadian Nomenclature, C. difficile Sporicidal IPC & CPE Surveillance",
        legacyNote:
          "Older textbooks cite 'Bacillus stearothermophilus' for autoclave strips, 'Clostridium difficile' without emphasizing alcohol-rub failure, and 'Enterobacteriaceae' without mandatory Canadian CPE referral.",
        modernRule:
          "Use updated nomenclature: Geobacillus stearothermophilus (autoclave BI), Clostridioides difficile (requires soap-and-water handwashing + fresh 0.5% NaOCl sporicidal bench disinfection—NEVER alcohol alone), and Enterobacterales (refer carbapenem/imipenem-resistant isolates to Provincial Public Health Labs for CPE confirmation).",
      },
      sourceCitation:
        "CLSI M22-A3; IPAC Canada Guidelines; PHAC Nationally Notifiable Diseases; Michener MI905 M1U1; Micro 100 Verified Recalls (Q4, Q6, Q24); CAMLPR DACUM SF-2, SF-7, QA-1, QA-6, QA-9, RC-3, RC-7.",
    },
  ],
  decisionTrees: [
    {
      id: "mb1-tree-1",
      title: "Suspected Risk Group 3 Pathogen on Open Bench Containment Tree",
      subtitle:
        "Step-by-step Canadian sentinel-lab workflow for unexpected Brucella, Francisella tularensis, Bacillus anthracis, or M. tuberculosis exposure threats.",
      dacumCodes: ["SF-1", "SF-4", "SF-8", "SF-10", "RC-3", "RC-6", "RC-7"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "At the open bench, you inspect a 48-hour positive blood culture subculture. Slow-growing, tiny translucent colonies appear on chocolate and blood agar (no growth on MacConkey). Your Gram stain reveals tiny, faintly staining Gram-negative coccobacilli resembling 'fine sand' (classic sentinel trigger for Brucella spp. or Francisella tularensis). What is your IMMEDIATE first action?",
          analogyHint:
            "Think Airport Security Clearance: when an unscreened threat shows up in the open lobby, lock the perimeter first—never sniff or bubble hydrogen peroxide over it!",
          options: [
            {
              label:
                "STOP all open-bench manipulation immediately — close and tape plates shut, and move all plates/broths into a certified Class II BSC.",
              nextId: "contain-bsc",
              isBestPractice: true,
              feedback:
                "Spot on! Brucella and Francisella have ultra-low aerosol infectious doses (10–50 organisms). Immediate containment stops a lab-wide exposure event.",
            },
            {
              label:
                "Run a quick open-bench slide catalase and gently sniff the plate to screen out Pseudomonas or Haemophilus before moving to the BSC.",
              nextId: "hazard-recovery",
              isBestPractice: false,
              feedback:
                "High-risk aerosol trap! Open-bench catalase bubbling and sniffing plates are the #1 historical causes of laboratory-acquired brucellosis and tularemia.",
            },
          ],
        },
        "hazard-recovery": {
          id: "hazard-recovery",
          prompt:
            "EXPOSURE RED FLAG: Catalase oxygen bubbles and sniffing culture plates launch infectious aerosols directly into your breathing zone. You halt before dropping peroxide. What is your immediate recovery action?",
          analogyHint:
            "Never substitute one aerosol-generating open-bench tool for another—get everything behind the Class II invisible air curtain first.",
          options: [
            {
              label:
                "Abort all open-bench tests, tape plates shut, move everything into the certified Class II BSC, and notify your supervisor to start an exposure assessment.",
              nextId: "contain-bsc",
              isBestPractice: true,
              feedback:
                "Correct recovery! Securing plates inside the BSC immediately protects the entire bench while Occupational Health evaluates exposure risk.",
            },
            {
              label:
                "Skip biochemicals and spot a colony directly onto a MALDI-TOF target plate on the open bench for fast identification.",
              nextId: "maldi-caution",
              isBestPractice: false,
              feedback:
                "Double hazard! Unextracted open MALDI-TOF spotting creates aerosols AND standard clinical IVD databases routinely misidentify Brucella or Francisella.",
            },
          ],
        },
        "maldi-caution": {
          id: "maldi-caution",
          prompt:
            "DOUBLE TRAP: Direct open-bench MALDI-TOF spotting aerosolizes RG3 pathogens without killing them, AND clinical MALDI databases frequently misidentify Brucella spp. (e.g., as Ochrobactrum) or fail on Francisella. How do you safely course-correct?",
          analogyHint:
            "Rule out inside the Class II BSC only—never feed suspected RG3 isolates to open MALDI-TOF or automated panels (VITEK/Phoenix).",
          options: [
            {
              label:
                "Seal the plates with tape, place all material inside the certified Class II BSC, and prohibit open MALDI-TOF or automated ID panel setup.",
              nextId: "contain-bsc",
              isBestPractice: true,
              feedback:
                "Safe! Keeping suspected RG3 isolates strictly inside the BSC prevents laboratory-acquired infection and misidentification.",
            },
          ],
        },
        "contain-bsc": {
          id: "contain-bsc",
          prompt:
            "All suspicious cultures are safely sealed inside your certified Class II Type A2 BSC. Now identify which Canadian sentinel pattern matches your case to execute the exact containment and reporting pathway:",
          analogyHint:
            "Match the morphology to the PHAC sentinel playbook: tiny Gram-negative 'fine sand' vs. large non-hemolytic Gram-positive rods vs. acid-fast bacilli.",
          options: [
            {
              label:
                "Tiny faint Gram-negative coccobacilli ('fine sand'), slow-growing, MAC-negative → Suspected Brucella or Francisella tularensis.",
              nextId: "sentinel-gncc",
              isBestPractice: true,
              feedback:
                "Classic RG3 Gram-negative coccobacilli trigger — proceed to minimal BSC sentinel rule-out and TDG Category A referral.",
            },
            {
              label:
                "Large, boxcar-shaped, non-hemolytic, non-motile, 'Medusa head' Gram-positive rods from blood/wound → Suspected Bacillus anthracis.",
              nextId: "sentinel-gpr",
              isBestPractice: true,
              feedback:
                "Critical SSBA/RG3 trigger — keep sealed inside BSC and trigger immediate anthrax sentinel referral protocol.",
            },
            {
              label:
                "Beaded acid-fast bacilli (AFB) on sputum smear or positive MGIT broth → Suspected Mycobacterium tuberculosis complex (MTBC).",
              nextId: "sentinel-afb",
              isBestPractice: true,
              feedback:
                "STAT Canadian airborne & critical-value trigger — initiate immediate clinician + IPAC airborne alert and CL3 referral.",
            },
          ],
        },
        "sentinel-gncc": {
          id: "sentinel-gncc",
          prompt:
            "Inside the BSC, minimal sentinel rule-out fails to exclude Brucella or Francisella tularensis. You must now halt workup and ship the live culture slant to the Provincial Public Health Reference Lab. Which shipping and reporting action is mandatory under Canadian law?",
          analogyHint:
            "Hazmat Armored Truck vs. Standard Courier: routine patient specimens ride Category B, but pure live RG3 CULTURES demand the armored truck!",
          options: [
            {
              label:
                "Notify supervisor, microbiologist & clinician (critical alert with read-back), log staff exposure, notify Public Health, and ship as TDG Category A (UN 2814, Type P620 triple packaging + Shipper's Declaration + 24-hr emergency phone).",
              nextId: "terminal-cat-a",
              isBestPractice: true,
              feedback:
                "Textbook Canadian regulatory compliance across PHAC CBS, Transport Canada TDG, and CAMLPR SF-3/SF-10/RC-7!",
            },
            {
              label:
                "Package the live culture slant in a standard Category B (UN 3373) P650 diagnostic courier box since it originated from a hospital patient.",
              nextId: "tdg-correction",
              isBestPractice: false,
              feedback:
                "TDG violation! Propagated cultures of Brucella, Francisella, B. anthracis, and MTBC are Category A (UN 2814), NEVER Category B (UN 3373).",
            },
          ],
        },
        "tdg-correction": {
          id: "tdg-correction",
          prompt:
            "TDG REGULATORY TRAP: Routine primary patient specimens often travel as Category B (UN 3373), BUT pure propagated cultures of RG3 pathogens (Brucella, Francisella, B. anthracis, MTBC) MUST ship as Category A (UN 2814) via TDG-certified personnel. Upgrade your shipment now:",
          analogyHint:
            "UN 2814 = Infectious substance affecting humans (Category A) + P620 certified triple packaging + Class 6.2 diamond + Shipper's Declaration.",
          options: [
            {
              label:
                "Re-package as TDG Category A (UN 2814) in certified Type P620 triple packaging with Class 6.2 label, Shipper's Declaration, and 24-hour emergency contact (CANUTEC).",
              nextId: "terminal-cat-a",
              isBestPractice: true,
              feedback:
                "Compliant! Now complete critical reporting, exposure logging, and BSC surface decontamination.",
            },
          ],
        },
        "sentinel-gpr": {
          id: "sentinel-gpr",
          prompt: "Sentinel containment outcome reached for suspected Bacillus anthracis.",
          isTerminal: true,
          outcomeTitle: "Sentinel Containment Complete: Suspected Bacillus anthracis Referred",
          outcomeAction:
            "Keep all plates taped and inside the Class II BSC—do NOT run open motility, subcultures, or direct MALDI-TOF. After minimal BSC rule-out (large Gram-positive rods, catalase+, non-hemolytic, non-motile), halt workup immediately. Phone the microbiologist and clinician (STAT critical alert with read-back), alert Public Health, ship the live isolate via TDG-certified staff as Category A (UN 2814, Type P620), document any open-bench exposure (SF-10), and decontaminate the BSC with sporicidal 0.5%–1% sodium hypochlorite followed by 70% ethanol.",
          canadaRule:
            "PHAC CBS 3rd Ed. & HPTA: Bacillus anthracis is a Risk Group 3 Security-Sensitive Biological Agent (SSBA). Hospital CL2 sentinel labs perform rule-out only inside a BSC and refer immediately to CL3 Provincial Public Health Labs / NML.",
        },
        "sentinel-afb": {
          id: "sentinel-afb",
          prompt: "Airborne critical-value and CL3 referral outcome reached for suspected MTBC.",
          isTerminal: true,
          outcomeTitle: "Airborne Critical Alert & CL3 Referral: Suspected M. tuberculosis (MTBC)",
          outcomeAction:
            "Perform all respiratory specimen digestion, smear prep, and sealed-cup centrifugation strictly inside a certified Class II BSC. Immediately phone the ordering clinician and Infection Prevention & Control (IPAC) to trigger airborne isolation (negative-pressure room + N95 respirator), verify verbal read-back and log full details in the LIS (RC-3), report to Public Health (RC-7), and refer isolates to a certified CL3 mycobacteriology facility (shipping propagated MTBC cultures as TDG Category A, UN 2814).",
          canadaRule:
            "PHAC CBS 3rd Ed. & CAMLPR RC-3/RC-7: A positive AFB smear is a STAT Canadian critical value and mandatory notifiable disease. Propagating MTBC requires full Containment Level 3 (CL3) negative-pressure engineering controls.",
        },
        "terminal-cat-a": {
          id: "terminal-cat-a",
          prompt: "RG3 containment, exposure logging, and Category A shipping outcome reached.",
          isTerminal: true,
          outcomeTitle: "RG3 Exposure Logged, Critical Alert Communicated & Category A (UN 2814) Shipped",
          outcomeAction:
            "Keep the isolate sealed inside the Class II BSC until transfer. Complete an incident/exposure report (SF-10) listing all technologists who worked within the open-bench zone prior to containment so Occupational Health can assess post-exposure prophylaxis and baseline serology. Communicate the preliminary finding to the microbiologist and MRP with mandatory read-back (RC-3), notify Public Health (RC-7), ship via TDG-certified personnel as Category A (UN 2814, P620 + Shipper's Declaration + CANUTEC), and disinfect the BSC deck with fresh 0.5% NaOCl (10–30 min) followed by a 70% ethanol wipe.",
          canadaRule:
            "PHAC CBS 3rd Ed. + Transport Canada TDG (CAN/CGSB-43.125): Pure cultures of Brucella spp. and Francisella tularensis require TDG Category A (UN 2814) shipping and immediate Canadian public health & occupational exposure follow-up.",
        },
      },
    },
    {
      id: "mb1-tree-2",
      title: "Biohazard Spill Inside vs. Outside the BSC & Autoclave QC Failure Tree",
      subtitle:
        "Emergency containment decision workflow for infectious spills and sterilization biological indicator failures.",
      dacumCodes: ["SF-4", "SF-7", "SF-8", "SF-9", "SF-10", "QA-2", "QA-4", "RC-6"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "Two urgent safety and QA events occur during your shift. Choose which scenario to resolve first:",
          analogyHint:
            "Every Canadian lab emergency follows a strict containment-first sequence—never guess under pressure.",
          options: [
            {
              label:
                "Biohazard Spill Emergency: A rack of liquid broth culture tubes tips over and shatters.",
              nextId: "spill-zone",
              isBestPractice: true,
              feedback:
                "First triage step for any biohazard spill is location: inside vs. outside containment changes your immediate engineering control!",
            },
            {
              label:
                "Autoclave QC Failure: Your weekly Geobacillus stearothermophilus spore ampoule turns yellow (positive growth) even though the autoclave tape stripes turned dark black.",
              nextId: "autoclave-qc",
              isBestPractice: true,
              feedback:
                "Critical sterilization breach! Remember the Pressure-Cooker Spore Test analogy before deciding what to do with the load.",
            },
          ],
        },
        "spill-zone": {
          id: "spill-zone",
          prompt: "Where did the infectious liquid broth spill occur?",
          analogyHint:
            "An active Class II BSC gives you an invisible air curtain; an open room has NO directional containment.",
          options: [
            {
              label: "INSIDE your running Class II Type A2 Biosafety Cabinet.",
              nextId: "bsc-blower",
              isBestPractice: true,
              feedback:
                "Inside the BSC means containment is ALREADY working for you—protect that airflow!",
            },
            {
              label: "OUTSIDE the BSC — on the open laboratory floor/bench with broken glass.",
              nextId: "outside-evac",
              isBestPractice: true,
              feedback:
                "Open-room spill = active airborne aerosol cloud! Never rush straight in.",
            },
          ],
        },
        "bsc-blower": {
          id: "bsc-blower",
          prompt:
            "The broth tube shatters INSIDE your running Class II Type A2 BSC. What do you do with the cabinet blower and how do you disinfect the spill?",
          analogyHint:
            "Keep the Invisible Air Curtain running so aerosols pull into the HEPA filter instead of escaping into your face—and never spray liquid directly!",
          options: [
            {
              label:
                "Leave the BSC blower ON! Gently lay paper towels over the puddle, slowly pour fresh 1:10 household bleach (0.5% NaOCl) for 10–30 min, pick up glass with forceps, discard waste, and wipe stainless steel with 70% ethanol.",
              nextId: "terminal-inside-bsc",
              isBestPractice: true,
              feedback:
                "Exact Canadian biosafety sequence! Leaving the blower ON traps aerosols while fresh 0.5% bleach sterilizes spores and ethanol prevents steel corrosion.",
            },
            {
              label:
                "Switch the BSC blower OFF immediately so air doesn't blow across the puddle, then spray 70% ethanol directly onto the spill.",
              nextId: "bsc-blower",
              isBestPractice: false,
              feedback:
                "Danger! Switching the blower OFF collapses negative-pressure containment, spraying creates airborne droplets, and 70% ethanol evaporates too fast and is NOT sporicidal. Try the safe protocol!",
            },
          ],
        },
        "outside-evac": {
          id: "outside-evac",
          prompt:
            "A dense bacterial broth culture shatters on the open lab floor OUTSIDE the BSC. What is your IMMEDIATE first phase before touching the spill?",
          analogyHint:
            "Imagine a broken bottle of fine flour in a kitchen: wait for the invisible airborne cloud to settle before stepping back in with protective gear.",
          options: [
            {
              label:
                "Warn nearby coworkers, evacuate the immediate area, close the door/post a biohazard warning sign, and wait ~30 minutes for aerosols to settle.",
              nextId: "outside-clean",
              isBestPractice: true,
              feedback:
                "Textbook PHAC response! Waiting ~30 minutes lets airborne infectious droplets settle before cleanup begins.",
            },
            {
              label:
                "Hold your breath, grab paper towels and a spray bottle of bleach, and wipe it up immediately before it spreads.",
              nextId: "outside-evac",
              isBestPractice: false,
              feedback:
                "Unsafe! Stepping into an active aerosol cloud without settling time or full PPE is a major route of laboratory-acquired infection. Choose the safe sequence!",
            },
          ],
        },
        "outside-clean": {
          id: "outside-clean",
          prompt:
            "Thirty minutes have elapsed and aerosols have settled. You don full PPE (gown, gloves, eye/face protection) and bring the biohazard spill kit. How do you disinfect and remove the broken glass?",
          analogyHint:
            "Shrink the puddle from the OUTSIDE IN, and treat every shard of glass as a loaded syringe—use mechanical tools only!",
          options: [
            {
              label:
                "Cover spill with absorbent pads, gently pour fresh 0.5% NaOCl (1:10 bleach) working OUTSIDE-IN for 10–30 min contact, collect glass ONLY with forceps or brush & dustpan into a sharps container, autoclave waste, wash hands, and file an incident report.",
              nextId: "terminal-outside-bsc",
              isBestPractice: true,
              feedback:
                "Flawless! Working outside-in contains the perimeter, mechanical tools prevent sharps injury, and reporting closes the safety loop.",
            },
            {
              label:
                "Pour bleach from the center outward to push the puddle thin, and pick up large glass shards carefully with double-gloved fingers.",
              nextId: "outside-clean",
              isBestPractice: false,
              feedback:
                "Two hazards! Pouring center-out spreads contamination wider, and NEVER pick up contaminated broken glass with gloved fingers—always use forceps or brush & dustpan. Re-select!",
            },
          ],
        },
        "autoclave-qc": {
          id: "autoclave-qc",
          prompt:
            "Your weekly steam autoclave biological indicator (Geobacillus stearothermophilus) incubated at 55–60°C turns yellow/turbid (FAIL), even though the external autoclave tape stripes turned dark black! What is your immediate QA and biosafety decision?",
          analogyHint:
            "Autoclave tape only proves the outside pot got hot; the Geobacillus spore ampoule is the ONLY true proof of sterility!",
          options: [
            {
              label:
                "Quarantine the entire load immediately, tag the autoclave OUT OF SERVICE, re-autoclave quarantined items in a validated unit, notify the supervisor, log a non-conforming event (QA-2/RC-6), and require passing repeat spore tests after service.",
              nextId: "terminal-autoclave",
              isBestPractice: true,
              feedback:
                "100% compliant! Biohazard waste or media from a failed sterilization cycle can NEVER be released until re-sterilized and validated.",
            },
            {
              label:
                "Accept and release the load because the autoclave tape stripes turned black and the digital temperature log briefly hit 121°C.",
              nextId: "autoclave-qc",
              isBestPractice: false,
              feedback:
                "Critical QA failure! Chemical tape verifies external heat exposure ONLY—not trapped air pockets, steam penetration, or spore kill. Choose the compliant action!",
            },
          ],
        },
        "terminal-inside-bsc": {
          id: "terminal-inside-bsc",
          prompt: "Inside-BSC biohazard spill decontamination protocol complete.",
          isTerminal: true,
          outcomeTitle: "Inside-BSC Spill Safely Contained & Stainless Steel Protected",
          outcomeAction:
            "With the blower running continuously, absorbent towels and fresh 0.5% NaOCl (10–30 min contact) neutralize vegetative bacteria, viruses, and spores without aerosolizing droplets. Check the catch pan/drain trough beneath the work tray if liquid ran through the grilles, autoclave all waste, wipe the stainless steel surface with 70% ethanol or sterile water to prevent bleach pitting/corrosion, let the BSC purge 10–15 minutes, wash hands, and log an incident report if exposure occurred.",
          canadaRule:
            "PHAC CBS 3rd Ed. & CAMLPR SF-4/SF-9: NEVER turn off a Class II BSC during an interior spill. Always follow bleach decontamination of stainless steel with 70% ethanol/water to prevent chloride corrosion.",
        },
        "terminal-outside-bsc": {
          id: "terminal-outside-bsc",
          prompt: "Outside-BSC open-room biohazard spill protocol complete.",
          isTerminal: true,
          outcomeTitle: "Open-Room Biohazard Spill Decontaminated & Documented",
          outcomeAction:
            "Following the 30-minute aerosol settling window, full PPE donning, outside-in fresh 0.5% NaOCl soak (10–30 min), and mechanical sharps retrieval (forceps/dustpan into puncture-resistant biohazard sharps bin), place all absorbent waste into an autoclave bag, doff PPE safely, perform soap-and-water hand hygiene, notify the supervisor verbally (RC-6), and submit a written workplace safety incident report (SF-10).",
          canadaRule:
            "PHAC CBS 3rd Ed. & CAMLPR SF-8/SF-9/SF-10: Open-room aerosol spills mandate evacuation + ~30-minute settling time, outside-in disinfection, mechanical sharps pickup, and formal incident documentation.",
        },
        "terminal-autoclave": {
          id: "terminal-autoclave",
          prompt: "Autoclave biological indicator failure containment protocol complete.",
          isTerminal: true,
          outcomeTitle: "Sterilization QC Failure Contained & Non-Conforming Event Logged",
          outcomeAction:
            "All biohazard waste or prepared media from the failed autoclave run (and back to the last passing biological indicator per institutional SOP) is quarantined and re-processed in a validated autoclave. The malfunctioning unit remains locked/tagged out of service until biomedical engineering inspects steam traps, seals, and air removal (Bowie-Dick test for pre-vac units), followed by consecutive passing Geobacillus stearothermophilus biological indicator cycles before returning to clinical service.",
          canadaRule:
            "CAMLPR QA-2/QA-4/RC-6 & CSA Z314/PHAC CBS: Geobacillus stearothermophilus (formerly Bacillus stearothermophilus) is the biological gold standard for moist-heat steam sterilization (121°C, 15 psi, 15 min). Chemical tape NEVER overrides a failed spore test.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Class II BSC: Type A2 vs. Type B2",
      rule: "Type A2 recirculates ~70% HEPA-filtered air & exhausts ~30% (protects Personnel, Product & Environment). Type B2 is 100% hard-ducted total exhaust (0% recirculation) for volatile toxic chemicals/radionuclides. Class I protects Personnel & Environment ONLY.",
      siValue: "HEPA: ≥99.97% @ 0.3 µm · Face velocity ~0.5 m/s (100 LFM)",
      examTrap:
        "NEVER use open-flame Bunsen burners or volatile toxic chemicals inside a Type A2 BSC—heat wrecks laminar flow & recirculated gas risks explosion!",
    },
    {
      category: "PHAC Risk Groups (RG1–RG4) & Containment Levels",
      rule: "RG1 (E. coli K-12) → CL1; RG2 (S. aureus, Salmonella, N. meningitidis*) → CL2 (*process CSF/isolates in BSC); RG3 (M. tuberculosis, Brucella, Francisella, B. anthracis, HIV, dimorphic molds) → CL3 for propagation; RG4 (Ebola/Marburg) → CL4.",
      siValue: "PHAC CBS 3rd Ed. (2022–2026) · HPTA / HPTR",
      examTrap:
        "Risk Group ≠ automatic Containment Level! Routine diagnostic bloodwork for HIV (RG3) runs at CL2 with Routine Practices (no viral culture); open-bench catalase/MALDI on suspected Brucella/Francisella is forbidden!",
      is2026Update: true,
    },
    {
      category: "TDG Specimen Shipping (Cat A vs. Cat B)",
      rule: "Category A (UN 2814 humans / UN 2900 animals): high-consequence pathogens & pure RG3 cultures (MTBC, Brucella, Francisella, B. anthracis) → Type P620 triple packaging + Class 6.2 label + Shipper's Declaration + 24-hr emergency phone (CANUTEC). Category B (UN 3373): routine patient diagnostic specimens → Type P650 triple packaging (absorbent for full liquid volume) + UN 3373 diamond.",
      siValue: "Cat A: UN 2814 / 2900 (P620) · Cat B: UN 3373 (P650)",
      examTrap:
        "Pure propagated cultures of M. tuberculosis, Brucella, Francisella, or B. anthracis CANNOT ship as Category B (UN 3373)—they MUST ship as Category A (UN 2814)!",
    },
    {
      category: "Sterilization: Autoclave vs. Dry Heat vs. Filtration",
      rule: "Moist heat steam autoclave (protein denaturation) is monitored with Geobacillus stearothermophilus endospores. Dry heat (oxidation) uses Bacillus atrophaeus spores. Heat-labile carbohydrate media, urea broth, and antibiotics MUST be sterilized by membrane filtration.",
      siValue: "Autoclave: 121°C · 15 psi (103 kPa) · 15 min | Dry: 160–170°C · 2 hr | Filter: 0.22 µm",
      examTrap:
        "Autoclaving carbohydrate media caramelizes/hydrolyzes sugars (use 0.22 µm filtration!). Autoclave tape only proves external heat exposure—NEVER sterility!",
      is2026Update: true,
    },
    {
      category: "Disinfection, Bleach Dilutions & C. difficile IPC",
      rule: "1:10 dilution of household bleach (5.25% stock) yields ~0.5% NaOCl (5,000 ppm) — sporicidal for blood spills & Clostridioides difficile (10–30 min contact; prepare fresh). 70% ethanol/isopropanol needs water to denature proteins (better than 100%) but is NOT sporicidal. Quats fail against Mycobacterium & spores.",
      siValue: "1:10 household bleach ≈ 0.5% NaOCl (5,000 ppm)",
      examTrap:
        "Alcohol-based hand rub does NOT kill Clostridioides difficile spores—IPAC Canada mandates soap-and-water handwashing + fresh 0.5% bleach bench disinfection!",
      is2026Update: true,
    },
    {
      category: "Biohazard Spills: Inside vs. Outside the BSC",
      rule: "Inside BSC: Keep blower ON, lay paper towels, gently apply fresh 0.5% NaOCl (10–30 min), discard waste, finish stainless steel with 70% ethanol. Outside BSC: Warn & evacuate ~30 min for aerosols to settle, don PPE, apply 0.5% NaOCl OUTSIDE-IN (10–30 min), use forceps/dustpan for glass, log incident.",
      siValue: "Inside: Blower ON | Outside: Evacuate 30 min · Outside-In",
      examTrap:
        "Switching the BSC blower OFF during an inside spill destroys containment! Never spray disinfectant directly onto a puddle (creates infectious aerosols) and never pick up glass by hand!",
    },
    {
      category: "CLSI M22-A3 Media QC, EQA & Gram Stain QC",
      rule: "Exempt commercial media (SBA, MAC, PEA): keep vendor QC certificate + visual/sterility/lot check only. Non-exempt commercial media (Chocolate, Modified Thayer-Martin, Campylobacter) & ALL in-house media: MUST pass user ATCC QC before use. EQA/proficiency specimens run identically to patient samples. Gram QC: S. aureus (+) + E. coli (−).",
      siValue: "CLSI M22-A3 · ATCC S. aureus 25923 & E. coli 25922",
      examTrap:
        "Blue/purple PMNs + blue bacilli on a sputum Gram stain = UNDER-decolorized smear (repeat immediately—do NOT report Gram-positive bacilli!). Never refer EQA samples out!",
    },
    {
      category: "Canadian Critical Values, Public Health & Ethics",
      rule: "STAT Critical Values (positive blood/CSF/sterile fluid Gram stain, AFB smear, malaria smear, RG3 suspect): immediate phone call + mandatory verbal read-back + LIS log (who/what/when). Report PHAC/provincial notifiable diseases & refer carbapenemase-producing Enterobacterales (CPE) to Provincial Public Health Lab. PHIPA = strict need-to-know privacy; errors = auditable amended report (never delete).",
      siValue: "STAT Phone + Read-Back · CPE → Provincial PHL · PHIPA",
      examTrap:
        "Never leave a critical Gram stain only in the LIS without verbal read-back, never delete an incorrect finalized result (issue an amended report!), and always refer imipenem-resistant Enterobacterales (CPE)!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "mb1-q1",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "SF",
      dacumCode: "SF-4",
      stem: "Which statement BEST explains why cerebrospinal fluid (CSF) specimens should be processed inside a certified Class II biosafety cabinet (BSC) in a Canadian clinical microbiology laboratory?",
      options: [
        "To eliminate the need for personal protective equipment such as gloves and a lab coat",
        "To prevent chemical fumes from CSF preservatives from entering the laboratory air",
        "To sterilize the CSF specimen with ultraviolet light prior to inoculating culture plates",
        "To decrease direct technologist exposure to aerosol-transmitted pathogens responsible for laboratory-acquired infections (e.g., Neisseria meningitidis) while protecting the sterile specimen",
      ],
      correctIndex: 3,
      analogyRationale:
        "Picture the Class II BSC as an Invisible Air Curtain plus Cleanroom Shower: CSF may harbor Neisseria meningitidis (high risk of fatal laboratory-acquired meningococcal meningitis via aerosols during vortexing, centrifugation, or plating) while also being a precious sterile body fluid. The inward air curtain shields the technologist from aerosols, and the HEPA laminar downflow shields the CSF from bench contamination.",
      distractorNotes: [
        "A BSC is an engineering control that complements—never replaces—standard PPE (lab coat and gloves).",
        "Standard CSF specimens do not contain volatile chemical preservatives, and a Class II Type A2 BSC does not capture chemical vapors anyway.",
        "UV light would kill the true pathogen you are trying to culture from CSF and is never applied to patient specimens.",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q14); PHAC Canadian Biosafety Standard (3rd Ed.); CAMLPR DACUM SF-4.",
      difficulty: "foundational",
    },
    {
      id: "mb1-q2",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "SF",
      dacumCode: "SF-4",
      stem: "A technologist preparing to subculture respiratory specimens places a lit Bunsen burner inside a Class II Type A2 biosafety cabinet to flame an inoculating loop. Why is this practice strictly prohibited under the PHAC Canadian Biosafety Standard (3rd Ed.)?",
      options: [
        "Open flames consume all the carbon dioxide needed for capnophilic organisms inside the cabinet",
        "Heat disrupts protective laminar airflow, risks damaging HEPA filter adhesives, and recirculated gas (70% recirculated air) creates an explosion hazard",
        "Bunsen burners convert a Class II Type A2 cabinet into a Class I cabinet by reversing the exhaust fan",
        "Metal loops cannot reach sterilization temperature inside laminar airflow",
      ],
      correctIndex: 1,
      analogyRationale:
        "Think of lighting a camp stove inside an airport cleanroom shower: rising thermal currents shatter the smooth downward curtain of sterile air, superheated air can melt the glue sealing the overhead HEPA filter, and because a Type A2 cabinet recirculates 70% of its air, a tiny gas leak can build to explosive levels inside the plenum. Use disposable sterile loops or an electric microincinerator instead.",
      distractorNotes: [
        "CO₂ incubation happens later in a dedicated incubator, not inside the BSC work zone.",
        "A flame disrupts airflow turbulence but does not physically reverse the mechanical exhaust blower.",
        "Flames easily sterilize loops, but the safety, laminar-flow, and explosion hazards make open flames unacceptable in a BSC.",
      ],
      sourceCitation:
        "PHAC Canadian Biosafety Standard (3rd Ed., 2022–2026); CSA Z316.3; NSF/ANSI 49; CAMLPR DACUM SF-4.",
      difficulty: "applied",
    },
    {
      id: "mb1-q3",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "SF",
      dacumCode: "SF-4",
      stem: "A specialized microbiology extraction protocol requires handling an infectious Risk Group 2 agent simultaneously with hazardous volatile toxic chemical solvents. Which engineering control is REQUIRED?",
      options: [
        "A Class I open-front biosafety cabinet exhausting into the room",
        "A standard Class II Type A2 biosafety cabinet (70% recirculated / 30% exhausted)",
        "A Class II Type B2 total-exhaust biosafety cabinet (100% hard-ducted outdoors, 0% recirculation)",
        "A horizontal laminar flow clean bench blowing HEPA-filtered air toward the operator",
      ],
      correctIndex: 2,
      analogyRationale:
        "HEPA filters catch particles down to 0.3 µm—like a fine screen door catching mosquitoes—but chemical vapors pass straight through like smoke! Because Type A2 recirculates 70% of air, volatile toxic chemicals would concentrate inside the cabinet and vent back into the room. Only a Class II Type B2 total-exhaust cabinet (100% hard-ducted outdoors, zero recirculation) safely vents toxic chemical fumes while protecting both worker and culture.",
      distractorNotes: [
        "A Class I cabinet exhausting into the room neither protects the culture (product) nor removes volatile chemical vapors (HEPA filters do not trap chemical gases).",
        "Type A2 recirculates 70% of air and cannot safely handle hazardous volatile toxic chemicals.",
        "A horizontal laminar flow clean bench blows air directly into the technologist's face—it is NEVER used for infectious biohazards (only sterile pharmacy/media prep)!",
      ],
      sourceCitation:
        "PHAC Canadian Biosafety Handbook & CBS (3rd Ed.); NSF/ANSI 49; CAMLPR DACUM SF-4.",
      difficulty: "applied",
    },
    {
      id: "mb1-q4",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "SF",
      dacumCode: "SF-1",
      stem: "While reading a 48-hour positive blood culture subculture on the open bench, you observe slow-growing, tiny translucent colonies on chocolate agar (no growth on MacConkey) and faintly staining, tiny Gram-negative coccobacilli ('fine sand') on Gram stain. What is your IMMEDIATE first action?",
      options: [
        "Stop all open-bench manipulation immediately, tape the plates shut, transfer all cultures into a certified Class II BSC, and notify the supervisor",
        "Perform an open-bench slide catalase and gently waft the plate to check for a sweet grape-like odor",
        "Spot a fresh colony directly onto a MALDI-TOF MS target plate on the open bench for rapid species identification",
        "Set up a routine automated VITEK/Phoenix identification card on the open bench before alerting the microbiologist",
      ],
      correctIndex: 0,
      analogyRationale:
        "Airport Security Clearance alarm! Slow-growing tiny faint Gram-negative coccobacilli ('fine sand') from blood are the classic sentinel trigger for Brucella spp. or Francisella tularensis (PHAC Risk Group 3). Because just 10–50 aerosolized organisms can cause severe laboratory-acquired infection, you lock the perimeter immediately: stop open-bench work, tape plates shut, move into a certified Class II BSC, and alert the supervisor.",
      distractorNotes: [
        "Open-bench catalase bubbling and plate sniffing are the leading historical causes of laboratory-acquired brucellosis and tularemia.",
        "Direct unextracted MALDI-TOF spotting creates infectious aerosols on the open bench AND routine clinical databases frequently misidentify Brucella (e.g., as Ochrobactrum).",
        "Preparing liquid suspensions for automated ID panels on the open bench generates high-risk aerosols and often misidentifies RG3 sentinel pathogens.",
      ],
      sourceCitation:
        "PHAC Canadian Biosafety Standard (3rd Ed.); ASM/CPHLN Sentinel Level Clinical Lab Guidelines; CAMLPR DACUM SF-1, SF-4, SF-8.",
      is2026Update: true,
      canadaUpdateNote:
        "PHAC CBS 3rd Ed. & CPHLN sentinel rules strictly forbid open-bench catalase, sniffing, automated ID suspensions, and direct open MALDI-TOF spotting on suspected RG3 isolates (Brucella, Francisella, B. anthracis).",
      difficulty: "case",
    },
    {
      id: "mb1-q5",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "SF",
      dacumCode: "SF-3",
      stem: "A rural Canadian hospital laboratory needs to courier two packages to the Provincial Public Health Laboratory: (1) a routine primary patient sputum specimen for general C&S, and (2) a pure subculture slant of confirmed Mycobacterium tuberculosis. Under Transport Canada TDG Regulations, how must these two items be classified and packaged?",
      options: [
        "Both as Category B (UN 3373) in Type P650 triple packaging because both originated from human patients",
        "Routine sputum as Category B (UN 3373, Type P650 triple packaging); pure M. tuberculosis culture as Category A (UN 2814, certified Type P620 triple packaging + Shipper's Declaration + Class 6.2 label + 24-hr emergency phone)",
        "Routine sputum as Exempt Human Specimen; pure M. tuberculosis culture as Category A (UN 2900)",
        "Both as Category A (UN 2814) in Type P620 packaging whenever shipped across municipal boundaries",
      ],
      correctIndex: 1,
      analogyRationale:
        "Hazmat Armored Truck vs. Standard Courier! A routine diagnostic patient sputum travels as Category B (UN 3373) in Type P650 triple packaging (leak-proof primary + leak-proof secondary with full-volume absorbent + rigid outer box with UN 3373 diamond). Once M. tuberculosis is grown into a concentrated pure CULTURE, Transport Canada TDG mandates Category A (UN 2814, affecting humans) in certified Type P620 packaging with a formal Shipper's Declaration, Class 6.2 infectious diamond, and 24-hour emergency contact (CANUTEC).",
      distractorNotes: [
        "Propagated cultures of M. tuberculosis, Brucella, Francisella, and B. anthracis are strictly Category A (UN 2814), NOT Category B (UN 3373).",
        "A diagnostic sputum ordered for infection workup is NOT an Exempt Human Specimen (minimal likelihood of pathogens), and UN 2900 is reserved for infectious substances affecting ANIMALS ONLY.",
        "Routine primary diagnostic specimens without confirmed Category A high-consequence status do not require Category A P620 shipping.",
      ],
      sourceCitation:
        "Transport Canada TDG Regulations Part 2 (Class 6.2) & CAN/CGSB-43.125; CAMLPR DACUM SF-3.",
      is2026Update: true,
      canadaUpdateNote:
        "Transport Canada TDG Part 2 & CAN/CGSB-43.125 explicitly differentiate routine patient specimens (Category B UN 3373, P650) from pure propagated RG3 cultures (Category A UN 2814, P620 + Shipper's Declaration).",
      difficulty: "case",
    },
    {
      id: "mb1-q6",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "SF",
      dacumCode: "SF-9",
      stem: "While vortexing inside a running Class II Type A2 biosafety cabinet, a glass broth culture tube cracks and spills 5 mL of turbid bacterial suspension onto the stainless steel work surface. Which response follows Canadian biosafety standards?",
      options: [
        "Turn the BSC blower OFF immediately, spray 70% ethanol directly onto the puddle, and pick up broken glass carefully with double-gloved hands",
        "Evacuate the entire building immediately and shut down the room HVAC system for 24 hours",
        "Keep the BSC blower ON, gently cover the spill with absorbent paper towels, slowly apply freshly diluted 1:10 household bleach (~0.5% NaOCl) for 10–30 minutes, remove glass with forceps, and finish with a 70% ethanol wipe on the stainless steel",
        "Leave the spill uncovered under the BSC UV lamp for 15 minutes, then wipe dry with sterile gauze",
      ],
      correctIndex: 2,
      analogyRationale:
        "Never shut off the Invisible Air Curtain mid-spill! Leaving the blower ON pulls any aerosols into the HEPA filter rather than into the room. Gently laying paper towels and pouring fresh 0.5% bleach (no direct spraying!) disinfects safely over 10–30 minutes, forceps prevent percutaneous sharps injury, and the final 70% ethanol (or sterile water) wipe protects the stainless steel deck from chlorine pitting/corrosion.",
      distractorNotes: [
        "Turning the blower OFF destroys containment, spraying generates infectious aerosols, 70% ethanol is non-sporicidal, and bare/gloved hands must NEVER pick up contaminated glass.",
        "An interior spill inside a functioning Class II BSC is already contained; full-building evacuation is unnecessary (open-room spills require ~30-min room evacuation for aerosol settling).",
        "UV light has poor penetration through liquid/organic matter and is NEVER an acceptable primary method for cleaning biohazard spills.",
      ],
      sourceCitation:
        "PHAC Canadian Biosafety Standard (3rd Ed.); CAMLPR DACUM SF-4, SF-8, SF-9.",
      difficulty: "case",
    },
    {
      id: "mb1-q7",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "SF",
      dacumCode: "SF-2",
      stem: "After processing a diarrheal stool specimen that tests positive for Clostridioides difficile toxin, which combination of hand hygiene and workbench disinfection complies with IPAC Canada guidelines?",
      options: [
        "70% alcohol-based hand rub for 15 seconds and bench wiping with a quaternary ammonium spray",
        "70% alcohol-based hand rub for 30 seconds and bench wiping with 100% absolute ethanol",
        "Soap-and-water handwashing followed by bench wiping with 70% isopropyl alcohol alone",
        "Soap-and-water handwashing (mechanical removal of spores) followed by bench disinfection with freshly diluted 1:10 household bleach (~0.5% NaOCl)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Clostridioides difficile forms armored bacterial endospores that laugh at alcohol! Alcohol-based hand rubs and 70% ethanol wipes do NOT kill spores, and 100% ethanol is even less effective than 70% because water is needed to denature proteins. IPAC Canada requires mechanical friction with soap and water for hands AND a registered sporicidal agent—classically freshly diluted 1:10 household bleach (~0.5% sodium hypochlorite)—for bench surfaces.",
      distractorNotes: [
        "Neither alcohol hand rub nor quaternary ammonium compounds kill C. difficile spores.",
        "100% absolute alcohol dehydrates outer membranes poorly without water and neither alcohol rub nor ethanol kills spores.",
        "Soap and water is right for hands, but 70% isopropyl alcohol alone leaves viable C. difficile spores behind on the workbench.",
      ],
      sourceCitation:
        "IPAC Canada Hand Hygiene & Routine Practices; PHAC C. difficile Infection Prevention Guidelines; CAMLPR DACUM SF-2, SF-7.",
      is2026Update: true,
      canadaUpdateNote:
        "Updated nomenclature uses Clostridioides difficile (formerly Clostridium difficile). Both soap-and-water hand hygiene and sporicidal (0.5% NaOCl) surface disinfection remain high-yield Canadian IPC exam rules.",
      difficulty: "applied",
    },
    {
      id: "mb1-q8",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "SF",
      dacumCode: "SF-7",
      stem: "Following a routine steam autoclave cycle (121°C, 15 psi / 103 kPa, 15 minutes), the external chemical autoclave tape stripes turn dark black, but the incubated biological indicator ampoule turns yellow with visible turbidity. Which organism is in this biological indicator and what is the mandatory action?",
      options: [
        "Geobacillus stearothermophilus; quarantine the load, take the autoclave out of service, re-autoclave quarantined items in a validated unit, and log a non-conforming event",
        "Bacillus atrophaeus; release the load because black autoclave tape confirms the chamber reached 121°C",
        "Geobacillus stearothermophilus; release the load if the digital printout confirmed 15 psi pressure",
        "Staphylococcus aureus ATCC 25923; repeat the cycle at 100°C for 10 minutes",
      ],
      correctIndex: 0,
      analogyRationale:
        "Pressure-Cooker Spore Test! Chemical autoclave tape only proves the outside package got hot—it says nothing about trapped air pockets or internal steam penetration. Heat-resistant endospores of Geobacillus stearothermophilus (formerly Bacillus stearothermophilus) are the gold standard for steam sterilization. A positive (yellow/turbid) biological indicator means sterilization FAILED: quarantine the load, remove the autoclave from service, re-autoclave in a validated unit, and file a non-conforming event report.",
      distractorNotes: [
        "Bacillus atrophaeus (formerly B. subtilis var. niger) is the biological indicator for DRY HEAT ovens (160–170°C, 2 hr) and ethylene oxide—not steam autoclaves—and tape never overrides a failed spore test.",
        "A pressure readout alone never overrides a positive biological spore failure (air pockets can prevent true saturated-steam kill).",
        "S. aureus ATCC 25923 is a Gram stain / AST QC strain, not a sterilization spore indicator, and 100°C boiling does not sterilize endospores.",
      ],
      sourceCitation:
        "PHAC Canadian Biosafety Standard (3rd Ed.); CSA Z314; CAMLPR DACUM SF-7, QA-2, QA-4.",
      is2026Update: true,
      canadaUpdateNote:
        "Modern Canadian microbiology standards use Geobacillus stearothermophilus (reclassified from legacy Bacillus stearothermophilus) for moist-heat steam autoclave verification.",
      difficulty: "foundational",
    },
    {
      id: "mb1-q9",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "SF",
      dacumCode: "SF-7",
      stem: "An in-house laboratory prepares a heat-labile carbohydrate fermentation broth (and urea supplement) for biochemical identification. Which sterilization method MUST be used?",
      options: [
        "Standard steam autoclaving at 121°C and 15 psi for 30 minutes",
        "Membrane filtration through a sterile 0.22 µm filter",
        "Dry heat oven sterilization at 170°C for 2 hours",
        "Adding 0.5% sodium hypochlorite directly to the broth",
      ],
      correctIndex: 1,
      analogyRationale:
        "Just like overheating delicate sugar syrup on a stove turns it into burnt caramel, moist-heat autoclaving or dry heat breaks down and hydrolyzes heat-labile carbohydrates (and destroys urea or antibiotic supplements), causing false biochemical reactions! Sterile 0.22 µm membrane filtration physically removes bacteria and fungi without heat.",
      distractorNotes: [
        "High-pressure steam at 121°C hydrolyzes/caramelizes heat-sensitive sugars and degrades urea/antibiotics.",
        "Dry heat at 170°C would boil away aqueous media and destroy organic carbohydrates.",
        "Sodium hypochlorite is a chemical disinfectant that would kill the test bacteria you later try to inoculate into the broth!",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q24); Michener MI905 Module 1; CAMLPR DACUM SF-7.",
      difficulty: "foundational",
    },
    {
      id: "mb1-q10",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "QA",
      dacumCode: "QA-6",
      stem: "A Canadian hospital laboratory receives new shipments of commercially prepared Sheep Blood Agar (SBA), MacConkey agar (MAC), Phenylethyl Alcohol (PEA) agar, and Modified Thayer-Martin (MTM) agar, all accompanied by valid manufacturer QC certificates. Under CLSI M22-A3, which medium STILL requires user ATCC performance QC before patient testing?",
      options: [
        "Sheep Blood Agar (SBA) only",
        "MacConkey agar (MAC) and PEA agar",
        "Modified Thayer-Martin (MTM) agar",
        "None of them—manufacturer QC certificates exempt 100% of commercially prepared media",
      ],
      correctIndex: 2,
      analogyRationale:
        "Kitchen Prep Inspection! Under CLSI M22-A3, robust staple commercial media with very low historical failure rates (SBA, MAC, PEA, CNA) are EXEMPT from routine user ATCC performance testing when accompanied by manufacturer QC certificates and clean visual inspection. However, delicate fastidious/selective commercial media—specifically Modified Thayer-Martin (and other selective Neisseria media), Chocolate agar, and Campylobacter agar—plus ALL in-house prepared media are NON-exempt and MUST pass user ATCC QC before clinical use!",
      distractorNotes: [
        "Commercially prepared SBA is exempt under CLSI M22-A3 (requires certificate + visual/sterility/lot check only).",
        "Both commercially prepared MAC and PEA are exempt under CLSI M22-A3.",
        "CLSI M22-A3 explicitly maintains a non-exempt list (Chocolate, selective Neisseria/MTM, Campylobacter) that requires user ATCC performance testing.",
      ],
      sourceCitation:
        "CLSI M22-A3 (Quality Control for Commercially Prepared Microbiological Culture Media); CAMLPR DACUM QA-6.",
      difficulty: "applied",
    },
    {
      id: "mb1-q11",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "QA",
      dacumCode: "QA-1",
      stem: "An External Quality Assessment (EQA / proficiency testing) unknown swab arrives from an accredited Canadian proficiency provider. Which handling practice complies with CAMLPR Quality Assurance standards?",
      options: [
        "Assign only the most senior supervisor to run the EQA swab in triplicate on two different analyzers to ensure a 100% score",
        "Call a colleague at a partner hospital receiving the same survey to confirm your organism identification before submitting",
        "Send the EQA swab to the regional reference laboratory for confirmatory MALDI-TOF before reporting",
        "Integrate and test the EQA specimen using the exact same routine workflow, reagents, equipment, and staff rotation as patient specimens, with a second qualified individual verifying result transcription",
      ],
      correctIndex: 3,
      analogyRationale:
        "Proficiency testing is like a surprise restaurant health inspection—it only proves your everyday kitchen is safe if you cook the test meal the exact same way you cook for real guests! Under CAMLPR QA-1, EQA samples must travel through routine patient testing workflows without special treatment, outside referral, or inter-laboratory collusion, with a peer check on transcription/units before submission.",
      distractorNotes: [
        "Giving EQA specimens special triplicate runs or restricting them only to supervisors invalidates the audit of real-world routine testing quality.",
        "Discussing or comparing EQA results with another laboratory prior to the submission deadline is a severe accreditation breach (collusion).",
        "Referring proficiency specimens to another lab for testing violates EQA integrity rules unless routine patient specimens would genuinely follow that exact referral stop-point.",
      ],
      sourceCitation:
        "CAMLPR Clinical Microbiology DACUM (Feb 2025) QA-1; ISO 15189; IQMH / DAP Canada Accreditation Standards.",
      difficulty: "applied",
    },
    {
      id: "mb1-q12",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "QA",
      dacumCode: "QA-9",
      stem: "Upon microscopic examination of a patient sputum Gram stain prepared alongside the daily QC slide, you observe 'many blue/purple polymorphonuclear neutrophils (PMNs) and many blue/purple bacilli' (and the Escherichia coli QC control also appears blue/purple). What is the appropriate action?",
      options: [
        "Report the presence of many Gram-positive bacilli immediately",
        "Report the presence of many Gram-negative bacilli because human PMNs stain blue normally",
        "Repeat the Gram stain smear because it was under-decolorized (under-differentiated)",
        "Repeat the Gram stain smear because it was over-decolorized with excessive acetone-alcohol",
      ],
      correctIndex: 2,
      analogyRationale:
        "Human neutrophils (PMNs) have NO thick peptidoglycan wall, so they act as a built-in Gram-negative internal control on every clinical smear—they MUST appear pink/red (safranin)! When both PMNs and E. coli stay dark blue/purple, the acetone-alcohol decolorizer did not wash away crystal violet-iodine properly (under-decolorized / under-differentiated). Never report a failed smear—repeat the stain and verify the QC slide first!",
      distractorNotes: [
        "Reporting Gram-positive bacilli on an under-decolorized smear risks missing a true Gram-negative pathogen (like Klebsiella or Pseudomonas) and causing wrong empiric antibiotic therapy.",
        "Human PMNs should stain pink/red with safranin, NEVER blue/purple.",
        "Over-decolorization causes the exact opposite artifact: Gram-positive organisms lose crystal violet and falsely appear pink/red.",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q6); Michener MI905 Module 1; CAMLPR DACUM QA-9.",
      difficulty: "case",
    },
    {
      id: "mb1-q13",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "ER",
      dacumCode: "ER-2",
      stem: "Mid-shift, the audible airflow alarm sounds on your Class II Type A2 biosafety cabinet while the sash is confirmed at its certified working height, and the Magnehelic pressure differential gauge reads sharply higher than its normal operating range. What does this indicate and what should you do?",
      options: [
        "Suspect an obstructed intake grille or heavily loaded/clogged HEPA filter disrupting safe airflow; safely cap/seal cultures, check for paper blocking the grilles, and if the alarm persists, tag the cabinet out of service and notify maintenance/certifier",
        "Mute the audible alarm and finish plating the current batch quickly because a higher pressure reading means stronger suction",
        "Raise the front glass sash 15 cm higher to let extra room air relieve the pressure differential",
        "Spray 70% ethanol into the front intake grille to dissolve dust clogging the HEPA filter",
      ],
      correctIndex: 0,
      analogyRationale:
        "Like a vacuum cleaner gauge spiking when a sock blocks the hose or the bag is packed full, a rising Magnehelic pressure drop across a HEPA filter warns that airflow resistance is dangerously high (blocked grille or clogged filter) and protective laminar containment may be compromised. Seal cultures immediately, check for obvious grille obstructions, and if unresolved, tag the BSC out of service—never mute an alarm and keep working!",
      distractorNotes: [
        "Muting safety alarms and continuing biohazard work exposes staff to uncontained aerosols and violates CAMLPR ER-2/SF-4.",
        "Raising the sash above certified height further destroys inward face velocity and collapses personnel protection.",
        "Liquid ethanol damages fragile HEPA filter media and creates an explosive flammable vapor hazard inside the plenum.",
      ],
      sourceCitation:
        "PHAC Canadian Biosafety Handbook; NSF/ANSI 49; CAMLPR DACUM ER-1, ER-2, SF-4.",
      difficulty: "case",
    },
    {
      id: "mb1-q14",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "RC",
      dacumCode: "RC-7",
      stem: "Which antimicrobial susceptibility finding warrants mandatory referral of the bacterial isolate to a Canadian Provincial Public Health Reference Laboratory for epidemiological confirmation and public health surveillance?",
      options: [
        "Penicillin resistance in Staphylococcus aureus",
        "Imipenem (carbapenem) resistance in Enterobacterales (suspected Carbapenemase-Producing Enterobacterales / CPE)",
        "Ampicillin resistance in Klebsiella pneumoniae",
        "Erythromycin (macrolide) resistance in Staphylococcus aureus",
      ],
      correctIndex: 1,
      analogyRationale:
        "Smoke Detector Alarm for superbugs! While penicillin resistance in S. aureus (~90% of strains), intrinsic ampicillin resistance in K. pneumoniae, and routine macrolide resistance are commonplace, carbapenem (imipenem/meropenem) resistance in Enterobacterales signals a potential Carbapenemase-Producing Enterobacterales (CPE — e.g., KPC, NDM, OXA-48). Under Canadian public health surveillance (e.g., PHO, BCCDC, LSPQ, ProvLab, CNISP), CPE triggers infection-control isolation and mandatory reference-lab referral!",
      distractorNotes: [
        "Beta-lactamase-mediated penicillin resistance occurs in the vast majority of S. aureus isolates and does not warrant reference-lab referral.",
        "Klebsiella pneumoniae is intrinsically resistant to ampicillin (chromosomal SHV-1 beta-lactamase); this is an expected baseline trait.",
        "Macrolide resistance in S. aureus prompts a routine D-zone inducible clindamycin check in-house, not mandatory public health reference referral.",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q4); PHAC/CNISP CPE Surveillance Guidelines; CAMLPR DACUM RC-5, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "Updated taxonomy uses Enterobacterales (formerly Enterobacteriaceae). Provincial Public Health Labs across Canada mandate CPE referral and molecular carbapenemase confirmation.",
      difficulty: "case",
    },
    {
      id: "mb1-q15",
      discipline: "microbiology",
      moduleId: "mb-1",
      dacumDomain: "PR",
      dacumCode: "PR-1",
      stem: "You discover that a critical positive blood culture Gram stain ('Gram-negative bacilli') was mistakenly entered and released on the wrong patient's LIS chart 20 minutes ago. At the exact same moment, a nurse from an unrelated surgical unit calls asking you to read her neighbour's STI culture result. Which combined action upholds Canadian CAMLPR ethics, privacy, and QA governance?",
      options: [
        "Give the nurse her neighbour's result since she is a regulated healthcare worker, and silently delete the erroneous blood culture entry so no one notices",
        "Wait until the final blood culture identification is complete tomorrow before correcting the chart, and tell the nurse to look up her neighbour in the hospital EMR herself",
        "Politely decline the nurse's request and quietly change the patient name on the blood culture report without calling either physician",
        "Decline to share the neighbour's result per provincial health privacy legislation (strict need-to-know), immediately phone both affected clinical teams with mandatory verbal read-back, issue an auditable amended report preserving the original entry, and file a laboratory occurrence/non-compliance report",
      ],
      correctIndex: 3,
      analogyRationale:
        "Canadian professionalism combines a locked privacy vault (PHIPA / provincial health information acts) with radical clinical transparency! Being a healthcare worker NEVER grants access to a neighbour's chart outside the circle of care (PR-1). Meanwhile, a misassigned critical blood culture threatens TWO patients (wrong antibiotics for one, missed sepsis in the other): phone both teams immediately with read-back (RC-3), issue a traceable amended report—never deleting history (QA-2)—and submit an occurrence report (RC-6).",
      distractorNotes: [
        "Disclosing results outside the circle of care violates provincial privacy law (PHIPA/HIA), and deleting clinical records breaches accreditation audit-trail rules.",
        "Delaying a critical sepsis blood culture correction puts the true patient's life in danger, and encouraging unauthorized EMR lookup abets a privacy breach.",
        "Silently altering a released report without verbal clinician notification leaves the wrong team treating false bacteremia and the true team unaware of sepsis!",
      ],
      sourceCitation:
        "CAMLPR Clinical Microbiology DACUM (Feb 2025) PR-1, QA-2, RC-3, RC-6; Provincial Health Privacy Legislation (e.g., Ontario PHIPA).",
      difficulty: "case",
    },
  ],
  sources: [
    "CAMLPR Clinical Microbiology Competency Profile / DACUM (Feb 2025) — SF, QA, ER, PR, RC Domains",
    "Public Health Agency of Canada (PHAC) — Canadian Biosafety Standard (3rd Ed., 2022–2026) & Canadian Biosafety Handbook",
    "Transport Canada — Transportation of Dangerous Goods (TDG) Regulations Part 2 (Class 6.2) & CAN/CGSB-43.125",
    "Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 1 Unit 1 (2023–2024)",
    "CLSI M22-A3 — Quality Control for Commercially Prepared Microbiological Culture Media",
    "IPAC Canada — Hand Hygiene, Routine Practices & Clostridioides difficile Infection Prevention Guidelines",
    "Canadian Microbiology 100 Verified Q&A Recall Bank (Q4, Q6, Q14, Q24)",
  ],
};
