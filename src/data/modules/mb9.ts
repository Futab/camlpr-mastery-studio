import type { StudyModule } from "@/types/portal";

export const MB9_MODULE: StudyModule = {
  id: "mb-9",
  code: "MB-9",
  discipline: "microbiology",
  order: 9,
  title: "Clinical Parasitology (O&P & STAT Malaria) & Diagnostic Virology",
  subtitle:
    "SAF fixative, trichrome, Giardia/Entamoeba, Plasmodium thick/thin STAT criticals, VTM & viral PCR.",
  status: "ready",
  releasePhase: 5,
  estimatedMinutes: 90,
  dacumDomains: ["SC", "PT", "EI", "RC"],
  dacumSummary:
    "Maps directly to CAMLPR Clinical Microbiology DACUM (Feb 2025) Specimen Collection (SC-1, SC-4, SC-7, SC-9), Preparation & Testing (PT-2, PT-5, PT-6, PT-10), Evaluation & Interpretation (EI-1, EI-2, EI-5, EI-6, EI-7), and Reporting & Communication (RC-1, RC-3, RC-5, RC-7, RC-8), integrated with Elsevier MLS Examination Review (Parasitology & Virology), Harr Medical Laboratory Science Review, Quick Review Cards for Medical Laboratory Science, IQMH / Canadian Malaria Network (CMN) STAT Malaria Guidelines, Canadian SAF Mercury-Free O&P SOPs, and PHAC 2026 HIV 4th-Generation, HBV, HCV Reflex RNA & Multiplex Respiratory/CSF Viral PCR Standards.",
  audioUrl: "/audio/mb-9.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title:
        "STAT Malaria Emergency Radar: EDTA Timing, Thick vs. Thin Smears & % Parasitemia",
      startSec: 0,
      analogyId: "mb9-a1",
      treeId: "mb9-tree-1",
      summary:
        "One-hour EDTA smear preparation rule, unfixed dehemoglobinized thick smears for low-parasitemia sensitivity, methanol-fixed thin smears for speciation and exact percent parasitemia (infected RBCs per 1,000 RBCs × 100), STAT physician critical calls, and repeat q8–12 h serial sets.",
    },
    {
      index: 1,
      title:
        "Plasmodium Species Morphology, Babesia Maltese Cross & Malaria RDT Limits",
      startSec: 260,
      analogyId: "mb9-a1",
      treeId: "mb9-tree-1",
      summary:
        "Life-threatening P. falciparum (normal RBCs, multiple rings, appliqué forms, double chromatin dots, banana gametocytes), P. vivax/ovale (enlarged RBCs, Schüffner's dots, hypnozoite relapse), P. malariae (band forms, daisy-head rosettes), P. knowlesi mimic, Babesia microti (Maltese Cross tetrads, zero hemozoin pigment), and RDT vs. Canadian Malaria Network IV artesunate rules.",
    },
    {
      index: 2,
      title:
        "Canadian SAF Stool O&P Workflow & Key Protozoa (Giardia, Entamoeba, Cryptosporidium)",
      startSec: 520,
      analogyId: "mb9-a2",
      treeId: "mb9-tree-2",
      summary:
        "Mercury-free single-vial SAF fixative (FEA concentration + permanent Iron Hematoxylin/Trichrome on albumin-coated slides), three alternate-day specimens, Giardia duodenalis falling-leaf binucleate trophozoites and 4-nucleus cysts, invasive E. histolytica (ingested RBCs, ≤4 nuclei, EIA/PCR vs. E. dispar) vs. non-pathogenic E. coli (up to 8 nuclei), Cryptosporidium Modified Kinyoun AFB, and Trichomonas vaginalis NAAT.",
    },
    {
      index: 3,
      title:
        "High-Yield Intestinal Helminths: Scotch-Tape Pinworm, Tapeworms & Strongyloides",
      startSec: 780,
      analogyId: "mb9-a2",
      treeId: "mb9-tree-2",
      summary:
        "Enterobius vermicularis early-morning Scotch-tape D-shaped ova, Ascaris lumbricoides mammillated fertile eggs, Trichuris trichiura bipolar-plugged barrels, Taenia radially striated embryophores (T. solium neurocysticercosis lab hazard), Diphyllobothrium latum operculated ova causing Vitamin B₁₂ megaloblastic anemia, and Strongyloides stercoralis rhabditiform larvae with autoinfection risk.",
    },
    {
      index: 4,
      title:
        "Diagnostic Virology: VTM Swabs, −70°C Storage, 2026 Multiplex PCR & HIV/HBV/HCV",
      startSec: 1040,
      analogyId: "mb9-a3",
      treeId: "mb9-tree-2",
      summary:
        "Viral Transport Medium with flocked nylon/Dacron swabs (ban calcium alginate and wooden shafts), 2–8°C vs. −70°C storage (never −20°C), Class II BSC aerosol safety, 2026 multiplex respiratory and CSF PCR replacing viral culture, 4th-gen HIV Ag/Ab + HIV-1/2 differentiation + acute HIV-1 RNA NAAT, Hepatitis B serology decoder (Window Period Anti-HBc IgM!), and reflex HCV RNA.",
    },
    {
      index: 5,
      title:
        "2026 Canadian Benchmarks & Sam's Five-Question Rapid-Fire CAMLPR Drill",
      startSec: 1300,
      analogyId: "mb9-a3",
      treeId: "mb9-tree-1",
      summary:
        "Canadian STAT malaria <2 h turnaround, Canadian Malaria Network artesunate thresholds, SAF + multiplex parasite PCR, single-sample reflex HCV RNA, and Sam's five-question oral bench drill locking in every parasitology and virology exam trap.",
    },
  ],
  podcastTranscript: [
    // ==================== CHAPTER 0 (10 turns) ====================
    {
      id: "mb9-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to Clinical Microbiology Module Nine! I am Dr. Maya with Sam, and today we master two high-stakes corners of the Canadian bench: Clinical Parasitology, including S A F stool O and P and STAT malaria criticals, plus Diagnostic Virology from viral transport media to twenty twenty-six molecular P C R and hepatitis serology.",
    },
    {
      id: "mb9-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Maya, nothing spikes my adrenaline on a night shift quite like an emergency department STAT malaria order on a febrile traveller returning to Canada! Walk me through our first mental model, the STAT Malaria Emergency Radar, starting right at the moment the lavender E D T A tube hits accessioning.",
    },
    {
      id: "mb9-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Think of STAT malaria workup like an airport emergency radar tower where every minute counts! Collect lavender-top E D T A whole blood immediately, never wait for a fever spike, and prepare BOTH thick and thin blood smears within one hour of venipuncture. After one hour, E D T A distorts parasite morphology, erases Schuffners stippling, and triggers false gametocyte exflagellation!",
    },
    {
      id: "mb9-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "One hour from venipuncture to slide prep, crystal clear! Now tell me how the thick smear and the thin smear play completely different roles on our radar screen, especially when it comes to methanol fixation before Giemsa staining.",
    },
    {
      id: "mb9-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Never mix these two up! The thick smear is our wide-area radar scan: it uses a larger blood drop and is NOT fixed in methanol. Water in Giemsa lyses and dehemoglobinizes the red blood cells so you scan twenty to forty times more blood per oil-immersion field, making the thick smear our most sensitive screen for low parasitemia!",
    },
    {
      id: "mb9-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Got it! Unfixed thick smear lyses red blood cells so parasites stand out against a clean background for maximum sensitivity. And then the thin smear is our sniper scope, right?",
    },
    {
      id: "mb9-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Exactly! The thin smear IS fixed in methanol so every red cell stays intact in a monolayer feathered edge. That lets you check red cell size, spot Schuffners dots, confirm exact Plasmodium species, and calculate percent parasitemia! Never methanol-fix the thick smear, or red cells stay opaque and ruin the thick film.",
    },
    {
      id: "mb9-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, let us nail the exact percent parasitemia math right now because CAMLPR loves testing that calculation! Suppose I examine one thousand red blood cells on the thin smear and find thirty-five infected red blood cells, but ten of those cells hold two rings each, giving forty-five total rings. Is parasitemia three point five percent or four point five percent?",
    },
    {
      id: "mb9-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Three point five percent! Always count infected red blood cells, NEVER individual rings! Whether a red cell holds one ring or four rings, it counts as ONE parasitized cell. Divide thirty-five infected cells by one thousand red cells times one hundred to get three point five percent. Report ANY positive malaria smear STAT directly to the physician!",
    },
    {
      id: "mb9-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And what if that first STAT thick and thin smear set looks completely negative, yet our traveller from sub-Saharan Africa still has unexplained fever and thrombocytopenia? Do we rule out malaria on one smear?",
    },
    // ==================== CHAPTER 1 (10 turns) ====================
    {
      id: "mb9-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "NEVER rule out malaria on a single negative blood smear! Parasite density fluctuates cyclically as sequestered schizonts rupture. Canadian guidelines require three separate E D T A blood smear sets collected every eight to twelve hours over twenty-four to forty-eight hours before confidently excluding malaria. Now let us line up our four classic Plasmodium species plus simian Plasmodium knowlesi and tick-borne Babesia microti!",
    },
    {
      id: "mb9-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Start with Public Enemy Number One on the hematology and microbiology bench: Plasmodium falciparum! What makes it a life-threatening emergency, and what classic thin-smear clues scream falciparum immediately?",
    },
    {
      id: "mb9-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Plasmodium falciparum invades red cells of ALL ages, causing explosive hyperparasitemia, microvascular sequestration, massive hemolysis, blackwater fever, and cerebral malaria! Infected red cells stay NORMAL in size with NO Schuffners dots. Watch for delicate multiple rings per cell, marginal applique or accole forms, headphone double chromatin dots, and crescent or banana-shaped gametocytes!",
    },
    {
      id: "mb9-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Wait, why do we usually see ONLY ring trophozoites and maybe banana gametocytes in peripheral blood for Plasmodium falciparum, with almost zero schizonts?",
    },
    {
      id: "mb9-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Because mature falciparum trophozoites and schizonts stick tightly to deep capillary endothelium in vital organs! So if you actually see Plasmodium falciparum schizonts in peripheral blood, that signals overwhelming life-threatening parasitemia! Now contrast that with the two relapsing twins, Plasmodium vivax and Plasmodium ovale. What do those two share?",
    },
    {
      id: "mb9-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Both Plasmodium vivax and Plasmodium ovale infect young reticulocytes, so infected red cells look ENLARGED with pink Schuffners dots, and all stages appear on the smear! Both form dormant liver hypnozoites causing true relapse months later unless treated with primaquine or tafenoquine after G six P D screening!",
    },
    {
      id: "mb9-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Spot on! Separate them on thin smear by shape: Plasmodium vivax shows wildly irregular amoeboid trophozoites and twelve to twenty-four merozoites in schizonts, whereas Plasmodium ovale stretches red cells into oval, fimbriated, comet shapes with compact trophozoites and about eight merozoites. Next, what about seventy-two-hour quartan Plasmodium malariae and Southeast Asian Plasmodium knowlesi?",
    },
    {
      id: "mb9-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Plasmodium malariae infects older normal-sized red cells with no Schuffners dots! Its signature textbook pictures are band-form trophozoites stretching across the cell and daisy-head or rosette schizonts holding six to twelve merozoites around dark pigment. Watch out for Southeast Asian Plasmodium knowlesi too: young rings mimic falciparum while mature forms mimic malariae bands on a twenty-four-hour cycle!",
    },
    {
      id: "mb9-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Now here is the ultimate blood parasite look-alike exam trap: Babesia microti, transmitted by the Ixodes scapularis deer tick in eastern North America or via blood transfusion! Its tiny intracellular rings mimic Plasmodium falciparum, especially in splenectomized or elderly patients. What TWO morphological hallmarks tell you it is Babesia instead of falciparum?",
    },
    {
      id: "mb9-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "First, Babesia microti forms pathognomonic Maltese Cross tetrads of four pear-shaped merozoites, often with extracellular rings! Second, Babesia has ZERO golden-brown hemozoin pigment! And lock in our Canadian Rapid Diagnostic Test rule: R D T antigen strips for H R P two and p L D H NEVER replace thick and thin smears, because R D T misses non-falciparum species, low parasitemia, and H R P two deletions, cannot quantify percent parasitemia, and stays positive weeks after cure!",
    },
    // ==================== CHAPTER 2 (10 turns) ====================
    {
      id: "mb9-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Plus in Canada, if a non-immune traveller has Plasmodium falciparum at two percent parasitemia or higher, or any severe clinical signs, that immediate STAT critical call unlocks intravenous artesunate through the Canadian Malaria Network! Now let us shift over to the stool O and P bench and our second big analogy: the Canadian S A F Preservation Station!",
    },
    {
      id: "mb9-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Older American review books still talk nonstop about two-vial formalin plus mercuric chloride P V A fixative, Maya. Why did Canadian laboratories transition to S A F, and what makes S A F such a genius single-vial workhorse?",
    },
    {
      id: "mb9-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "S A F stands for Sodium Acetate, Acetic Acid, and Formalin, and it is Canada's gold-standard single-vial mercury-free fixative! No toxic mercury disposal, and ONE vial works for BOTH formalin-ethyl acetate sedimentation concentration to catch helminth ova, larvae, and coccidia, AND permanent Iron Hematoxylin or Modified Trichrome smears for protozoan trophozoites and cysts! Just coat the glass slide with Mayer albumin adhesive first so S A F-fixed stool sticks tightly during staining.",
    },
    {
      id: "mb9-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And how many stool O and P specimens do we collect in Canada, and which stool samples must we reject immediately at accessioning?",
    },
    {
      id: "mb9-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Collect THREE stool specimens on alternate days within ten days because intestinal protozoa shed intermittently in showers! Always reject specimens contaminated with barium sulfate, mineral oil, bismuth, or urine, and reject old unpreserved stools sitting around for hours, because fragile motile trophozoites disintegrate within thirty minutes unless immediately placed into S A F fixative! Now let us tour the VIP intestinal and urogenital protozoa starting with Giardia duodenalis.",
    },
    {
      id: "mb9-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Giardia duodenalis, also known as Giardia lamblia, is classic Canadian backcountry beaver fever and daycare foul-smelling fatty steatorrhea! Under the microscope, its pear-shaped binucleate trophozoite stares right back at you like an old man face with two nuclei, a sucking disk, eight flagella, and falling-leaf motility on fresh wet mount, while its oval cyst holds up to four nuclei, longitudinal axonemes, and curved median bodies!",
    },
    {
      id: "mb9-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Love that image! Next is a classic CAMLPR look-alike showdown: invasive pathogenic Entamoeba histolytica versus harmless commensal Entamoeba coli! How do you separate their trophozoites and cysts on a permanent Iron Hematoxylin or Trichrome stain?",
    },
    {
      id: "mb9-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Entamoeba histolytica is the clean killer: finely granular cytoplasm, even peripheral chromatin, central bull's-eye karyosome, and the smoking gun, INGESTED RED BLOOD CELLS! Its mature cyst has FOUR OR FEWER nuclei with blunt chromatoid bars. Harmless Entamoeba coli has dirty vacuolated cytoplasm full of bacteria, coarse chromatin, an eccentric karyosome, and up to EIGHT cyst nuclei with splintered bars!",
    },
    {
      id: "mb9-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Bonus Canadian twenty twenty-six nuance: without ingested red blood cells, Entamoeba histolytica looks microscopically identical to non-pathogenic Entamoeba dispar, so Canadian labs report Entamoeba histolytica or dispar complex on microscopy and use stool antigen E I A or multiplex parasite P C R to confirm true Entamoeba histolytica! Now what happens when a routine trichrome misses tiny four to six micrometer coccidian oocysts in an immunocompromised patient with watery diarrhea?",
    },
    {
      id: "mb9-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Run a Modified Kinyoun Acid-Fast stain! Cryptosporidium parvum and hominis light up as bright pink-red acid-fast oocysts measuring four to six micrometers, resist pool chlorine, and cause internal autoinfection! Slightly larger eight to ten micrometer Cyclospora cayetanensis oocysts autofluoresce under ultraviolet light! And remember urogenital Trichomonas vaginalis: jerky motile flagellate with NO cyst stage, where Canadian labs prefer high-sensitivity N A A T!",
    },
    // ==================== CHAPTER 3 (10 turns) ====================
    {
      id: "mb9-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Every single protozoan nailed! Now let us glide right into the Helminth Egg and Larva Gallery. Starting with the most common helminth in Canadian children, Enterobius vermicularis pinworm: why does routine S A F stool O and P miss almost every pinworm case?",
    },
    {
      id: "mb9-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Because the gravid female pinworm crawls out onto the perianal skin at night to lay her eggs instead of dropping them inside the fecal stream! So you collect an early-morning clear Scotch-tape or cellulose-tape perianal paddle prep BEFORE the child bathes or has a bowel movement. Under the microscope, Enterobius vermicularis eggs are unmistakable: colourless, asymmetric, flattened on one side like a capital letter D, and already embryonated with a coiled larva inside!",
    },
    {
      id: "mb9-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "And because those eggs are immediately infectious, pinworm is one of the easiest parasites to spread between daycare kids and even on lab benches if you skip hand hygiene! Now contrast that with giant roundworm Ascaris lumbricoides and whipworm Trichuris trichiura.",
    },
    {
      id: "mb9-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Ascaris lumbricoides passes thick golden-brown fertile eggs coated in a bumpy, rough mammillated outer shell! Classic exam fact from Harr: fresh Ascaris eggs in stool CANNOT transmit infection directly in the laboratory because they must embryonate in warm soil first! Meanwhile, Trichuris trichiura whipworm lays gorgeous golden-brown barrel or football-shaped eggs capped by clear mucoid bipolar plugs at both ends!",
    },
    {
      id: "mb9-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Now compare the two major tapeworms tested on Canadian exams: Taenia species versus the broad fish tapeworm Diphyllobothrium latum, which actually turns up around Canadian freshwater lakes when people eat raw or undercooked fish!",
    },
    {
      id: "mb9-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Taenia saginata from beef and Taenia solium from pork have morphologically identical thick brown round eggs with a radially striated embryophore surrounding a six-hooked hexacanth oncosphere! You tell the adults apart by counting lateral uterine branches in a gravid proglottid, more than twelve to fifteen in beef Taenia saginata versus fewer than twelve in pork Taenia solium. CRITICAL LAB BIOHAZARD: ingesting Taenia solium eggs directly causes human neurocysticercosis, so treat unfixed Taenia stools with extreme caution!",
    },
    {
      id: "mb9-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Huge safety callout! And Diphyllobothrium latum has an oval yellowish-brown operculated egg with a little trapdoor lid on one end and an abopercular knob on the opposite pole. Why does hematology care about Diphyllobothrium latum?",
    },
    {
      id: "mb9-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Because the giant adult tapeworm competes directly for dietary Vitamin B twelve in the small intestine, causing megaloblastic macrocytic anemia with low serum Vitamin B twelve, elevated M C V, and hypersegmented neutrophils! Now what is the ONE intestinal nematode where you routinely see MOTILE LARVAE directly in stool instead of eggs?",
    },
    {
      id: "mb9-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Strongyloides stercoralis! Eggs hatch right inside the intestinal wall, so you find rhabditiform larvae in stool, featuring a short buccal cavity and a prominent genital primordium, rather than hookworm eggs! Strongyloides is famous for internal autoinfection, where larvae transform into infective filariform larvae inside the gut, causing fatal disseminated hyperinfection syndrome if a patient starts corticosteroids! Also remember the three nematodes that migrate through the lungs: Ascaris, hookworms Necator and Ancylostoma, and Strongyloides!",
    },
    {
      id: "mb9-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And tying into twenty twenty-six Canadian practice: many provincial and hospital labs now run automated Multiplex Stool Parasite P C R panels for Giardia, Cryptosporidium, Entamoeba histolytica, Cyclospora, and Dientamoeba fragilis as the rapid front-line screen, while keeping S A F microscopy for helminth eggs, Strongyloides larvae, and returning travellers with eosinophilia!",
    },
    // ==================== CHAPTER 4 (10 turns) ====================
    {
      id: "mb9-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Smooth transition right into our third big analogy: the Diagnostic Virology Cold-Chain and Serology Decoder! Let us start with specimen collection and biosafety, because pre-analytical swab and temperature mistakes ruin viral diagnostics before the analyzer even switches on!",
    },
    {
      id: "mb9-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Talk to me about Viral Transport Medium, or V T M, and Universal Transport Medium! What is inside V T M, which swabs are APPROVED, and which two swab materials are strictly BANNED on a virology bench?",
    },
    {
      id: "mb9-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "V T M contains buffered isotonic saline to protect p H, stabilizing protein like bovine serum albumin or gelatin to keep viral envelopes intact, plus antibiotics and antifungals to suppress bacterial and yeast overgrowth. Use plastic-shaft FLOCKED NYLON, Dacron, or rayon swabs! NEVER use calcium alginate swabs or wooden-shaft swabs! Calcium alginate inhibits Taq polymerase in P C R and inactivates enveloped viruses like herpes simplex, while wooden shafts leach toxic phenolic resins that kill viruses and poison P C R!",
    },
    {
      id: "mb9-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Plastic flocked nylon or Dacron into V T M, zero calcium alginate, zero wood! Now lock in the viral storage temperature trap and biosafety cabinet rule for CAMLPR.",
    },
    {
      id: "mb9-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Keep V T M specimens refrigerated at two to eight degrees Celsius if testing happens within forty-eight to seventy-two hours. If you must store them longer, freeze at ULTRA-LOW minus seventy degrees Celsius! NEVER freeze viral specimens at minus twenty degrees Celsius, because standard minus twenty frost-free cycles form ice crystals that shred lipid viral envelopes and wreck viral viability and R N A! And always open, vortex, and aliquot unfixed respiratory viral specimens inside a Class Two Biosafety Cabinet to contain infectious aerosols!",
    },
    {
      id: "mb9-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And in twenty twenty-six Canadian hospitals, traditional viral cell culture tubes and shell vials have largely retired from routine acute care, right? What replaced them?",
    },
    {
      id: "mb9-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Real-time Multiplex P C R and N A A T! Multiplex respiratory panels detect Influenza A and B, Respiratory Syncytial Virus, and SARS-CoV-two in hours with high sensitivity, targeted P C R detects herpes simplex, varicella-zoster, and enterovirus in C S F, and quantitative P C R monitors cytomegalovirus viral loads! Now let us decode H I V, Hepatitis B, and Hepatitis C serology!",
    },
    {
      id: "mb9-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Let us nail H I V Fourth-Generation Antigen and Antibody Combo Screening first! Why did Canada switch to fourth-generation assays, and what is the EXACT three-step confirmatory algorithm when a screen comes back reactive?",
    },
    {
      id: "mb9-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Fourth-generation H I V assays detect BOTH H I V one p twenty-four antigen around fourteen to eighteen days BEFORE antibodies appear AND H I V one and two antibodies, shrinking the window period! Reactive screen goes to H I V one and two antibody differentiation, replacing retired Western Blot! If differentiation is negative or indeterminate, immediately run H I V one R N A N A A T to catch ACUTE PRIMARY H I V!",
    },
    {
      id: "mb9-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Now hit me with the Hepatitis B Serology Decoder and the Hepatitis C Reflex R N A rule, because every CAMLPR candidate sees a Hepatitis B marker panel on exam day!",
    },
    // ==================== CHAPTER 5 (10 turns) ====================
    {
      id: "mb9-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Memorize four Hepatitis B keys! First, Hepatitis B surface antigen positive means ACTIVE infection, chronic if past six months. Second, Anti-H B s positive ALONE means VACCINATED immunity! Third, Anti-H B c I g M positive means ACUTE infection AND is the ONLY positive marker during the Hepatitis B WINDOW PERIOD when surface antigen cleared and Anti-H B s has not yet risen! Fourth, H B e antigen positive signals HIGH infectivity!",
    },
    {
      id: "mb9-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "And if BOTH Anti-H B s and total Anti-H B c are positive while surface antigen is negative, that patient recovered from past natural infection! Meanwhile, for Hepatitis C, a reactive Anti-H C V antibody screen only proves exposure and CANNOT tell active viremia apart from spontaneous clearance or cured infection! So twenty twenty-six Canadian provincial laboratories automatically perform REFLEX H C V R N A P C R on the same blood sample to confirm active infection immediately!",
    },
    {
      id: "mb9-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Look how cleanly twenty twenty-six Canadian standards connect across this entire module: STAT malaria thick and thin smears under two hours plus Canadian Malaria Network intravenous artesunate at two percent falciparum parasitemia, mercury-free single-vial S A F plus multiplex stool parasite P C R, V T M with flocked swabs at minus seventy degrees Celsius, multiplex respiratory and C S F P C R, fourth-gen H I V with acute R N A N A A T, and reflex H C V R N A!",
    },
    {
      id: "mb9-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "All right Maya, lock the doors and fire away! Hit me with a five-question rapid-fire oral CAMLPR drill spanning STAT malaria, stool O and P, helminths, and diagnostic virology! Zero hints!",
    },
    {
      id: "mb9-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Rapid-Fire One! A febrile traveller returns from Ghana. On a methanol-fixed thin smear, normal-sized red cells show delicate multiple rings per cell, applique marginal forms, double chromatin dots, and a banana gametocyte, with forty-two infected red cells holding sixty total rings out of one thousand red cells. Name the species, the EXACT percent parasitemia, and what separates it from Babesia microti!",
    },
    {
      id: "mb9-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Plasmodium falciparum! Exact parasitemia is FOUR POINT TWO percent because we count infected red blood cells, never individual rings, triggering an immediate STAT critical physician call and Canadian Malaria Network intravenous artesunate! Babesia microti differs by forming pathognomonic Maltese Cross tetrads and having ZERO golden-brown hemozoin malarial pigment! Bring on Two and Three!",
    },
    {
      id: "mb9-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Rapid-Fire Two and Three! Second: a returning traveller has enlarged red blood cells studded with pink Schuffners dots and amoeboid trophozoites; name the species and why the physician checks G six P D before radical cure! Third: on an S A F stool workup, how do you distinguish invasive Entamoeba histolytica from harmless Entamoeba coli, and which special stain catches four to six micrometer Cryptosporidium oocysts missed on routine trichrome?",
    },
    {
      id: "mb9-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Number Two is Plasmodium vivax, which forms dormant liver hypnozoites causing true relapse, so G six P D screening protects against severe hemolysis before primaquine or tafenoquine! Number Three: Entamoeba histolytica shows ingested red blood cells inside a clean trophozoite with a bull's-eye karyosome and four or fewer cyst nuclei, whereas Entamoeba coli shows dirty cytoplasm, an eccentric karyosome, and up to eight cyst nuclei! And Cryptosporidium requires a Modified Kinyoun Acid-Fast stain lighting up bright pink-red oocysts!",
    },
    {
      id: "mb9-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Rapid-Fire Four and Five to close out Module Nine! Fourth: a child has midnight perianal itching and an adult sushi lover has Vitamin B twelve megaloblastic anemia; match the exact specimen or egg and parasite for both, plus name the stool nematode diagnosed by motile larvae! Fifth: why do we reject a wooden-shaft calcium alginate viral swab frozen at minus twenty degrees Celsius, and which SINGLE marker confirms Hepatitis B during the Window Period?",
    },
    {
      id: "mb9-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Perianal itching is Enterobius vermicularis pinworm diagnosed by early-morning Scotch-tape prep showing D-shaped ova; Vitamin B twelve anemia is Diphyllobothrium latum with operculated eggs; and motile rhabditiform larvae in stool scream Strongyloides stercoralis with autoinfection risk! For virology, wood and calcium alginate poison P C R and inactivate enveloped viruses, minus twenty degrees Celsius shreds viral envelopes instead of minus seventy, and Anti-H B c I g M is the lone Hepatitis B Window Period marker! Five for five, Maya. See everyone in Module Ten!",
    },
  ],
  analogies: [
    {
      id: "mb9-a1",
      title: "STAT Malaria Emergency Radar (Blood Parasites & Babesia Look-Alike)",
      metaphorTitle:
        "The Dual-Screen Airport Radar: Wide-Net Thick Smear, Sniper-Scope Thin Smear & Maltese-Cross Impostor",
      everydayParallel:
        "Think of a STAT malaria workup like an airport emergency air-traffic radar tower. You launch the radar within 1 hour of drawing EDTA blood before the signal degrades! Screen 1 (Thick Smear) strips away the cloud cover (lyses RBCs in water with NO methanol fixation) to scan 20–40× more airspace at once—maximum sensitivity to catch even a single rogue intruder! Screen 2 (Thin Smear) locks the aircraft crisp inside methanol-fixed intact RBCs to read the exact tail number (species ID) and count what percentage of planes are hijacked (% parasitemia = infected RBCs per 1,000 RBCs × 100—counting hijacked planes, NOT passengers inside!). Spot normal RBCs packed with multiple delicate rings, marginal appliqué hangers, and banana flares? Sound the STAT emergency siren for Plasmodium falciparum! Spot a 4-point Maltese Cross with ZERO dark pigment? That's tick-borne impostor Babesia microti!",
      labReality:
        "Collect EDTA whole blood immediately (never wait for a fever spike) and make BOTH thick and thin smears within 1 hour (prolonged EDTA causes RBC crenation, loss of Schüffner's stippling, parasite distortion, and microgametocyte exflagellation). Thick smear: unfixed (lysed/dehemoglobinized during Giemsa staining) → most sensitive screen for low parasitemia. Thin smear: methanol-fixed → exact species ID and % parasitemia = (infected RBCs / 1,000 RBCs) × 100 (count parasitized RBCs, NOT individual rings when multiple rings occupy 1 cell!). Report ANY positive malaria smear IMMEDIATELY as a STAT critical value to the physician; if initial smears are negative, collect 2 more sets q8–12 h over 24–48 h before excluding malaria. P. falciparum (emergency!): normal-sized RBCs, delicate multiple rings/cell, appliqué/accolé marginal forms, double chromatin dots (" +
        "\"headphones\"), crescent/banana gametocytes (days 7–10), NO peripheral schizonts unless severe hyperparasitemia (microvascular sequestration → cerebral malaria, blackwater fever). P. vivax & P. ovale: enlarged young RBCs, Schüffner's dots, all stages seen, dormant liver hypnozoites causing true relapse (requires G6PD check before primaquine/tafenoquine); P. vivax = amoeboid trophozoites, P. ovale = oval/fimbriated RBCs. P. malariae: normal RBCs, band trophozoites, 6–12 merozoite daisy-head/rosette schizonts, 72 h quartan fever. P. knowlesi (SE Asia, 24 h): mimics P. falciparum rings + P. malariae bands. Babesia microti (Ixodes scapularis tick / transfusion): intracellular rings + pathognomonic Maltese Cross tetrads, extracellular forms, ZERO hemozoin pigment! Rapid Malaria Antigen RDT (HRP2/pLDH) is a rapid adjunct ONLY—NEVER replaces thick & thin smears!",
      svgType: "parasitology-malaria-virology",
      keyTakeaways: [
        "Pre-Analytical STAT Rule: Prepare EDTA thick (unfixed, lysed = highest sensitivity) + thin (methanol-fixed = species ID & % parasitemia) smears within 1 hour! Repeat q8–12 h × 3 sets over 24–48 h if initially negative.",
        "% Parasitemia Formula: (Number of INFECTED RBCs ÷ 1,000 RBCs) × 100 — count infected RBCs, NEVER individual rings inside multiply infected cells! Call physician STAT immediately!",
        "P. falciparum Emergency: Normal RBCs, no Schüffner's dots, multiple delicate rings/RBC, appliqué/accolé forms, double chromatin dots, banana/crescent gametocytes, no peripheral schizonts unless severe!",
        "P. vivax / P. ovale vs. P. malariae: Enlarged RBCs + Schüffner's dots + liver hypnozoite relapse (vivax = amoeboid; ovale = oval/fimbriated) vs. P. malariae normal RBCs + band trophozoites + daisy-head rosette schizonts (72 h).",
        "Babesia microti vs. Malaria RDT Trap: Babesia = Ixodes tick/transfusion, pathognomonic Maltese Cross tetrads, ZERO hemozoin pigment! RDT (HRP2/pLDH) NEVER replaces thick/thin smears (misses non-falciparum, pfhrp2 deletions, cannot quantify %, stays positive post-treatment)!",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian STAT Malaria <2 h Turnaround, RDT Adjunct Rules & Canadian Malaria Network (CMN) IV Artesunate",
        legacyNote:
          "Legacy workflows sometimes delayed malaria smears until morning shifts, skipped quantitative % parasitemia, or treated RDT alone as sufficient screening.",
        modernRule:
          "Under IQMH / PHAC Canadian Malaria Network (CMN) standards, malaria is a 24/7 STAT emergency requiring RDT + mandatory Thick & Thin Giemsa smears with species ID and quantitative % parasitemia reported directly to the clinician within <2 hours! Non-immune Canadian travellers with P. falciparum ≥2% parasitemia (or clinical severity) meet severe malaria criteria requiring urgent IV artesunate accessed via CMN centres—and malaria is nationally notifiable in Canada!",
      },
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2 Blood Parasites, pp. 78–79); Harr Medical Laboratory Science Review (Ch. 7 Parasitology Q25, Q30, Q67); QRC Clinical Microbiology Review (pp. 259–260); IQMH & Canadian Malaria Network (CMN) Guidelines; CAMLPR SC-4, PT-5, EI-1, RC-3.",
    },
    {
      id: "mb9-a2",
      title:
        "Stool O&P & Tissue Parasites (Canadian SAF Workflow, Protozoa & Helminths)",
      metaphorTitle:
        "The Canadian SAF Single-Vial Time Capsule: Old-Man Faces, Clean vs. Messy Amoebae & Perianal Scotch-Tape Night Shifts",
      everydayParallel:
        "Picture Canadian stool parasitology like preserving a crime scene in a mercury-free SAF time capsule! Because intestinal parasites shed in unpredictable 'showers,' you collect 3 SAF vials on alternate days—one bottle feeds BOTH the heavy sedimentation funnel (FEA concentration for eggs and larvae) AND the high-resolution Iron Hematoxylin/Trichrome microscope slide (glued down with albumin)! Inside, every culprit wears a signature disguise: Giardia grins back with a pear-shaped binucleate 'old man face' tumbling like a falling leaf; invasive Entamoeba histolytica hides stolen red blood cells inside clean cytoplasm with ≤4 cyst nuclei while messy Entamoeba coli hoards bacteria and up to 8 nuclei; tiny Cryptosporidium vanishes on trichrome until Modified Kinyoun Acid-Fast lights it bright neon pink; and pinworm Enterobius sneaks out at midnight, caught only by an early-morning Scotch-tape trap!",
      labReality:
        "SAF (Sodium Acetate-Acetic Acid-Formalin) is Canada's standard single-vial mercury-free O&P fixative (replaces toxic mercuric chloride PVA) compatible with BOTH formalin-ethyl acetate (FEA) sedimentation concentration and permanent Iron Hematoxylin / Modified Trichrome staining (requires albumin-coated slides for adherence!). Collect 3 stool specimens on alternate days (within 10 days) for intermittent shedding; reject barium/oil/urine-contaminated specimens or old unpreserved liquid stools (motile trophozoites lyse within 30 min). Protozoa: Giardia duodenalis (pear-shaped binucleate trophozoite, falling-leaf motility, sucking disk, 8 flagella; oval 4-nucleus cyst with axonemes & curved median bodies—beaver fever/steatorrhea); Entamoeba histolytica (ingested RBCs in trophozoite, clean cytoplasm, central bull's-eye karyosome, ≤4 cyst nuclei, blunt chromatoid bars; EIA/PCR separates from morphologically identical non-pathogenic E. dispar!) vs. non-pathogenic Entamoeba coli (dirty cytoplasm with bacteria, eccentric karyosome, >4 up to 8 cyst nuclei, splintered chromatoid bars); Cryptosporidium parvum/hominis (4–6 µm acid-fast oocysts, bright pink-red on Modified Kinyoun AFB—missed on routine trichrome!; compare 8–10 µm UV-autofluorescent Cyclospora cayetanensis); Trichomonas vaginalis (jerky motile urogenital flagellate, NO cyst stage—NAAT preferred!). Helminths: Enterobius vermicularis (early-morning Scotch-tape perianal prep BEFORE bathing → D-shaped flattened-one-side ova); Ascaris lumbricoides (bumpy mammillated fertile egg—needs soil embryonation, NOT directly lab-transmitted from fresh stool!); Trichuris trichiura (barrel-shaped egg with bipolar plugs); Taenia spp. (thick radially striated embryophore with 6-hooked oncosphere—T. solium eggs pose direct fecal-oral neurocysticercosis hazard!); Diphyllobothrium latum (operculated egg from raw freshwater fish → Vitamin B₁₂ megaloblastic anemia!); Strongyloides stercoralis (rhabditiform larvae passed directly in stool, internal autoinfection → fatal steroid hyperinfection!).",
      svgType: "parasitology-malaria-virology",
      keyTakeaways: [
        "Canadian SAF Single-Vial O&P: Mercury-free Sodium Acetate-Acetic Acid-Formalin works for BOTH FEA concentration AND Iron Hematoxylin/Trichrome (coat slide with albumin!); collect 3 specimens on alternate days; reject barium or old unpreserved stools!",
        "Giardia & Entamoeba Distinction: Giardia = binucleate 'old man face' falling-leaf trophozoite + 4-nucleus oval cyst w/ median bodies; E. histolytica = ingested RBCs, bull's-eye karyosome, ≤4 cyst nuclei (EIA/PCR vs. E. dispar) vs. E. coli = dirty cytoplasm, eccentric karyosome, up to 8 cyst nuclei!",
        "Modified Kinyoun AFB & Urogenital Flagellate: Cryptosporidium (4–6 µm) & Cyclospora (8–10 µm, UV autofluorescent) are MISSED on routine trichrome—stain bright pink-red on Modified Kinyoun Acid-Fast! Trichomonas vaginalis = jerky motile trophozoite (no cyst) → Canadian NAAT!",
        "Helminth Signature Eggs: Enterobius = early-AM Scotch-tape perianal prep, D-shaped ova; Ascaris = mammillated (soil embryonation needed); Trichuris = barrel w/ bipolar plugs; Taenia = radially striated embryophore (T. solium cysticercosis lab hazard!); D. latum = operculated egg → Vitamin B₁₂ megaloblastic anemia!",
        "Strongyloides stercoralis Trap: Diagnosed by MOTILE RHABDITIFORM LARVAE in stool (short buccal cavity, prominent genital primordium—NOT eggs!), undergoes internal autoinfection (fatal hyperinfection with corticosteroids!), and migrates through lungs (with Ascaris & hookworms)!",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian SAF Mercury-Free O&P + Multiplex Stool Parasite PCR (with Targeted Microscopy)",
        legacyNote:
          "Older US textbooks emphasized toxic mercuric chloride PVA + 10% formalin two-vial kits and blanket 3-stool microscopy for every inpatient diarrhea case.",
        modernRule:
          "Canadian laboratories eliminated mercury PVA in favour of single-vial SAF fixative and increasingly deploy front-line Multiplex Stool Parasite PCR (detecting Giardia, Cryptosporidium, true E. histolytica vs. E. dispar, Cyclospora, and Dientamoeba fragilis with superior sensitivity), reserving SAF FEA concentration + permanent staining for returning travellers, persistent eosinophilia, immunocompromised hosts, and helminth ova/larvae workups (plus rejecting routine O&P on patients hospitalized >72 h!).",
      },
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2 Parasitology, pp. 72–86); Harr Medical Laboratory Science Review (Ch. 7 Parasitology Q24, Q26, Q62, Q68); Microbiology 100 Q&A (Q90–Q91); IQMH Parasitology Guidelines; CAMLPR SC-1, SC-7, PT-5, PT-6, EI-1.",
    },
    {
      id: "mb9-a3",
      title:
        "Diagnostic Virology & Bloodborne Viral Serology (VTM, BSC, Multiplex PCR, HIV/HBV/HCV)",
      metaphorTitle:
        "The Cold-Chain Viral Vault: Flocked Swab Passports, Minus-70 Deep Freeze & the Hepatitis B Window-Period Flashlight",
      everydayParallel:
        "Treat every viral specimen like delicate gourmet gelato shipping across Canada in a biosecure vault! Scoop it only with a plastic flocked nylon or Dacron swab into Viral Transport Medium (buffered saline, stabilizing protein, antibiotics)—wooden sticks and calcium alginate poison the PCR reaction and melt enveloped viruses on contact! Refrigerate at 2–8°C for quick transit or flash-freeze at −70°C, NEVER a frost-free −20°C kitchen freezer whose ice crystals shred viral envelopes! Open every respiratory vial behind the invisible air curtain of a Class II Biosafety Cabinet, then let rapid 2026 Multiplex PCR replace slow cell culture. Finally, decode bloodborne serology like a security timeline: 4th-gen HIV spots the p24 antigen alarm weeks early (backed up by HIV-1/2 differentiation and acute HIV-1 RNA), Anti-HBc IgM acts as the ONLY flashlight inside the dark Hepatitis B Window Period, and Reflex HCV RNA separates live Hepatitis C fire from cold past ashes!",
      labReality:
        "VTM/UTM (buffered saline + BSA/gelatin stabilizer + antibiotics/antifungals) requires plastic-shaft flocked nylon, Dacron, or rayon swabs—REJECT calcium alginate (inhibits Taq PCR polymerase & inactivates HSV/enveloped viruses) and wooden-shaft swabs (toxic phenolic resins inactivate viruses & inhibit PCR!). Storage: refrigerate at 2–8°C if tested within 48–72 h; long-term freeze at −70°C (NEVER −20°C—ice-crystal disruption destroys enveloped viruses & degrades viral RNA!). Process unfixed respiratory/viral aerosols in a Class II BSC. 2026 Canadian Molecular Shift: Multiplex Respiratory NAAT/PCR (Influenza A/B, RSV, SARS-CoV-2) and targeted PCR (CSF HSV-1/2, VZV, Enterovirus; quantitative CMV/EBV viral load) replaced routine viral cell culture! HIV 4th-Generation Ag/Ab Combo: detects HIV-1 p24 antigen (~14–18 days post-exposure) + HIV-1/2 antibodies → shrinks window period! Algorithm: Reactive 4th-gen screen → HIV-1/HIV-2 antibody differentiation assay (replaces retired Western Blot!) → if negative/indeterminate, immediately run HIV-1 RNA NAAT to catch acute primary HIV (p24+/RNA+/Ab−)! Hepatitis B Serology Decoder: HBsAg(+) = active infection (>6 mo = chronic); Anti-HBs(+) ALONE = vaccinated immunity; Anti-HBs(+) + Anti-HBc total(+) (HBsAg−) = resolved natural infection; Anti-HBc IgM(+) = acute infection AND sole marker in the HBV Window Period (HBsAg cleared, Anti-HBs not yet risen!); HBeAg(+) = active viral replication & high infectivity! Hepatitis C: Reactive Anti-HCV screen → Reflex HCV RNA PCR confirms active viremia vs. resolved/cured SVR!",
      svgType: "bsc-airflow",
      keyTakeaways: [
        "VTM & Swab Rejection Rules: Flocked nylon/Dacron plastic swabs in VTM (protein + antibiotics/antifungals). NEVER calcium alginate or wooden shafts (inhibit PCR & inactivate enveloped viruses)! Process aerosols inside a Class II BSC!",
        "Viral Cold-Chain Rule: Store VTM at 2–8°C (<48–72 h) or ultra-low −70°C for long-term freezing—NEVER −20°C (freeze-thaw ice crystals shred viral envelopes & degrade RNA)!",
        "2026 Canadian Molecular Shift: Multiplex Respiratory PCR (Influenza A/B, RSV, SARS-CoV-2) and HSV/VZV/Enterovirus/CMV PCR replaced slow viral cell culture & shell vials across Canadian hospital labs!",
        "HIV 4th-Gen 3-Step Algorithm: Detects HIV-1 p24 Ag + HIV-1/2 Ab (shrinks window period!) → Reactive screen → HIV-1/2 Antibody Differentiation (Western Blot RETIRED!) → Negative/indeterminate differentiation → HIV-1 RNA NAAT catches acute primary HIV!",
        "HBV Window Period & Reflex HCV RNA: HBsAg+ = active; Anti-HBs+ alone = vaccinated; Anti-HBc IgM+ = acute & ONLY positive marker in HBV Window Period!; HBeAg+ = high infectivity! Reactive Anti-HCV → Reflex HCV RNA PCR proves active viremia vs. cleared/cured infection!",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian Molecular Virology, 4th-Gen HIV Algorithm & Single-Sample Reflex HCV RNA Testing",
        legacyNote:
          "Legacy workflows relied on fragile viral cell culture tubes, 3rd-gen antibody-only HIV screens confirmed by slow Western Blots (which missed acute HIV!), and two-visit HCV testing where patients were lost before RNA confirmation.",
        modernRule:
          "In 2026 Canadian diagnostic virology, multiplex respiratory & CSF real-time PCR replaced routine cell culture; HIV diagnosis follows the 4th-gen Ag/Ab → HIV-1/2 differentiation → HIV-1 RNA NAAT algorithm; and Canadian provincial public health labs (e.g., PHO, BCCDC, LSPQ) automatically run single-sample REFLEX HCV RNA PCR on newly Anti-HCV reactive specimens to confirm active viremia and eliminate cascade-of-care drop-offs!",
      },
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2 Virology & Ch. 6 Immunology/Serology); Harr Medical Laboratory Science Review (Ch. 7 Virology & Ch. 6 Viral Serology); Microbiology 100 Q&A (Q27, Q65, Q79, Q98); PHAC Canadian HIV Testing & Hepatitis B/C Guidelines; CAMLPR SC-9, PT-10, EI-6, RC-5.",
    },
  ],
  decisionTrees: [
    {
      id: "mb9-tree-1",
      title:
        "STAT Malaria Thick/Thin Smear & Blood Parasite Escalation Tree",
      subtitle:
        "24/7 Canadian STAT bench algorithm covering 1-hour EDTA prep, thick vs. thin Giemsa smears, Plasmodium species ID, Babesia Maltese Cross rule-out, % parasitemia calculation, and Canadian Malaria Network IV artesunate triggers.",
      dacumCodes: ["SC-4", "PT-5", "EI-1", "EI-2", "RC-3", "RC-7"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "An Emergency Department physician orders a STAT Malaria Screen on a febrile traveller who returned to Canada 9 days ago from sub-Saharan Africa (Hb 96 g/L, Platelets 62 × 10⁹/L). A lavender-top EDTA tube arrives at accessioning. What is your FIRST pre-analytical and testing step?",
          analogyHint:
            "Activate the STAT Malaria Emergency Radar immediately—1-hour EDTA clock is ticking, and RDT NEVER flies solo!",
          options: [
            {
              label:
                "Immediately (<1 hour from venipuncture!) prepare BOTH unfixed Thick Smears (dehemoglobinized in water for sensitivity) and methanol-fixed Thin Smears (intact RBCs for speciation & % parasitemia) for Giemsa staining, plus run Malaria Antigen RDT (HRP2/pLDH) as a rapid adjunct.",
              nextId: "thick-screen",
              isBestPractice: true,
              feedback:
                "Gold-standard 2026 Canadian STAT malaria protocol! Preparing smears within 1 h preserves RBC size and Schüffner's stippling, and thick + thin smears remain mandatory alongside RDT.",
            },
            {
              label:
                "Run only a Malaria Rapid Diagnostic Test (HRP2/pLDH); if negative, cancel blood smears and release 'No Malaria Parasites Detected'.",
              nextId: "start",
              isBestPractice: false,
              feedback:
                "CRITICAL DIAGNOSTIC MISS! RDTs NEVER replace thick & thin smears—they miss low parasitemia, pfhrp2/3 gene deletions, non-falciparum species (P. ovale/malariae/knowlesi), and Babesia microti, and cannot calculate % parasitemia!",
            },
            {
              label:
                "Hold the EDTA tube in the fridge for 6 hours until day shift arrives, or wait for the patient's next fever spike before making blood films.",
              nextId: "start",
              isBestPractice: false,
              feedback:
                "PRE-ANALYTICAL & STAT EMERGENCY TRAP! Never wait for a fever spike and never delay smear prep >1 hour in EDTA (causes RBC crenation, loss of Schüffner's dots, parasite distortion, and potentially fatal delay in P. falciparum therapy!).",
            },
          ],
        },
        "thick-screen": {
          id: "thick-screen",
          prompt:
            "You stain the unfixed Thick Smear (dehemoglobinized) and methanol-fixed Thin Smear with Giemsa (pH 7.0–7.2) and examine ≥100–300 oil-immersion fields on the thick smear. What do you observe?",
          analogyHint:
            "The lysed Thick Smear is your 20–40× sensitivity screen—never fix it with methanol!",
          options: [
            {
              label:
                "Intracellular blood parasites are DETECTED on the thick smear → Immediately move to the methanol-fixed Thin Smear feathered edge for species ID & % parasitemia!",
              nextId: "thin-species",
              isBestPractice: true,
              feedback:
                "Positive screen! Now switch to your methanol-fixed Thin Smear sniper scope to speciate the parasite and calculate exact % parasitemia.",
            },
            {
              label:
                "No parasites seen after thorough thick and thin smear examination (and RDT negative), yet clinical suspicion remains high in this returning traveller.",
              nextId: "terminal-negative-repeat",
              isBestPractice: true,
              feedback:
                "Never exclude malaria on a single negative blood smear! Proceed to serial Canadian q8–12 h repeat collection instructions.",
            },
            {
              label:
                "Fix the thick smear in absolute methanol for 2 minutes first so the red blood cells stay brightly stained and intact during thick-smear scanning.",
              nextId: "thick-screen",
              isBestPractice: false,
              feedback:
                "TECHNICAL STAINING ERROR! Methanol-fixing a thick smear prevents RBC dehemoglobinization (water lysis), leaving an opaque stacked wall of red cells that hides parasites completely!",
            },
          ],
        },
        "thin-species": {
          id: "thin-species",
          prompt:
            "Inspect the methanol-fixed Thin Smear carefully: evaluate infected RBC size, Schüffner's stippling, ring multiplicity, trophozoite/schizont forms, gametocyte shape, and golden-brown hemozoin pigment. Which morphological pattern do you see?",
          analogyHint:
            "Check RBC size + Schüffner's dots + hemozoin pigment first to separate P. falciparum, P. vivax/ovale, P. malariae, and Babesia microti!",
          options: [
            {
              label:
                "NORMAL-sized RBCs, NO Schüffner's dots, delicate tiny rings with MULTIPLE rings/RBC, marginal appliqué/accolé forms, double chromatin dots, and crescent/banana gametocytes (no peripheral schizonts).",
              nextId: "pfalc-quant",
              isBestPractice: true,
              feedback:
                "EMERGENCY: Plasmodium falciparum identified! Immediately quantify exact % parasitemia per 1,000 RBCs on the thin smear!",
            },
            {
              label:
                "ENLARGED young RBCs studded with pink eosinophilic Schüffner's dots, all erythrocytic stages present (wildly amoeboid trophozoites = P. vivax; OR oval/fimbriated comet RBCs & compact trophozoites = P. ovale).",
              nextId: "terminal-vivax-ovale",
              isBestPractice: true,
              feedback:
                "Relapsing malaria twin confirmed (P. vivax or P. ovale)! Remember dormant liver hypnozoites require G6PD testing prior to primaquine/tafenoquine.",
            },
            {
              label:
                "NORMAL-sized RBCs, NO Schüffner's dots, thick cytoplasmic BAND-form trophozoites stretching across RBCs and neat DAISY-HEAD / ROSETTE schizonts (6–12 merozoites) with coarse dark pigment.",
              nextId: "terminal-malariae",
              isBestPractice: true,
              feedback:
                "Classic 72-hour quartan Plasmodium malariae! (Also verify travel history to exclude SE Asian P. knowlesi mimic!)",
            },
            {
              label:
                "NORMAL-sized RBCs with pleomorphic tiny intracellular & extracellular rings, pathognomonic 'MALTESE CROSS' tetrads (4 pear-shaped merozoites), and ZERO golden-brown hemozoin malarial pigment (tick exposure / recent transfusion!).",
              nextId: "terminal-babesia",
              isBestPractice: true,
              feedback:
                "Textbook Babesia microti! Zero hemozoin pigment + Maltese Cross tetrads distinguish Babesia from P. falciparum!",
            },
          ],
        },
        "pfalc-quant": {
          id: "pfalc-quant",
          prompt:
            "You confirm Plasmodium falciparum on the thin smear. Scanning 1,000 RBCs in the monolayer, you count 38 infected RBCs (14 of which contain 2 rings each, giving 52 individual rings total). How do you calculate % parasitemia and escalate?",
          analogyHint:
            "Count HIJACKED PLANES (infected RBCs), NOT passengers (individual rings)! And remember Canada's ≥2% CMN severe malaria threshold!",
          options: [
            {
              label:
                "Report 3.8% parasitemia (38 infected RBCs ÷ 1,000 RBCs × 100) — ≥2% Severe Malaria Threshold in a non-immune Canadian traveller! Phone physician STAT immediately with read-back & trigger CMN IV artesunate!",
              nextId: "terminal-pfalc-severe",
              isBestPractice: true,
              feedback:
                "100% textbook calculation and STAT life-saving escalation! 38 infected RBCs / 1,000 = 3.8% (≥2% severe P. falciparum threshold in Canada).",
            },
            {
              label:
                "Hypothetical alternate count: 8 infected RBCs per 1,000 RBCs (0.8% parasitemia) with no peripheral schizonts and stable vital signs.",
              nextId: "terminal-pfalc-uncomp",
              isBestPractice: true,
              feedback:
                "Even <2% P. falciparum is STILL an immediate STAT critical physician call and requires close inpatient monitoring & serial smears!",
            },
            {
              label:
                "Report 5.2% parasitemia by counting all 52 individual rings inside the 38 RBCs, and release routinely in the LIS without phoning the physician.",
              nextId: "pfalc-quant",
              isBestPractice: false,
              feedback:
                "DOUBLE CAMLPR TRAP! Always count INFECTED RBCs (38/1,000 = 3.8%), NEVER individual rings when multiple rings occupy one cell—AND every positive malaria smear is a mandatory STAT telephone critical value!",
            },
          ],
        },
        "terminal-pfalc-severe": {
          id: "terminal-pfalc-severe",
          prompt: "Severe Plasmodium falciparum STAT critical escalation complete.",
          isTerminal: true,
          outcomeTitle:
            "STAT CRITICAL EMERGENCY — Severe Plasmodium falciparum (3.8% Parasitemia, ≥2% CMN Threshold)",
          outcomeAction:
            "IMMEDIATELY telephone the Emergency/ICU physician (<2 h total turnaround!) with documented read-back: report 'Plasmodium falciparum detected, 3.8% parasitemia (counted as infected RBCs per 1,000 RBCs)'. Alert pharmacy/ID immediately: in non-immune Canadian travellers, ≥2% P. falciparum parasitemia (or any organ dysfunction/cerebral malaria/blackwater fever) meets severe malaria criteria requiring urgent IV artesunate accessed via the Canadian Malaria Network (CMN)! Perform serial follow-up smears q12–24 h to verify declining parasitemia (NEVER use HRP2 RDT to monitor clearance!), submit slides/blood to provincial PHL for confirmation, and report to Canadian Public Health (nationally notifiable!).",
          canadaRule:
            "IQMH / Canadian Malaria Network (CMN) Severe Malaria Guidelines (≥2% non-immune IV artesunate) & PHAC Nationally Notifiable Diseases; CAMLPR EI-1, RC-3, RC-7.",
        },
        "terminal-pfalc-uncomp": {
          id: "terminal-pfalc-uncomp",
          prompt: "Uncomplicated Plasmodium falciparum STAT reporting workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "STAT CRITICAL CALL — Plasmodium falciparum (<2% Parasitemia; Urgent Treatment & Monitoring)",
          outcomeAction:
            "EVEN when parasitemia is <2% (e.g., 0.8%), Plasmodium falciparum is a mandatory STAT telephone critical value (<2 h turnaround) because parasitemia can escalate exponentially within hours! Phone the physician immediately with read-back, verify absence of clinical severity criteria (cerebral signs, severe anemia, acidosis, AKI, hyperbilirubinemia), advise immediate antimalarial therapy (e.g., atovaquone-proguanil or artemether-lumefantrine if truly uncomplicated, or IV artesunate if any severe clinical feature appears), repeat thin smears q12–24 h until clear, and notify Canadian Public Health!",
          canadaRule:
            "IQMH STAT Malaria Reporting Standard (<2 h TAT) & PHAC Canadian Malaria Guidelines; CAMLPR EI-1, RC-3, RC-7.",
        },
        "terminal-vivax-ovale": {
          id: "terminal-vivax-ovale",
          prompt: "Relapsing Plasmodium vivax / ovale workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "STAT CRITICAL CALL — Plasmodium vivax / Plasmodium ovale (Schüffner's Dots & Hypnozoite Relapse)",
          outcomeAction:
            "Phone the clinician STAT with species ID and % parasitemia! Confirm morphological separation on methanol-fixed thin smear: P. vivax (enlarged RBCs, Schüffner's dots, markedly amoeboid trophozoites, 12–24 merozoites) vs. P. ovale (enlarged oval/fimbriated comet-shaped RBCs, Schüffner's dots, compact trophozoites, 4–12 [avg 8] merozoites). Remind clinical teams that BOTH species form dormant hepatic hypnozoites causing true relapse months later—radical cure requires primaquine or tafenoquine ONLY after quantitative G6PD deficiency screening rules out severe hemolytic risk! Submit confirmation slides to provincial PHL & notify Public Health.",
          canadaRule:
            "Elsevier MLS Review (pp. 78–79), Harr Q67 & PHAC / CMN Relapsing Malaria Guidelines; CAMLPR PT-5, EI-1, RC-3.",
        },
        "terminal-malariae": {
          id: "terminal-malariae",
          prompt: "Plasmodium malariae / P. knowlesi exclusion workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "STAT CRITICAL CALL — Plasmodium malariae (Band Forms & Daisy-Head Rosettes; Exclude P. knowlesi!)",
          outcomeAction:
            "Phone the clinician STAT with species ID and % parasitemia! P. malariae infects older/normal-sized RBCs (no Schüffner's dots, 72 h quartan cycle, band-form trophozoites, 6–12 merozoite daisy-head/rosette schizonts, no liver hypnozoites though chronic low-grade recrudescence occurs). CRITICAL TRAVEL CHECK: if the patient travelled to forested Southeast Asia (especially Malaysian Borneo), urgently flag possible simian Plasmodium knowlesi (24 h quotidian cycle mimicking P. malariae bands + P. falciparum rings with rapid fatal hyperparasitemia!) and refer immediately for provincial PHL species-specific PCR!",
          canadaRule:
            "Elsevier MLS Review (p. 79) & PHAC / CMN Malaria PCR Referral Standards; CAMLPR EI-1, EI-2, RC-3.",
        },
        "terminal-babesia": {
          id: "terminal-babesia",
          prompt: "Babesia microti differentiation and transfusion-safety workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "STAT CRITICAL CALL — Babesia microti (Maltese Cross Tetrads, ZERO Hemozoin Pigment!)",
          outcomeAction:
            "Phone the clinician STAT with Babesia species identification and exact % parasitemia! Confirm zero golden-brown hemozoin pigment, pleomorphic intracellular/extracellular rings, and pathognomonic Maltese Cross tetrads (distinguishing from P. falciparum—remember malaria RDT is NEGATIVE!). Babesia microti is transmitted by Ixodes scapularis ticks (often co-transmitted with Borrelia burgdorferi!) OR blood transfusion, causing life-threatening hemolysis in asplenic/elderly/immunocompromised patients (treated with atovaquone + azithromycin, NOT chloroquine!). If the patient received blood components within recent months, immediately notify Transfusion Medicine & Canadian Blood Services for recipient/donor lookback!",
          canadaRule:
            "Elsevier MLS Review (pp. 78, 115), Harr Q25, QRC (p. 259) & Canadian Blood Services Babesia Safety Protocol; CAMLPR EI-1, EI-2, RC-3, RC-7.",
        },
        "terminal-negative-repeat": {
          id: "terminal-negative-repeat",
          prompt: "Initial negative STAT malaria smear follow-up complete.",
          isTerminal: true,
          outcomeTitle:
            "Initial Thick & Thin Smears Negative — NEVER Exclude Malaria on One Set (Repeat q8–12 h × 3!)",
          outcomeAction:
            "Release the preliminary negative report promptly (<2 h STAT turnaround) with a mandatory Canadian clinical caveat: 'One negative malaria smear does NOT exclude malaria due to cyclical sequestration and low-density parasitemia. Collect two additional EDTA blood specimens at 8–12 hour intervals over 24–48 hours (total 3 negative sets) if clinical suspicion persists!' Ensure all follow-up smears are prepared within 1 hour of venipuncture and correlate with travel history, CBC (thrombocytopenia!), and provincial PCR referral if empiric antimalarials were already started.",
          canadaRule:
            "IQMH / PHAC Canadian Malaria Diagnostic Guidelines (3-Set Rule over 24–48 h); CAMLPR SC-4, EI-6, RC-3.",
        },
      },
    },
    {
      id: "mb9-tree-2",
      title:
        "Stool O&P (SAF / Modified AFB / Scotch Tape) & Diagnostic Virology (VTM / HIV / HBV / HCV) Tree",
      subtitle:
        "Integrated Canadian bench workflow covering SAF mercury-free O&P, protozoan vs. helminth traps, VTM swab/temperature rejection, 2026 multiplex PCR, 4th-gen HIV acute RNA, HBV Window Period, and Reflex HCV RNA.",
      dacumCodes: ["SC-1", "SC-7", "SC-9", "PT-6", "PT-10", "EI-6", "RC-5"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "Select the Canadian clinical bench challenge arriving in Microbiology & Virology today:",
          analogyHint:
            "Route either to the Canadian SAF Stool O&P & Helminth Gallery OR the Cold-Chain Virology & Serology Decoder!",
          options: [
            {
              label:
                "Parasitology Bench: Stool O&P in SAF fixative, nocturnal perianal itching, immunocompromised watery diarrhea, or returning traveller eosinophilia.",
              nextId: "stool-triage",
              isBestPractice: true,
              feedback:
                "Entering the Canadian SAF Single-Vial O&P & Helminth Gallery! Verify specimen preservation and clinical syndrome first.",
            },
            {
              label:
                "Diagnostic Virology & Serology Bench: Nasopharyngeal viral swab in VTM, CSF viral PCR, or bloodborne HIV / Hepatitis B / Hepatitis C serology panel.",
              nextId: "virology-triage",
              isBestPractice: true,
              feedback:
                "Entering the Cold-Chain Viral Vault & Serology Decoder! Check swab/temperature pre-analyticals and 2026 molecular/serologic algorithms.",
            },
          ],
        },
        "stool-triage": {
          id: "stool-triage",
          prompt:
            "Evaluate the incoming parasitology specimen and clinical presentation before processing:",
          analogyHint:
            "Remember Canada's SAF single-vial rule (3 alternate-day specimens), perianal Scotch tape for pinworm, and strict rejection of barium or old unpreserved stool!",
          options: [
            {
              label:
                "Three properly preserved SAF stool specimens (alternate days) for FEA concentration + permanent Iron Hematoxylin/Trichrome (or Modified Kinyoun AFB / Multiplex Parasite PCR) in a patient with persistent diarrhea/steatorrhea or dysentery.",
              nextId: "stool-protozoa",
              isBestPractice: true,
              feedback:
                "Compliant Canadian SAF collection! Remember to coat glass slides with albumin before staining SAF sediment for protozoa.",
            },
            {
              label:
                "Early-morning Scotch-tape perianal prep OR SAF stool FEA sediment showing characteristic helminth ova or motile larvae (eosinophilia / raw fish / international travel).",
              nextId: "stool-helminth",
              isBestPractice: true,
              feedback:
                "Excellent clinical triage—routing directly to the Helminth Egg & Larva Gallery!",
            },
            {
              label:
                "Accept a 16-hour-old unpreserved liquid stool contaminated with barium sulfate contrast and run routine trichrome to search for fragile amoebic trophozoites.",
              nextId: "stool-triage",
              isBestPractice: false,
              feedback:
                "PRE-ANALYTICAL REJECTION TRAP! Fragile trophozoites disintegrate within 30 min in unpreserved stool, and barium sulfate obscures all parasites for 5–10 days! Reject and request fresh SAF-preserved stool collected after barium clearance.",
            },
          ],
        },
        "stool-protozoa": {
          id: "stool-protozoa",
          prompt:
            "On SAF permanent Iron Hematoxylin/Trichrome, Modified Kinyoun AFB, or wet mount/NAAT, which protozoan pattern do you identify?",
          analogyHint:
            "Match 'old man face' (Giardia), ingested RBCs & ≤4 cyst nuclei (E. histolytica) vs. 8 nuclei (E. coli), and pink-red 4–6 µm acid-fast oocysts (Cryptosporidium)!",
          options: [
            {
              label:
                "Giardia duodenalis (pear-shaped binucleate 'old man face' falling-leaf trophozoite; oval 4-nucleus cyst w/ median bodies) OR invasive Entamoeba histolytica (ingested RBCs, bull's-eye karyosome, ≤4 cyst nuclei; EIA/PCR vs. E. dispar) vs. non-pathogenic E. coli (dirty cytoplasm, up to 8 nuclei).",
              nextId: "terminal-protozoa",
              isBestPractice: true,
              feedback:
                "Sharp protozoan microscopy! Always separate invasive E. histolytica cleanly from commensal E. coli and morphologically identical E. dispar.",
            },
            {
              label:
                "Routine trichrome is negative in an immunocompromised patient with profuse watery diarrhea → Perform Modified Kinyoun Acid-Fast stain revealing 4–6 µm bright pink-red oocysts (Cryptosporidium parvum/hominis; contrast 8–10 µm UV-autofluorescent Cyclospora) OR urogenital jerky Trichomonas vaginalis (NAAT preferred!).",
              nextId: "terminal-protozoa",
              isBestPractice: true,
              feedback:
                "High-yield stain catch! Routine trichrome/FEA misses Cryptosporidium—Modified Kinyoun AFB or multiplex parasite PCR nails it!",
            },
          ],
        },
        "stool-helminth": {
          id: "stool-helminth",
          prompt:
            "Examine your early-morning perianal Scotch-tape prep or SAF FEA concentration sediment. Which helminth finding do you identify?",
          analogyHint:
            "Match D-shaped AM tape (Enterobius), mammillated (Ascaris), bipolar plugs (Trichuris), striated embryophore (Taenia), operculated B₁₂ anemia (D. latum), or motile rhabditiform larvae (Strongyloides)!",
          options: [
            {
              label:
                "Early-AM Scotch tape: colourless D-shaped flattened-one-side ova (Enterobius vermicularis) OR FEA ova: bumpy mammillated (Ascaris), barrel w/ bipolar plugs (Trichuris), radially striated embryophore (Taenia spp.), or operculated egg w/ Vitamin B₁₂ anemia (Diphyllobothrium latum).",
              nextId: "terminal-helminth",
              isBestPractice: true,
              feedback:
                "Classic helminth morphology match! Remember T. solium neurocysticercosis lab hazard vs. Ascaris soil embryonation!",
            },
            {
              label:
                "Stool sediment shows motile RHABDITIFORM LARVAE (short buccal cavity, prominent genital primordium — NO eggs!) in a patient starting high-dose corticosteroids → Strongyloides stercoralis!",
              nextId: "terminal-helminth",
              isBestPractice: true,
              feedback:
                "CRITICAL ALERT! Strongyloides stercoralis undergoes internal autoinfection and risks fatal hyperinfection syndrome on corticosteroids!",
            },
          ],
        },
        "virology-triage": {
          id: "virology-triage",
          prompt:
            "Inspect the incoming virology request: choose either specimen collection/VTM cold-chain/molecular PCR OR bloodborne viral serology interpretation:",
          analogyHint:
            "Guard the VTM cold chain (flocked nylon/Dacron, 2–8°C or −70°C, NEVER wood/alginate or −20°C!) and decode HIV 4th-Gen / HBV Window Period / Reflex HCV!",
          options: [
            {
              label:
                "Respiratory / CSF Molecular Virology: Flocked nylon or Dacron plastic swab in VTM (kept 2–8°C <48–72 h or −70°C long-term), opened in a Class II BSC for 2026 Multiplex Respiratory NAAT/PCR (Flu A/B, RSV, SARS-CoV-2) or CSF HSV/VZV/Enterovirus PCR.",
              nextId: "terminal-vtm-pcr",
              isBestPractice: true,
              feedback:
                "100% compliant 2026 Canadian virology pre-analytical, biosafety, and molecular workflow!",
            },
            {
              label:
                "Bloodborne Viral Serology Panel: Interpret 4th-Gen HIV Ag/Ab reactive screens, Hepatitis B serologic stages (including Window Period!), or Reactive Anti-HCV screens.",
              nextId: "viral-serology",
              isBestPractice: true,
              feedback:
                "Routing straight to the Canadian HIV / HBV / HCV Serology Decoder!",
            },
            {
              label:
                "Accept a wooden-shaft calcium alginate nasopharyngeal swab that was stored in a −20°C frost-free freezer for 5 days and inoculate viral cell culture on an open bench.",
              nextId: "virology-triage",
              isBestPractice: false,
              feedback:
                "TRIPLE VIROLOGY VIOLATION! Calcium alginate & wooden shafts inhibit PCR and inactivate enveloped viruses; −20°C ice crystals destroy viral envelopes/RNA (must use −70°C!); and unfixed viral aerosols require a Class II BSC!",
            },
          ],
        },
        "viral-serology": {
          id: "viral-serology",
          prompt:
            "Decode the bloodborne viral serology pattern presented on the bench:",
          analogyHint:
            "HIV 4th-Gen reactive + Ab diff neg → HIV-1 RNA NAAT (acute HIV!); HBV Window Period = Anti-HBc IgM(+) ALONE; Anti-HCV+ → Reflex HCV RNA!",
          options: [
            {
              label:
                "HIV 4th-Gen Ag/Ab screen REACTIVE, HIV-1/HIV-2 antibody differentiation NEGATIVE/INDETERMINATE (recent 18-day exposure) → Run HIV-1 RNA NAAT! OR Anti-HCV REACTIVE → Reflex HCV RNA PCR!",
              nextId: "terminal-hiv-hcv",
              isBestPractice: true,
              feedback:
                "Textbook 2026 Canadian HIV & HCV molecular reflex cascade! Catches acute primary HIV (p24+/RNA+/Ab−) and active HCV viremia immediately.",
            },
            {
              label:
                "Hepatitis B panel shows HBsAg(−), Anti-HBs(−), Anti-HBc IgM(+), Anti-HBc total(+) [OR evaluate Anti-HBs(+) alone vs. HBsAg(+)/HBeAg(+)].",
              nextId: "terminal-hbv-decoder",
              isBestPractice: true,
              feedback:
                "You spotted the classic HBV Window Period flashlight (Anti-HBc IgM+ alone while HBsAg cleared and Anti-HBs has not yet risen)!",
            },
            {
              label:
                "Report a reactive 4th-gen HIV Ag/Ab screen with a negative HIV-1/2 differentiation assay as 'Confirmed False Positive — No Further Testing' (or send for legacy Western Blot).",
              nextId: "viral-serology",
              isBestPractice: false,
              feedback:
                "DANGEROUS ACUTE HIV MISS! Reactive 4th-gen (p24 Ag+) + negative antibody differentiation is the hallmark of highly infectious ACUTE PRIMARY HIV—NEVER dismiss as false positive and NEVER use retired Western Blot; immediately run HIV-1 RNA NAAT!",
            },
          ],
        },
        "terminal-protozoa": {
          id: "terminal-protozoa",
          prompt: "Canadian SAF stool protozoan diagnostic workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Pathogenic Protozoa Confirmed — SAF Single-Vial, Modified Kinyoun AFB & Multiplex PCR",
          outcomeAction:
            "Report definitively using Canadian SAF + molecular standards: Giardia duodenalis (binucleate pear-shaped 'old man face' falling-leaf trophozoite; oval 4-nucleus cyst w/ axonemes & median bodies; notify Public Health); Entamoeba histolytica (report definitive E. histolytica ONLY if ingested RBCs are seen OR stool EIA/multiplex PCR confirms over morphologically identical non-pathogenic E. dispar—otherwise report 'E. histolytica/dispar complex'; clearly distinguish non-pathogenic E. coli with up to 8 cyst nuclei & eccentric karyosome!); Cryptosporidium parvum/hominis (4–6 µm bright pink-red oocysts on Modified Kinyoun AFB; nationally notifiable; compare 8–10 µm UV-autofluorescent Cyclospora); Trichomonas vaginalis (jerky wet-mount trophozoite / high-sensitivity Canadian NAAT).",
          canadaRule:
            "IQMH Parasitology SAF SOP & PHAC Nationally Notifiable Enteric Parasites (Giardia, Cryptosporidium, Cyclospora, E. histolytica); CAMLPR SC-7, PT-5, EI-1, RC-5.",
        },
        "terminal-helminth": {
          id: "terminal-helminth",
          prompt: "Helminth egg & larva identification workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Helminth Pathogen Confirmed — Scotch-Tape Pinworm, B₁₂ Fish Tapeworm & Strongyloides Alert",
          outcomeAction:
            "Report exact stage and urgent clinical/safety alerts: Enterobius vermicularis (early-AM Scotch-tape D-shaped ova—immediately infectious, strict hygiene!); Ascaris lumbricoides (thick bumpy mammillated fertile egg—requires soil embryonation, NOT directly lab-transmitted from fresh stool!); Trichuris trichiura (barrel egg with clear bipolar plugs); Taenia spp. (thick radially striated embryophore with 6-hooked oncosphere—handle unfixed stool with strict precautions against T. solium neurocysticercosis!); Diphyllobothrium latum (operculated egg w/ abopercular knob—alert clinician to screen Vitamin B₁₂ megaloblastic anemia!); Strongyloides stercoralis (motile rhabditiform larvae in stool—urgently alert clinician of internal autoinfection & fatal steroid hyperinfection risk!).",
          canadaRule:
            "Elsevier MLS Review (pp. 74–86), Harr Parasitology Q26 & Q68, & Canadian Biosafety Standards; CAMLPR SC-1, PT-6, EI-5, RC-3.",
        },
        "terminal-vtm-pcr": {
          id: "terminal-vtm-pcr",
          prompt: "Diagnostic virology VTM & 2026 multiplex PCR workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Compliant 2026 Canadian Virology Workflow — VTM, −70°C Cold Chain, Class II BSC & Multiplex PCR",
          outcomeAction:
            "Maintain strict pre-analytical integrity: plastic-shaft flocked nylon or Dacron swab placed directly into VTM/UTM (buffered saline + stabilizing protein + antibiotics/antifungals; strictly reject calcium alginate & wooden shafts!), keep refrigerated at 2–8°C for ≤48–72 h or freeze at −70°C (NEVER −20°C!). Open/aliquot all unfixed respiratory specimens inside a certified Class II Biosafety Cabinet (BSC) to prevent aerosol exposure. Perform rapid 2026 Canadian Multiplex Respiratory NAAT/PCR (Influenza A/B, RSV, SARS-CoV-2) or CSF HSV-1/2, VZV, Enterovirus PCR (verify internal extraction/amplification control to rule out PCR inhibition!), replacing legacy viral cell culture!",
          canadaRule:
            "Canadian Biosafety Standard (Class II BSC), PHAC Respiratory Virus Surveillance & 2026 Canadian Molecular Virology SOPs; CAMLPR SC-9, PT-10, EI-6.",
        },
        "terminal-hiv-hcv": {
          id: "terminal-hiv-hcv",
          prompt: "HIV 4th-generation and HCV reflex RNA workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "2026 Canadian HIV 4th-Gen Acute RNA Cascade & Single-Sample Reflex HCV RNA Confirmation",
          outcomeAction:
            "For HIV: 4th-generation Ag/Ab combo detects HIV-1 p24 antigen (~14–18 days) + HIV-1/2 antibodies. Follow the mandatory 3-step algorithm: Reactive 4th-gen screen → HIV-1/HIV-2 antibody differentiation immunoassay (Western Blot is RETIRED!) → if negative/indeterminate, immediately perform HIV-1 RNA NAAT! Detectable HIV-1 RNA confirms ACUTE PRIMARY HIV-1 infection (highest transmission risk—urgent clinician notification & mandatory Canadian Public Health reporting!). For Hepatitis C: Reactive Anti-HCV indicates exposure only—Canadian provincial labs automatically run REFLEX HCV RNA PCR on the same specimen to confirm active viremia (needs DAA curative therapy + Public Health reporting) vs. undetectable RNA (spontaneous clearance or cured SVR!).",
          canadaRule:
            "PHAC Canadian HIV Screening & Testing Guide (4th-Gen + RNA NAAT) & Provincial Reflex HCV RNA Standards; CAMLPR PT-10, EI-6, RC-5, RC-7.",
        },
        "terminal-hbv-decoder": {
          id: "terminal-hbv-decoder",
          prompt: "Hepatitis B serology interpretation complete.",
          isTerminal: true,
          outcomeTitle:
            "Hepatitis B Serology Decoded — Window Period (Anti-HBc IgM+ ALONE!), Active vs. Vaccinated",
          outcomeAction:
            "Report exact Hepatitis B immune/infection status cleanly: (1) HBsAg(−), Anti-HBs(−), Anti-HBc IgM(+), Anti-HBc total(+) = ACUTE HEPATITIS B IN THE WINDOW PERIOD (HBsAg cleared below detection, Anti-HBs not yet risen—Anti-HBc IgM is the ONLY positive acute serologic marker!); (2) HBsAg(+) = active infection (acute if Anti-HBc IgM+, chronic if HBsAg persists >6 months with Anti-HBc IgG+); (3) Anti-HBs(+) ALONE (HBsAg−, Anti-HBc−) = VACCINATED IMMUNITY (recombinant HBsAg vaccine!); (4) Anti-HBs(+) + Anti-HBc total(+) (HBsAg−) = resolved natural infection; (5) HBeAg(+) = active viral replication & HIGH infectivity (high HBV DNA!). Notify Canadian Public Health for newly diagnosed active HBV!",
          canadaRule:
            "PHAC Hepatitis B Canadian Interpretation Guidelines & Mandatory Provincial Reporting; CAMLPR EI-1, EI-6, RC-5, RC-7.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "STAT Malaria Pre-Analytical SOP, Thick vs. Thin Smears & % Parasitemia",
      rule: "Draw lavender EDTA immediately (never wait for fever spike!) and prepare BOTH thick & thin smears within 1 hour (EDTA distorts morphology/Schüffner's dots >1 h!). Thick smear: UNFIXED (water-lysed/dehemoglobinized in Giemsa) = 20–40× most sensitive screen! Thin smear: METHANOL-FIXED = species ID & exact % parasitemia = (infected RBCs ÷ 1,000 RBCs) × 100! Report ANY positive malaria smear STAT to clinician (<2 h Canadian TAT); if negative, repeat q8–12 h × 3 sets over 24–48 h!",
      siValue:
        "EDTA Smear ≤1 h | STAT TAT <2 h | CMN Severe P. falciparum: ≥2% Parasitemia",
      examTrap:
        "Count INFECTED RBCs, NEVER individual rings when multiple rings share one cell! And RDT (HRP2/pLDH) NEVER replaces thick/thin smears (misses non-falciparum, pfhrp2 deletions, low density, cannot quantify %, stays positive weeks post-cure)!",
      is2026Update: true,
    },
    {
      category: "Plasmodium Species Differentiation & Babesia microti Look-Alike",
      rule: "P. falciparum: normal RBCs, NO Schüffner's dots, delicate multiple rings/RBC, appliqué/accolé marginal forms, headphone double chromatin dots, banana/crescent gametocytes, no peripheral schizonts unless severe! P. vivax & P. ovale: enlarged young RBCs, Schüffner's dots, liver hypnozoite relapse (check G6PD before primaquine!); vivax = amoeboid vs. ovale = oval/fimbriated! P. malariae: normal RBCs, band trophozoites, daisy-head/rosette schizonts (6–12 merozoites), 72 h! Babesia microti (Ixodes tick/transfusion): rings + Maltese Cross tetrads, ZERO hemozoin pigment!",
      siValue:
        "P. malariae: 72 h | P. vivax/ovale/falciparum: 48 h | P. knowlesi: 24 h",
      examTrap:
        "Babesia microti mimics P. falciparum rings—ZERO golden-brown hemozoin malarial pigment + pathognomonic Maltese Cross tetrads (and negative malaria RDT!) clinch Babesia! Watch SE Asian P. knowlesi mimicking P. malariae bands + P. falciparum rings!",
    },
    {
      category: "Canadian SAF Single-Vial O&P Workflow & Specimen Rejection",
      rule: "SAF (Sodium Acetate-Acetic Acid-Formalin) is Canada's mercury-free single-vial fixative replacing toxic PVA! Compatible with BOTH formalin-ethyl acetate (FEA) sedimentation concentration (ova/larvae/coccidia) AND permanent Iron Hematoxylin / Trichrome stain (requires albumin-coated slide!). Collect 3 specimens on alternate days (within 10 days) for intermittent shedding. Reject old unpreserved liquid stools (motile trophozoites lyse ≤30 min!) or barium/mineral oil/bismuth-contaminated specimens!",
      siValue:
        "3 SAF Specimens (Alternate Days / 10 d) | Unpreserved Trophozoites: ≤30 min",
      examTrap:
        "Many 2026 Canadian labs run Multiplex Stool Parasite PCR first-line for Giardia, Cryptosporidium, true E. histolytica vs. E. dispar, and Cyclospora—still keep SAF microscopy for helminths, returning travellers, and eosinophilia (reject inpatient O&P >72 h admission)!",
      is2026Update: true,
    },
    {
      category: "Intestinal & Urogenital Protozoa: Giardia, Entamoeba, Crypto & Trich",
      rule: "Giardia duodenalis: pear-shaped binucleate 'old man face' falling-leaf trophozoite (sucking disk, 8 flagella) + oval 4-nucleus cyst w/ axonemes & curved median bodies (beaver fever/steatorrhea). Entamoeba histolytica: invasive—ingested RBCs inside clean trophozoite, central bull's-eye karyosome, ≤4 cyst nuclei, blunt chromatoid bars (EIA/PCR vs. E. dispar!). Non-pathogenic Entamoeba coli: dirty cytoplasm, eccentric karyosome, >4 up to 8 cyst nuclei! Cryptosporidium (4–6 µm) & Cyclospora (8–10 µm, UV+): bright pink-red on Modified Kinyoun AFB! Trichomonas vaginalis: jerky wet-mount trophozoite (NO cyst) → Canadian NAAT!",
      siValue:
        "E. histolytica Cyst: ≤4 Nuclei | E. coli Cyst: 8 Nuclei | Crypto: 4–6 µm AFB+",
      examTrap:
        "Cryptosporidium oocysts are MISSED on routine FEA/trichrome—ALWAYS order Modified Kinyoun Acid-Fast (or multiplex parasite PCR)! Without ingested RBCs, microscopy CANNOT distinguish E. histolytica from harmless E. dispar!",
    },
    {
      category: "Intestinal Helminths: Pinworm, Nematodes, Tapeworms & Strongyloides",
      rule: "Enterobius vermicularis (pinworm): early-AM Scotch-tape perianal prep BEFORE bathing → colourless D-shaped flattened-one-side ova! Ascaris lumbricoides: thick bumpy mammillated fertile egg (needs soil embryonation—NOT directly lab-infectious from fresh stool!). Trichuris trichiura: barrel/football egg w/ bipolar plugs. Taenia spp.: thick brown radially striated embryophore w/ 6-hooked oncosphere (T. solium eggs = direct neurocysticercosis lab hazard!). Diphyllobothrium latum: operculated egg (raw freshwater fish) → Vitamin B₁₂ megaloblastic anemia! Strongyloides stercoralis: motile rhabditiform larvae in stool (internal autoinfection → steroid hyperinfection!).",
      siValue:
        "D. latum: Low Vitamin B₁₂ (<150 pmol/L), High MCV (>100 fL) | Lung Migration: Ascaris, Hookworms, Strongyloides",
      examTrap:
        "Routine stool O&P misses Enterobius vermicularis (use early-AM Scotch tape!), and Strongyloides stercoralis passes LARVAE (not eggs!) in stool—NEVER miss Strongyloides before corticosteroids!",
    },
    {
      category: "Diagnostic Virology: VTM Swabs, Cold Chain (−70°C) & 2026 Multiplex PCR",
      rule: "Collect viral swabs with plastic-shaft FLOCKED NYLON, Dacron, or rayon tips into VTM/UTM (buffered saline + protein stabilizer + antibiotics/antifungals). Store VTM at 2–8°C for short-term (≤48–72 h) or freeze at −70°C long-term! Process unfixed respiratory/viral specimens inside a Class II Biosafety Cabinet (BSC)! In 2026 Canada, Multiplex Respiratory NAAT/PCR (Influenza A/B, RSV, SARS-CoV-2) and targeted CSF/blood PCR (HSV-1/2, VZV, Enterovirus, quantitative CMV) replaced traditional viral cell culture!",
      siValue:
        "Short-Term VTM: 2–8°C (≤48–72 h) | Long-Term Freeze: −70°C (NEVER −20°C!)",
      examTrap:
        "NEVER use calcium alginate or wooden-shaft swabs (inhibit Taq PCR & inactivate enveloped viruses like HSV!), and NEVER freeze viral specimens at −20°C (frost-free ice crystals shred viral envelopes & degrade RNA)!",
      is2026Update: true,
    },
    {
      category: "HIV 4th-Generation Ag/Ab Combo & Acute HIV-1 RNA NAAT Algorithm",
      rule: "4th-generation HIV immunoassays simultaneously detect HIV-1 p24 antigen (appears ~14–18 days post-infection, BEFORE antibodies!) AND HIV-1/HIV-2 antibodies—dramatically shrinking the diagnostic window period! 2026 Canadian 3-step algorithm: (1) Reactive 4th-gen Ag/Ab screen → (2) HIV-1/HIV-2 antibody differentiation immunoassay (replaces retired Western Blot!) → (3) If differentiation is NEGATIVE or INDETERMINATE, immediately perform HIV-1 RNA NAAT to diagnose highly infectious ACUTE PRIMARY HIV-1 infection!",
      siValue: "HIV-1 p24 Antigen Window: ~14–18 Days | Western Blot: RETIRED",
      examTrap:
        "A reactive 4th-gen screen with a NEGATIVE HIV-1/2 antibody differentiation test is NOT a false positive until HIV-1 RNA NAAT is negative—it is the textbook signature of acute primary HIV (p24+/RNA+/Ab−)!",
      is2026Update: true,
    },
    {
      category: "Hepatitis B Serology Decoder (Window Period!) & Reflex HCV RNA",
      rule: "HBV Decoder: HBsAg(+) = active infection (acute if Anti-HBc IgM+, chronic if >6 mo); Anti-HBs(+) ALONE = vaccinated immunity (HBsAg−, Anti-HBc−); Anti-HBs(+) + Anti-HBc total(+) = resolved natural infection; Anti-HBc IgM(+) = acute infection AND the ONLY positive serologic marker in the HBV Window Period (HBsAg cleared, Anti-HBs not yet risen!); HBeAg(+) = high viral replication & infectivity! Hepatitis C: Reactive Anti-HCV proves exposure only → Canadian single-sample REFLEX HCV RNA PCR confirms active viremia vs. resolved/cured infection!",
      siValue:
        "HBV Window Period: HBsAg(−), Anti-HBs(−), Anti-HBc IgM(+) | Chronic HBV: HBsAg >6 mo",
      examTrap:
        "Never confuse Vaccinated HBV (Anti-HBs+ ALONE) with Resolved Natural HBV (Anti-HBs+ AND Anti-HBc total+)! And NEVER report active Hepatitis C from Anti-HCV alone without confirmatory HCV RNA PCR!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "mb9-q01",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      stem: "A Canadian emergency department sends a lavender-top EDTA blood specimen at 02:30 for a STAT Malaria Screen on a febrile returned traveller. Which pre-analytical preparation and Giemsa staining protocol is REQUIRED under Canadian IQMH / CAMLPR standards?",
      options: [
        "Prepare BOTH unfixed Thick Smears (dehemoglobinized/lysed in water for maximal low-parasitemia sensitivity) AND methanol-fixed Thin Smears (intact RBCs for exact species ID and % parasitemia) within 1 hour of venipuncture; never rely on RDT alone, and collect 2 additional sets every 8–12 h over 24–48 h if the initial set is negative",
        "Hold the EDTA tube refrigerated until 08:00 day shift, fix both thick and thin smears in absolute methanol for 3 minutes to preserve red cell membranes, and exclude malaria if the first smear is negative",
        "Wait until the patient spikes a fever ≥39.5°C before drawing blood, prepare only a thin smear because thick smears cannot detect low parasitemia, and skip smears if the HRP2 rapid antigen test is negative",
        "Collect blood in a sodium citrate blue-top tube, fix the thick smear in acetone to prevent water lysis, and calculate % parasitemia directly from the dehemoglobinized thick film",
      ],
      correctIndex: 0,
      analogyRationale:
        "STAT Malaria Emergency Radar Pre-Analytical SOP! Prepare BOTH thick and thin smears from EDTA blood within 1 hour of venipuncture—prolonged EDTA distorts parasite rings, erases Schüffner's dots, and triggers false gametocyte exflagellation! Thick smears are NEVER methanol-fixed (water lysis dehemoglobinizes RBCs to scan 20–40× more blood = highest sensitivity!), whereas thin smears ARE methanol-fixed (preserving intact RBCs for exact speciation & % parasitemia). Never delay for a fever spike, never replace smears with RDT alone, and never rule out malaria on 1 negative set (collect 3 sets q8–12 h over 24–48 h)!",
      distractorNotes: [
        "Delaying smears >1 h in EDTA ruins morphology and delays life-saving therapy, fixing thick smears in methanol prevents RBC lysis and destroys sensitivity, and 1 negative smear never excludes malaria!",
        "Never wait for a fever spike to draw STAT malaria blood, thick smears are 20–40× MORE sensitive than thin smears, and RDTs miss non-falciparum species and pfhrp2 deletions!",
        "EDTA (not sodium citrate) is the standard anticoagulant, thick smears must remain unfixed to lyse in water, and % parasitemia is accurately counted on intact RBCs in the methanol-fixed thin smear!",
      ],
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2 Blood Parasites, p. 78); IQMH & Canadian Malaria Network (CMN) STAT Malaria Guidelines; CAMLPR SC-4, PT-5.",
      difficulty: "applied",
    },
    {
      id: "mb9-q02",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A 34-year-old non-immune Canadian traveller returns from West Africa with fever, headache, Hb 84 g/L, platelets 46 × 10⁹/L, and total bilirubin 64 µmol/L. The methanol-fixed thin Giemsa smear shows normal-sized RBCs without Schüffner's dots, delicate ring trophozoites with multiple rings inside single RBCs, appliqué (accolé) marginal forms, headphone-like double chromatin dots, a crescent/banana-shaped gametocyte, and no peripheral schizonts. Counting 1,000 RBCs in the monolayer, you observe 38 infected RBCs containing 52 total rings. What is the species, exact % parasitemia, and REQUIRED Canadian clinical escalation?",
      options: [
        "Plasmodium vivax; 5.2% parasitemia (count every individual ring); release routinely in the LIS and advise chloroquine monotherapy",
        "Plasmodium falciparum; 3.8% parasitemia (count 38 infected RBCs ÷ 1,000 × 100 — NEVER count individual rings!); phone the physician IMMEDIATELY as a STAT critical value (<2 h TAT) — ≥2% parasitemia in a non-immune Canadian traveller triggers severe malaria IV artesunate via the Canadian Malaria Network!",
        "Plasmodium falciparum; 5.2% parasitemia (52 rings ÷ 1,000 × 100); hold reporting until peripheral schizonts appear to confirm severity",
        "Plasmodium malariae; 3.8% parasitemia; notify clinician within 24 hours and order G6PD screening to eradicate liver hypnozoites",
      ],
      correctIndex: 1,
      analogyRationale:
        "STAT Malaria Emergency Radar + Canadian Malaria Network Severe Trigger! Normal-sized RBCs, NO Schüffner's dots, delicate multiple rings/RBC, appliqué/accolé rim forms, double chromatin dots, banana/crescent gametocyte, and absent peripheral schizonts (due to deep microvascular sequestration!) are pathognomonic for life-threatening Plasmodium falciparum! For % parasitemia, ALWAYS count INFECTED RBCs ('hijacked planes'), NEVER individual rings ('passengers'): 38 infected RBCs ÷ 1,000 RBCs × 100 = 3.8%! Under Canadian Malaria Network (CMN) guidelines, ≥2% P. falciparum parasitemia in a non-immune traveller is SEVERE MALARIA requiring an immediate STAT physician call (<2 h TAT) and urgent IV artesunate!",
      distractorNotes: [
        "P. vivax enlarges RBCs with Schüffner's dots and never forms banana gametocytes, 5.2% wrongly counts individual rings, and P. falciparum is widely chloroquine-resistant!",
        "5.2% is the classic CAMLPR calculation trap—multiply infected RBCs still count as 1 infected RBC (38/1,000 = 3.8%), and waiting for peripheral schizonts could kill the patient!",
        "P. malariae shows band trophozoites and daisy-head rosettes without banana gametocytes or liver hypnozoites, and malaria is always a STAT <2 h call—never 24 hours!",
      ],
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2, pp. 78–79, Q44, Q99); Harr Medical Laboratory Science Review (Ch. 7 Q30); Canadian Malaria Network (CMN) IV Artesunate Guidelines; CAMLPR EI-1, RC-3.",
      is2026Update: true,
      canadaUpdateNote:
        "In Canada, P. falciparum ≥2% parasitemia in non-immune travellers triggers urgent IV artesunate via the Canadian Malaria Network (CMN), with mandatory STAT reporting <2 hours and PHAC notifiable disease reporting.",
      difficulty: "case",
    },
    {
      id: "mb9-q03",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A returning traveller from South Asia presents with recurrent 48-hour paroxysms of chills and fever 5 months after completing initial acute antimalarial treatment. Thin Giemsa blood smears reveal enlarged pale reticulocytes studded with prominent pink eosinophilic Schüffner's dots and all erythrocytic stages, including markedly amoeboid trophozoites and schizonts containing 16–20 merozoites. Which pair of Plasmodium species shares BOTH Schüffner's dots and true liver-stage relapse, and how are they separated morphologically?",
      options: [
        "Plasmodium falciparum and Plasmodium malariae; separated by banana gametocytes vs. band forms",
        "Plasmodium malariae and Plasmodium knowlesi; separated by daisy-head rosettes vs. Maltese Cross tetrads",
        "Plasmodium vivax (markedly amoeboid trophozoites, 12–24 merozoites) and Plasmodium ovale (oval, fimbriated/comet-shaped enlarged RBCs, compact trophozoites, 4–12 [avg 8] merozoites); both infect young RBCs and form dormant liver hypnozoites requiring radical cure (primaquine/tafenoquine after G6PD screening!)",
        "Plasmodium vivax and Plasmodium falciparum; both infect senescent older RBCs and lack hepatic hypnozoites",
      ],
      correctIndex: 2,
      analogyRationale:
        "The Relapsing Twins! Both Plasmodium vivax and Plasmodium ovale preferentially invade young RBCs (reticulocytes), producing ENLARGED infected RBCs studded with true eosinophilic Schüffner's dots, displaying all blood stages simultaneously, and forming dormant hepatic hypnozoites that cause true relapse months or years later unless eradicated with primaquine or tafenoquine (ALWAYS screen for G6PD deficiency first to prevent catastrophic hemolytic crisis!). Morphologically, P. vivax displays wildly irregular amoeboid trophozoites and 12–24 merozoites, whereas P. ovale distorts RBCs into oval, fimbriated/comet shapes with compact trophozoites and ~8 merozoites!",
      distractorNotes: [
        "Neither P. falciparum nor P. malariae produces Schüffner's dots, enlarged RBCs, or hepatic hypnozoites (true relapse).",
        "Neither P. malariae nor P. knowlesi produces Schüffner's dots or true hypnozoite relapse, and Maltese Cross tetrads belong to Babesia microti!",
        "P. falciparum infects RBCs of all ages without Schüffner's dots or hypnozoites, while P. vivax specifically infects young RBCs (reticulocytes) and DOES form hypnozoites!",
      ],
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2, pp. 78–79, Q44); Harr Medical Laboratory Science Review (Ch. 7 Parasitology Q67); CAMLPR EI-1.",
      difficulty: "foundational",
    },
    {
      id: "mb9-q04",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      stem: "Compare two non-enlarged RBC blood parasite smears examined on the same day: Smear A (traveller with 72-hour quartan fever) displays normal-sized RBCs with cytoplasmic band-form trophozoites, 8-merozoite daisy-head/rosette schizonts, and coarse dark pigment; Smear B (asplenic camper from eastern Canada bitten by a deer tick) shows pleomorphic intracellular and extracellular rings, occasional four-merozoite 'Maltese Cross' tetrads, and ZERO golden-brown hemozoin pigment. What are the two organisms?",
      options: [
        "Smear A: Plasmodium ovale; Smear B: Plasmodium falciparum",
        "Smear A: Plasmodium vivax; Smear B: Leishmania donovani",
        "Smear A: Babesia microti; Smear B: Plasmodium malariae",
        "Smear A: Plasmodium malariae (band forms, daisy-head/rosette schizonts, 72 h cycle; note SE Asian P. knowlesi can mimic bands on a 24 h cycle!); Smear B: Babesia microti (Ixodes scapularis tick or transfusion-transmitted; Maltese Cross tetrads & ZERO hemozoin pigment distinguish it from P. falciparum!)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Band-Form Malaria vs. Maltese-Cross Impostor! Smear A is classic 72-hour quartan Plasmodium malariae: normal-sized senescent RBCs, no Schüffner's dots, compact band-form trophozoites stretching across the RBC, and 6–12 (avg 8) merozoite daisy-head/rosette schizonts with coarse dark pigment (always confirm travel history to exclude 24-hour SE Asian P. knowlesi!). Smear B is Babesia microti (Ixodes scapularis tick or blood transfusion): although its tiny intracellular rings closely mimic P. falciparum, Babesia is distinguished by extracellular merozoites, pathognomonic 'Maltese Cross' tetrads, and COMPLETE ABSENCE of golden-brown hemozoin malarial pigment!",
      distractorNotes: [
        "P. ovale has enlarged oval fimbriated RBCs with Schüffner's dots, and P. falciparum produces dark hemozoin pigment and never forms Maltese Cross tetrads.",
        "P. vivax enlarges RBCs with amoeboid trophozoites and Schüffner's dots, while Leishmania donovani forms intracellular amastigotes with kinetoplasts inside macrophages/monocytes (not RBC tetrads!).",
        "Directly swaps Smear A and Smear B—band forms/rosettes belong to P. malariae, whereas Maltese Cross tetrads without pigment define Babesia microti!",
      ],
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2, pp. 78–79, 115); Harr Medical Laboratory Science Review (Ch. 7 Parasitology Q25); QRC Clinical Microbiology Review (p. 259); CAMLPR EI-1, EI-2.",
      difficulty: "applied",
    },
    {
      id: "mb9-q05",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      stem: "A rural Canadian hospital laboratory relies on a Rapid Malaria Antigen Diagnostic Test (RDT detecting P. falciparum HRP2 and pan-malarial pLDH) during night shifts. A traveller treated for P. falciparum 12 days ago returns for follow-up clearance testing (RDT HRP2 still positive, thin smear 0% parasitemia), while a second acutely febrile patient from Central Africa has a NEGATIVE HRP2 RDT yet thin smear shows 1.4% P. falciparum rings. Which QA and reporting rule explains BOTH cases?",
      options: [
        "Malaria RDT is a rapid adjunct ONLY and NEVER replaces thick and thin Giemsa smears: HRP2 antigenemia persists for weeks after successful parasite clearance (cannot monitor treatment response!), while false-negative RDTs occur with pfhrp2/pfhrp3 gene deletions, low parasitemia, prozone effect, non-falciparum species, or Babesia—and RDTs cannot quantify % parasitemia!",
        "RDT is more sensitive and specific than thick and thin smears for monitoring post-treatment clearance, so the first patient must restart IV artesunate and the second patient's thin smear represents stain artifact",
        "Positive HRP2 exclusively detects live Plasmodium vivax gametocytes, whereas negative HRP2 reliably excludes all P. falciparum infections worldwide",
        "Both discrepant cases require replacing Giemsa smears with a routine unstained saline wet mount before notifying the physician",
      ],
      correctIndex: 0,
      analogyRationale:
        "2026 Canadian Malaria RDT QA Mastery! Rapid immunochromatographic antigen tests (HRP2 for P. falciparum + pan-malarial pLDH or aldolase) are valuable rapid screening adjuncts, NEVER standalone replacements for thick and thin Giemsa smears! Case 1: Circulating HRP2 antigen persists in plasma for 2–4+ weeks after viable parasites are completely cleared, so ONLY serial blood smears monitor treatment clearance! Case 2: False-negative HRP2 RDTs occur with P. falciparum pfhrp2/pfhrp3 gene deletions (increasingly recognized globally!), prozone excess at hyperparasitemia, low parasite density, non-falciparum species (especially P. ovale/malariae), and Babesia—and RDTs NEVER yield quantitative % parasitemia!",
      distractorNotes: [
        "Treating persistent HRP2 antigenemia after smear clearance causes unnecessary drug toxicity, and dismissing a smear-positive 1.4% P. falciparum case because of a negative RDT can be fatal!",
        "HRP2 is specific to P. falciparum (NOT P. vivax), and pfhrp2/3 deletions cause dangerous false-negative HRP2 results in P. falciparum!",
        "Saline wet mounts are completely inappropriate for malaria microscopy—Giemsa thick & thin smears remain the global and Canadian gold standard!",
      ],
      sourceCitation:
        "IQMH Parasitology Proficiency Testing Alerts; PHAC / Canadian Malaria Network (CMN) Diagnostic Standards; WHO Malaria RDT & pfhrp2 Deletion Guidance; CAMLPR PT-5, EI-6, RC-3.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian IQMH guidelines mandate pairing any Malaria RDT with Thick & Thin Giemsa smears (<2 h TAT), recognizing both post-treatment HRP2 persistence and pfhrp2/3-deletion false negatives.",
      difficulty: "case",
    },
    {
      id: "mb9-q06",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "SC",
      dacumCode: "SC-7",
      stem: "A Canadian outpatient clinic asks how to collect stool Ova & Parasite (O&P) specimens for a patient with 3 weeks of intermittent diarrhea after international travel. Which Canadian SAF collection and specimen-acceptance protocol is CORRECT?",
      options: [
        "Collect 1 fresh unpreserved stool in a sterile urine cup and transport at room temperature within 24 hours; barium contrast improves helminth egg visibility on concentration",
        "Collect 3 stool specimens on alternate days (within 10 days) into Canada's mercury-free single-vial SAF (Sodium Acetate-Acetic Acid-Formalin) fixative—which works for BOTH formalin-ethyl acetate (FEA) concentration AND permanent Iron Hematoxylin/Trichrome smears (using albumin-coated slides!)—and reject barium/oil-contaminated or old unpreserved stools!",
        "Collect 3 stools on the same morning into toxic mercuric chloride PVA fixative only, because SAF cannot preserve protozoan trophozoites for permanent staining",
        "Collect a rectal swab in Cary-Blair bacterial transport medium and freeze at −20°C before performing formalin-ethyl acetate concentration",
      ],
      correctIndex: 1,
      analogyRationale:
        "Canadian SAF Single-Vial Time Capsule! SAF (Sodium Acetate-Acetic Acid-Formalin) is Canada's mercury-free workhorse single-vial fixative, replacing toxic mercuric chloride PVA! One SAF vial supports BOTH FEA sedimentation concentration (helminth ova, larvae, coccidia) AND permanent Iron Hematoxylin / Modified Trichrome smears (protozoan trophozoites & cysts—just pre-coat slides with Mayer's albumin adhesive so SAF sediment sticks!). Because intestinal protozoa shed intermittently in 'showers,' Canadian guidelines recommend 3 specimens on alternate days within 10 days (while rejecting old unpreserved stools where motile trophozoites lyse within 30 min, barium/oil-contaminated stools, and routine O&P on inpatients hospitalized >72 h!).",
      distractorNotes: [
        "Protozoan trophozoites lyse within 30 minutes in unpreserved liquid stool (24 h is an automatic rejection!), and barium sulfate coats and obscures parasites for 5–10 days!",
        "Canada eliminated toxic mercury PVA in favour of single-vial SAF, which DOES preserve trophozoites well for Iron Hematoxylin/Trichrome, and 3 specimens must be collected on ALTERNATE days (not the same morning)!",
        "Cary-Blair is for bacterial stool culture (NOT O&P!), rectal swabs have inadequate stool volume for O&P, and freezing lyses trophozoites and distorts cysts!",
      ],
      sourceCitation:
        "IQMH Canadian Parasitology SAF Guidelines; Microbiology 100 Q&A (Q91); Elsevier MLS Review (Ch. 2 Parasitology); CAMLPR SC-7, PT-2.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian labs standardized on mercury-free single-vial SAF fixative (and increasingly front-line Multiplex Stool Parasite PCR), replacing legacy two-vial mercuric chloride PVA systems.",
      difficulty: "applied",
    },
    {
      id: "mb9-q07",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A hiker returns from camping in Algonquin Park after drinking untreated stream water and develops bloating, foul-smelling greasy diarrhea (steatorrhea), and weight loss. Examination of SAF-preserved stool reveals oval cysts measuring 11 × 8 µm containing 4 nuclei, longitudinal axonemes, and curved median bodies, along with pear-shaped bilaterally symmetrical binucleate trophozoites featuring a ventral sucking disk ('old man face' appearance; 'falling-leaf' motility on fresh wet mount). Which organism is identified?",
      options: [
        "Entamoeba histolytica",
        "Balantidium coli",
        "Giardia duodenalis (Giardia lamblia / intestinalis) — confirmed microscopically or by high-sensitivity Canadian stool antigen EIA / multiplex parasite PCR!",
        "Trichomonas vaginalis",
      ],
      correctIndex: 2,
      analogyRationale:
        "Textbook Canadian 'Beaver Fever'! Giardia duodenalis (G. lamblia / G. intestinalis) is transmitted by ingesting hardy cysts from untreated wilderness streams or daycare centres. Its unmistakable pear/teardrop-shaped trophozoite has 2 nuclei ('old man face'), a ventral sucking disk, 8 flagella, and tumbling 'falling-leaf' motility on fresh wet mount; its oval 8–14 µm cyst holds 4 nuclei, axonemes, and curved median bodies! Because Giardia sheds intermittently and often sits in the duodenum, modern Canadian stool antigen EIA or multiplex parasite PCR substantially boosts sensitivity over a single O&P!",
      distractorNotes: [
        "Entamoeba histolytica is an amoeboid protozoan with pseudopods, ingested RBCs, and spherical cysts with blunt chromatoid bars—never pear-shaped with 8 flagella or median bodies.",
        "Balantidium coli is a huge ciliated protozoan (50–100 µm) with a large kidney-bean macronucleus, not an 11 µm 4-nucleus flagellate cyst.",
        "Trichomonas vaginalis is a urogenital flagellate with jerky motility and NO cyst stage—it does not colonize the intestinal tract or form cysts in stool!",
      ],
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2 Flagellates, p. 74, Q42); PHAC Giardiasis Surveillance; CAMLPR PT-6, EI-1.",
      difficulty: "foundational",
    },
    {
      id: "mb9-q08",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "Two SAF-preserved stool smears stained with Iron Hematoxylin are examined side by side. Specimen 1 (patient with bloody mucoid dysentery and right-upper-quadrant liver pain) shows trophozoites with finely granular clean cytoplasm containing INGESTED RED BLOOD CELLS, delicate even peripheral chromatin, a central pinpoint 'bull's-eye' karyosome, and spherical 12 µm cysts containing 4 nuclei and blunt cigar-shaped chromatoid bars. Specimen 2 (asymptomatic screening) shows dirty vacuolated trophozoites containing bacteria, coarse uneven chromatin, an eccentric karyosome, and 22 µm cysts containing 8 nuclei with splintered chromatoid bars. How should both specimens be interpreted?",
      options: [
        "Specimen 1: Non-pathogenic Entamoeba coli; Specimen 2: Invasive Entamoeba histolytica",
        "Specimen 1: Endolimax nana; Specimen 2: Iodamoeba bütschlii",
        "Both specimens represent Entamoeba dispar and require no clinical follow-up or molecular differentiation",
        "Specimen 1: Invasive pathogenic Entamoeba histolytica (erythrophagocytosis + ≤4 cyst nuclei + bull's-eye karyosome — note that without ingested RBCs, EIA or multiplex PCR is required to distinguish E. histolytica from morphologically identical non-pathogenic E. dispar!); Specimen 2: Non-pathogenic commensal Entamoeba coli (>4 up to 8 cyst nuclei, eccentric karyosome, dirty cytoplasm!)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Clean Killer vs. Messy Commensal! Specimen 1 is invasive Entamoeba histolytica: clean finely granular cytoplasm containing the diagnostic hallmark of INGESTED RBCs (erythrophagocytosis!), delicate uniform peripheral chromatin, central bull's-eye karyosome, and ≤4 nuclei in mature cysts with blunt/rounded chromatoid bars (causing amoebic dysentery and liver abscess!). Remember Canada's key modern caveat: when NO ingested RBCs are seen, microscopy CANNOT separate E. histolytica from harmless E. dispar, so labs report 'E. histolytica/dispar complex' and perform stool EIA or multiplex PCR! Specimen 2 is harmless Entamoeba coli: dirty bacterial-filled cytoplasm, eccentric karyosome, coarse chromatin, and >4 up to 8 cyst nuclei with splintered bars!",
      distractorNotes: [
        "Completely reverses the two species—E. histolytica has ≤4 cyst nuclei and ingested RBCs, while E. coli has up to 8 nuclei and no RBCs!",
        "Endolimax nana (tiny 6–10 µm blot-like karyosome) and Iodamoeba bütschlii (huge single iodine-staining glycogen vacuole) lack 8-nucleus cysts and never ingest RBCs.",
        "Entamoeba dispar is non-invasive and NEVER ingests red blood cells—erythrophagocytosis confirms true invasive E. histolytica!",
      ],
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2 Amoebae, Q43); Harr Medical Laboratory Science Review (Ch. 7 Parasitology); IQMH Stool Parasitology Standards; CAMLPR EI-1, RC-5.",
      difficulty: "case",
    },
    {
      id: "mb9-q09",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      stem: "A renal transplant recipient develops profuse watery diarrhea after swimming in a public chlorinated pool. Routine SAF formalin-ethyl acetate concentration and Iron Hematoxylin/Trichrome smears show no ova, cysts, or trophozoites. Which targeted stain and morphological finding uncover the missed pathogen?",
      options: [
        "Modified Kinyoun Acid-Fast stain revealing 4–6 µm bright pink-red spherical acid-fast oocysts of Cryptosporidium parvum/hominis against a blue/green background (missed on routine trichrome; contrast slightly larger 8–10 µm UV-autofluorescent Cyclospora cayetanensis!)",
        "Gram stain revealing Gram-positive intracellular diplococci inside fecal neutrophils",
        "India ink negative stain revealing 25 µm encapsulated budding yeast cells with clear halos",
        "Warm saline vaginal wet mount revealing jerky motile flagellates with a prominent cyst wall",
      ],
      correctIndex: 0,
      analogyRationale:
        "The Routine-Trichrome Blind Spot! Cryptosporidium parvum/hominis oocysts are tiny (4–6 µm), chlorine-resistant (classic swimming-pool outbreaks!), capable of severe internal autoinfection in immunocompromised hosts, and routinely MISSED on standard FEA wet mounts and Iron Hematoxylin/Trichrome stains! Performing a Modified Kinyoun Acid-Fast stain (or 2026 Canadian multiplex stool parasite PCR / DFA) lights up bright pink-red 4–6 µm acid-fast oocysts against a blue/green background! Compare with Cyclospora cayetanensis (8–10 µm variable acid-fast oocysts that brightly autofluoresce under UV light, linked to imported berries/basil)!",
      distractorNotes: [
        "Cryptosporidium is a coccidian protozoan, not a Gram-positive diplococcus.",
        "India ink screens CSF for Cryptococcus neoformans (a fungal yeast), NOT intestinal Cryptosporidium oocysts!",
        "Trichomonas vaginalis is a urogenital flagellate that causes vaginitis, has NO cyst stage at all, and does not cause watery diarrhea from chlorinated pools!",
      ],
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2 Coccidia); Harr Medical Laboratory Science Review (Ch. 7 Parasitology Q62, Q68); CAMLPR PT-5, PT-6.",
      difficulty: "applied",
    },
    {
      id: "mb9-q10",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "SC",
      dacumCode: "SC-1",
      stem: "A 5-year-old daycare child wakes up crying every night with intense perianal pruritus. The parent asks whether submitting a single routine SAF stool vial will reliably detect the suspected parasite. Which specimen collection procedure and egg morphology are diagnostic?",
      options: [
        "Routine SAF stool O&P is >95% sensitive and reveals thick brown bumpy mammillated fertile eggs of Ascaris lumbricoides",
        "Early-morning Scotch-tape (cellulose tape) perianal preparation collected BEFORE bathing or defecating, revealing colourless, asymmetric, flattened-on-one-side ('D-shaped') embryonated ova of Enterobius vermicularis (pinworm)!",
        "Midstream terminal urine filtration revealing large eggs with a prominent terminal spine (Schistosoma haematobium)",
        "Stool concentration revealing golden-brown barrel-shaped eggs with clear bipolar mucoid plugs (Trichuris trichiura)",
      ],
      correctIndex: 1,
      analogyRationale:
        "The Midnight Perianal Escape! Adult female Enterobius vermicularis (pinworm) migrate out onto the perianal folds at night to deposit immediately infectious embryonated ova—NOT into the fecal stream—making routine stool O&P insensitive (<10–15% yield)! Instruct parents to press a clear Scotch-tape / cellulose-tape paddle against the perianal skin FIRST THING IN THE MORNING before bathing or bowel movements (repeat × 3 mornings if negative). Microscopy reveals colourless asymmetric 'D-shaped' ova flattened on one side containing a coiled larva!",
      distractorNotes: [
        "Ascaris lumbricoides eggs are thick brown bumpy mammillated ova detected in stool O&P and do not cause classic nocturnal perianal itching.",
        "Schistosoma haematobium terminal-spine eggs are recovered in terminal midday urine from travellers to Africa/Middle East with hematuria, not Canadian daycare perianal pruritus.",
        "Trichuris trichiura (whipworm) lays barrel/football-shaped eggs with bipolar plugs detected in routine stool O&P, not early-morning Scotch-tape preps.",
      ],
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2 Nematodes); Harr Medical Laboratory Science Review (Ch. 7 Parasitology Q26); CAMLPR SC-1, EI-1.",
      difficulty: "foundational",
    },
    {
      id: "mb9-q11",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "Three distinct helminth findings appear on the Canadian microbiology bench in one week: (1) A freshwater sushi enthusiast with Hb 92 g/L, MCV 114 fL, and serum Vitamin B₁₂ 88 pmol/L passes oval yellowish-brown operculated eggs with an abopercular knob; (2) A stool shows thick brown spherical eggs with a radially striated embryophore and 6-hooked oncosphere; (3) A patient about to start high-dose corticosteroids has motile rhabditiform larvae (short buccal cavity, prominent genital primordium—NO eggs!) in stool. Identify all three organisms AND the key clinical/safety hazard!",
      options: [
        "(1) Taenia saginata; (2) Diphyllobothrium latum; (3) Hookworm (Necator americanus) — none pose autoinfection or lab transmission risks",
        "(1) Trichuris trichiura; (2) Ascaris lumbricoides (high direct lab-acquired risk from fresh stool); (3) Enterobius vermicularis",
        "(1) Diphyllobothrium latum (broad fish tapeworm → Vitamin B₁₂ megaloblastic anemia!); (2) Taenia spp. (T. solium eggs pose direct fecal-oral neurocysticercosis lab hazard, whereas fresh Ascaris eggs need soil embryonation!); (3) Strongyloides stercoralis (rhabditiform larvae in stool → internal autoinfection & fatal steroid hyperinfection syndrome!)",
        "(1) Schistosoma mansoni; (2) Hymenolepis nana; (3) Trichinella spiralis larvae in stool",
      ],
      correctIndex: 2,
      analogyRationale:
        "Helminth Clinical & Safety Trifecta! (1) Diphyllobothrium latum (broad fish tapeworm from raw freshwater fish, including Canadian lakes) lays oval operculated eggs with an abopercular knob and competes for dietary Vitamin B₁₂ → megaloblastic anemia (low Vitamin B₁₂ <150 pmol/L, high MCV >100 fL!). (2) Taenia spp. lay indistinguishable thick brown radially striated embryophores holding a 6-hooked hexacanth oncosphere—handle unfixed stool with strict biosafety because ingesting T. solium eggs causes human neurocysticercosis! (Contrast Ascaris, which requires soil embryonation and cannot transmit directly from fresh stool!) (3) Strongyloides stercoralis passes motile RHABDITIFORM LARVAE directly in stool (not eggs!), undergoes internal autoinfection, and causes lethal hyperinfection syndrome if corticosteroids are started!",
      distractorNotes: [
        "Reverses D. latum and Taenia, hookworms pass thin-shelled oval eggs (not larvae in fresh stool), and both T. solium and Strongyloides carry major safety/clinical hazards!",
        "Trichuris has bipolar plugs (not opercula), fresh Ascaris eggs require soil embryonation (per Harr Q26, NOT directly lab-transmitted!), and Enterobius passes D-shaped ova (not stool larvae).",
        "S. mansoni has a lateral spine (not operculum), H. nana has polar filaments, and Trichinella spiralis encysts in striated muscle (serology/muscle biopsy—not stool rhabditiform larvae!).",
      ],
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2 Cestodes & Nematodes); Harr Medical Laboratory Science Review (Ch. 7 Parasitology Q24, Q26, Q68); QRC Clinical Microbiology Review (p. 256); CAMLPR EI-1, EI-5, RC-3.",
      difficulty: "case",
    },
    {
      id: "mb9-q12",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "SC",
      dacumCode: "SC-9",
      stem: "A clinic phones the microbiology laboratory asking which swab type, transport medium, storage temperature, and biosafety practice to follow for a nasopharyngeal viral PCR specimen that cannot be tested for 5 days. Which protocol is 100% COMPLIANT?",
      options: [
        "Collect with a wooden-shaft calcium alginate swab into dry sterile saline, store at −20°C in a household frost-free freezer, and vortex on an open bench",
        "Collect with a cotton swab into 10% SAF formalin fixative, hold at 35°C incubator temperature, and centrifuge without sealed safety cups",
        "Collect with a calcium alginate swab into Cary-Blair medium, store at room temperature for 5 days, and work on an open bench wearing only gloves",
        "Collect with a plastic-shaft flocked nylon or Dacron swab into Viral Transport Medium (VTM: buffered saline + protein stabilizer + antibiotics/antifungals; NEVER calcium alginate or wooden shafts!), freeze at −70°C for >72 h storage (2–8°C if ≤48–72 h; NEVER −20°C!), and process aerosols inside a Class II Biosafety Cabinet (BSC)!",
      ],
      correctIndex: 3,
      analogyRationale:
        "The Cold-Chain Viral Vault SOP! Flocked nylon, Dacron, or rayon swabs with plastic shafts placed in VTM/UTM (buffered saline + stabilizing protein + antibiotics/antifungals) maximize viral recovery and preserve PCR integrity. Strictly REJECT calcium alginate swabs (inhibit Taq DNA polymerase and inactivate HSV/enveloped viruses!) and wooden-shaft swabs (toxic phenolic resins kill viruses and poison PCR!). Short-term transit (<48–72 h) stays refrigerated at 2–8°C; long-term freezing MUST be ultra-low −70°C—NEVER −20°C (frost-free freeze-thaw ice crystals rupture viral envelopes and degrade viral RNA!). Open and aliquot unfixed respiratory specimens inside a Class II BSC to contain infectious aerosols!",
      distractorNotes: [
        "Breaks every virology pre-analytical rule: wood & calcium alginate inhibit PCR/inactivate viruses, dry saline lacks protein/antibiotics, −20°C shreds viral envelopes, and open-bench vortexing creates hazardous aerosols!",
        "SAF formalin cross-links and destroys viral nucleic acid/viability, 35°C promotes bacterial overgrowth, and unsealed centrifugation creates high-risk aerosols!",
        "Calcium alginate inhibits PCR, Cary-Blair is for bacterial stool pathogens (not respiratory viruses), and 5 days at room temperature degrades viral RNA!",
      ],
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 2 Virology); Microbiology 100 Q&A (Q27, Q79); Canadian Biosafety Standard (Class II BSC); CAMLPR SC-9, PT-2.",
      difficulty: "applied",
    },
    {
      id: "mb9-q13",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "PT",
      dacumCode: "PT-10",
      stem: "A Canadian tertiary hospital laboratory evaluates why Multiplex Real-Time Respiratory NAAT/PCR (Influenza A/B, RSV, SARS-CoV-2) and CSF HSV-1/2, VZV, and Enterovirus PCR have largely replaced traditional viral cell culture tubes and shell vials in 2026 acute diagnostics. Which statement is MOST ACCURATE regarding modern molecular virology and its essential run-level quality control?",
      options: [
        "Real-time multiplex PCR delivers rapid STAT turnaround (1–4 hours), far higher analytical sensitivity, detects non-culturable or fastidious viruses without requiring live viable virions, and requires an internal extraction/amplification control (IC) in every specimen to rule out PCR inhibition causing false negatives!",
        "Viral cell culture remains faster (30 minutes) and more sensitive than real-time PCR for CSF HSV encephalitis and SARS-CoV-2",
        "Real-time PCR eliminates all risk of amplicon contamination and never requires positive, negative, or internal extraction controls",
        "Multiplex PCR replaces Gram staining and bacterial culture in CSF so bacterial meningitis no longer requires blood/chocolate agar plates",
      ],
      correctIndex: 0,
      analogyRationale:
        "2026 Canadian Molecular Virology Shift! Real-time multiplex NAAT/PCR revolutionized hospital virology—replacing slow, labour-intensive cell culture (which took days to weeks, required fragile viable virions, and missed non-culturable viruses!) with rapid, closed-tube fluorescent amplification delivering results in 1–4 hours for Influenza A/B, RSV, SARS-CoV-2, CSF HSV/VZV/Enterovirus, and quantitative CMV/EBV viral loads! Crucially (echoing Microbiology 100 Q&A Q65 & Kanee PCR QC!), real-time PCR STILL requires strict unidirectional contamination control, positive/negative run controls, AND a specimen-level internal control (IC) to prove DNA/RNA extracted cleanly with no Taq polymerase inhibitors!",
      distractorNotes: [
        "Viral cell culture takes 2–14 days for cytopathic effect (far slower than PCR!) and has poor sensitivity for CSF HSV encephalitis compared to PCR.",
        "Per Microbiology 100 Q&A Q65, contamination IS still a critical concern in PCR laboratories, and positive, negative, and internal extraction controls are mandatory every run!",
        "Viral/multiplex CSF PCR supplements—never replaces—STAT CSF Gram stain and bacterial culture needed for susceptibility testing and non-panel organisms!",
      ],
      sourceCitation:
        "Microbiology 100 Q&A (Q65, Q98); Kanee MLT Review (PCR Controls); PHAC / Canadian Hospital Molecular Virology Standards; CAMLPR PT-10, EI-6.",
      is2026Update: true,
      canadaUpdateNote:
        "In 2026 Canadian acute hospital laboratories, multiplex respiratory & CSF real-time PCR with internal inhibition controls replaced routine viral cell culture.",
      difficulty: "applied",
    },
    {
      id: "mb9-q14",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "EI",
      dacumCode: "EI-6",
      stem: "A patient presents to a Canadian sexual health clinic 20 days after a high-risk exposure with fever, pharyngitis, and a maculopapular rash. A 4th-Generation HIV Ag/Ab Combo screening immunoassay is REACTIVE, but the confirmatory HIV-1/HIV-2 antibody differentiation immunoassay is NEGATIVE. What is the REQUIRED next diagnostic step under the 2026 Canadian HIV testing algorithm, and what clinical stage does this discordant profile strongly suggest?",
      options: [
        "Release 'Confirmed False-Positive HIV Screen — Patient Uninfected' because the antibody differentiation assay is negative",
        "Immediately perform HIV-1 RNA NAAT (viral load / qualitative RNA PCR) — the 4th-generation screen detected early HIV-1 p24 antigen (~14–18 days) BEFORE seroconversion antibodies developed, making ACUTE PRIMARY HIV-1 INFECTION (p24+/RNA+/Ab−) the critical diagnosis to confirm urgently!",
        "Refer the specimen for a legacy HIV-1 Western Blot because Western Blot is the most sensitive assay for detecting acute p24 antigenemia",
        "Wait 6 months without further testing and repeat an antibody-only 3rd-generation ELISA",
      ],
      correctIndex: 1,
      analogyRationale:
        "4th-Generation HIV Ag/Ab Combo & Acute HIV Rescue! Unlike legacy 3rd-gen antibody-only screens, 4th-gen combo assays detect BOTH HIV-1 p24 viral capsid antigen (appearing ~14–18 days post-infection!) AND HIV-1/HIV-2 antibodies, shrinking the window period dramatically! When Step 1 (4th-gen screen) is REACTIVE yet Step 2 (HIV-1/2 antibody differentiation—which replaced the retired Western Blot!) is NEGATIVE or INDETERMINATE, Step 3 MANDATES immediate HIV-1 RNA NAAT! Detectable HIV-1 RNA proves ACUTE PRIMARY HIV-1 INFECTION (peak viral load & peak transmission risk!), requiring urgent clinician notification and Canadian Public Health reporting!",
      distractorNotes: [
        "Dismissing a reactive 4th-gen screen + negative Ab differentiation as a false positive WITHOUT running HIV-1 RNA NAAT misses the most infectious acute stage of HIV!",
        "Western Blot was RETIRED from modern Canadian/CDC algorithms precisely because it misses acute HIV and frequently yields indeterminate results during seroconversion!",
        "Delaying diagnosis 6 months during peak acute viremia harms the patient (delays immediate ART) and risks onward transmission!",
      ],
      sourceCitation:
        "PHAC Canadian HIV Screening and Testing Guide (4th-Gen Ag/Ab → HIV-1/2 Differentiation → HIV-1 RNA NAAT); Elsevier MLS Review (Ch. 6 Immunology/Serology); CAMLPR EI-6, RC-3, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "Canada's 2026 3-step HIV algorithm (4th-gen Ag/Ab → HIV-1/2 differentiation → HIV-1 RNA NAAT) retired the legacy Western Blot specifically to diagnose acute primary HIV-1.",
      difficulty: "case",
    },
    {
      id: "mb9-q15",
      discipline: "microbiology",
      moduleId: "mb-9",
      dacumDomain: "RC",
      dacumCode: "RC-5",
      stem: "Decode TWO viral hepatitis panels processed on a Canadian core virology analyzer: Patient X (recovering from acute jaundice 6 weeks ago) tests HBsAg(−), Anti-HBs(−), Anti-HBc IgM(+), Anti-HBc total(+), HBeAg(−). Patient Y (new blood-donor screen) tests Anti-HCV REACTIVE. Which interpretation and follow-up action are CORRECT for BOTH patients?",
      options: [
        "Patient X: Vaccinated HBV immunity (no past infection); Patient Y: Confirmed active chronic Hepatitis C without needing nucleic acid testing",
        "Patient X: Chronic high-infectivity Hepatitis B carrier; Patient Y: Repeat Anti-HCV in 1 year and avoid HCV RNA PCR",
        "Patient X: Acute Hepatitis B in the SEROLOGIC WINDOW PERIOD (HBsAg cleared below detection, Anti-HBs not yet risen—Anti-HBc IgM is the SOLE acute marker! Contrast Anti-HBs+ alone = vaccinated immunity, HBeAg+ = high infectivity!); Patient Y: Perform REFLEX HCV RNA PCR to distinguish active viremic Hepatitis C from spontaneously cleared or cured past infection!",
        "Patient X: Resolved past natural HBV infection with lifelong immunity; Patient Y: Vaccinated Hepatitis C immunity",
      ],
      correctIndex: 2,
      analogyRationale:
        "The Hepatitis B Window-Period Flashlight & Reflex HCV RNA Rule! Patient X sits squarely inside the classic Hepatitis B WINDOW PERIOD: HBsAg has cleared below detection and protective Anti-HBs has not yet risen, leaving Anti-HBc IgM(+) as the ONLY acute marker diagnosing acute HBV! (Remember all 4 HBV keys: HBsAg+ = active [>6 mo chronic]; Anti-HBs+ ALONE = vaccinated; Anti-HBs+ & Anti-HBc total+ = resolved natural infection; HBeAg+ = active replication & high infectivity!) For Patient Y, Anti-HCV antibody persists for life even after spontaneous clearance or curative DAA therapy—so 2026 Canadian provincial labs automatically perform single-sample REFLEX HCV RNA PCR to confirm active viremia and report confirmed cases to Public Health!",
      distractorNotes: [
        "Vaccinated HBV immunity shows Anti-HBs(+) ALONE with NEGATIVE Anti-HBc, and Anti-HCV alone NEVER distinguishes active viremia from cleared/cured HCV!",
        "Chronic high-infectivity HBV shows HBsAg(+) >6 months and HBeAg(+) with Anti-HBc IgG (not IgM+ with HBsAg−!), and delaying HCV RNA loses patients to follow-up!",
        "Resolved natural HBV requires Anti-HBs(+) + Anti-HBc total(+) (IgM−), and there is NO Hepatitis C vaccine!",
      ],
      sourceCitation:
        "Elsevier MLS Examination Review (Ch. 6 Viral Hepatitis Serology); Harr Medical Laboratory Science Review (Ch. 6 Immunology/Serology); PHAC Hepatitis B & Reflex HCV RNA Canadian Guidelines; CAMLPR EI-1, EI-6, RC-5, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian provincial labs (PHO, BCCDC, LSPQ) automatically run single-sample Reflex HCV RNA PCR on newly Anti-HCV reactive blood samples to confirm active viremia immediately.",
      difficulty: "case",
    },
  ],
  sources: [
    "Elsevier's Medical Laboratory Science Examination Review (Ch. 2 Mycology, Virology, and Parasitology; Ch. 6 Immunology/Viral Serology)",
    "Harr — Medical Laboratory Science Review, 4th ed. (Ch. 7 Clinical Microbiology: Parasitology & Virology)",
    "Quick Review Cards for Medical Laboratory Science (Clinical Microbiology Review: Blood/Tissue Protozoa & Helminths)",
    "Canadian Microbiology 100 Q&A & Kanee MLT Competency Exam Review (Specimen Rejection, Biosafety Cabinet & Real-Time PCR QC)",
    "CAMLPR Medical Laboratory Technologist Fields-of-Practice Competency Profile & DACUM — Clinical Microbiology (Feb 2025)",
    "IQMH & Canadian Malaria Network (CMN) — STAT Malaria Thick/Thin Smear (<2 h TAT), RDT Limitations & Severe Malaria IV Artesunate Guidelines",
    "Public Health Agency of Canada (PHAC) — Canadian SAF O&P / Nationally Notifiable Parasites, 4th-Generation HIV Testing Algorithm, Hepatitis B Interpretation & Provincial Reflex HCV RNA Guidelines",
  ],
};
