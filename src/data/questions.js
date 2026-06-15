export const SPECIALTIES = [
  { id: "all",          label: "All Topics",       icon: "🩺", color: "#4f8ef7" },
  { id: "womens",       label: "Women's Health",   icon: "🌸", color: "#e879a0" },
  { id: "pediatrics",   label: "Pediatrics",       icon: "🧸", color: "#f59e0b" },
  { id: "adult",        label: "Adult Health",     icon: "❤️",  color: "#10b981" },
  { id: "pharmacology", label: "Pharmacology",     icon: "💊", color: "#8b5cf6" },
  { id: "geriatrics",   label: "Geriatrics",       icon: "🌿", color: "#06b6d4" },
  { id: "mental_health",label: "Mental Health",    icon: "🧠", color: "#f97316" },
  { id: "urgent",       label: "Urgent/Emergency", icon: "🚨", color: "#ef4444" },
];

export const questions = [

  // ══════════════════════════════════════════════
  //  WOMEN'S HEALTH  (Q 1–30)
  // ══════════════════════════════════════════════
  {
    id:1, specialty:"womens", difficulty:"medium",
    question:"A 52-year-old woman presents with hot flashes, night sweats, and vaginal dryness for 8 months. Her LMP was 14 months ago. What is the most appropriate diagnosis?",
    options:["Perimenopause","Menopause","Premature ovarian insufficiency","Hypothyroidism"],
    correct:1,
    explanation:"Menopause is defined as 12 consecutive months of amenorrhea without another cause. This patient exceeds that (14 months). Perimenopause precedes the 12-month mark. POI occurs before age 40. Hypothyroidism can mimic symptoms but is a separate diagnosis."
  },
  {
    id:2, specialty:"womens", difficulty:"easy",
    question:"Which cervical cancer screening guideline applies to a 32-year-old woman with no history of abnormal Pap smears?",
    options:["Pap smear every year","Pap + HPV co-test every 5 years","HPV alone every 10 years","No screening until age 40"],
    correct:1,
    explanation:"USPSTF (2018) recommends women 30–65 may use co-testing (Pap + HPV) every 5 years, Pap alone every 3 years, or hrHPV alone every 5 years. Co-testing every 5 years is widely practiced and ACOG-endorsed."
  },
  {
    id:3, specialty:"womens", difficulty:"medium",
    question:"A 28-year-old starts combined oral contraceptives. Which condition is WHO MEC Category 4 (absolute contraindication)?",
    options:["Migraine without aura","Well-controlled hypertension (130/85)","History of DVT","Breastfeeding at 9 months postpartum"],
    correct:2,
    explanation:"Personal history of DVT/PE is WHO MEC Category 4 for combined hormonal contraceptives due to estrogen-mediated thrombosis risk. Migraine without aura is Category 2. Controlled HTN is Category 3. Breastfeeding >6 months is generally Category 2."
  },
  {
    id:4, specialty:"womens", difficulty:"medium",
    question:"A 35-year-old has cyclic pelvic pain, dysmenorrhea, and dyspareunia. Exam shows a fixed, retroverted uterus. Most likely diagnosis?",
    options:["Uterine fibroids","Endometriosis","Pelvic inflammatory disease","Ovarian cyst"],
    correct:1,
    explanation:"Endometriosis classically presents with dysmenorrhea, dyspareunia, and dyschezia. A fixed retroverted uterus from adhesions is a hallmark finding. Definitive diagnosis requires laparoscopy."
  },
  {
    id:5, specialty:"womens", difficulty:"hard",
    question:"Which BRCA risk factor meets USPSTF criteria for genetic counseling referral?",
    options:["Any first-degree relative with breast cancer","Personal history of benign breast disease","First-degree relative with bilateral breast cancer before age 50","Nulliparity and late menopause"],
    correct:2,
    explanation:"USPSTF recommends BRCA risk assessment and genetic counseling referral for women with bilateral breast cancer in a first-degree relative, breast cancer before 50, or Ashkenazi Jewish ancestry with breast/ovarian cancer history."
  },
  {
    id:6, specialty:"womens", difficulty:"easy",
    question:"A 25-year-old presents with thick, white, cottage-cheese-like vaginal discharge, vulvar pruritus, and no odor. KOH prep shows pseudohyphae. First-line treatment?",
    options:["Metronidazole 500mg PO BID x7d","Fluconazole 150mg PO single dose","Azithromycin 1g PO single dose","Ceftriaxone 500mg IM single dose"],
    correct:1,
    explanation:"Vulvovaginal candidiasis (VVC) is caused by Candida albicans. KOH prep showing pseudohyphae is diagnostic. First-line uncomplicated VVC treatment is fluconazole 150 mg PO single dose or topical azole x3–7 days. Metronidazole treats BV/trichomoniasis."
  },
  {
    id:7, specialty:"womens", difficulty:"medium",
    question:"A 30-year-old has thin, grayish-white vaginal discharge with a fishy odor. Wet prep shows clue cells. Whiff test is positive. pH is 5.5. Diagnosis?",
    options:["Vulvovaginal candidiasis","Bacterial vaginosis","Trichomoniasis","Chlamydia"],
    correct:1,
    explanation:"Bacterial vaginosis is diagnosed by Amsel criteria (≥3 of 4): homogeneous gray-white discharge, pH >4.5, positive whiff test (KOH), and clue cells on wet prep. Treatment: metronidazole 500mg BID x7 days or metronidazole gel."
  },
  {
    id:8, specialty:"womens", difficulty:"medium",
    question:"A 22-year-old presents with frothy, yellow-green vaginal discharge, vulvar erythema, and a 'strawberry cervix.' Motile organisms on wet prep. Treatment?",
    options:["Fluconazole 150mg single dose","Metronidazole 2g PO single dose","Azithromycin 1g PO","Doxycycline 100mg BID x7d"],
    correct:1,
    explanation:"Trichomoniasis is caused by Trichomonas vaginalis (flagellated protozoan). Frothy discharge, strawberry cervix, and motile trichomonads on wet prep are classic. Treatment: metronidazole 2g single dose (or 500mg BID x7d); treat partner."
  },
  {
    id:9, specialty:"womens", difficulty:"easy",
    question:"At what age does USPSTF recommend initiating mammography screening for average-risk women?",
    options:["35","40","45","50"],
    correct:1,
    explanation:"USPSTF (2024 update) recommends biennial mammography screening beginning at age 40 for average-risk women. Prior guidance said 50; the updated recommendation reflects earlier initiation given rising rates in younger women."
  },
  {
    id:10, specialty:"womens", difficulty:"medium",
    question:"A 38-year-old G2P2 requests a highly effective, non-hormonal, long-acting reversible contraceptive. Which is the best option?",
    options:["Etonogestrel implant","Copper IUD (Paragard)","Depo-Provera","Combined OCP"],
    correct:1,
    explanation:"The copper IUD (Paragard) is the only non-hormonal LARC. It provides >99% efficacy for up to 10–12 years and can also serve as emergency contraception if placed within 5 days of unprotected intercourse. The etonogestrel implant is hormonal."
  },
  {
    id:11, specialty:"womens", difficulty:"hard",
    question:"A 24-year-old is 8 weeks pregnant and screened positive on first-trimester combined screening. CVS is performed. When is the earliest this can be done?",
    options:["8 weeks","10 weeks","14 weeks","16 weeks"],
    correct:1,
    explanation:"Chorionic villus sampling (CVS) is performed at 10–13 weeks gestation. It allows earlier diagnosis of chromosomal abnormalities than amniocentesis (15–20 weeks). CVS carries a slightly higher procedure-related loss rate (~0.5–1%) vs amniocentesis (~0.1–0.3%)."
  },
  {
    id:12, specialty:"womens", difficulty:"medium",
    question:"A 45-year-old woman has irregular menses, FSH of 52 mIU/mL, and estradiol of 15 pg/mL. Which diagnosis does this support?",
    options:["PCOS","Hypothyroidism","Perimenopause/menopause","Hyperprolactinemia"],
    correct:2,
    explanation:"Elevated FSH (>25–30 mIU/mL) and low estradiol with irregular menses in a woman aged 40–50 are consistent with perimenopause. FSH >40 mIU/mL on two occasions 4–6 weeks apart confirms menopause. PCOS has elevated LH:FSH ratio and androgens."
  },
  {
    id:13, specialty:"womens", difficulty:"easy",
    question:"A 16-year-old is sexually active and requests contraception. She has no contraindications. Which is the MOST effective method?",
    options:["Condoms","Combined OCP","DMPA (Depo-Provera)","Etonogestrel subdermal implant"],
    correct:3,
    explanation:"The etonogestrel implant (Nexplanon) has >99.9% efficacy — the highest of all reversible contraceptives — with typical use equal to perfect use since it requires no user action. LARCs (implant, IUD) are recommended as first-line for adolescents by AAP and ACOG."
  },
  {
    id:14, specialty:"womens", difficulty:"hard",
    question:"A 32-year-old presents with secondary amenorrhea, galactorrhea, and headaches. TSH is normal. Which test is most important next?",
    options:["LH/FSH","Prolactin level and MRI pituitary","Testosterone level","Progesterone challenge test"],
    correct:1,
    explanation:"Galactorrhea + amenorrhea with normal TSH strongly suggests hyperprolactinemia. A prolactin level should be drawn, and if elevated, MRI of the pituitary is performed to rule out prolactinoma. Macroprolactinomas (>1cm) often cause visual field defects from optic chiasm compression."
  },
  {
    id:15, specialty:"womens", difficulty:"medium",
    question:"A 26-year-old with PCOS wants to conceive. She has oligomenorrhea and an elevated LH:FSH ratio. First-line ovulation induction agent?",
    options:["Clomiphene citrate","Letrozole","Metformin alone","Gonadotropins (FSH injections)"],
    correct:1,
    explanation:"Letrozole (aromatase inhibitor) has replaced clomiphene as the first-line agent for ovulation induction in PCOS based on the NEJM PPCOS II trial, showing higher live birth rates. Metformin alone is less effective for ovulation induction but may be combined with letrozole."
  },
  {
    id:16, specialty:"womens", difficulty:"medium",
    question:"Which finding on Pap smear requires colposcopy in a 25-year-old?",
    options:["NILM (normal)","ASCUS with reflex hrHPV negative","LSIL","ASC-H or HSIL"],
    correct:3,
    explanation:"ASC-H (atypical squamous cells, cannot exclude HSIL) and HSIL require immediate colposcopy regardless of HPV status per ASCCP 2019 guidelines. LSIL in women ≥25 typically leads to colposcopy. ASCUS with hrHPV negative can return to routine screening."
  },
  {
    id:17, specialty:"womens", difficulty:"easy",
    question:"A 17-year-old is sexually active. Per USPSTF, when should she first be screened for chlamydia?",
    options:["Only if symptomatic","At first sexual encounter or by age 21","After age 21","At age 25"],
    correct:1,
    explanation:"USPSTF recommends annual chlamydia and gonorrhea screening for all sexually active women aged <25 years, and for older women at increased risk. Chlamydia is the most commonly reported STI in the US and is often asymptomatic."
  },
  {
    id:18, specialty:"womens", difficulty:"hard",
    question:"A 29-year-old at 34 weeks gestation has BP 158/102, 2+ proteinuria, and a severe headache. Platelets are 88,000. LFTs are elevated. What is the diagnosis?",
    options:["Gestational hypertension","Severe preeclampsia","HELLP syndrome","Eclampsia"],
    correct:2,
    explanation:"HELLP syndrome (Hemolysis, Elevated Liver enzymes, Low Platelets) is a severe variant of preeclampsia. Thrombocytopenia <100,000, elevated LFTs, and hemolysis with hypertension/proteinuria confirm HELLP. Management: stabilize, magnesium sulfate for seizure prophylaxis, and deliver."
  },
  {
    id:19, specialty:"womens", difficulty:"medium",
    question:"A 55-year-old postmenopausal woman presents with postmenopausal bleeding. Most important next step?",
    options:["Reassure — this is common","Start systemic HRT","Transvaginal ultrasound and/or endometrial biopsy","Pap smear"],
    correct:2,
    explanation:"Postmenopausal bleeding must be evaluated to rule out endometrial cancer (most common cause is atrophy, but cancer must be excluded). Transvaginal ultrasound (endometrial stripe ≥4–5mm warrants biopsy) and/or endometrial biopsy are first-line evaluation steps."
  },
  {
    id:20, specialty:"womens", difficulty:"medium",
    question:"A 40-year-old with heavy menstrual bleeding has a uterus with multiple fibroids on ultrasound. She is done with childbearing and wants to avoid surgery. Best pharmacologic option?",
    options:["Combined OCP","Levonorgestrel IUD (Mirena)","NSAIDs alone","Tranexamic acid alone"],
    correct:1,
    explanation:"The levonorgestrel-releasing IUD (Mirena) is FDA-approved for heavy menstrual bleeding and reduces blood loss by ~90%. It is an excellent non-surgical option for women with fibroids who are done with childbearing. Combined OCPs and tranexamic acid also help but are less effective."
  },
  {
    id:21, specialty:"womens", difficulty:"easy",
    question:"Which vaccine is recommended for females aged 9–26 years (and up to 45 with shared clinical decision-making) to prevent cervical cancer?",
    options:["Hepatitis B vaccine","HPV vaccine (Gardasil 9)","Meningococcal vaccine","MMR"],
    correct:1,
    explanation:"The 9-valent HPV vaccine (Gardasil 9) targets HPV types 6, 11, 16, 18, 31, 33, 45, 52, and 58. Routine vaccination is recommended at 11–12 years; catch-up through age 26 is routine, and ages 27–45 with shared decision-making."
  },
  {
    id:22, specialty:"womens", difficulty:"hard",
    question:"A breastfeeding mother at 6 weeks postpartum asks about contraception. Which option is WHO MEC Category 4 (absolutely contraindicated)?",
    options:["Progestin-only pill","Copper IUD","Combined estrogen-progestin pill","Etonogestrel implant"],
    correct:2,
    explanation:"Combined estrogen-progestin contraceptives are WHO MEC Category 4 for breastfeeding women <6 weeks postpartum due to potential suppression of milk supply and estrogen exposure to newborn. Progestin-only methods (minipill, implant, DMPA) are Category 2 (benefits outweigh risks) and are safe for breastfeeding."
  },
  {
    id:23, specialty:"womens", difficulty:"medium",
    question:"A 22-year-old has painful vesicular lesions on the vulva, inguinal lymphadenopathy, and fever. This is her first outbreak. Treatment?",
    options:["Valacyclovir 1g BID x10d","Valacyclovir 500mg daily (suppression only)","Ceftriaxone IM","Doxycycline 100mg BID x7d"],
    correct:0,
    explanation:"Primary genital herpes (HSV-2 most common) is treated with valacyclovir 1g BID x7–10 days, or acyclovir 400mg TID x7–10 days. Primary episodes are more severe. Suppressive therapy (500mg daily) is used after ≥6 recurrences/year or in serodiscordant couples."
  },
  {
    id:24, specialty:"womens", difficulty:"medium",
    question:"A 19-year-old has mucopurulent cervical discharge and cervical motion tenderness. Pelvic inflammatory disease (PID) is diagnosed. She has no fever and tolerates PO. Outpatient regimen?",
    options:["Doxycycline 100mg BID x14d alone","Ceftriaxone 500mg IM + doxycycline 100mg BID x14d ± metronidazole","Azithromycin 1g single dose","Ciprofloxacin 500mg BID x7d"],
    correct:1,
    explanation:"CDC 2021 guidelines for outpatient PID: ceftriaxone 500mg IM single dose + doxycycline 100mg BID x14d + metronidazole 500mg BID x14d. Metronidazole covers anaerobes (bacterial vaginosis often coexists). Fluoroquinolones are no longer recommended due to gonorrhea resistance."
  },
  {
    id:25, specialty:"womens", difficulty:"easy",
    question:"Which screening test is recommended for gestational diabetes mellitus (GDM)?",
    options:["Fasting glucose at first prenatal visit only","1-hour 50g glucose challenge test at 24–28 weeks","HbA1c at 24 weeks","2-hour 75g OGTT at 16 weeks"],
    correct:1,
    explanation:"Universal GDM screening is performed at 24–28 weeks with a 1-hour 50g glucose challenge test (non-fasting). A value ≥130–140 mg/dL (threshold varies by institution) requires follow-up with a 3-hour 100g OGTT for diagnosis."
  },
  {
    id:26, specialty:"womens", difficulty:"medium",
    question:"A 48-year-old perimenopausal woman has moderate-to-severe vasomotor symptoms. She has an intact uterus. Which HRT regimen is appropriate?",
    options:["Estrogen alone","Combined estrogen + progestogen","Progesterone alone","Androgen therapy"],
    correct:1,
    explanation:"Women with an intact uterus must receive combined estrogen + progestogen (or progesterone) therapy. Unopposed estrogen in women with a uterus increases risk of endometrial hyperplasia and cancer. Women who have had a hysterectomy can use estrogen alone."
  },
  {
    id:27, specialty:"womens", difficulty:"hard",
    question:"A 34-year-old is found to have an ASCUS Pap with a positive hrHPV result at her routine screening. What is the next step per ASCCP 2019 guidelines?",
    options:["Repeat Pap in 1 year","Colposcopy","Immediate LEEP","HPV genotyping for 16/18"],
    correct:1,
    explanation:"Per ASCCP 2019 guidelines, ASCUS with positive hrHPV (co-positive result) → colposcopy. If HPV 16 or 18 specifically positive, immediate colposcopy is recommended regardless. ASCUS with hrHPV negative can return to routine 5-year screening."
  },
  {
    id:28, specialty:"womens", difficulty:"medium",
    question:"Which condition is the leading cause of maternal mortality in the United States?",
    options:["Hemorrhage","Infection/sepsis","Cardiovascular disease","Preeclampsia/eclampsia"],
    correct:2,
    explanation:"Cardiovascular disease (including cardiomyopathy, acquired heart disease, and hypertensive disorders) is now the leading cause of pregnancy-related mortality in the US, accounting for >25% of deaths per CDC. Hemorrhage and VTE are also major contributors."
  },
  {
    id:29, specialty:"womens", difficulty:"easy",
    question:"A 23-year-old at 10 weeks gestation has a positive urine culture with 100,000 CFU/mL of E. coli and no symptoms. What is the appropriate management?",
    options:["No treatment — asymptomatic bacteriuria in pregnancy does not require treatment","Treat with appropriate antibiotic (nitrofurantoin, cephalexin, or amoxicillin)","Treat only if symptomatic","Repeat culture in 4 weeks before deciding"],
    correct:1,
    explanation:"Asymptomatic bacteriuria (ASB) in pregnancy is treated because it carries a 25–30% risk of progression to pyelonephritis, which is associated with preterm labor. Nitrofurantoin (avoid near term), cephalexin, or amoxicillin are first-line. Screen at first prenatal visit."
  },
  {
    id:30, specialty:"womens", difficulty:"hard",
    question:"A 30-year-old woman is found to have an 8cm simple ovarian cyst on ultrasound during a routine exam. She is asymptomatic and premenopausal. Best next step?",
    options:["Immediate surgical referral","Repeat transvaginal ultrasound in 6–12 weeks","CA-125 measurement and surgical referral","No follow-up needed"],
    correct:1,
    explanation:"Simple ovarian cysts <10cm in premenopausal women are almost always benign (follicular or corpus luteum). Management: repeat TVUS in 6–12 weeks. Most resolve spontaneously. CA-125 is unreliable in premenopausal women (elevated by many benign conditions). Cysts >10cm or complex features warrant further workup."
  },

  // ══════════════════════════════════════════════
  //  PEDIATRICS  (Q 31–60)
  // ══════════════════════════════════════════════
  {
    id:31, specialty:"pediatrics", difficulty:"easy",
    question:"A 4-year-old has a barky cough, inspiratory stridor, and low-grade fever. Lateral neck X-ray shows subglottic narrowing (steeple sign). Diagnosis?",
    options:["Epiglottitis","Croup (laryngotracheobronchitis)","Bacterial tracheitis","Foreign body aspiration"],
    correct:1,
    explanation:"Croup (parainfluenza virus) presents with a seal-like barky cough, stridor, and low-grade fever in children 6 months–5 years. The steeple sign on AP neck X-ray reflects subglottic narrowing. Epiglottitis: tripod position, drooling, high fever — do NOT examine the throat."
  },
  {
    id:32, specialty:"pediatrics", difficulty:"easy",
    question:"At what ages does AAP recommend ASD screening with a validated tool (M-CHAT-R)?",
    options:["9 and 18 months","18 and 24 months","12 and 36 months","24 and 48 months"],
    correct:1,
    explanation:"AAP recommends universal ASD screening using the M-CHAT-R/F at 18 and 24 months well-child visits, in addition to ongoing developmental surveillance at every visit."
  },
  {
    id:33, specialty:"pediatrics", difficulty:"hard",
    question:"A 2-year-old has high fever, bulging anterior fontanelle, nuchal rigidity, and petechial rash. Priority intervention?",
    options:["CT head before LP","Empiric IV ceftriaxone + vancomycin immediately","LP before antibiotics","Oral amoxicillin and discharge"],
    correct:1,
    explanation:"In suspected bacterial meningitis, empiric antibiotics must be given IMMEDIATELY. Do NOT delay for CT or LP if there are signs of herniation or LP will be delayed. Every hour of delay increases mortality. Add dexamethasone for H. influenzae or S. pneumoniae coverage."
  },
  {
    id:34, specialty:"pediatrics", difficulty:"easy",
    question:"Which vaccine is administered at birth before hospital discharge?",
    options:["DTaP","Hepatitis B","Rotavirus","IPV"],
    correct:1,
    explanation:"Hep B vaccine first dose is given at birth (within 24 hours) per ACIP/AAP schedule. Second dose at 1–2 months, third at 6–18 months."
  },
  {
    id:35, specialty:"pediatrics", difficulty:"easy",
    question:"A 10-month-old is at a well-child visit. Which developmental milestone is expected at this age?",
    options:["Walking independently","2–3 word sentences","Pincer grasp and pulling to stand","Drawing a circle"],
    correct:2,
    explanation:"By 9–10 months: pincer grasp (thumb + index finger) develops, and infants pull to stand. Walking independently ~12 months; 2-word phrases ~24 months; drawing a circle ~36 months."
  },
  {
    id:36, specialty:"pediatrics", difficulty:"medium",
    question:"A 6-week-old male has projectile nonbilious vomiting after every feeding. Exam shows an olive-shaped mass in the epigastrium. Diagnosis?",
    options:["Gastroesophageal reflux","Pyloric stenosis","Intussusception","Malrotation with volvulus"],
    correct:1,
    explanation:"Pyloric stenosis typically presents at 2–8 weeks of age with forceful nonbilious projectile vomiting. Classic finding: olive-shaped pyloric mass. Labs show hypochloremic hypokalemic metabolic alkalosis. Confirmed with abdominal ultrasound. Treatment: pyloromyotomy."
  },
  {
    id:37, specialty:"pediatrics", difficulty:"medium",
    question:"A 9-month-old has intermittent, colicky abdominal pain, drawing up of knees, and 'currant jelly' stools. Diagnosis?",
    options:["Pyloric stenosis","Meckel's diverticulum","Intussusception","Hirschsprung disease"],
    correct:2,
    explanation:"Intussusception (telescoping of bowel) classically presents in 6–36 month olds with episodic abdominal pain, vomiting, and 'currant jelly' stools (blood + mucus). Diagnosis: ultrasound showing target/crescent sign. Treatment: air or hydrostatic enema reduction; surgery if unsuccessful."
  },
  {
    id:38, specialty:"pediatrics", difficulty:"medium",
    question:"A 3-year-old has a painless swelling on the right side of the abdomen. Ultrasound shows a large renal mass. Most likely diagnosis?",
    options:["Neuroblastoma","Wilms tumor (nephroblastoma)","Renal cell carcinoma","Hydronephrosis"],
    correct:1,
    explanation:"Wilms tumor (nephroblastoma) is the most common renal malignancy in children, peak age 3–4 years. Presents as a large, unilateral, nontender abdominal mass that does not cross midline (vs neuroblastoma which may cross midline). Do NOT palpate aggressively — risk of rupture. Treatment: nephrectomy + chemo ± radiation."
  },
  {
    id:39, specialty:"pediatrics", difficulty:"easy",
    question:"A 7-year-old has recurrent episodes of inattention, hyperactivity, and impulsivity in both school and home settings for >6 months. What is the diagnosis?",
    options:["Autism spectrum disorder","ADHD","Oppositional defiant disorder","Learning disability"],
    correct:1,
    explanation:"ADHD diagnosis per DSM-5 requires ≥6 symptoms of inattention and/or hyperactivity-impulsivity, present in ≥2 settings, for ≥6 months, onset before age 12, causing functional impairment. First-line treatment in school-age children: stimulant medications (methylphenidate or amphetamines) + behavioral therapy."
  },
  {
    id:40, specialty:"pediatrics", difficulty:"medium",
    question:"A 5-year-old with a known peanut allergy is stung by a bee and develops urticaria, facial swelling, wheezing, and hypotension. What is the first-line treatment?",
    options:["Diphenhydramine IV","Epinephrine 1:1000 IM (0.01mg/kg) to lateral thigh","Albuterol nebulizer","Methylprednisolone IV"],
    correct:1,
    explanation:"Epinephrine IM (1:1000, 0.01mg/kg, max 0.5mg) to the anterolateral thigh is the FIRST and ONLY life-saving treatment for anaphylaxis. Antihistamines and corticosteroids are adjunctive — they do NOT prevent or reverse airway obstruction. Never delay epinephrine."
  },
  {
    id:41, specialty:"pediatrics", difficulty:"medium",
    question:"A 2-year-old has had fever for 5 days, irritability, bilateral conjunctival injection, strawberry tongue, cracked lips, polymorphous rash, and swollen hands. Diagnosis?",
    options:["Scarlet fever","Kawasaki disease","Measles","Stevens-Johnson syndrome"],
    correct:1,
    explanation:"Kawasaki disease: fever ≥5 days + ≥4 of 5 criteria: bilateral non-purulent conjunctivitis, oral changes (strawberry tongue, cracked lips), polymorphous rash, extremity changes (erythema/edema), cervical lymphadenopathy. Treatment: IVIG 2g/kg single dose + aspirin. Risk: coronary artery aneurysms if untreated."
  },
  {
    id:42, specialty:"pediatrics", difficulty:"medium",
    question:"A 4-year-old presents with periorbital edema, frothy urine, and hypoalbuminemia (1.8 g/dL). Urinalysis shows 3+ protein. Most likely diagnosis?",
    options:["Nephritic syndrome","Nephrotic syndrome","UTI","Acute kidney injury"],
    correct:1,
    explanation:"Nephrotic syndrome: massive proteinuria (>3.5g/day in adults, >40mg/m²/hr in children), hypoalbuminemia, edema (periorbital initially), and hyperlipidemia/lipiduria. Most common cause in children 2–6 years: minimal change disease — responds well to steroids."
  },
  {
    id:43, specialty:"pediatrics", difficulty:"hard",
    question:"A 5-year-old has hematuria, hypertension, periorbital edema, and decreased urine output 2 weeks after a strep throat infection. Diagnosis?",
    options:["Nephrotic syndrome (minimal change)","Post-streptococcal glomerulonephritis","IgA nephropathy","Hemolytic uremic syndrome"],
    correct:1,
    explanation:"Post-streptococcal GN typically follows pharyngitis by 1–3 weeks (or skin infection by 3–6 weeks). Presents with hematuria ('cola-colored urine'), HTN, edema (nephritic picture), elevated ASO titer, low C3. Management: supportive. Most children recover fully."
  },
  {
    id:44, specialty:"pediatrics", difficulty:"easy",
    question:"A 2-year-old has T=101°F, 3 loose stools/day, and mild dehydration. Best management?",
    options:["IV fluids immediately","Oral rehydration therapy (ORT) with ORS","Loperamide","Antibiotics"],
    correct:1,
    explanation:"Oral rehydration therapy (ORS) is first-line for mild-to-moderate dehydration in children with acute gastroenteritis per AAP and WHO. ORS (glucose-electrolyte solution) is as effective as IV fluids for mild/moderate dehydration. Loperamide is contraindicated in children <2 years. Antibiotics not indicated for viral gastroenteritis."
  },
  {
    id:45, specialty:"pediatrics", difficulty:"medium",
    question:"Which finding is most consistent with child physical abuse?",
    options:["Toddler fracture of the tibia from a fall","Posterior rib fractures in an infant","Clavicle fracture from birth trauma","Greenstick forearm fracture"],
    correct:1,
    explanation:"Posterior rib fractures in infants are highly specific for non-accidental trauma (NAT/child abuse) — they occur from forceful anterior-posterior compression of the chest (e.g., shaking). Other high-concern injuries: metaphyseal 'bucket handle' fractures, multiple fractures of different ages, and subdural hematomas."
  },
  {
    id:46, specialty:"pediatrics", difficulty:"medium",
    question:"A 15-year-old has primary amenorrhea, no breast development, no pubic hair, and a 46,XY karyotype. Most likely diagnosis?",
    options:["Turner syndrome (45,X)","Complete androgen insensitivity syndrome (CAIS)","Müllerian agenesis (MRKH)","Premature ovarian insufficiency"],
    correct:1,
    explanation:"CAIS (46,XY with androgen receptor defect) presents as phenotypically female with absent uterus/fallopian tubes (no Müllerian structures), absent pubic/axillary hair (no androgen effect), but normal breast development (estrogen from androgen conversion). Gonads (testes) are intra-abdominal — risk of malignancy, require removal."
  },
  {
    id:47, specialty:"pediatrics", difficulty:"easy",
    question:"A 1-month-old has a fever of 100.9°F (38.3°C). What is the most appropriate next step?",
    options:["Acetaminophen and close follow-up","Full sepsis workup (CBC, blood/urine/CSF culture) and hospital admission","Reassure parents — normal in infants","Strep test only"],
    correct:1,
    explanation:"Any fever ≥38°C (100.4°F) in an infant ≤28 days requires a full sepsis evaluation (CBC, blood culture, urinalysis with culture, LP for CSF analysis) and hospital admission with empiric antibiotics. In infants 29–60 days, management is stratified by risk (Rochester/Philadelphia criteria) but is still often admitted."
  },
  {
    id:48, specialty:"pediatrics", difficulty:"medium",
    question:"A 6-year-old has pallor, fatigue, and splenomegaly. CBC shows Hgb 7.2, MCV 62, and elevated reticulocytes. Target cells on smear. Both parents are from Mediterranean descent. Diagnosis?",
    options:["Iron deficiency anemia","Sickle cell disease","Beta-thalassemia major","G6PD deficiency"],
    correct:2,
    explanation:"Beta-thalassemia major (Cooley anemia) presents in early childhood with severe microcytic anemia, marked splenomegaly, and bone marrow expansion (frontal bossing, maxillary prominence). Target cells, elevated HbF, and low/absent HbA on electrophoresis are diagnostic. Requires regular transfusions."
  },
  {
    id:49, specialty:"pediatrics", difficulty:"hard",
    question:"A 3-year-old male presents with easy bruising, hemarthrosis, and a prolonged PTT with a normal PT and platelet count. Diagnosis?",
    options:["Von Willebrand disease","Hemophilia A (factor VIII deficiency)","ITP","Vitamin K deficiency"],
    correct:1,
    explanation:"Hemophilia A is X-linked recessive (affects males). Factor VIII deficiency leads to prolonged aPTT with normal PT/INR and normal platelet count. Presents with hemarthrosis, deep muscle bleeding, and easy bruising. Treatment: factor VIII concentrate. Von Willebrand disease also prolongs PTT but typically affects women/both sexes and has abnormal platelet function."
  },
  {
    id:50, specialty:"pediatrics", difficulty:"medium",
    question:"An 18-month-old has sudden onset of high fever (104°F), then develops a generalized seizure lasting 2 minutes that stops spontaneously. Neuro exam is normal after. This is her first seizure. What type is this?",
    options:["Absence seizure","Simple febrile seizure","Meningitis-related seizure","Epilepsy"],
    correct:1,
    explanation:"Simple febrile seizure: generalized, lasts <15 minutes, occurs once in 24 hours, child 6 months–5 years, associated with fever, no post-ictal focal deficits. Reassure parents: 30–40% recurrence risk but benign prognosis. No long-term anticonvulsant therapy needed. LP if meningitis suspected."
  },
  {
    id:51, specialty:"pediatrics", difficulty:"medium",
    question:"A 4-year-old has enuresis at night only. He was never consistently dry at night. No daytime symptoms, no UTI. What is the most likely diagnosis?",
    options:["UTI","Primary nocturnal enuresis","Diabetes insipidus","Neurogenic bladder"],
    correct:1,
    explanation:"Primary nocturnal enuresis (never achieved >6 months of dry nights) is normal until age 5. Most cases are developmental/maturational. Evaluation should exclude UTI, diabetes. First-line management (age ≥5): enuresis alarms (most effective long-term), desmopressin for social situations."
  },
  {
    id:52, specialty:"pediatrics", difficulty:"easy",
    question:"Which vitamin deficiency causes rickets in children?",
    options:["Vitamin A","Vitamin B12","Vitamin C","Vitamin D"],
    correct:3,
    explanation:"Vitamin D deficiency causes rickets: softening and deformity of bones in growing children due to inadequate mineralization. Clinical features: bowing of legs, rachitic rosary (rib beading), craniotabes, delayed fontanelle closure, waddling gait. Treatment: vitamin D supplementation."
  },
  {
    id:53, specialty:"pediatrics", difficulty:"medium",
    question:"A 13-year-old girl is at Tanner stage 2 (breast bud). When should menarche occur?",
    options:["6 months after Tanner 2","2–3 years after Tanner 2 (typically Tanner 4–5)","Immediately after","At Tanner 3"],
    correct:1,
    explanation:"Menarche typically occurs ~2–3 years after breast development begins (Tanner stage 2), usually at Tanner 4–5. The average age of menarche in the US is 12.4 years. If menarche has not occurred by age 15 or >3 years after thelarche, evaluate for primary amenorrhea."
  },
  {
    id:54, specialty:"pediatrics", difficulty:"hard",
    question:"A 16-year-old male has acute onset of severe testicular pain, nausea, and vomiting. The testicle is swollen and riding high in the scrotum. No cremasteric reflex. What is the most appropriate action?",
    options:["Order scrotal ultrasound and await results","Immediate surgical exploration (do not delay for imaging)","Treat for epididymitis with doxycycline","Reassure and have return to clinic in 24 hours"],
    correct:1,
    explanation:"Testicular torsion is a surgical emergency. Absent cremasteric reflex + high-riding testicle in an adolescent male with acute scrotal pain = presumed torsion until proven otherwise. Manual detorsion + immediate surgical exploration within 6 hours preserves testicular viability (~100% at <6h, drops to ~20% at >24h)."
  },
  {
    id:55, specialty:"pediatrics", difficulty:"medium",
    question:"A 2-year-old has a blood lead level of 12 mcg/dL. Which is the most important initial intervention?",
    options:["Chelation therapy with DMSA","Identify and remove the lead source from the environment","Start calcium supplements","No intervention — this is within normal limits"],
    correct:1,
    explanation:"The CDC reference value for elevated blood lead is ≥3.5 mcg/dL (updated 2021). For levels 3.5–44 mcg/dL, the primary intervention is environmental investigation and abatement (remove lead source — old paint, pipes, soil). Chelation therapy is used for levels ≥45 mcg/dL or symptomatic children."
  },
  {
    id:56, specialty:"pediatrics", difficulty:"easy",
    question:"A 10-year-old has an itchy scalp with nits (eggs) visible on hair shafts close to the scalp. Diagnosis and first-line treatment?",
    options:["Tinea capitis — oral griseofulvin","Head lice (Pediculus humanus capitis) — permethrin 1% rinse","Dandruff — selenium sulfide shampoo","Scabies — permethrin 5% cream"],
    correct:1,
    explanation:"Head lice presents with scalp pruritus; diagnosis is confirmed by identifying live lice or viable nits ≤1cm from scalp. First-line: permethrin 1% rinse (OTC), applied to hair, left 10 minutes, repeat in 9 days. Malathion or spinosad if resistant. Nit combing with fine-tooth comb."
  },
  {
    id:57, specialty:"pediatrics", difficulty:"medium",
    question:"A newborn at 24 hours of age has jaundice. Total bilirubin is 14 mg/dL. Coombs test is positive. Mom is O+, baby is A+. What is the cause?",
    options:["Physiologic jaundice","ABO incompatibility","Rh incompatibility","Biliary atresia"],
    correct:1,
    explanation:"ABO incompatibility is the most common cause of hemolytic disease of the newborn. It occurs when a type O mother has anti-A or anti-B IgG antibodies that cross the placenta and hemolyze fetal/neonatal RBCs. Direct Coombs is positive. Appears in first 24 hours (unlike physiologic jaundice which peaks day 3–5)."
  },
  {
    id:58, specialty:"pediatrics", difficulty:"medium",
    question:"A 5-year-old has throat pain, fever of 103°F, tonsillar exudates, tender anterior cervical lymph nodes, and no cough. What is the Centor score and recommended action?",
    options:["Score 1 — no test or antibiotics needed","Score 4 — empiric antibiotics appropriate OR test first","Score 2 — rapid strep test recommended","Score 3 — test first, treat if positive"],
    correct:1,
    explanation:"Modified Centor (McIsaac) criteria: tonsillar exudates (+1), tender anterior cervical nodes (+1), fever >38°C (+1), absence of cough (+1), age 3–14 (+1). Score of 4 = very high probability of strep. Rapid strep test or treat empirically. First-line: amoxicillin 10 days. PCN allergy: azithromycin."
  },
  {
    id:59, specialty:"pediatrics", difficulty:"medium",
    question:"A mother brings her 4-month-old for a well-child visit. When should solid foods be introduced?",
    options:["2 months","4 months","6 months","12 months"],
    correct:2,
    explanation:"AAP (2022) recommends exclusive breastfeeding for about 6 months, then introduction of solid foods around 6 months (no earlier than 4 months) while continuing breastfeeding. Early introduction of allergenic foods (peanut, egg) at 4–6 months is now recommended to reduce allergy risk (LEAP trial)."
  },
  {
    id:60, specialty:"pediatrics", difficulty:"hard",
    question:"A 6-week-old presents with bilious vomiting, abdominal distension, and failure to pass meconium within the first 48 hours of life. Suction rectal biopsy shows absence of ganglion cells. Diagnosis?",
    options:["Intussusception","Hirschsprung disease","Pyloric stenosis","Necrotizing enterocolitis"],
    correct:1,
    explanation:"Hirschsprung disease is the congenital absence of ganglion cells (aganglionic segment) in the rectosigmoid colon, causing functional obstruction. Failure to pass meconium in first 48 hours + bilious vomiting + abdominal distension is classic. Gold standard diagnosis: rectal suction biopsy (absence of ganglion cells). Treatment: surgical pull-through."
  },

  // ══════════════════════════════════════════════
  //  ADULT HEALTH  (Q 61–95)
  // ══════════════════════════════════════════════
  {
    id:61, specialty:"adult", difficulty:"easy",
    question:"A 55-year-old smoker has productive cough ≥3 months/year for 2 consecutive years with airflow obstruction on spirometry. Diagnosis?",
    options:["Asthma","Chronic obstructive pulmonary disease (COPD)","Bronchiectasis","Lung cancer"],
    correct:1,
    explanation:"COPD includes chronic bronchitis (productive cough ≥3 months/year x2 years) and/or emphysema, confirmed by post-bronchodilator FEV1/FVC <0.70 on spirometry. Smoking is the #1 risk factor. GOLD staging is based on FEV1% predicted."
  },
  {
    id:62, specialty:"adult", difficulty:"medium",
    question:"A 62-year-old woman has BP 148/92 on two visits. No comorbidities. First-line antihypertensive per JNC 8?",
    options:["ACE inhibitor only","Thiazide, ACE inhibitor, ARB, or CCB","Beta-blocker","Alpha-blocker"],
    correct:1,
    explanation:"JNC 8 recommends thiazide diuretics, ACE inhibitors, ARBs, or calcium channel blockers as first-line for non-Black patients without DM or CKD. BP goal <150/90 for patients ≥60 years. Beta-blockers are NOT first-line for uncomplicated hypertension."
  },
  {
    id:63, specialty:"adult", difficulty:"hard",
    question:"A DM2 patient with established CVD has A1c 8.2% on metformin. Which agent has the strongest CV mortality benefit?",
    options:["Glipizide (sulfonylurea)","Sitagliptin (DPP-4i)","Empagliflozin (SGLT-2i)","Insulin glargine"],
    correct:2,
    explanation:"EMPA-REG OUTCOME (empagliflozin) and CANVAS (canagliflozin) trials demonstrated significant CV mortality reduction in high-risk DM2 patients. GLP-1 agonists (liraglutide, semaglutide) also show CV benefit. ADA guidelines recommend SGLT-2i or GLP-1 RA as add-on therapy in patients with established ASCVD."
  },
  {
    id:64, specialty:"adult", difficulty:"hard",
    question:"Which 5 criteria define metabolic syndrome (require ≥3 per NCEP ATP III)?",
    options:["BMI >30, FBG >126, chol >200, HTN, family Hx","Waist >102cm(M)/>88cm(F), TG ≥150, low HDL, BP ≥130/85, FBG ≥100","LDL >160, A1c >6.5%, BP >140/90, obesity, smoking","CRP >3, homocysteine, hyperuricemia, insulin resistance, obesity"],
    correct:1,
    explanation:"NCEP ATP III metabolic syndrome ≥3 of: abdominal obesity (waist >102cm M, >88cm F), TG ≥150 mg/dL, HDL <40(M)/<50(F) mg/dL, BP ≥130/85 mmHg, fasting glucose ≥100 mg/dL."
  },
  {
    id:65, specialty:"adult", difficulty:"hard",
    question:"ST elevation in leads II, III, aVF on EKG. Which artery is occluded?",
    options:["LAD","Left circumflex","Right coronary artery (RCA)","Left main"],
    correct:2,
    explanation:"Inferior STEMI (II, III, aVF) = RCA occlusion in ~80% of cases. The RCA supplies the inferior wall, SA node, and AV node. Right-sided leads (V3R–V4R) should be obtained to assess for RV infarct. Avoid nitrates if RV infarct present (preload-dependent)."
  },
  {
    id:66, specialty:"adult", difficulty:"medium",
    question:"A 60-year-old man with a 40 pack-year history presents with hemoptysis, 15lb weight loss, and a right upper lobe mass on CXR. Most likely diagnosis?",
    options:["Community-acquired pneumonia","Pulmonary tuberculosis","Lung cancer","Pulmonary embolism"],
    correct:2,
    explanation:"Lung cancer is the leading cause of cancer death in men and women in the US. Risk factors: smoking (RR 20x), radon, asbestos. Hemoptysis + weight loss + RUL mass in a heavy smoker = lung cancer until proven otherwise. CT chest + PET scan + biopsy for staging."
  },
  {
    id:67, specialty:"adult", difficulty:"medium",
    question:"A 45-year-old has chest pain that worsens when lying down and improves when leaning forward. She had a viral URI 2 weeks ago. Pericardial friction rub on exam. Diagnosis?",
    options:["STEMI","Acute pericarditis","Pulmonary embolism","Aortic dissection"],
    correct:1,
    explanation:"Acute pericarditis: pleuritic chest pain (worse supine, better leaning forward), pericardial friction rub, and diffuse ST elevation with PR depression on EKG. Often preceded by viral URI (Coxsackievirus, echo). Treatment: NSAIDs + colchicine. Restrict strenuous activity."
  },
  {
    id:68, specialty:"adult", difficulty:"medium",
    question:"A 50-year-old male has fasting LDL 188 mg/dL, HDL 38 mg/dL, total cholesterol 265. No DM, no CVD. 10-year ASCVD risk is 9%. Per AHA/ACC guidelines, what is the next step?",
    options:["No treatment — risk is <10%","Start high-intensity statin","Risk discussion + start moderate-intensity statin","Lifestyle modification alone for 6 months, then reassess"],
    correct:2,
    explanation:"Per 2018 AHA/ACC guidelines, intermediate-risk patients (7.5–20% 10-year ASCVD risk) benefit from a clinician-patient risk discussion and initiation of moderate-to-high intensity statin. Additional factors (coronary calcium score, high hsCRP) can guide the decision in borderline/intermediate risk."
  },
  {
    id:69, specialty:"adult", difficulty:"easy",
    question:"A 58-year-old has a fasting glucose of 118 mg/dL on two occasions. HbA1c is 5.9%. Diagnosis?",
    options:["Normal","Prediabetes","Type 2 diabetes","Type 1 diabetes"],
    correct:1,
    explanation:"Prediabetes: fasting glucose 100–125 mg/dL (IFG), 2-hour OGTT 140–199 mg/dL (IGT), or A1c 5.7–6.4%. This patient meets criteria. Intervention: intensive lifestyle modification (5–7% weight loss, 150min/week exercise) reduces DM2 onset by 58% (DPP trial). Metformin is optional for high-risk individuals."
  },
  {
    id:70, specialty:"adult", difficulty:"medium",
    question:"A 67-year-old with DM2 and eGFR 25 is on metformin 1000mg BID. What should you do?",
    options:["Continue metformin — it is safe at any eGFR","Reduce dose to 500mg daily","Discontinue metformin","Switch to insulin only"],
    correct:2,
    explanation:"Metformin is contraindicated when eGFR <30 mL/min due to risk of lactic acidosis from drug accumulation. It should be used cautiously when eGFR 30–45 (hold if contrast dye or illness). Discontinue when eGFR drops below 30."
  },
  {
    id:71, specialty:"adult", difficulty:"medium",
    question:"A 52-year-old male smoker has a 30 pack-year history. Current smoker. Per USPSTF, what cancer screening is indicated?",
    options:["No screening — insufficient evidence","Annual low-dose CT chest (LDCT) beginning now","Annual CXR","Sputum cytology every 2 years"],
    correct:1,
    explanation:"USPSTF (2021) recommends annual LDCT lung cancer screening for adults 50–80 years with ≥20 pack-year smoking history who currently smoke or quit within the past 15 years. Screening reduces lung cancer mortality by ~20%. Discontinue if not had a cigarette for >15 years or if health limits benefit."
  },
  {
    id:72, specialty:"adult", difficulty:"medium",
    question:"A 48-year-old with HTN and a previous STEMI is started on multiple medications. Which medication reduces mortality in post-MI patients with reduced EF?",
    options:["Amlodipine (CCB)","Carvedilol (beta-blocker)","Diltiazem","Hydralazine alone"],
    correct:1,
    explanation:"Beta-blockers (carvedilol, metoprolol succinate, bisoprolol) reduce mortality in post-MI HFrEF patients. The CAPRICORN trial showed carvedilol reduced all-cause mortality post-MI. ACE inhibitors/ARBs, aldosterone antagonists, and beta-blockers are the cornerstone of HFrEF medical therapy."
  },
  {
    id:73, specialty:"adult", difficulty:"hard",
    question:"A 70-year-old has progressive dyspnea, bilateral leg edema, and orthopnea. Echo shows EF of 35%. Which finding on CXR is consistent with heart failure?",
    options:["Hyperinflation and flat diaphragms","Kerley B lines, cardiomegaly, and cephalization of pulmonary vessels","Lobar consolidation","Mediastinal widening"],
    correct:1,
    explanation:"HFrEF CXR findings: cardiomegaly (CTR >0.5), cephalization of pulmonary vessels, Kerley B lines (interstitial edema), perihilar 'bat-wing' pattern, pleural effusions. Hyperinflation = COPD. Lobar consolidation = pneumonia. Treatment of HFrEF: ACEi/ARB/ARNI + beta-blocker + MRA + SGLT-2i."
  },
  {
    id:74, specialty:"adult", difficulty:"medium",
    question:"A 40-year-old female has epigastric pain, worsened by meals, and a positive urea breath test. What is the most likely etiology and treatment?",
    options:["GERD — PPI therapy","H. pylori peptic ulcer disease — triple therapy","Gastric cancer — endoscopy","Pancreatitis — NPO and IV fluids"],
    correct:1,
    explanation:"Positive urea breath test confirms H. pylori infection. H. pylori is the most common cause of peptic ulcer disease. First-line treatment (clarithromycin-susceptible areas): clarithromycin-based triple therapy (PPI + clarithromycin + amoxicillin x14d) or bismuth quadruple therapy. Test-of-cure 4+ weeks after treatment."
  },
  {
    id:75, specialty:"adult", difficulty:"medium",
    question:"A 35-year-old male presents with hematochezia, 10lb weight loss, and a change in bowel habits for 3 months. Colonoscopy shows a mass in the sigmoid colon. Most important risk factor he may have?",
    options:["High-fiber diet","Family history of colorectal cancer or Lynch syndrome","Obesity alone","Low red meat intake"],
    correct:1,
    explanation:"Lynch syndrome (HNPCC) is the most common hereditary colorectal cancer syndrome (MLH1, MSH2 mutations). Features: right-sided CRC, onset before age 50, multiple synchronous/metachronous cancers, family history. Lynch accounts for ~3% of all CRC. FAP is another cause. Genetic testing important."
  },
  {
    id:76, specialty:"adult", difficulty:"easy",
    question:"Per USPSTF, at what age should colorectal cancer screening begin in average-risk individuals?",
    options:["40","45","50","55"],
    correct:1,
    explanation:"USPSTF (2021) lowered the recommended age for CRC screening from 50 to 45 in average-risk adults. Options include stool-based tests (FIT annually, mt-sDNA every 1–3 years, FOBT annually), colonoscopy every 10 years, or CT colonography every 5 years."
  },
  {
    id:77, specialty:"adult", difficulty:"medium",
    question:"A 32-year-old has a malar rash, photosensitivity, oral ulcers, joint pain, and a positive ANA (1:320, speckled). Anti-dsDNA and anti-Smith antibodies are positive. Diagnosis?",
    options:["Rheumatoid arthritis","Systemic lupus erythematosus (SLE)","Sjögren syndrome","Scleroderma"],
    correct:1,
    explanation:"SLE diagnosis requires ≥4 of 11 ACR criteria or SLICC criteria (malar rash, discoid rash, photosensitivity, oral ulcers, arthritis, serositis, renal, neuro, hematologic, immunologic [anti-dsDNA, anti-Sm, antiphospholipid], ANA). Anti-dsDNA and anti-Smith are highly specific for SLE."
  },
  {
    id:78, specialty:"adult", difficulty:"medium",
    question:"A 55-year-old female with RA has been on methotrexate for 2 years. Which monitoring is essential?",
    options:["Blood glucose monthly","LFTs, CBC, creatinine every 4–8 weeks","TSH annually","Lipid panel only"],
    correct:1,
    explanation:"Methotrexate requires monitoring for hepatotoxicity (LFTs), myelosuppression (CBC), and nephrotoxicity (creatinine). Folate 1mg/day reduces mucosal and hematologic side effects. Contraindicated in pregnancy (Category X), significant renal/hepatic disease, or excessive alcohol use."
  },
  {
    id:79, specialty:"adult", difficulty:"hard",
    question:"A 28-year-old male has lower back pain for >3 months that is worse in the morning and improves with activity. HLA-B27 is positive. Sacroiliac joint tenderness. X-ray shows sacroiliitis. Diagnosis?",
    options:["Osteoarthritis","Ankylosing spondylitis","Rheumatoid arthritis","Mechanical back pain"],
    correct:1,
    explanation:"Ankylosing spondylitis (AS): inflammatory back pain in young males (<40), worse at rest/morning, improved with activity, sacroiliitis on imaging, HLA-B27 positive (~90%). X-ray shows 'bamboo spine' in advanced disease. Treatment: NSAIDs first-line; TNF inhibitors for refractory disease."
  },
  {
    id:80, specialty:"adult", difficulty:"medium",
    question:"A 60-year-old woman has a new diagnosis of gout. Serum uric acid is 9.8 mg/dL. She has had 3 attacks in the past year. When should urate-lowering therapy (ULT) begin?",
    options:["Never — manage attacks acutely only","After the acute attack resolves (start allopurinol)","Only if tophi are present","Only if renal stones develop"],
    correct:1,
    explanation:"ACR guidelines recommend ULT (allopurinol first-line) for patients with ≥2 gout flares/year, tophi, uric acid nephrolithiasis, or chronic kidney disease. ULT should be started AFTER the acute flare resolves (or with colchicine prophylaxis). Target serum uric acid <6 mg/dL."
  },
  {
    id:81, specialty:"adult", difficulty:"medium",
    question:"A 70-year-old male is found to have a TSH of 8.2 mIU/L (high) and free T4 of 0.9 ng/dL (normal). He has mild fatigue. Diagnosis?",
    options:["Overt hypothyroidism","Subclinical hypothyroidism","Hashimoto thyroiditis (definitive)","Euthyroid sick syndrome"],
    correct:1,
    explanation:"Subclinical hypothyroidism: elevated TSH with normal free T4 and minimal/no symptoms. Treatment is individualized: thyroid replacement is generally recommended if TSH >10, symptomatic, pregnant, or planning pregnancy. Anti-TPO antibodies positive in Hashimoto's (most common cause)."
  },
  {
    id:82, specialty:"adult", difficulty:"easy",
    question:"A 35-year-old male has a painless, firm, unilateral testicular mass. What is the most important next step?",
    options:["Reassure — epididymal cysts are common","Urgent scrotal ultrasound + serum tumor markers (AFP, β-hCG, LDH)","Start antibiotics for epididymitis","Aspiration of the mass"],
    correct:1,
    explanation:"A painless testicular mass in a young male is testicular cancer until proven otherwise. Immediate scrotal ultrasound is the first-line imaging. Tumor markers: AFP (yolk sac), β-hCG (choriocarcinoma), LDH (overall tumor burden). Do NOT biopsy transscrotal — risk of seeding. Inguinal orchiectomy for histology."
  },
  {
    id:83, specialty:"adult", difficulty:"medium",
    question:"A 65-year-old male has urinary frequency, hesitancy, nocturia, and weak stream. DRE shows a smooth, enlarged, non-nodular prostate. PSA is 2.8. Diagnosis?",
    options:["Prostate cancer","Benign prostatic hyperplasia (BPH)","Urinary tract infection","Bladder cancer"],
    correct:1,
    explanation:"BPH is benign enlargement of the prostate gland (median lobe) causing lower urinary tract symptoms (LUTS) in men >50. DRE: smooth, symmetrically enlarged prostate. PSA may be mildly elevated. IPSS questionnaire quantifies symptom severity. Treatment: watchful waiting, alpha-blockers (tamsulosin), 5-alpha reductase inhibitors (finasteride), or TURP."
  },
  {
    id:84, specialty:"adult", difficulty:"hard",
    question:"A 50-year-old male has a 3cm adrenal mass found incidentally on CT. He is asymptomatic. What is the appropriate workup?",
    options:["No workup — remove immediately","Biochemical testing (urine catecholamines, 1mg overnight DST, aldosterone/renin ratio) + imaging characteristics","Biopsy immediately","Repeat CT in 5 years"],
    correct:1,
    explanation:"Adrenal incidentaloma workup: assess for hormonal activity (pheochromocytoma: 24h urine catecholamines/metanephrines; Cushing's: 1mg overnight DST; primary aldosteronism: ARR; androgen excess if applicable) AND imaging features (benign: HU <10 on unenhanced CT, homogeneous, <4cm). Masses >4cm or with concerning features: surgical referral."
  },
  {
    id:85, specialty:"adult", difficulty:"medium",
    question:"A 42-year-old male has tearing/ripping chest pain radiating to the back, BP 190/100 in the left arm and 140/85 in the right arm. CXR shows widened mediastinum. Diagnosis?",
    options:["STEMI","Pulmonary embolism","Aortic dissection","Esophageal rupture"],
    correct:2,
    explanation:"Aortic dissection: sudden tearing/ripping pain, BP differential >20 mmHg between arms, widened mediastinum on CXR. Type A (ascending aorta) = surgical emergency. Type B (descending) = medical management with IV beta-blockers (labetalol) to reduce aortic wall stress. CT angiography is gold standard."
  },
  {
    id:86, specialty:"adult", difficulty:"medium",
    question:"A 55-year-old male with a 30 pack-year smoking history has COPD. His FEV1 is 45% predicted. He is on a LABA. What should be added per GOLD guidelines?",
    options:["Short-acting beta-agonist alone","Inhaled corticosteroid (ICS) + LABA combination","Start systemic steroids long-term","Antibiotics prophylactically"],
    correct:1,
    explanation:"GOLD group E (high symptom burden or frequent exacerbations) or FEV1 <50% with history of ≥2 exacerbations: ICS + LABA (dual or triple therapy with LAMA). ICS reduces exacerbation frequency. Long-term systemic steroids are avoided due to side effects. LAMA (tiotropium) is also a key add-on."
  },
  {
    id:87, specialty:"adult", difficulty:"easy",
    question:"A 30-year-old nonsmoker has recurrent pneumothorax and progressive dyspnea. Chest CT shows bilateral basilar emphysema. He is found to have low alpha-1 antitrypsin (AAT) levels. Diagnosis?",
    options:["Usual idiopathic pulmonary fibrosis","Alpha-1 antitrypsin deficiency","Cystic fibrosis","Sarcoidosis"],
    correct:1,
    explanation:"AAT deficiency (PiZZ genotype) presents with early-onset emphysema (panacinar, basilar predominance) in non/minimal smokers, often age 30–40. Associated with liver disease (cirrhosis). Treatment: smoking cessation, COPD management, AAT augmentation therapy if FEV1 35–65% predicted."
  },
  {
    id:88, specialty:"adult", difficulty:"medium",
    question:"A 68-year-old female has dysphagia to solids progressing to liquids over 3 months and 20lb weight loss. Most concerning diagnosis?",
    options:["GERD","Esophageal cancer","Achalasia","Globus sensation"],
    correct:1,
    explanation:"Progressive dysphagia (solids → liquids) with weight loss = esophageal cancer until proven otherwise. Risk factors: Barrett's esophagus (adenocarcinoma), smoking/alcohol (squamous cell). Workup: upper endoscopy (EGD) with biopsy. Barium swallow can identify location/severity but EGD is definitive."
  },
  {
    id:89, specialty:"adult", difficulty:"medium",
    question:"A 50-year-old female has fatigue, cold intolerance, constipation, weight gain, bradycardia, and a TSH of 18 mIU/L with low free T4. Treatment?",
    options:["No treatment needed","Levothyroxine (T4) replacement — start low, go slow","Liothyronine (T3) only","Antithyroid medications"],
    correct:1,
    explanation:"Overt hypothyroidism: elevated TSH + low free T4 + symptoms. Treatment: levothyroxine (T4) — gold standard. Start at 25–50 mcg/day (lower doses in elderly/cardiac patients), titrate by TSH every 6–8 weeks. Goal TSH: 0.5–2.5 mIU/L in most adults."
  },
  {
    id:90, specialty:"adult", difficulty:"hard",
    question:"A 55-year-old male with cirrhosis (Child-Pugh B) has a 2.5cm liver lesion found on ultrasound. AFP is 450 ng/mL. Most likely diagnosis?",
    options:["Metastatic colon cancer","Hepatocellular carcinoma (HCC)","Benign hepatic adenoma","Focal nodular hyperplasia"],
    correct:1,
    explanation:"Hepatocellular carcinoma (HCC) is the most common primary liver cancer, arising in cirrhotic livers (HCV, HBV, NASH, alcohol). Elevated AFP (>400 ng/mL) + typical imaging features (arterial hyperenhancement + washout) = diagnostic of HCC without biopsy. Surveillance: liver ultrasound + AFP every 6 months in cirrhotic patients."
  },
  {
    id:91, specialty:"adult", difficulty:"medium",
    question:"A 45-year-old overweight woman has colicky RUQ pain after fatty meals, nausea, and vomiting. Murphy's sign is positive. Ultrasound shows cholelithiasis. Diagnosis?",
    options:["Peptic ulcer disease","Acute cholecystitis","Hepatitis","Pancreatitis"],
    correct:1,
    explanation:"Acute cholecystitis: RUQ pain after fatty meals, positive Murphy's sign (inspiratory arrest with RUQ palpation), fever, elevated WBC. Ultrasound: gallstones + gallbladder wall thickening + pericholecystic fluid. Treatment: NPO, IV fluids, antibiotics (piperacillin-tazobactam), laparoscopic cholecystectomy."
  },
  {
    id:92, specialty:"adult", difficulty:"medium",
    question:"A 62-year-old female has wrist pain with a positive Phalen's test, Tinel's sign at the wrist, and numbness/tingling in the thumb, index, and middle fingers. Diagnosis?",
    options:["De Quervain tenosynovitis","Carpal tunnel syndrome","Cubital tunnel syndrome","Cervical radiculopathy (C6)"],
    correct:1,
    explanation:"Carpal tunnel syndrome (CTS) is compression of the median nerve at the carpal tunnel. Classic: thumb/index/middle finger numbness and tingling (palmar side), nocturnal worsening. Phalen's test (wrist flexion x60s) and Tinel's sign at the wrist are positive. EMG/NCS confirms. Treatment: wrist splint, steroid injection, surgical carpal tunnel release."
  },
  {
    id:93, specialty:"adult", difficulty:"easy",
    question:"An adult patient has a TSH of 0.08 mIU/L (suppressed) and elevated free T4 and T3. She has palpitations, heat intolerance, weight loss, and exophthalmos. Diagnosis?",
    options:["Hashimoto thyroiditis","Graves disease","Toxic multinodular goiter","De Quervain thyroiditis"],
    correct:1,
    explanation:"Graves disease is the most common cause of hyperthyroidism. Autoimmune — TSI (thyroid-stimulating immunoglobulin) antibodies activate TSH receptors. Unique features: exophthalmos (proptosis) and pretibial myxedema. Treatment: methimazole (PTU in 1st trimester), radioactive iodine (RAI), or thyroidectomy."
  },
  {
    id:94, specialty:"adult", difficulty:"medium",
    question:"A 68-year-old with known CKD stage 3 (eGFR 38) presents with hyperkalemia (K+ 6.1), metabolic acidosis, and Hgb 9.8. Which complication of CKD is represented by the anemia?",
    options:["Iron deficiency from dietary restriction","Anemia of CKD from decreased erythropoietin production","Hemolytic anemia","B12 deficiency"],
    correct:1,
    explanation:"CKD anemia is primarily caused by decreased erythropoietin (EPO) production by diseased kidneys, leading to normocytic, normochromic anemia. It typically develops when eGFR <30 (stage 3b–4). Treatment: ESAs (erythropoiesis-stimulating agents) + iron supplementation (target ferritin 200–500, TSAT >20%)."
  },
  {
    id:95, specialty:"adult", difficulty:"medium",
    question:"A 56-year-old with a history of alcohol use disorder presents with confusion, ataxia, and ophthalmoplegia (nystagmus + lateral gaze palsy). Diagnosis and immediate treatment?",
    options:["Hepatic encephalopathy — lactulose","Wernicke encephalopathy — IV thiamine 500mg immediately","Alcohol withdrawal — benzodiazepines","Meningitis — empiric antibiotics"],
    correct:1,
    explanation:"Wernicke encephalopathy (thiamine/B1 deficiency): classic triad of confusion, ataxia, and ophthalmoplegia. Common in alcoholism, malnutrition, post-bariatric surgery. CRITICAL: give IV thiamine BEFORE glucose (glucose can precipitate/worsen WE by depleting thiamine). Do NOT delay. Untreated → Korsakoff psychosis (irreversible)."
  },

  // ══════════════════════════════════════════════
  //  PHARMACOLOGY  (Q 96–120)
  // ══════════════════════════════════════════════
  {
    id:96, specialty:"pharmacology", difficulty:"medium",
    question:"A patient on warfarin starts fluconazole. What do you expect to happen to INR?",
    options:["INR decreases (enzyme induction)","INR increases (CYP2C9 inhibition)","No significant interaction","Warfarin absorption decreases"],
    correct:1,
    explanation:"Fluconazole is a potent CYP2C9 inhibitor, which metabolizes the more potent S-warfarin enantiomer. Inhibition → increased warfarin levels → elevated INR and bleeding risk. Monitor INR closely and consider dose reduction when using azole antifungals with warfarin."
  },
  {
    id:97, specialty:"pharmacology", difficulty:"medium",
    question:"Which antibiotic class is associated with QT prolongation and requires caution with antiarrhythmics?",
    options:["Penicillins","Cephalosporins","Fluoroquinolones and macrolides","Tetracyclines"],
    correct:2,
    explanation:"Both fluoroquinolones (ciprofloxacin, levofloxacin, moxifloxacin) and macrolides (azithromycin, clarithromycin) can prolong the QT interval. Risk of torsades de pointes. Avoid combining with other QT-prolonging agents (antiarrhythmics, antipsychotics, methadone)."
  },
  {
    id:98, specialty:"pharmacology", difficulty:"hard",
    question:"A patient on phenelzine (MAOI) asks about OTC cold remedies. Which is absolutely contraindicated?",
    options:["Acetaminophen","Pseudoephedrine","Guaifenesin","Loratadine"],
    correct:1,
    explanation:"Pseudoephedrine (sympathomimetic) + MAOI = hypertensive crisis from excessive catecholamine release. Dextromethorphan + MAOI = serotonin syndrome. Both OTC medications should be strictly avoided with MAOIs. Acetaminophen and guaifenesin are generally safe."
  },
  {
    id:99, specialty:"pharmacology", difficulty:"hard",
    question:"A Han Chinese patient with gout requires allopurinol. Which lab test should be obtained first?",
    options:["G6PD level","HLA-B*5801","HLA-B*5701","TPMT activity"],
    correct:1,
    explanation:"HLA-B*5801 allele is strongly associated with severe cutaneous adverse reactions (Stevens-Johnson syndrome, toxic epidermal necrolysis) with allopurinol, particularly in Han Chinese, Korean, and Thai patients. Screening before initiation is recommended in these populations. HLA-B*5701 is screened before abacavir (HIV treatment)."
  },
  {
    id:100, specialty:"pharmacology", difficulty:"medium",
    question:"Which DM2 medication requires discontinuation or dose adjustment when eGFR <30 due to lactic acidosis risk?",
    options:["Pioglitazone","Metformin","Sitagliptin","Empagliflozin"],
    correct:1,
    explanation:"Metformin is contraindicated at eGFR <30 (risk of lactic acidosis). Hold with contrast dye or acute illness. SGLT-2 inhibitors lose glycemic efficacy and are generally stopped at eGFR <30. DPP-4 inhibitors require dose adjustment (except linagliptin, which is renally excreted minimally)."
  },
  {
    id:101, specialty:"pharmacology", difficulty:"medium",
    question:"A 65-year-old female on alendronate for osteoporosis complains of severe heartburn. She admits she takes the pill and lies down immediately after. What do you tell her?",
    options:["Switch to calcitonin","Take with food to avoid GI upset","Take with 8oz water, remain upright for 30 minutes — this is a black box warning","Switch to denosumab"],
    correct:2,
    explanation:"Oral bisphosphonates (alendronate, risedronate) must be taken with a full glass of water on an empty stomach and the patient must remain upright (sitting or standing) for at least 30 minutes. Risk of esophageal ulceration and esophagitis if not followed. Black box warning for esophageal reactions."
  },
  {
    id:102, specialty:"pharmacology", difficulty:"medium",
    question:"A 52-year-old male is started on lisinopril. Two weeks later he has a persistent dry cough. What is the mechanism and alternative?",
    options:["Allergic reaction — switch to different ACEi","Bradykinin accumulation causing cough — switch to ARB (losartan)","Angioedema — discontinue all RAAS agents","Histamine release — add antihistamine"],
    correct:1,
    explanation:"ACE inhibitor-induced cough is caused by accumulation of bradykinin and substance P (normally degraded by ACE). Incidence: 10–15% (higher in Asian patients). Not dose-dependent. Management: switch to ARB (sartan), which blocks angiotensin II receptor without affecting bradykinin. ARBs have similar BP-lowering and renal-protective effects."
  },
  {
    id:103, specialty:"pharmacology", difficulty:"hard",
    question:"A patient taking isoniazid (INH) for latent TB develops peripheral neuropathy. What supplement should have been given prophylactically?",
    options:["Vitamin C","Pyridoxine (Vitamin B6)","Folic acid","Vitamin D"],
    correct:1,
    explanation:"Isoniazid competitively inhibits pyridoxine (B6) metabolism → peripheral neuropathy (tingling/numbness in hands/feet). Pyridoxine 25–50mg/day should be given with INH in at-risk populations: malnourished, pregnant, HIV+, diabetics, alcoholics, elderly. Also check LFTs periodically — INH is hepatotoxic."
  },
  {
    id:104, specialty:"pharmacology", difficulty:"medium",
    question:"A 30-year-old female on lithium becomes pregnant. What is the major fetal risk associated with lithium use in the first trimester?",
    options:["Neural tube defects","Ebstein anomaly (cardiac malformation)","Limb shortening","Renal agenesis"],
    correct:1,
    explanation:"Lithium use in the first trimester is associated with Ebstein anomaly (downward displacement of the tricuspid valve into the RV), a rare but serious cardiac malformation. The absolute risk is low (~1/1000 exposed), but risk is increased vs general population. Discuss risks/benefits; fetal echocardiography if continued."
  },
  {
    id:105, specialty:"pharmacology", difficulty:"medium",
    question:"A patient on simvastatin 40mg is prescribed clarithromycin for a respiratory infection. What is the concern?",
    options:["Reduced statin efficacy","Rhabdomyolysis due to CYP3A4 inhibition increasing statin levels","QT prolongation only","No significant interaction"],
    correct:1,
    explanation:"Clarithromycin is a potent CYP3A4 inhibitor. Simvastatin and lovastatin are metabolized by CYP3A4 — inhibition significantly increases statin levels → risk of myopathy and rhabdomyolysis. Hold simvastatin during the antibiotic course, or use a macrolide that is less CYP3A4-dependent (azithromycin). Pravastatin and rosuvastatin are not CYP3A4-dependent and are safer."
  },
  {
    id:106, specialty:"pharmacology", difficulty:"hard",
    question:"A 40-year-old with bipolar disorder is on valproate and becomes pregnant. What is the major risk to the fetus?",
    options:["Ebstein anomaly","Neural tube defects (spina bifida)","Gray baby syndrome","Neonatal hypothyroidism"],
    correct:1,
    explanation:"Valproate (valproic acid) is the most teratogenic mood stabilizer: neural tube defects (spina bifida, ~1–2%), craniofacial abnormalities, cognitive impairment (IQ reduction). AVOID in women of childbearing age when possible. Folic acid supplementation does not fully mitigate the neural tube risk. FDA pregnancy category X."
  },
  {
    id:107, specialty:"pharmacology", difficulty:"medium",
    question:"Which antibiotic is contraindicated in pregnant women due to risk of neonatal jaundice and potential kernicterus near term?",
    options:["Amoxicillin","Sulfonamides (near term)","Azithromycin","Cephalexin"],
    correct:1,
    explanation:"Sulfonamides (trimethoprim-sulfamethoxazole) are contraindicated in the third trimester due to displacement of bilirubin from albumin → risk of neonatal jaundice and kernicterus. Also avoid in nursing mothers of neonates with jaundice. TMP-SMX is generally avoided in first trimester (folate antagonism) and third trimester."
  },
  {
    id:108, specialty:"pharmacology", difficulty:"easy",
    question:"A patient on warfarin eats significantly more leafy green vegetables. What happens to his INR?",
    options:["INR increases — bleeding risk","INR decreases — clotting risk","No effect","INR becomes unpredictable"],
    correct:1,
    explanation:"Vitamin K (found in leafy greens: kale, spinach, broccoli) antagonizes warfarin's anticoagulant effect by facilitating production of clotting factors II, VII, IX, X. More vitamin K → lower INR → increased clotting risk. Key teaching: maintain consistent dietary intake of vitamin K, not eliminate it."
  },
  {
    id:109, specialty:"pharmacology", difficulty:"medium",
    question:"Which medication used for smoking cessation carries a black box warning for neuropsychiatric adverse events?",
    options:["Nicotine replacement therapy (NRT)","Varenicline (Chantix)","Bupropion (Wellbutrin/Zyban)","Clonidine"],
    correct:1,
    explanation:"Varenicline (Chantix) previously carried a black box warning for serious neuropsychiatric effects (depression, suicidal ideation, behavioral changes), though this was removed in 2016 after the EAGLES trial showed no significant increase vs NRT. However, caution is still advised in patients with psychiatric history. Most effective single pharmacotherapy for smoking cessation."
  },
  {
    id:110, specialty:"pharmacology", difficulty:"hard",
    question:"A 55-year-old male on methadone for opioid use disorder is admitted for an infection. His new antibiotic is rifampin. What will happen to his methadone levels?",
    options:["Increase — risk of respiratory depression","Decrease significantly — risk of opioid withdrawal (CYP3A4/2B6 induction)","No change","Increase with QT prolongation"],
    correct:1,
    explanation:"Rifampin is one of the most potent CYP enzyme inducers (3A4, 2B6, 2C9, 1A2). It dramatically increases methadone metabolism → markedly reduced methadone levels → precipitates opioid withdrawal. Consider using an alternative antibiotic or significantly increasing methadone dose with close monitoring."
  },
  {
    id:111, specialty:"pharmacology", difficulty:"medium",
    question:"A 70-year-old male on a thiazide diuretic presents with gout. What is the mechanism?",
    options:["Thiazides directly activate purine synthesis","Thiazides reduce renal urate excretion → hyperuricemia → gout","Thiazides cause renal failure leading to urate retention","This is a coincidence — no known interaction"],
    correct:1,
    explanation:"Thiazide diuretics competitively inhibit uric acid secretion in the proximal tubule (same transporter as urate), reducing uric acid excretion → hyperuricemia → precipitation of urate crystals in joints. Thiazides, loop diuretics, and low-dose aspirin all raise uric acid levels."
  },
  {
    id:112, specialty:"pharmacology", difficulty:"medium",
    question:"A 42-year-old female is prescribed tetracycline for acne. What counseling is essential?",
    options:["Take with milk to reduce GI upset","Avoid dairy, antacids, iron within 2 hours; use sunscreen (photosensitivity); do not use if pregnant","Take with calcium for better absorption","Use is safe in children under 8"],
    correct:1,
    explanation:"Tetracyclines: (1) chelate divalent cations (Ca2+, Mg2+, Fe2+, Al3+) — avoid dairy/antacids/iron within 2h; (2) photosensitivity — use sunscreen; (3) contraindicated in pregnancy (tooth discoloration, bone growth inhibition) and children <8 years; (4) Clostridium difficile risk with prolonged use."
  },
  {
    id:113, specialty:"pharmacology", difficulty:"hard",
    question:"A patient develops tongue and throat swelling (angioedema) after starting lisinopril. What is the correct management?",
    options:["Reduce dose and monitor","Discontinue lisinopril; switch to ARB is acceptable if needed later but wait 6+ weeks","Discontinue all antihypertensives permanently","Add antihistamine and continue lisinopril"],
    correct:1,
    explanation:"ACEi-induced angioedema is a bradykinin-mediated reaction (not IgE-mediated) — it is dose-independent and can be life-threatening. Stop ACEi immediately. Epinephrine if airway is compromised. ARBs can be cautiously reintroduced later (3–5% cross-reactivity for angioedema) if no alternatives and BP requires it. Direct renin inhibitors (aliskiren) are not safe alternatives."
  },
  {
    id:114, specialty:"pharmacology", difficulty:"medium",
    question:"Which antihypertensive class is contraindicated in bilateral renal artery stenosis?",
    options:["Calcium channel blockers","ACE inhibitors/ARBs","Beta-blockers","Thiazide diuretics"],
    correct:1,
    explanation:"In bilateral renal artery stenosis (or unilateral with single kidney), ACEi/ARBs block angiotensin II-mediated efferent arteriole constriction that maintains GFR. Removing this compensatory mechanism → precipitous drop in GFR → acute kidney injury. Contraindicated. Monitor creatinine/potassium in any RAS patient if ACEi/ARB is used."
  },
  {
    id:115, specialty:"pharmacology", difficulty:"easy",
    question:"A 28-year-old female is started on isotretinoin for severe nodular acne. What is a mandatory requirement before and during treatment?",
    options:["Monthly CBC monitoring","iPLEDGE program enrollment with two forms of contraception and monthly pregnancy tests","Monthly eye exams","Baseline chest X-ray"],
    correct:1,
    explanation:"Isotretinoin (Accutane) is a potent teratogen (Category X) causing severe birth defects. The iPLEDGE program requires: two forms of contraception, negative pregnancy test monthly, and prescriber/pharmacy enrollment. Also monitor lipids and LFTs. Common side effects: cheilitis (dry lips), xerosis, elevated triglycerides."
  },
  {
    id:116, specialty:"pharmacology", difficulty:"medium",
    question:"A 65-year-old on warfarin has INR of 8.5 but no active bleeding. What is the most appropriate management?",
    options:["Give fresh frozen plasma (FFP)","Hold warfarin; give vitamin K 2.5mg orally; recheck INR in 24h","Continue warfarin at same dose","Administer IV vitamin K 10mg immediately"],
    correct:1,
    explanation:"For supratherapeutic INR (4.5–10) with no significant bleeding: hold warfarin and give oral vitamin K 2–5mg (faster correction than holding alone). FFP and IV vitamin K are reserved for active serious bleeding or urgent reversal. Resume warfarin at a reduced dose when INR is therapeutic."
  },
  {
    id:117, specialty:"pharmacology", difficulty:"hard",
    question:"A patient on lithium presents with coarse tremor, ataxia, confusion, and diarrhea. Lithium level is 2.8 mEq/L. What is the priority treatment?",
    options:["Sodium bicarbonate IV","Hemodialysis","Oral activated charcoal","Increase fluid intake only"],
    correct:1,
    explanation:"Lithium toxicity: therapeutic range 0.6–1.2 mEq/L. Levels >2.0 = severe toxicity (coarse tremor, ataxia, confusion, seizures, coma, renal failure). Activated charcoal is ineffective (lithium is not adsorbed). Hemodialysis is the treatment of choice for severe lithium toxicity (level >2.5–3.0 or symptomatic). IV NS to promote renal clearance."
  },
  {
    id:118, specialty:"pharmacology", difficulty:"medium",
    question:"An elderly patient on digoxin develops nausea, visual changes (yellow-green halos), and bradycardia. Which electrolyte abnormality potentiates digoxin toxicity?",
    options:["Hyperkalemia","Hypokalemia","Hypernatremia","Hypomagnesemia alone"],
    correct:1,
    explanation:"Hypokalemia potentiates digoxin toxicity by competing with digoxin for Na+/K+ ATPase pump binding — less potassium → more digoxin binding → toxicity at lower drug levels. Hypomagnesemia also potentiates toxicity. Classic symptoms: GI (nausea/vomiting), visual (yellow-green halos, blurred vision), cardiac arrhythmias. Treatment: correct electrolytes, digoxin-specific antibody fragments (Digibind) for severe toxicity."
  },
  {
    id:119, specialty:"pharmacology", difficulty:"medium",
    question:"A 55-year-old female with breast cancer is started on tamoxifen. What is the most important annual screening she requires?",
    options:["Colonoscopy","Gynecologic exam and endometrial evaluation (if symptoms of uterine bleeding develop)","Pulmonary function tests","Ophthalmologic exam"],
    correct:1,
    explanation:"Tamoxifen (SERM) is an estrogen antagonist in breast tissue but an agonist in the endometrium → risk of endometrial hyperplasia and endometrial cancer (~2–4 fold increased risk). Women should have an annual gynecologic exam and report any abnormal uterine bleeding promptly for endometrial evaluation. Also increases DVT/PE risk."
  },
  {
    id:120, specialty:"pharmacology", difficulty:"hard",
    question:"Which combination of medications is most likely to cause serotonin syndrome?",
    options:["Lisinopril + atorvastatin","Linezolid + SSRI (sertraline)","Metformin + metoprolol","Amoxicillin + ibuprofen"],
    correct:1,
    explanation:"Serotonin syndrome results from excess serotonergic activity. High-risk combinations: MAOI + SSRI, SSRI + TCA, SSRI + tramadol, SSRI + linezolid (MAOI properties), SSRI + dextromethorphan, SSRI + St. John's Wort. Classic triad: mental status changes, autonomic instability (hyperthermia, tachycardia, diaphoresis), and neuromuscular findings (clonus, hyperreflexia, tremor)."
  },

  // ══════════════════════════════════════════════
  //  GERIATRICS  (Q 121–140)
  // ══════════════════════════════════════════════
  {
    id:121, specialty:"geriatrics", difficulty:"medium",
    question:"An 80-year-old scores 20/30 on MMSE with difficulty in short-term recall and gets lost driving to familiar places. ADLs are intact. Most likely diagnosis?",
    options:["Normal aging","Mild cognitive impairment (MCI)","Alzheimer's disease","Vascular dementia"],
    correct:2,
    explanation:"Alzheimer's disease: insidious onset, progressive memory loss (short-term initially), impaired daily functioning. MMSE 20–24 = mild dementia. MCI does NOT impair functional activities. Vascular dementia: stepwise progression, CVD risk factors, white matter changes on MRI."
  },
  {
    id:122, specialty:"geriatrics", difficulty:"easy",
    question:"Which medication class is on the Beers Criteria due to anticholinergic effects and fall risk in older adults?",
    options:["ACE inhibitors","First-generation antihistamines (diphenhydramine)","SSRIs","Calcium channel blockers"],
    correct:1,
    explanation:"Diphenhydramine (Benadryl) has strong anticholinergic effects: confusion, urinary retention, constipation, increased fall risk. AGS Beers Criteria lists it as potentially inappropriate in older adults. Safer alternative: cetirizine or loratadine (second-generation antihistamines)."
  },
  {
    id:123, specialty:"geriatrics", difficulty:"medium",
    question:"A 75-year-old with osteoporosis has a GERD history with esophageal stricture. What is the best anti-osteoporosis agent?",
    options:["Oral alendronate","Denosumab (Prolia) or IV zoledronic acid","Calcium + vitamin D alone","Calcitonin nasal spray"],
    correct:1,
    explanation:"Oral bisphosphonates are contraindicated in esophageal abnormalities (stricture, achalasia, dysmotility). Alternatives: IV zoledronic acid (annual infusion), denosumab (RANKL inhibitor — SQ injection every 6 months), or teriparatide (anabolic agent). IV bisphosphonates bypass the esophageal issue."
  },
  {
    id:124, specialty:"geriatrics", difficulty:"medium",
    question:"A 78-year-old has experienced 3 falls in the past year. Which intervention has the STRONGEST evidence for reducing fall risk?",
    options:["Hip protectors","Multifactorial assessment + exercise program (balance/strength training)","Vitamin D supplementation alone","Bed alarms"],
    correct:1,
    explanation:"Multifactorial fall prevention programs — including exercise (Tai Chi, balance training, strength training), medication review (deprescribing sedatives/polypharmacy), vision correction, and home safety assessment — have the strongest evidence for fall reduction in older adults. Exercise alone (especially Tai Chi) significantly reduces fall risk."
  },
  {
    id:125, specialty:"geriatrics", difficulty:"hard",
    question:"An 82-year-old nursing home patient has sudden-onset confusion, agitation, and disorientation over 2 days. Her family says she was alert and oriented yesterday. What is the most likely diagnosis?",
    options:["Dementia progression","Delirium","Stroke","Sundowning alone"],
    correct:1,
    explanation:"Delirium: acute-onset (hours to days), fluctuating course, impaired attention and cognition. It is a medical emergency — always search for the underlying cause (infection, medication, metabolic, pain, urinary retention, constipation — 'I WATCH DEATH' mnemonic). Delirium superimposed on dementia is common in elderly. Treat the cause; avoid antipsychotics unless necessary."
  },
  {
    id:126, specialty:"geriatrics", difficulty:"medium",
    question:"A 70-year-old female with osteoporosis has a T-score of -2.8 at the hip. Her FRAX 10-year risk is 22% for major osteoporotic fracture. What is first-line pharmacologic therapy?",
    options:["Calcium + Vitamin D alone","Oral bisphosphonate (alendronate 70mg weekly)","Estrogen therapy","Teriparatide (anabolic agent)"],
    correct:1,
    explanation:"Oral bisphosphonates (alendronate, risedronate) are first-line pharmacologic treatment for osteoporosis. NOF/AACE guidelines recommend treatment when T-score ≤-2.5, or ≤-1.0 with a prior hip/vertebral fracture, or with FRAX 10-year risk ≥3% for hip or ≥20% for major osteoporotic fracture. Calcium + D are adjunctive, not standalone treatment."
  },
  {
    id:127, specialty:"geriatrics", difficulty:"medium",
    question:"A 75-year-old male presents with difficulty initiating urination, nocturia, and a sensation of incomplete bladder emptying. His PSA is normal. PVR is 250mL. What is the next appropriate step in BPH management?",
    options:["Watchful waiting","Alpha-blocker (tamsulosin) — first-line pharmacotherapy","Immediate TURP","5-alpha reductase inhibitor only"],
    correct:1,
    explanation:"Alpha-blockers (tamsulosin, alfuzosin, doxazosin) are first-line pharmacotherapy for symptomatic BPH. They relax smooth muscle in the prostate and bladder neck → improved urinary flow within days. 5-alpha reductase inhibitors (finasteride) are added for large prostates (>30–40g) or high PSA. Surgery (TURP) for refractory cases or complications."
  },
  {
    id:128, specialty:"geriatrics", difficulty:"easy",
    question:"Which pneumonia vaccine does CDC recommend for all adults aged 65 and older who have not previously received it?",
    options:["PPSV23 only","PCV15 followed by PPSV23, or PCV20 alone","PCV13 only","No recommendation for this age group"],
    correct:1,
    explanation:"Current ACIP (2022) recommendation: adults 65+ who have never received pneumococcal vaccine should receive PCV15 followed by PPSV23 (≥1 year later) OR PCV20 alone. PCV20 or PCV15+PPSV23 provide broader serotype coverage. All adults 65+ should receive this regardless of prior PCV13."
  },
  {
    id:129, specialty:"geriatrics", difficulty:"hard",
    question:"A 68-year-old presents with triad of dementia, urinary incontinence, and gait ataxia ('magnetic gait'). CT shows enlarged ventricles without cortical atrophy. Diagnosis?",
    options:["Alzheimer's disease","Normal pressure hydrocephalus (NPH)","Multi-infarct dementia","Lewy body dementia"],
    correct:1,
    explanation:"Normal pressure hydrocephalus (NPH): classic triad of 'wet, wacky, and wobbly' — urinary incontinence, dementia (frontal lobe), and gait apraxia (magnetic gait, feet stuck to floor). CT/MRI: enlarged ventricles disproportionate to cortical atrophy. Diagnosis: large-volume LP (removes 30–50mL CSF) — if gait improves, VP shunting is likely to be effective."
  },
  {
    id:130, specialty:"geriatrics", difficulty:"medium",
    question:"A 72-year-old is started on amitriptyline for neuropathic pain. Why should this be avoided per the Beers Criteria?",
    options:["It is not on the Beers list","High anticholinergic burden → confusion, urinary retention, falls, cardiac arrhythmias in elderly","It causes severe hypertension in elderly","It is a controlled substance"],
    correct:1,
    explanation:"Tricyclic antidepressants (TCAs) — especially amitriptyline, imipramine, and doxepin >6mg — are on the AGS Beers Criteria as potentially inappropriate in older adults due to high anticholinergic burden (confusion, falls, urinary retention, cardiac effects). Better alternatives for neuropathic pain: gabapentin, duloxetine, low-dose TCA with close monitoring, or topical lidocaine."
  },
  {
    id:131, specialty:"geriatrics", difficulty:"medium",
    question:"An 80-year-old female fractures her hip after a fall from standing height. DEXA shows T-score -3.1 at the spine. Besides treating the fracture, what medication is MOST appropriate?",
    options:["Calcium + vitamin D alone","Zoledronic acid IV (Reclast) 5mg annually","Estrogen therapy","Nasal calcitonin"],
    correct:1,
    explanation:"After hip fracture, IV zoledronic acid (annual infusion) has shown reduction in subsequent vertebral and non-vertebral fractures and even reduction in mortality post-hip fracture (HORIZON trial). It bypasses oral compliance and GI issues. Ideal for elderly patients who cannot tolerate oral bisphosphonates."
  },
  {
    id:132, specialty:"geriatrics", difficulty:"easy",
    question:"Which screening tool assesses functional status and risk of falls in older adults by measuring the time to rise from a chair, walk 3 meters, and return?",
    options:["MMSE","Timed Up and Go (TUG) test","Katz ADL scale","PHQ-9"],
    correct:1,
    explanation:"The Timed Up and Go (TUG) test is a simple, validated functional mobility and fall risk screen. Patients who take >12–14 seconds have significantly increased fall risk and warrant further evaluation. The MMSE screens cognition; Katz ADL assesses activities of daily living."
  },
  {
    id:133, specialty:"geriatrics", difficulty:"medium",
    question:"A 79-year-old takes 12 medications (polypharmacy). Which intervention is most evidence-based for reducing adverse drug events?",
    options:["Reduce all medications by 50%","Comprehensive medication review using Beers Criteria/STOPP-START to deprescribe inappropriate medications","Never change an elderly patient's medication regimen","Switch all brand to generics"],
    correct:1,
    explanation:"Deprescribing — the systematic process of identifying and discontinuing medications that are potentially inappropriate, ineffective, or harmful — is evidence-based for reducing ADEs, falls, and cognitive impairment in elderly patients with polypharmacy. Tools: Beers Criteria (AGS), STOPP/START criteria."
  },
  {
    id:134, specialty:"geriatrics", difficulty:"hard",
    question:"A 74-year-old has resting tremor of the right hand, cogwheel rigidity, bradykinesia, and a shuffling gait. He also has a reduced sense of smell that began 5 years ago. Diagnosis?",
    options:["Essential tremor","Parkinson's disease","Drug-induced parkinsonism","Lewy body dementia"],
    correct:1,
    explanation:"Parkinson's disease: classic motor triad of resting tremor (pill-rolling), rigidity (cogwheel), and bradykinesia + postural instability. Non-motor prodrome: anosmia, REM sleep behavior disorder, constipation — often precede motor symptoms by years. Treatment: dopamine replacement (carbidopa/levodopa), dopamine agonists (pramipexole). Essential tremor = action/postural tremor, no rigidity."
  },
  {
    id:135, specialty:"geriatrics", difficulty:"medium",
    question:"A 68-year-old male presents with new onset of visual hallucinations, parkinsonism, and fluctuating cognition. Neuroleptics worsen his symptoms dramatically. Diagnosis?",
    options:["Alzheimer's disease","Lewy body dementia (LBD)","Parkinson's disease","Vascular dementia"],
    correct:1,
    explanation:"Lewy body dementia: triad of fluctuating cognition, well-formed visual hallucinations, and parkinsonism. Other features: REM sleep behavior disorder, severe neuroleptic sensitivity (antipsychotics cause severe rigidity/mortality risk in LBD — avoid typical antipsychotics). Cholinesterase inhibitors (rivastigmine) are most effective in LBD."
  },
  {
    id:136, specialty:"geriatrics", difficulty:"easy",
    question:"Which vitamin and mineral supplementation is recommended for all adults 65+ to prevent fractures and support muscle function?",
    options:["Iron and B12","Calcium 1200mg/day + Vitamin D 800–1000 IU/day","Folate and zinc","Potassium and magnesium"],
    correct:1,
    explanation:"Adults ≥65 years need calcium 1200mg/day (from diet and supplements combined) and vitamin D 800–1000 IU/day to maintain bone density and reduce fracture risk. Vitamin D also supports muscle function and reduces fall risk. Excessive calcium supplementation (>1500mg) may increase cardiovascular risk."
  },
  {
    id:137, specialty:"geriatrics", difficulty:"medium",
    question:"A 75-year-old has unintentional weight loss of 15lbs over 6 months, fatigue, decreased grip strength, slowed gait, and low physical activity. Diagnosis?",
    options:["Malnutrition only","Frailty syndrome","Sarcopenia only","Cancer until proven otherwise"],
    correct:1,
    explanation:"Frailty syndrome (Fried phenotype): ≥3 of 5 criteria: unintentional weight loss >10lbs/year, exhaustion, low grip strength, slow gait speed, low physical activity. This patient meets all 5 (pre-frail ≥2 criteria). Frailty predicts adverse outcomes (falls, hospitalization, death). Interventions: exercise (resistance training), protein intake, address reversible causes."
  },
  {
    id:138, specialty:"geriatrics", difficulty:"hard",
    question:"A 70-year-old with Alzheimer's disease becomes agitated at night. Family wants medication. Which is the safest first choice?",
    options:["Haloperidol 2mg QHS","Low-dose quetiapine (12.5–25mg) after exhausting non-pharmacologic measures","Diphenhydramine (Benadryl)","Lorazepam 1mg QHS"],
    correct:1,
    explanation:"Non-pharmacologic measures (structured activities, caregiver support, sleep hygiene) are first-line for dementia-related agitation. If medication is needed, atypical antipsychotics (quetiapine, risperidone at very low doses) are used cautiously — FDA black box warning for increased mortality in elderly dementia patients. Benzodiazepines cause paradoxical agitation, falls, and delirium. Diphenhydramine is contraindicated (Beers list)."
  },
  {
    id:139, specialty:"geriatrics", difficulty:"medium",
    question:"A 72-year-old on a beta-blocker, diuretic, and ACEi develops acute kidney injury after starting an NSAID for knee pain. What is the mechanism?",
    options:["Direct tubular nephrotoxicity only","NSAIDs inhibit prostaglandin-mediated afferent arteriolar dilation → reduced GFR in patients dependent on prostaglandins for renal perfusion","NSAIDs cause interstitial nephritis only","Coincidental finding"],
    correct:1,
    explanation:"NSAIDs inhibit COX-1/2 → reduce prostaglandin synthesis → afferent arteriolar constriction → decreased GFR. This is especially harmful in patients with baseline renal hypoperfusion (heart failure, diuretics, ACEi, CKD, elderly). Avoid NSAIDs in this population; use acetaminophen or topical NSAIDs instead."
  },
  {
    id:140, specialty:"geriatrics", difficulty:"easy",
    question:"Per USPSTF, which screening should be done for all women age 65 and older and postmenopausal women under 65 with risk factors?",
    options:["Colorectal cancer screening","Bone density screening (DEXA scan)","Lung cancer screening","Abdominal aortic aneurysm screening"],
    correct:1,
    explanation:"USPSTF recommends DEXA bone mineral density screening for all women ≥65 years, and for younger postmenopausal women whose 10-year fracture risk (using FRAX) equals or exceeds that of a 65-year-old white woman with no additional risk factors (~9.3%). Screening identifies osteoporosis before fracture occurs."
  },

  // ══════════════════════════════════════════════
  //  MENTAL HEALTH  (Q 141–160)
  // ══════════════════════════════════════════════
  {
    id:141, specialty:"mental_health", difficulty:"easy",
    question:"A 30-year-old has depressed mood, anhedonia, weight loss, insomnia, fatigue, and difficulty concentrating for 3 weeks. Minimum duration for MDD diagnosis per DSM-5?",
    options:["1 week","2 weeks","1 month","6 months"],
    correct:1,
    explanation:"DSM-5 MDD requires ≥5 of 9 symptoms (including depressed mood or anhedonia), nearly every day, for ≥2 weeks, with significant distress/impairment. This patient meets criteria with 3 weeks of symptoms."
  },
  {
    id:142, specialty:"mental_health", difficulty:"hard",
    question:"A patient on haloperidol develops hyperthermia (104°F), lead-pipe rigidity, autonomic instability, and altered consciousness. Diagnosis?",
    options:["Serotonin syndrome","Neuroleptic malignant syndrome (NMS)","Malignant hyperthermia","Tardive dyskinesia"],
    correct:1,
    explanation:"NMS: tetrad of hyperthermia, muscle rigidity (lead-pipe), autonomic instability (labile BP, tachycardia, diaphoresis), and altered mental status — following antipsychotic initiation or dose increase. Treatment: stop antipsychotic, supportive care, dantrolene, bromocriptine. Serotonin syndrome = clonus + hyperreflexia, not lead-pipe rigidity."
  },
  {
    id:143, specialty:"mental_health", difficulty:"easy",
    question:"Which validated tool is recommended by USPSTF for depression screening in primary care?",
    options:["GAD-7","PHQ-9","CAGE questionnaire","Beck Depression Inventory"],
    correct:1,
    explanation:"The PHQ-9 is the most widely used, USPSTF-endorsed screening tool for depression in primary care. Score ≥10 suggests moderate depression. Score ≥20 = severe. The GAD-7 screens for generalized anxiety disorder. CAGE screens for alcohol use disorder."
  },
  {
    id:144, specialty:"mental_health", difficulty:"medium",
    question:"A 25-year-old has recurrent, unexpected panic attacks with palpitations, shortness of breath, dizziness, and fear of dying. She avoids situations where she fears attacks may occur. Diagnosis?",
    options:["Generalized anxiety disorder","Panic disorder with agoraphobia","Social anxiety disorder","Specific phobia"],
    correct:1,
    explanation:"Panic disorder: recurrent unexpected panic attacks + ≥1 month of anticipatory anxiety or maladaptive behavioral change. Agoraphobia: fear/avoidance of situations where escape might be difficult during a panic attack. First-line treatment: SSRI/SNRI + cognitive behavioral therapy (CBT). Benzodiazepines for short-term only."
  },
  {
    id:145, specialty:"mental_health", difficulty:"medium",
    question:"A 35-year-old veteran has flashbacks of combat trauma, avoids anything that reminds him of the war, has emotional numbing, and hypervigilance/sleep disturbance for 4 months. Diagnosis?",
    options:["Acute stress disorder","PTSD","Adjustment disorder","Major depressive disorder"],
    correct:1,
    explanation:"PTSD: exposure to trauma + 4 symptom clusters (intrusion, avoidance, negative cognitions/mood, hyperarousal) lasting >1 month with functional impairment. Acute stress disorder = same symptoms but 3 days to 1 month. First-line treatment: trauma-focused CBT, prolonged exposure therapy; SSRIs (sertraline, paroxetine FDA-approved)."
  },
  {
    id:146, specialty:"mental_health", difficulty:"medium",
    question:"A 22-year-old female has a pattern of unstable relationships, fear of abandonment, impulsivity, self-harm, and chronic feelings of emptiness. Diagnosis?",
    options:["Bipolar II disorder","Borderline personality disorder (BPD)","Narcissistic personality disorder","Histrionic personality disorder"],
    correct:1,
    explanation:"BPD: chronic pattern of unstable interpersonal relationships, self-image, and affect + marked impulsivity. Classic features: fear of abandonment, splitting (all good/all bad), self-harm, chronic emptiness, identity disturbance. Treatment: Dialectical Behavior Therapy (DBT) is first-line; no FDA-approved medication for BPD specifically, but SSRIs and mood stabilizers may help symptoms."
  },
  {
    id:147, specialty:"mental_health", difficulty:"medium",
    question:"A 19-year-old male has one 3-week episode of elevated mood, decreased sleep, grandiosity, racing thoughts, and increased goal-directed activity that required hospitalization. Diagnosis?",
    options:["MDD with psychotic features","Bipolar I disorder","Bipolar II disorder","Cyclothymia"],
    correct:1,
    explanation:"Bipolar I: ≥1 manic episode (elevated/irritable mood, decreased sleep, grandiosity, racing thoughts, increased activity, impulsivity/risky behavior for ≥7 days OR any duration if hospitalization needed). Bipolar II: hypomanic + major depressive episodes (no full mania). First-line acute mania treatment: lithium, valproate, or atypical antipsychotic (olanzapine, quetiapine)."
  },
  {
    id:148, specialty:"mental_health", difficulty:"hard",
    question:"A patient on clozapine develops an absolute neutrophil count (ANC) of 800. What is the appropriate action?",
    options:["Continue clozapine and recheck in 1 month","Immediately discontinue clozapine — this is agranulocytosis","Reduce dose by half","Add G-CSF and continue"],
    correct:1,
    explanation:"Clozapine-induced agranulocytosis (ANC <500) is life-threatening. The REMS program mandates ANC monitoring: baseline, weekly x6 months, biweekly x6 months, then monthly. ANC 500–999 = interrupt treatment, monitor daily. ANC <500 = permanently discontinue. Clozapine is reserved for treatment-resistant schizophrenia due to this risk."
  },
  {
    id:149, specialty:"mental_health", difficulty:"medium",
    question:"First-line pharmacotherapy for OCD?",
    options:["Benzodiazepines","High-dose SSRI (fluoxetine, fluvoxamine, sertraline)","Antipsychotic alone","Buspirone"],
    correct:1,
    explanation:"OCD first-line treatment: CBT (specifically exposure and response prevention/ERP) + high-dose SSRI. SSRIs are typically used at higher doses for OCD than for depression and require longer trials (8–12 weeks). Fluvoxamine, fluoxetine, sertraline, and paroxetine are FDA-approved. Clomipramine (TCA) is second-line."
  },
  {
    id:150, specialty:"mental_health", difficulty:"medium",
    question:"A 45-year-old male has excessive worry about multiple life areas for >6 months with restlessness, fatigue, difficulty concentrating, irritability, muscle tension, and sleep disturbance. Diagnosis?",
    options:["MDD","Generalized anxiety disorder (GAD)","Panic disorder","Adjustment disorder with anxiety"],
    correct:1,
    explanation:"GAD: excessive, uncontrollable worry about multiple topics for ≥6 months + ≥3 associated symptoms (restlessness, fatigue, concentration difficulties, irritability, muscle tension, sleep disturbance). Treatment: SSRI/SNRI (first-line), buspirone, CBT. Benzodiazepines: short-term adjunctive only."
  },
  {
    id:151, specialty:"mental_health", difficulty:"hard",
    question:"A 70-year-old on an SSRI for 3 months develops confusion, hyponatremia (Na+ 124), and nausea. Mechanism?",
    options:["SSRI-induced renal failure","SIADH from SSRIs — particularly in elderly women","Serotonin syndrome","Adrenal insufficiency from SSRIs"],
    correct:1,
    explanation:"SSRIs can cause SIADH (syndrome of inappropriate antidiuretic hormone secretion), leading to dilutional hyponatremia. This is most common in elderly women within the first few weeks of starting an SSRI. Symptoms: nausea, confusion, headache, in severe cases seizures. Treat by discontinuing SSRI and fluid restriction."
  },
  {
    id:152, specialty:"mental_health", difficulty:"medium",
    question:"Which medication for alcohol use disorder works by causing an aversive reaction (flushing, nausea, palpitations) when alcohol is consumed?",
    options:["Naltrexone","Disulfiram (Antabuse)","Acamprosate","Buprenorphine"],
    correct:1,
    explanation:"Disulfiram inhibits aldehyde dehydrogenase → accumulation of acetaldehyde when alcohol is consumed → aversive reaction (flushing, nausea, tachycardia, hypotension). Requires patient compliance and motivation. Naltrexone reduces cravings (opioid receptor antagonist). Acamprosate reduces post-withdrawal anxiety/craving."
  },
  {
    id:153, specialty:"mental_health", difficulty:"medium",
    question:"A 17-year-old is brought in by parents for social withdrawal, declining grades, disorganized speech, and suspicion that his teachers are watching him for 6 months. Diagnosis?",
    options:["Schizoaffective disorder","Schizophrenia","Bipolar disorder with psychosis","MDD with psychotic features"],
    correct:1,
    explanation:"Schizophrenia: ≥2 positive symptoms (hallucinations, delusions, disorganized speech/behavior, negative symptoms) for ≥1 month, with continuous disturbance for ≥6 months, with significant functional decline. Prodromal phase often precedes overt psychosis. Treatment: second-generation antipsychotics (risperidone, olanzapine). Early treatment improves outcomes."
  },
  {
    id:154, specialty:"mental_health", difficulty:"easy",
    question:"A mother reports her 4-year-old does not respond to his name, avoids eye contact, does not point to share interest, and has repetitive hand flapping. Most likely diagnosis?",
    options:["ADHD","Autism spectrum disorder (ASD)","Intellectual disability","Hearing impairment (rule out first)"],
    correct:1,
    explanation:"ASD: persistent deficits in social communication/interaction + restricted, repetitive behaviors (RRBs) — present in early development. Red flags: not responding to name, no pointing/waving by 12 months, no words by 16 months, no 2-word phrases by 24 months. Screen with M-CHAT-R at 18 and 24 months. Early intensive behavioral intervention (ABA therapy) improves outcomes."
  },
  {
    id:155, specialty:"mental_health", difficulty:"medium",
    question:"Which SSRI is FDA-approved for PTSD?",
    options:["Fluoxetine only","Sertraline and paroxetine","Citalopram only","Escitalopram only"],
    correct:1,
    explanation:"Sertraline (Zoloft) and paroxetine (Paxil) are the only FDA-approved medications for PTSD treatment. However, all SSRIs and SNRIs are used clinically. Trauma-focused psychotherapies (prolonged exposure, cognitive processing therapy) are equally effective first-line treatments."
  },
  {
    id:156, specialty:"mental_health", difficulty:"hard",
    question:"A 28-year-old on lithium is found to have a TSH of 12 mIU/L after 2 years of treatment. Mechanism?",
    options:["Lithium-induced hyperthyroidism","Lithium inhibits thyroid hormone synthesis and secretion → hypothyroidism","Coincidental Hashimoto's only","Lithium-induced thyroid storm"],
    correct:1,
    explanation:"Lithium inhibits thyroid hormone synthesis/secretion and reduces iodine uptake → hypothyroidism in 20–40% of long-term users (also, rarely, hyperthyroidism). Monitor TSH every 6–12 months in patients on lithium. Treat with levothyroxine; typically do not need to discontinue lithium."
  },
  {
    id:157, specialty:"mental_health", difficulty:"medium",
    question:"A 35-year-old presents with 2 years of being increasingly preoccupied with imagined defects in her appearance (nose is 'too large') despite reassurance. It causes significant distress and occupies >1 hour/day. Diagnosis?",
    options:["Narcissistic personality disorder","Body dysmorphic disorder (BDD)","Anorexia nervosa","OCD"],
    correct:1,
    explanation:"Body dysmorphic disorder (BDD): preoccupation with ≥1 perceived flaws in physical appearance that are not observable or appear slight to others; repetitive behaviors (mirror checking, grooming); significant distress/impairment. Often misdiagnosed or seeks cosmetic surgery. Treatment: SSRI (high doses) + CBT. Related to OCD spectrum."
  },
  {
    id:158, specialty:"mental_health", difficulty:"medium",
    question:"A suicidal patient is assessed in the ED. Which factor MOST increases short-term risk?",
    options:["Being female","Specific plan with access to means (e.g., firearm at home)","Family history of depression","Being unemployed"],
    correct:1,
    explanation:"The most significant short-term risk factors for completed suicide: specific plan + access to lethal means (especially firearms — used in >50% of suicides), prior attempts (strongest predictor of future attempts), male sex, substance abuse, social isolation, and hopelessness. Means restriction (firearm removal) is one of the most effective interventions."
  },
  {
    id:159, specialty:"mental_health", difficulty:"easy",
    question:"A 70-year-old with dementia has a family member who insists on 'everything done' but the patient previously signed an advance directive requesting comfort care only. Who guides treatment decisions?",
    options:["The family member, as they are present","The patient's previously expressed wishes in the advance directive","The attending physician alone","The ethics committee only"],
    correct:1,
    explanation:"A valid advance directive (living will/POLST) represents the patient's autonomous wishes and supersedes family requests. When a patient lacks decision-making capacity, their previously expressed wishes — documented in an advance directive — guide treatment. The healthcare proxy/durable power of attorney for healthcare makes decisions only when no directive exists or to clarify stated wishes."
  },
  {
    id:160, specialty:"mental_health", difficulty:"medium",
    question:"Which first-line treatment is recommended for social anxiety disorder (social phobia)?",
    options:["Benzodiazepine (clonazepam)","SSRI + CBT (cognitive behavioral therapy)","Beta-blocker alone","MAOI"],
    correct:1,
    explanation:"Social anxiety disorder first-line treatment: SSRIs (paroxetine, sertraline, fluvoxamine CR — FDA-approved) or SNRIs (venlafaxine) + CBT. Beta-blockers (propranolol) are used for situational performance anxiety (not chronic). Benzodiazepines are second-line due to dependence risk. MAOIs are effective but last-line due to dietary restrictions and side effects."
  },

  // ══════════════════════════════════════════════
  //  URGENT / EMERGENCY  (Q 161–180)
  // ══════════════════════════════════════════════
  {
    id:161, specialty:"urgent", difficulty:"medium",
    question:"A 3-year-old has sudden respiratory distress, unilateral wheezing, and decreased breath sounds on the right after playing with small toys. Most likely diagnosis?",
    options:["Asthma","Foreign body aspiration","Pneumonia","Bronchiolitis"],
    correct:1,
    explanation:"Foreign body aspiration: sudden onset unilateral wheezing + decreased breath sounds in a toddler after playing with small objects. Right mainstem bronchus (wider, more vertical) is most commonly affected. CXR may show air trapping (hyperinflation on expiratory film) or mediastinal shift. Management: bronchoscopic retrieval."
  },
  {
    id:162, specialty:"urgent", difficulty:"medium",
    question:"A 25-year-old asthmatic has peak flow 45% predicted and is speaking in phrases only. GINA severity classification?",
    options:["Mild","Moderate","Severe","Life-threatening"],
    correct:1,
    explanation:"GINA moderate exacerbation: peak flow 40–69% predicted, speaks in phrases, uses accessory muscles. Severe: PF <40%, speaks in words. Life-threatening: silent chest, cyanosis, bradycardia, altered consciousness. Treatment: SABA (albuterol) + systemic steroids + supplemental O2 + ipratropium."
  },
  {
    id:163, specialty:"urgent", difficulty:"medium",
    question:"Which finding is MOST specific for appendicitis?",
    options:["McBurney's point tenderness","Rovsing's sign","Psoas sign","Obturator sign"],
    correct:0,
    explanation:"McBurney's point tenderness (1/3 distance from ASIS to umbilicus) is the most specific clinical finding for appendicitis. Rovsing's sign (LLQ pressure causes RLQ pain), psoas sign (pain with hip extension — retrocecal appendix), and obturator sign (pain with internal hip rotation — pelvic appendix) are supportive."
  },
  {
    id:164, specialty:"urgent", difficulty:"hard",
    question:"A 68-year-old has tearing chest/back pain, BP differential >20mmHg between arms, and widened mediastinum. Diagnosis?",
    options:["STEMI","Pulmonary embolism","Aortic dissection","Tension pneumothorax"],
    correct:2,
    explanation:"Aortic dissection: sudden tearing pain radiating to back, BP differential between arms, widened mediastinum on CXR. Type A (ascending) = surgical emergency. Type B (descending) = IV beta-blockers (labetalol) for rate and BP control. CT angiography confirms. Avoid anticoagulation."
  },
  {
    id:165, specialty:"urgent", difficulty:"medium",
    question:"A 30-year-old sustains a bee sting and develops urticaria, throat tightness, wheezing, and BP 80/50. First intervention?",
    options:["Diphenhydramine IV","Epinephrine 0.3mg IM to anterolateral thigh","Albuterol MDI","IV methylprednisolone"],
    correct:1,
    explanation:"Epinephrine IM 1:1000 (0.3mg adult, 0.15mg child) to the anterolateral thigh is the first and only life-saving treatment for anaphylaxis. Never delay for antihistamines or steroids — they do NOT reverse airway obstruction or vasodilation. Lay patient supine, call 911, start IV fluids; can repeat epinephrine every 5–15 minutes."
  },
  {
    id:166, specialty:"urgent", difficulty:"medium",
    question:"A 55-year-old male has severe, worst-of-life headache that began suddenly during exertion 2 hours ago. CT head is negative. What is the MOST important next step?",
    options:["Reassure — migraine is most likely","Lumbar puncture (LP) to rule out subarachnoid hemorrhage (SAH)","MRI brain without contrast","Prescribe a triptan and follow up"],
    correct:1,
    explanation:"'Thunderclap headache' (sudden onset, worst of life) is SAH until proven otherwise. CT head is negative in 2–5% of SAH cases within the first 6 hours. LP is mandatory when CT is negative to look for xanthochromia (yellow CSF) or RBCs that don't clear. Do NOT send home with a triptan without ruling out SAH."
  },
  {
    id:167, specialty:"urgent", difficulty:"hard",
    question:"A 45-year-old with AFib has a sudden, cold, pulseless right leg with motor and sensory deficits for 3 hours. Diagnosis and priority treatment?",
    options:["DVT — start heparin and compression","Acute limb ischemia — emergent vascular surgery consultation and anticoagulation","Peripheral neuropathy — MRI","Compartment syndrome — fasciotomy"],
    correct:1,
    explanation:"Acute limb ischemia (ALI): the 6 P's — Pain, Pallor, Pulselessness, Paresthesias, Paralysis, Poikilothermia. AFib is a common source of arterial embolism. Emergent vascular surgery consultation for thrombectomy/embolectomy within 6 hours to prevent irreversible limb loss. Start IV heparin immediately. Paralysis/paresthesias indicate severe ischemia."
  },
  {
    id:168, specialty:"urgent", difficulty:"medium",
    question:"A 22-year-old has a sudden severe headache, fever 103°F, photophobia, neck stiffness, and a petechial rash. Lumbar puncture shows turbid CSF. Most likely organism?",
    options:["Streptococcus pneumoniae","Neisseria meningitidis","Listeria monocytogenes","Viral meningitis (enterovirus)"],
    correct:1,
    explanation:"Neisseria meningitidis (meningococcal meningitis/meningococcemia) classically presents with purpuric/petechial rash in a young adult (college student, military recruit). Aggressive illness with DIC, Waterhouse-Friderichsen syndrome (adrenal hemorrhage), and septic shock. Treatment: IV ceftriaxone immediately. Close contacts: rifampin or ciprofloxacin prophylaxis."
  },
  {
    id:169, specialty:"urgent", difficulty:"medium",
    question:"A 60-year-old with COPD develops tracheal deviation to the LEFT, absent breath sounds on the RIGHT, and hypotension after central line placement. Diagnosis and treatment?",
    options:["Right-sided pneumonia — antibiotics","Tension pneumothorax — immediate needle decompression right 2nd ICS MCL","Hemothorax — chest tube","Cardiac tamponade — pericardiocentesis"],
    correct:1,
    explanation:"Tension pneumothorax: tracheal deviation AWAY from the affected side, absent breath sounds, hypotension, distended neck veins. It is a CLINICAL diagnosis — do not wait for CXR. Immediate treatment: large-bore needle decompression at 2nd intercostal space, midclavicular line. Then chest tube insertion."
  },
  {
    id:170, specialty:"urgent", difficulty:"medium",
    question:"A 55-year-old has Beck's triad: hypotension, distended neck veins, and muffled heart sounds after a stab wound to the chest. Diagnosis?",
    options:["Tension pneumothorax","Cardiac tamponade","Pulmonary embolism","Aortic dissection"],
    correct:1,
    explanation:"Cardiac tamponade: Beck's triad of hypotension + distended neck veins + muffled heart sounds. ECG: low voltage, electrical alternans. Diagnosis: bedside echo (fluid in pericardial sac). Treatment: emergent pericardiocentesis (subxiphoid approach). Trauma tamponade may need surgical drainage (pericardial window)."
  },
  {
    id:171, specialty:"urgent", difficulty:"easy",
    question:"A 35-year-old is found unresponsive. No pulse. What is the most important initial intervention?",
    options:["Intubate immediately","Start high-quality CPR (30:2 compressions:ventilations at 100–120/min)","Administer epinephrine","Obtain 12-lead EKG"],
    correct:1,
    explanation:"For cardiac arrest: HIGH-QUALITY CPR is the most important intervention — start immediately, push hard (2–2.4 inches depth) and fast (100–120/min), allow full chest recoil, minimize interruptions. Defibrillation as soon as AED/defibrillator available. Epinephrine 1mg IV q3–5 min after initial CPR and defibrillation attempts."
  },
  {
    id:172, specialty:"urgent", difficulty:"medium",
    question:"A 70-year-old has sudden onset of left-sided weakness and facial droop that resolved completely after 20 minutes. CT is negative. Diagnosis?",
    options:["Completed stroke","Transient ischemic attack (TIA)","Todd's paralysis","Hemiplegic migraine"],
    correct:1,
    explanation:"TIA: focal neurological symptoms from vascular cause lasting <24 hours (usually <1 hour) with complete resolution and no infarct on DWI-MRI. It is a WARNING SIGN — 10–15% stroke risk within 90 days (highest in first 48 hours). Management: ABCD2 score, urgent workup (MRI, carotid imaging, echo, cardiac monitoring), antiplatelet therapy, risk factor control."
  },
  {
    id:173, specialty:"urgent", difficulty:"hard",
    question:"A 52-year-old develops fever, hypotension (BP 80/50), tachycardia, altered mental status, and creatinine 2.8 after a urinary procedure. Lactate is 4.2 mmol/L. Diagnosis?",
    options:["Severe sepsis","Septic shock","SIRS only","Urosepsis without organ dysfunction"],
    correct:1,
    explanation:"Septic shock (Sepsis-3): sepsis + vasopressor requirement to maintain MAP ≥65 AND serum lactate >2 mmol/L despite fluid resuscitation. Organ dysfunction (creatinine elevation, hypotension, altered mental status). Treatment: 30mL/kg IV crystalloid bolus within 3 hours, broad-spectrum antibiotics within 1 hour, vasopressors (norepinephrine) to achieve MAP ≥65, lactate monitoring (Hour-1 Bundle)."
  },
  {
    id:174, specialty:"urgent", difficulty:"medium",
    question:"A 19-year-old male with sickle cell disease presents with severe chest pain, fever, hypoxia (SpO2 90%), and a new pulmonary infiltrate. Diagnosis?",
    options:["Community-acquired pneumonia","Acute chest syndrome","Pulmonary embolism","Pneumothorax"],
    correct:1,
    explanation:"Acute chest syndrome (ACS) is the leading cause of death in sickle cell disease. Criteria: new infiltrate on CXR + fever and/or respiratory symptoms. Triggers: infection, fat embolism from infarcted bone marrow. Treatment: simple or exchange transfusion (target HbS <30%), broad-spectrum antibiotics (atypical coverage — macrolide + cephalosporin), supplemental O2, incentive spirometry, IV fluids."
  },
  {
    id:175, specialty:"urgent", difficulty:"medium",
    question:"A 45-year-old with known DVT develops sudden onset dyspnea, pleuritic chest pain, tachycardia (HR 118), and SpO2 92%. Wells score is 7. Most appropriate next test?",
    options:["V/Q scan","CT pulmonary angiography (CTPA)","Echocardiogram","D-dimer only"],
    correct:1,
    explanation:"CTPA is the gold standard diagnostic test for pulmonary embolism with high sensitivity and specificity (~95%). A Wells score ≥5 (high probability) warrants CTPA directly without D-dimer. D-dimer is used to RULE OUT PE in low/moderate pretest probability. Anticoagulate if PE suspected while awaiting imaging (unless high bleeding risk)."
  },
  {
    id:176, specialty:"urgent", difficulty:"hard",
    question:"A 25-year-old type 1 diabetic presents with Kussmaul respirations, fruity breath, nausea, and abdominal pain. ABG: pH 7.18, HCO3 10, glucose 420. Diagnosis and initial treatment?",
    options:["Hyperosmolar hyperglycemic state — NS only","Diabetic ketoacidosis (DKA) — IV fluid resuscitation first, then insulin infusion","Hyperglycemia — oral rehydration","HONK — bicarbonate IV"],
    correct:1,
    explanation:"DKA: hyperglycemia (usually >250), metabolic acidosis (pH <7.3, HCO3 <18), anion gap metabolic acidosis, ketonemia/ketonuria, Kussmaul breathing, fruity breath. Management: IV NS 1L/hr initially (fluid is the most important first step), then insulin drip after K+ >3.5, potassium replacement, identify precipitant (infection, missed insulin). Never start insulin before correcting hypokalemia."
  },
  {
    id:177, specialty:"urgent", difficulty:"medium",
    question:"A 65-year-old on warfarin presents with a sudden severe headache and right-sided weakness. INR is 4.2. CT shows intracranial hemorrhage. What is the immediate reversal agent?",
    options:["Vitamin K alone","4-factor prothrombin complex concentrate (4F-PCC) + IV Vitamin K","Fresh frozen plasma alone","Tranexamic acid"],
    correct:1,
    explanation:"For warfarin-related intracranial hemorrhage: rapid reversal with 4-factor PCC (Kcentra) is preferred over FFP — faster, smaller volume, more predictable INR reversal. Always give concurrently with IV vitamin K 10mg (slow push) for sustained effect (PCC wears off in 6–8h). FFP can be used if PCC unavailable."
  },
  {
    id:178, specialty:"urgent", difficulty:"medium",
    question:"A 40-year-old male has a tender, warm, erythematous calf with a positive Homan's sign. Duplex ultrasound confirms proximal DVT. Treatment?",
    options:["Aspirin and compression stockings","Anticoagulation for ≥3 months (DOAC preferred)","Surgical thrombectomy","Observation only"],
    correct:1,
    explanation:"Proximal DVT (popliteal, femoral, iliac) treatment: anticoagulation for ≥3 months. DOACs (rivaroxaban, apixaban) are first-line over warfarin due to oral administration, no INR monitoring, and similar/better efficacy. Duration depends on provoked vs unprovoked and risk of recurrence. Note: Homan's sign has poor sensitivity/specificity but is still tested."
  },
  {
    id:179, specialty:"urgent", difficulty:"medium",
    question:"A construction worker falls from a ladder and has point tenderness over the midline of the lumbar spine, inability to move his legs, and loss of sensation below the waist. Appropriate imaging?",
    options:["X-ray of lumbar spine only","MRI spine (and CT spine if MRI unavailable) — do not move patient until spine is cleared","Ultrasound","No imaging — treat as cord injury clinically"],
    correct:1,
    explanation:"Suspected spinal cord injury: immobilize the spine immediately. MRI is the preferred imaging for cord injury evaluation (visualizes soft tissue, disk, cord). CT scan is faster and preferred for bony injury/trauma workup if MRI unavailable. Maintain spinal precautions until injury is cleared. High-dose methylprednisolone for acute SCI is controversial (no longer routinely recommended)."
  },
  {
    id:180, specialty:"urgent", difficulty:"hard",
    question:"A 62-year-old male with no cardiac history develops rapid, irregularly irregular pulsations, dyspnea, and palpitations. HR 142, BP 130/80. EKG shows no P waves, irregularly irregular QRS complexes. This began 6 hours ago. Treatment strategy?",
    options:["Anticoagulate with warfarin and discharge","Rate control with beta-blocker or CCB; electrical cardioversion if <48 hours with anticoagulation","Administer digoxin and admit","No treatment — wait for spontaneous conversion"],
    correct:1,
    explanation:"New-onset AFib <48 hours: if hemodynamically stable, rate control (metoprolol, diltiazem) or rhythm control (cardioversion — electrical or pharmacologic). AF <48h: cardioversion can be performed without prolonged anticoagulation (though anticoagulation should still be given). AF >48h or unknown: anticoagulate for ≥3 weeks before and ≥4 weeks after cardioversion to prevent thromboembolism from left atrial thrombus."
  },
];
