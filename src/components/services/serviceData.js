import ResidentialBg from "../../images/services/residential_banner_web.webp";
import RehabilitationBg from "../../images/services/rehabilition_banner_web.jpg";
import OutpatientBg from "../../images/services/outpatient_banner_web.svg";

import ResidentialBgResp from "../../images/services/residential_banner_responsive.webp";
import RehabilitationBgResp from "../../images/services/rehabilition_banner_web.jpg";
import OutpatientBgResp from "../../images/services/outpatient_banner_responsive.png";
const ServiceData = [
  {
    name: `Residential Services`,
    id: "residential",
    responsiveheight: "520px",
    services: [
      {
        name: "Acute_Psychiatry_Care",
        title: "Acute Psychiatry care",
        id: "residential",
        description: `At Sukoon <a href='/mental-health-consultation/psychiatric-treatment-in-India/' target='_blank'>Psychiatric</a> Centres, we provide round-the-clock psychiatric services to manage all your mental health needs. We use an evidence-based approach that balances pharmacological interventions, one-on-one <a href='/mental-health-consultation/mental-health-counselling-services/' target='_blank'>sessions</a> and safe spaces to complement your healing process. Our acute psychiatric treatment plans are personalised to your individual needs and supported with 24*7 care throughout your healing journey. Our services include:`,
        descriptionList: [
          `Pharmacological interventions for bipolar affective disorder, delirium, and complicated withdrawal of substances like alcohol, cannabis, heroin, cocaine and more`,
          "<a href='/mental-health-consultation/rtms-treatment-for-mental-health/' target='_blank'>rTMS</a> treatment",
          `Acute psychiatric treatment for comorbid conditions like dehydration, diabetes, ketoacidosis, seizure, confusional state and dyselectrolytemia`,
          "Acute therapy for self-harm prevention",
        ],
        approachDescription: `Our main priority is to assess and stabilise acute psychiatric symptoms and related mental
        health diagnosis. With strategic incorporation of emergency services, round-the-clock
        assistance from medical supervisors and a dedicated floor to pacify emergencies, our acute
        psychiatric unit system can typically stabilise a critical condition within 7-10 days of
        treatment.`,
        approachHint:
          "You get constant support from our team throughout your stay in the form of:",
        approachList: [
          "An Independent psychiatrist for personalised psychiatric services",
          "A dedicated clinical psychologist for acute therapy",
          "Continuous availability of a dedicated nurse for assistance",
          "24*7 on-site doctor for any medical concerns",
          `Specialised team of art-based therapist, nutritionists, physiotherapists and yoga
          instructor for personalised psychiatric services`,
        ],
        link: "/psychiatric-services/acute-psychiatry-care",
        bgImage: ResidentialBg,
        respBgImage: ResidentialBgResp,
      },
      {
        name: "Intensive_Care_Unit",
        id: "residential",
        title: "Intensive Care Unit",
        description: `Sukoon Psychiatric <a href='/psychiatric-hospital-in-Gurgaon/' target='_blank'>Centres</a> houses a psychiatric intensive care units that provide a closed and safe environment for the short-term management of severe episodes of mental health issues. `,
        subDescriptionList: `We recommend psychiatric intensive care when the condition cannot be safely managed at home or in an open psychiatric setting. These conditions include medical and psychological complications, flight risk, challenging behaviours, or violence.`,
        descriptionList: [],
        approachDescription: ``,
        descriptionList: [],
        approachList: [
          "Soft padded walls",
          "Padded furniture",
          "A dedicated nurse to address your needs",
          "24*7 supervision and monitoring",
          "Accessibility friendly (handrails, two-way incline hospital bed with rails)",
          "On-call availability of psychologists and psychiatrists",
        ],
        link: "/psychiatric-services/psychiatric-intensive-care-unit",
        bgImage: ResidentialBg,
        respBgImage: ResidentialBgResp,
      },
      {
        name: "Sukoon_At_Home",
        id: "residential",
        title: "Sukoon At Home",
        description: `Good mental health should not be restricted by any physical constraints. At Sukoon
        Psychiatric Centres, we make our services accessible to anyone home-bound due to
        psychological or physical disabilities. Our home care for clients is headed by a highly trained
        <a href='/our-doctors/' target='_blank'>team</a> of psychiatrists, psychologists, art-based therapists and nurses who offer empathetic
        and personalised treatments like:`,
        descriptionList: [
          "Home care for physically and mentally challenged individuals",
          " At-Home care for seniors",
        ],
        approachDescription: `Our team offers effective pharmacological and psychological treatments for different mental
        health conditions. Our home care for the mentally challenged and aged individuals offers
        tailor-made management plans that keep in mind the specific needs of the patient and their
        family. Our team of experts aid the mental healthcare recipient’s reintegration into society,
        enhance their social skills, develop interpersonal skills and foster independent living.`,
        approachList: [
          // "Detoxification: Management of the psychological as well as physical withdrawal symptoms under the supervision of a team consisting of a Psychiatrist, a Clinical Psychologist and an Art based Therapist.",
          // "Deaddiction: Assessment and enhancement of the motivation for consumption with individuals as well as group therapy sessions.",
          // "Relapse prevention: Targeted therapy sessions for improving coping response and handling high risk situations.",
          // "Continued care/ Rehabilitation: Regularly planned individual, group and family therapy sessions aiming at prevention of relapse.",
        ],
        link: "/psychiatric-services/sukoon-at-home-care-clients",
        bgImage: ResidentialBg,
        respBgImage: ResidentialBgResp,
      },
      {
        name: "Geriatric_Psychiatry",
        id: "residential",
        title: "Geriatric Psychiatry",
        description: `At Sukoon Psychiatric Centres, we offer a diversified treatment for people at all ages,
        emphasising on psychological and biological aspects of ageing. With a focus on geriatric
        psychiatry, we provide unique services for the elderly to prevent, evaluate, diagnose and
        treat psychiatric disorders that pose as obstacles in their daily life. Our <a href='/our-doctors/' target='_blank'>team</a> of expert
        psychiatrists, psychologists and art-based therapists are well equipped to manage elderly
        disorders like:`,
        descriptionList: [
          `Organic conditions: Old age dementia in Alzheimer’s disease, vascular dementia,
          dementia in other diseases etc.`,
          `Stress-related disorders: Acute stress reaction, adjustment disorder, somatoform
          disorders, anxiety in old age`,
          "Mood disorders: Depression, dysthymia, generalised anxiety, panic disorder, etc.",
          `Psychiatric difficulties arising out of physical ailments, conditions, memory loss in old
          age and ambulatory concerns`,
          "Empty nest syndrome and migration of young family members that cause loneliness",
        ],
        approachDescription: `We understand that ageing comes with its own set of challenges at an emotional, physical,
        social and cognitive level. Our team provides compassionate and holistic treatment through
        pharmacological and psychological therapy (individual and group). We have a dedicated
        space for geriatric psychiatry for specialised therapy for older people:`,
        approachList: [
          "Dedicated floor for geriatric age group",
          "Daily physiotherapy sessions",
          "Infrastructure which is geriatric friendly",
          "Lift access to each floor including the basement",
        ],
        approachDescBottom: `We recognise that access to treatment is a major barrier in the mental health care of the
        elderly. Therefore, we provide most of our hospitalisation treatments as part of a
        home-based care program for such cases.`,
        link: "/psychiatric-services/geriatric-psychiatry",
        bgImage: ResidentialBg,
        respBgImage: ResidentialBgResp,
      },
      {
        name: "Women_Focused_Care",
        id: "residential",
        title: "Women Focused Care",
        description: `At Sukoon Psychiatric Centres, all our services are designed to provide you with the best
        treatment by assessing every crucial aspect of your life. We have customised our services
        keeping in mind the different women’s mental health issues like anxiety, depression and
        other concerns that can be fluctuated due to different stages of reproductive cycles,
        hormonal changes and general life stress. Our integrated management plan is carried out by
        our <a href='/our-doctors/' target='_blank'>team</a> of highly trained psychiatrists, psychologists and therapists who evaluate women’s
        mental health and understand their struggles like:`,
        descriptionList: [
          `Psychiatric conditions that may develop during pregnancy and postpartum
          such as postpartum depression, psychosis, etc.`,
          " Stress and trauma related to infertility or pregnancy loss",
          `Analysing women’s depression signs and mood difficulties during
         premenstrual period`,
          `Emotional changes and other psychiatric symptoms due to transition to
           menopause`,
          `Coping with mental health strains and anxiety due to uterine cancer, breast
            cancer, hysterectomy or any other gynaecological conditions`,
        ],
        approachDescription: `At Sukoon Psychiatric Centres, we understand that a woman goes through several changes
        in her life that are not easy to cope with and can take a toll on their mental health. We
        provide women’s therapy for reproductive transitions like pregnancy, postpartum, and
        menopause that are known to heighten women’s mental health concerns.
        Our highly professional and compassionate team of experts provides a protected
        environment for women at any stage, including the postpartum period, where we structure
        our treatments around the new mother and her child. Our facility provides treatment for
        several women’s mental health issues with the support of:`,
        approachList: [
          "A crisis intervention unit made available specifically for women and children",
          `Dedicated women-only Psychiatric ICU with soft padded walls, padded
          furniture and a 24*7 dedicated nurse`,
          "Exclusive residential floor for inpatient treatment for women’s mental health",
          `Floor access to a female-only staff of nurses, psychiatrists, clinical
          psychologists and art based therapists`,
          " Female attendants only",
          "Safe treatment options like rTMS that minimise the impact on the foetus",
          "Highly skilled and experienced on-call experts",
        ],
        approachDescBottom: `We also have a support group for females that is facilitated each day with art activities. This
        helps to provide a creative outlet and a visual form of communication to express themselves
        in addition to various other recreational activities.`,
        link: "/psychiatric-services/women-focused-care",
        bgImage: ResidentialBg,
        respBgImage: ResidentialBgResp,
      },
      {
        name: "Child_Psychiatry",
        id: "residential",
        title: "Services for Children & Adolescents",
        cusMargin: "-14px 0 0",
        description: `Sukoon Psychiatric Centres offers residential and <a href='/mental-health-consultation/clinical-psychologists-in-india/' target='_blank'>outpatient</a> care for adolescent and
        children’s mental health treatment. We have a specialised <a href='/our-doctors/' target='_blank'>team</a> of child psychologists and
        psychiatrists who assist the children and their families in creating an individualised child
        treatment and teenage counselling program. We provide solutions based on a thorough
        evaluation and clinical <a href='/mental-health-consultation/psychometric-testing-for-mental-health/' target='_blank'>assessment</a> of the child’s academic, social, behavioural, and
        emotional difficulties. The facility has an exclusive residential floor assigned for children and
        adolescents, ensuring a safe and nurturing environment.`,
        descriptionList: [],
        approachDescription: `Sukoon Psychiatric Centres expert child psychologists are adept with teenage counselling
        as they diagnose, conduct psychological assessments and treat children using
        psychotherapeutic modalities. We use expressive art forms for teenage therapy through art,
        drawing, paintings, sculpture, music and dance movement, clay, creative writing, storytelling
        and drama. Additionally, we work with younger children on their mental health through
        individual and group play therapies. We understand that there can be certain times when
        children struggle with stress and anxiety, especially during exam season, so we personalise
        our treatment accordingly.`,
        approachList: [
          // "Detoxification: Management of the psychological as well as physical withdrawal symptoms under the supervision of a team consisting of a Psychiatrist, a Clinical Psychologist and an Art based Therapist.",
          // "Deaddiction: Assessment and enhancement of the motivation for consumption with individuals as well as group therapy sessions.",
          // "Relapse prevention: Targeted therapy sessions for improving coping response and handling high risk situations.",
          // "Continued care/ Rehabilitation: Regularly planned individual, group and family therapy sessions aiming at prevention of relapse.",
        ],
        link: "/psychiatric-services/children-teens-mental-health-services",
        bgImage: ResidentialBg,
        respBgImage: ResidentialBgResp,
      },
    ],
  },
  {
    name: "Rehabilitation Services",
    id: "rehabilitation",
    responsiveheight: "478px",
    services: [
      {
        name: "Alcohol_Deaddiction",
        title: "Alcohol De-Addiction",
        description: `At Sukoon, we provide medical, psychological, and emotional support for alcohol and drug
        de-addiction. We offer empathetic care at every step of your journey to ensure a seamless
        and effective recovery from drug and alcohol deaddiction. We are equipped to assess and
        handle all levels of deaddiction-related complications, including delirium tremens, alcoholic
        hallucinosis, withdrawal seizures and more.`,
        subDescriptionList: `Our rehabilitation services follow a holistic approach towards alcohol de addiction  with emphasis on both your physical and mental wellbeing. Aside from the organisation of regular therapies for alcoholism, we have thoughtfully designed health studios staffed by our in-house physiotherapists, yoga therapists, and fitness therapists. We also have a highly equipped psychiatric ICU that offers a safe setting for stabilising and recovering in a comfortable and protected environment.`,
        descriptionList: [],
        approachDescription: `At Sukoon, we ensure you receive only the best treatment, regardless of how long it takes.
        Depending on your psychological tests and requirements, we plan a multi-pronged alcohol
        addiction treatment for you:`,
        approachList: [
          `Detoxification: One of the first steps of alcohol deaddiction is dealing with
          detoxification. <a href="https://www.niaaa.nih.gov/alcohols-effects-health/alcohols-effects-body#:~:text=Alcohol%20interferes%20with%20the%20brain%27s,clearly%20and%20move%20with%20coordination." target='_blank'>Alcohol affects </a>psychology as well as physiology. Our team is
          well-prepared to manage withdrawal symptoms during detoxification like
          tremors, increased heart rate, anxiety, etc.`,
          `Deaddiction: As a part of alcohol deaddiction, we conduct regular
          assessments for motivation, share daily and weekly routines and organise
          therapy for alcoholism and substance abuse under the guidance of
          psychiatrists and psychologists.`,
          `Maintenance and Aftercare: Once you achieve sobriety, we aim to empower
          you to stay on track without derailing at any juncture. We conduct weekly
          group and family therapy sessions at our alcohol rehabilitation centres to help
          you build interpersonal relationships that help accelerate your recovery.`,
          `Relapse Prevention: Sobriety is a journey, not a destination. We help you
        recognise signs of relapse and cope with difficult situations to maintain
        positive outcomes. We regularly schedule follow-up discussions at our OPD
        centres to support you throughout your journey.`,
        ],
        link: "/rehabilitation-services/alcohol-deaddiction",
        bgImage: RehabilitationBg,
        respBgImage: RehabilitationBgResp,
      },
      {
        name: "Drug_Deaddiction",
        title: "Drug De-Addiction",
        description: `Our team of highly skilled drug deaddiction <a href='/our-doctors/' target='_blank'>experts</a> include psychiatrists, clinical
        psychologists, counsellors, and art-based therapists who work in synergy to help you
        overcome your addiction. We offer a comprehensive drug detoxification program that
        addresses all aspects of drug addiction like biological dependence, psychological
        challenges, behavioural patterns and social support. We follow an integrated approach for
        different drug abuse treatments:`,
        descriptionList: [
          "Tobacco dependence",
          " Cannabis (Marijuana) dependence",
          " Inhalant dependence (glue sniffing, petrol, paint solvents)",
          " Drug dependence (cocaine, heroin, MDMA)",
          " Dependence on stimulants like amphetamine, caffeine etc.",
        ],
        approachDescription: `Our team at Sukoon has tailored an evidence-based plan for drug deaddiction that helps you
        with detoxification, deaddiction and rehabilitation. Our expert psychologists and psychiatrists
        at theSukoon Center for Recovery help you recognise and manage addictions at your own
        pace:`,
        approachList: [
          "Detoxification: Manage your physical and psychological withdrawal symptoms like tremors, paranoia, or insomnia during your detoxification process. We follow evidence-based programs administered under the supervision of our experts that include psychiatrists, clinical psychologists and art-based therapists.",
          `Deaddiction: Start your drug-deaddiction journey with regular assessments and goal
          setting for the future. Our treatment program is designed to give you and your
          caregivers timely updates to keep you motivated throughout your journey.`,
          `Relapse prevention: Post your drug de-addiction recovery, we conduct regular
          check-ins with you and your family to assess your progress. Our team will work
          closely with you to help you deal with daily functions, high-stress social interactions
          and peer pressure.`,
          `Continued care/ Rehabilitation: At our drug rehabilitation centres, we regularly plan
          individual, group and family therapy sessions for continued care. Using a
          best-of-its-kind treatment such as Repetitive Transcranial Magnetic Stimulation
          (rTMS), our goal is to empower you on your drug detoxification journey.`,
        ],
        link: "/rehabilitation-services/drug-deaddiction",
        bgImage: RehabilitationBg,
        respBgImage: RehabilitationBgResp,
      },
      {
        name: "Habit_Deaddiction",
        title: "Habit De-Addiction",
        description: `In certain cases, habit addiction can cause physical, mental and emotional imbalances in
        life. At Sukoon, we offer a comprehensive treatment process to manage habit addiction
        which targets the biological and psychological components of the problem. Through
        treatment tools like pharmacotherapy, brain stimulation, and psychotherapy, we ensure that
        you are able to learn how to stop bad habit addictions like`,
        descriptionList: [
          "Internet gaming addiction",
          " Mobile addiction",
          " Gambling disorder",
          " Pornography addiction",
          " Sex addiction",
        ],
        approachDescription: `With a special focus on your requirement, our team of expert psychologists and psychiatrists
        devise a treatment plan for you to manage your diagnosis. This evidence-based strategy
        can help you manage habits like gambling, pornography or sex addiction and more.`,
        approachList: [
          `Detoxification: The first step of detoxification includes cutting off ties with your
          addiction. While you begin to learn how to stop bad habit addiction, you may come
          across withdrawal symptoms like anxiety, fatigue, and irritability. You can slowly learn
          to manage these symptoms under the guidance of our multidisciplinary team of
          experts.`,
          `Deaddiction: As we continue with treatment for internet, sex or mobile deaddiction,
          you will be introduced to activities that will help you replace these habits with more
          productive ones. You can regularly share your experiences with your clinician to
          ensure you are on track with your recovery journey.`,
          `Relapse prevention: At Sukoon, we lay emphasis on group and family therapy
          sessions to prevent relapse and build accountability. Habit addiction can cause
          disharmony between family members. These can be resolved through guided
          interpersonal discussions. Family integration is a key feature in our evidence-based
          treatment plan`,
        ],
        link: "/rehabilitation-services/habit-deaddiction",
        bgImage: RehabilitationBg,
        respBgImage: RehabilitationBgResp,
      },
    ],
  },
  {
    name: "Outpatient Services",
    id: "outPatient",
    responsiveheight: "405px",
    services: [
      {
        name: "Clinical_Psychology",
        title: "Talk Therapy",
        description: `Our multidisciplinary <a href='/our-doctors/' target='_blank'>team</a> of experienced clinical psychologists and occupational therapists recognised by the <a href='https://rehabcouncil.nic.in/' target='_blank'  rel='nofollow'> Rehabilitation Council of India</a> are experts in carrying our psychometric testing and diagnostic evaluations for:`,
        descriptionList: [
          `Developmental delays such as speech disorders, behavioural disorders,
          motor disorders, autism, etc.`,
          `Intellectual and academic functioning such as learning disabilities, dyslexia,
          ADHD, ADD, etc.`,
          `Clinical Psychopathology such as anxiety, OCD, phobia, depression, bipolar,
          psychosis, schizophrenia, etc.`,
          `Personality patterns like borderline traits, anxious-avoidant,
          obsessive-compulsive traits, narcissism, etc.`,
          `Neuropsychological functioning such as dementia, cognitive disorders,
          memory decline etc.`,
        ],
        approachDescription: `Our team of professionally trained clinical psychologists and expert clinical psychiatrists
        specialise in diagnosing and treating clinical, emotional, behavioural and adjustment
        concerns.
        While we are driven and committed to improving the overall quality of our patient’s lives, we
        also strive to relieve acute symptoms in case of emergencies. Our wide array of
        psychotherapy treatment services helps `,
        approachList: ["Individuals", "Couples", "Families", "Groups"],
        approachDescBottom: `Our dedicated team of mental health professionals, including licensed clinical psychologists,
        provide empathetic and personalised care around the clock.`,
        link: "/mental-health-consultation/clinical-psychologists-in-india",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
      {
        name: "Counselling_Psychology",
        title: "Mental Health Counselling",
        description: `Our counselling psychologists and mental health <a href='/our-doctors/' target='_blank'>therapists</a> help individuals and families
        cope with life situations that may be overwhelming and challenging. At Sukoon Psychiatry
        Centres, we focus on helping people manage their emotions individually, in families, and in
        social settings. Our team of mental health therapists provide holistic care for:`,
        descriptionList: [
          `Relationship Counselling: Marriage counselling that includes marriage and family
          therapy, partner conflict, pre-marital counselling, domestic violence, intimate partner
          abuse, couples therapy, etc.`,
          `Academic Counselling: School stress, exam stress, higher education concerns,
          bullying, peer pressure, anxiety, etc.`,
          `Workplace Counselling: Work-life balance, career decision making, retirement
          transition, conflict resolution, organisational problems, etc.`,
          `LGBTQ+ Mental Health Counselling: Family counselling, homonegativity, GID
          certification, queer-informed relationship counselling, handling gender-based
          discrimination, etc.`,
          `Learning and Skill Building: Confidence building, assertiveness training, time
          management, communication difficulties, etc.`,
          `Coping with physical disabilities, disease or injury: Developing a positive outlook
          and successfully managing stress, anxiety, and depression by using strategies like
          mindfulness, cognitive-behavioral therapy, and relaxation techniques`,
          `Counselling for caregivers: The focus of intervention is on the six key processes
          that include the following: Naming the issue, Structuring care, Role structuring, Role reverberations,
          Self-care, Extending the lens that pose the most difficulties to the caregivers`,
          `Anger management: Focusing on ways to express anger without losing control or
          suppressing it. We aim to focus on anger management by feeling better, having our
          needs fulfilled, and expressing it in a way that will improve our relationships, help us
          accomplish our objectives, and help us live a healthier, more fulfilling life.`,
          `Stress management: Teaching our clients coping skills, using interventions like
          stress inoculation training where stressors are recognised, lifestyles changes and
          exercises in mindfulness.`,
        ],
        approachDescription: `At Sukoon Psychiatry Centres, we take therapist-patient confidentiality very seriously.
        Throughout our facility we have taken measures to ensure that your conversations remain
        private. Our therapy rooms are equipped with the following amenities:`,
        approachList: [
          "Comfortable seating (sofas, high chairs - take your pick)",
          "Spacious rooms with ample sunlight",
          "White noise sound machines to prevent eavesdropping",
          "Plants, and pottery to stay in touch with nature’s serenity",
        ],
        link: "/mental-health-consultation/mental-health-counselling-services",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
      {
        name: "Art-Based_Therapy",
        title: "Art Therapy",
        description: `Art therapy is an engaging and helpful way for individuals to recognise and express difficult
        emotions through art creatives. At Sukoon, we have a team of therapists who professionalise
        in art based therapy certified by the <a href='https://baat.org/' target='_blank'>British Association of Art Therapy</a>,<a href='https://www.hcpc-uk.org/' target='_blank'> Health and Care
        Professions Council-UK</a>, and UNESCO - Conseil International de la Danse. We use art
        based therapy as an add-on or an alternative to therapy for the following:`,
        descriptionList: [
          "Psychiatric disorders: Depression, Anxiety, OCD, Psychosis, Bipolar disorder etc.",
          " Behavioural disorders: Aggressive outbursts, disregarding authority etc.",
          " Developmental disorders: ADHD, ADD, individuals with special needs etc.",
          "Trauma and abuse",
          " Anger Management.",
        ],
        descriptionSub:
          "Our art-based therapists focus on helping clients develop essential skills and qualities such as:",
        descriptionSubList: [
          "Confidence and motivation building",
          "Leadership skills",
          "Stress management",
          "Assertiveness",
          "Interpersonal skills and effective communication",
          "Resilience ",
        ],
        approachDescription: `“A picture is worth a thousand words!”- Our expressive arts therapy aims to help
        individuals recognise and communicate emotions that are difficult for them to convey
        verbally. For this, we use various art therapy activities like drawing, painting, clay, crafts,
        pottery, sculpture, 3-D modelling, music, storytelling, creative writing, movement, and dance
        as mediums for communication.
        Every patient is unique; hence, we personalise treatment per their comfort and needs. At
        Sukoon our aim is to create a safe, non-judgemental and engaging space for all our
        healthcare recipients via an independent art therapy studio that offers:`,
        approachList: [
          "A spacious glass room on the terrace",
          "A lush green terrace garden for outdoor activities",
          `Variety of materials for art therapy activities (paints, potter’s clay, textile etc – take
            your pick!)`,
          "Private and confidential storage space",
        ],
        approachDescBottom: `Sukoon Psychiatry Centres explores art therapy for mental health across all age groups,
        skills, and functioning levels by involving different creative techniques.`,
        link: "/mental-health-consultation/art-therapy-for-mental-health",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
      {
        name: "RTMS_Treatments",
        title: "rTMS Treatment",
        description: `Repetitive Transcranial Magnetic Stimulation (rTMS) is a painless, non-invasive and non-pharmacological <a href='https://www.fda.gov/medical-devices/guidance-documents-medical-devices-and-radiation-emitting-products/repetitive-transcranial-magnetic-stimulation-rtms-systems-class-ii-special-controls-guidance' target='_blank'>FDA</a> approved treatment that targets specific regions of the brain through the production of high-intensity and low-intensity magnetic waves. rTMS Treatment , unlike other brain stimulation therapy techniques such as mECT, tDCS, CESS, does not have any side effects. rTMS intervention is a safe and effective procedure that does not require any pre or post session monitoring. At Sukoon, we use state-of-the-art rTMS technology in a dedicated room to provide relief from psychiatric and organic conditions such as:`,
        descriptionList: [
          "Depression",
          "Anxiety Disorders",
          "Obsessive Compulsive Disorder (OCD)",
          "Addiction problems (for craving management)",
          "Auditory hallucinations",
          "Autism",
          "Bipolar affective disorder",
          "Chronic Schizophrenia",
          "Attention Deficit Hyperactivity Disorder",
          "Eating disorders",
          "Chronic Tinnitus",
          "Parkinson’s disease",
        ],
        approachDescription: `At Sukoon we strive to make the rTMS treatment as effective as possible for the patient as
        well as their caregivers by providing:`,
        approachList: [
          `rTMS sessions that are brief but intensive (typically last between 15 - 45
            minutes)`,
          `A dedicated therapy room to comfortably seat the clients along with their
          family, friends, or attendants`,
          "Highly trained and empathetic technical staff",
          "Lush green environment",
          "60” inches TV with a video menu",
        ],
        approachDescBottom: `Our team is highly experienced in providing rTMS treatment in an integrated manner
        (pharmacotherapy and psychotherapy) and at the same time ensuring personalised care.
        Reach out to us at our Delhi and Gurgaon facilities for a detailed rTMS treatment plan
        personalised for your requirements.`,
        link: "/mental-health-consultation/rtms-treatment-for-mental-health",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
      {
        name: "remediation",
        title: "Remediation Therapy",
        description: `Special educators, through the use of specific and multi-sensory techniques, and individualised education plans, assist children with learning disabilities, intellectual developmental disorder, attention deficits and other developmental disability concerns. `,
        subDescriptionList: `Our multidisciplinary <a href='/our-doctors/' target='_blank'>team</a> of experts utilise evidence-based remediation therapy methods to help students cope with academic demands and learning challenges. At Sukoon, we offer personalised treatment plans to cater to the specific needs of all children.`,
        descriptionList: [],
        approachDescription: `At Sukoon, our dedicated special educators provide dedicated care to your child. They value
        the unique strengths and potentials of each child and work towards bolstering these and
        build a brighter academic and learning future. Our remediation therapy includes`,
        approachList: [
          "Providing research based and scientifically sound teaching methods",
          "Working step-by-step and covering all necessary content",
          "Ensuring the remediation work takes into account the pace of the student",
          `Offering regular follow ups and practice exercises to enhance learning and
          assimilation of new knowledge`,
          "Regular evaluations to monitor the child’s progress",
        ],
        link: "/mental-health-consultation/cognitive-remediation-therapy",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
      {
        name: "Psychoanalytical_Therapy",
        title: "Psychoanalytic Therapy",
        description: `At Sukoon, our licensed psychoanalytic <a href='/our-doctors/' target='_blank'>therapists</a> specialise in the recovering of repressed emotions and experiences to enable a deeper understanding of one’s psycho-social predispositions. Psychoanalytic therapy is an effective and evidence-based treatment that helps clients resolve their problems by becoming increasingly aware of their inner thoughts and its influence on their relationships, both past and present. This Freudian and post Freudian psychoanalytic approach to therapy provides comprehensive treatment for a range of psychological concerns such as:`,
        descriptionList: [
          `Personality disorder: Borderline, histrionic, anxious avoidant, narcissistic,
          dependent, etc.`,
          `Relationship issues: Attachment difficulties, interpersonal conflicts, relational
          dynamics, etc.`,
          `Psychosomatic disorders: Unexplained aches and pains, illness anxiety,
          conversion, etc.`,
          `Self-destructive behaviour: Self harm behaviours, excessive risk taking,
          aggressive drives`,
          "Neurotic behaviour pattern: Eating disorder, Obsessive compulsive traits, etc.",
          "Identity problems: Fixation, self-perception and self-image, incongruence, etc.",
          "Dissociation: Depersonalisation, derealisation, etc.",
          "Anxiety and Phobias",
          "Emotion struggles or trauma",
          "Sexual problems",
          "Depression",
        ],
        approachDescription: `At Sukoon, we are committed to creating a safe therapeutic space that facilitates rapport
        building and self-disclosure and hence therapist-patient confidentiality is our top most
        priority. Throughout our facility, we have taken measures to ensure that your conversations
        remain private. Our therapy rooms are equipped with the following amenities:`,
        approachList: [
          "Comfortable couch",
          "Spacious rooms with ample sunlight",
          "White noise sound machines to prevent eavesdropping",
          "Plants and greenery to help you indulge with nature",
        ],
        approachDescBottom: `We are committed to improving the overall quality of our clients’ lives, and not just relieve the
        symptoms temporarily. Our dedicated team of psychoanalytic therapists provide empathetic
        and personalised care.
        Book a confidential consultation online or meet with us at our Delhi or Gurgaon Facilities and
        we will help pave your way towards better days.`,
        link: "/mental-health-consultation/psychoanalytic-therapist-for-mental-health",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
      {
        name: "Occupational_Therapy",
        title: "Occupational Therapy",
        description: `Occupational therapy in psychiatry assists people in developing or improving their everyday skills in order to enhance their overall functioning. Occupational therapy can be carried out individually, or in group settings. At Sukoon, we aid people from all ages to gain independent functioning in every aspect of their lives.`,
        descriptionList: [
          "Aiding children with developmental concerns",
          "Modifying tasks and simplifying learning for children with special needs",
          "Reducing the impact of arthritis",
          "Improving movement range for those with motor constraints",
          "Boosting memory and cognitive skills",
          "Coping with chronic pain",
        ],
        subDescriptionList: `Our occupational therapists at Sukoon address barriers to optimal functioning through
        individualised evaluations and tailored interventions that focus on:`,
        approachList: [
          "Enhancing existing skills",
          "Creating opportunities",
          "Remediating or restoring skills",
          "Modifying or adapting the environment or activity and preventing relapse",
        ],
        approachDescBottom: `We at <a href="https://sukoonhealth.com/" target='_blank'>Sukoon</a> Psychiatry Centres provide personalised services that support mental health,
        physical health, wellness, rehabilitation and recovery of the patient.`,
        link: "/mental-health-consultation/occupational-therapy-treatment",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
      {
        name: "psychiatry",
        title: "Psychiatry",
        description: `At Sukoon, we strive to provide premium quality mental health treatment and care. Our
        psychiatrists along with our team of psychologists, art-based therapists, counsellors and
        nurses aim to provide comprehensive in-patient psychiatric services and treatment for a
        variety of psychiatric concerns such as:`,
        descriptionList: [
          "Affective Disorder: Bipolar disorder, unipolar depression, dysthymia etc.",
          `Stress-related Disorders: Generalised anxiety disorder, OCD, phobias,
          panic disorders`,
          `Psychotic Disorders: Schizophrenia, delusional disorder, schizoaffective
          disorder etc.`,
          `Behavioural Disorders: Eating disorders, sleep disorders, sexual
          dysfunction`,
          `Substance Abuse Disorders: Alcohol, tobacco, cocaine, addiction to
          prescribed medications, habit addictions etc.`,
          `Disorders Related to Children and Adolescents: ADHD, intellectual and
          specific difficulties of learning, autism, children and adolescent
          emotional/behavioural issues.`,
          `Psychiatric Disorders Related to Pregnancy: Postpartum blues,
          postpartum depression, postpartum psychosis etc.`,
        ],
        approachDescription: `At Sukoon, we are committed to creating an environment which is safe, effective and
        progressive when it comes to delivering high-quality psychiatric treatment. Our medical
        setup is meticulously designed to provide both brief hospitalisations with intensive treatment,
        and the continuity of care in community settings. Our team of psychiatrists are fully-equipped
        to handle mental health emergencies and provide psychiatric services to clients requiring
        in-patient treatment. Get a Glimpse of our psychiatry wards:`,
        approachList: [
          "24x7 access to our psychiatrists",
          "Twice daily visits by our psychiatrists during your in-patient stay",
          `Rooms specifically designed for a safe and comfortable stay: Bright and airy
          rooms, comforts of a double bed, en-suite bathroom, shatterproof glass,
          attached and protected balconies etc.`,
          `Fully equipped psychiatric ICUs with soft padded walls, 24 hours nursing
          supervision etc.`,
          `On-call access to other specialities: To effectively manage organic mental
          conditions and comorbid medical conditions commonly seen with psychiatric
          disorders.`,
        ],
        approachDescBottom: `You are our utmost priority and we make sure that you get the best quality psychiatric
        treatment at Sukoon.`,
        link: "/mental-health-consultation/psychiatric-treatment-in-India",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
      {
        name: "Psycho-Oncology",
        title: "Psycho-Oncology",
        description: `At Sukoon, we aim at providing psychological and emotional support for clients, and their
        caregivers, to help cope with cancer and related issues. Psycho-oncology therapy deals with
        the psychological, social and behavioural aspects of cancer such as:`,
        descriptionList: [
          `Depression and Anxiety: Low mood, feelings of helplessness and
          worthlessness, etc.`,
          `Psychological Concerns: Lack of motivation; uncertainty and negativity in life,
         etc.`,
          " Biological Concerns: Sleep disturbances, fertility problems, etc.",
          " Body Image Concerns due to Chemotherapy",
          " Side Effects of Medication",
          "Counselling for Cancer clients",
        ],
        descriptionSub: `We also address the changes in the relationship between the caregiver and the patient,
        assist the change in focus from increasing survival and life expectancy to improving quality
        of life and development of palliative care. It also helps with the de-stigmatisation of cancer
        and related mental health conditions.`,
        approachDescription: `Our team of psychiatrists, along with clinical psychologists, creates a personalised treatment
        plan that involves:`,
        approachList: [
          "Understanding psycho-oncology",
          "Comprehensive psychosocial assessment for cancer clients",
          "Interventions to enhance coping skills in cancer",
          "Application of a range of psychological interventions",
          "Improving communication and interpersonal skills in cancer care",
        ],
        approachDescBottom: `Sukoon also offers individual and support group therapy sessions through which
        psychotherapy is provided for clients with different needs.`,
        link: "/mental-health-consultation/psycho-onocology-for-cancer",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
      {
        name: "Psychometric_Testing",
        title: "Psychometric Testing",
        description: `At Sukoon, we believe that mental wellness is just as important as physical wellness. We understand that mental health conditions can often be invisible and difficult to diagnose without professional <a href='/get-in-touch/' target='_blank'>help</a>. That's why we offer a range of effective psychometric tests for mental health <a href="/mental-health-consultation/mental-health-counselling-services/" target="_blank">evaluation</a> and <a href='/mental-health-consultation/cognitive-remediation-therapy/' target='_blank'>remediation</a>.
        We specialise in a meticulously curated range of mental health diagnosis tests to help identify and manage various mental health conditions, including:
          `,
        descriptionList: [
          `Personality Assessments: These tests help identify an individual's personality
          traits, such as openness, conscientiousness, extraversion, agreeableness, and
          neuroticism.`,
          `Cognitive Assessments: These tests assess an individual's cognitive abilities,
          including memory, attention, perception, and reasoning.`,
          `Behavioural Assessments: These tests evaluate an individual's behaviour patterns.
          This comes under a psychometric test for depression and anxiety and assesses the
          underlying issues.`,
          `Diagnostic Assessments: These tests are used to diagnose specific mental health
          conditions such as ADHD, autism, and mood disorders.`,
        ],
        approachDescription: `At Sukoon, we are dedicated to providing our clients with personalised and compassionate
        care. Our team of mental health professionals has extensive experience in administering and
        interpreting psychometric tests for mental health, ensuring accurate results and curating
        meticulous and effective treatment plans.
        We understand that seeking help for mental health issues can be daunting, which is why we
        strive to create a welcoming and non-judgmental environment for all of our clients. Our goal
        is to help you achieve optimal mental health and wellness so that you can live your life to the
        fullest.`,
        approachList: [],
        link: "/mental-health-consultation/psychometric-testing-for-mental-health",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
      {
        name: "Ketamine",
        title: "Ketamine Infusion Therapy",
        description: `Ketamine Infusion Therapy is a fast-acting, US FDA approved treatment that’s used globally to treat treatment-resistant depression and acute suicidal ideation.
        <br>
        <strong>In simple words, here’s how it’s used: </strong>
          `,
        descriptionList: [
          `Administered via IV, Ketamine blocks NMDA receptors in the brain, which sparks the release of glutamate.`,
          `Glutamate is a chemical that “wakes up” inactive brain regions and improves communication between cells.`,
          `This process boosts BDNF, a molecule that helps brain cells grow, repair, and form new connections, effectively rewiring the brain.`,
        ],
        descriptionSub: `At Sukoon, Ketamine Infusion Therapy is administered only after a comprehensive evaluation of the condition and under the supervision of our qualified medical professionals.`,
        // approachDescription: `At Sukoon, we are dedicated to providing our clients with personalised and compassionate
        // care. Our team of mental health professionals has extensive experience in administering and
        // interpreting psychometric tests for mental health, ensuring accurate results and curating
        // meticulous and effective treatment plans.
        // We understand that seeking help for mental health issues can be daunting, which is why we
        // strive to create a welcoming and non-judgmental environment for all of our clients. Our goal
        // is to help you achieve optimal mental health and wellness so that you can live your life to the
        // fullest.`,
        // approachList: [],
        link: "/mental-health-consultation/ketamine-infusion-therapy",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
      {
        name: "Electroconvulsive Therapy",
        title: "ECT (Electroconvulsive Therapy)",
        description: `Electroconvulsive Therapy (ECT) is a safe and effective treatment for severe, treatment-resistant depression and other serious mood disorders. Performed under short general anesthesia using modern, precision-based machines, ECT is administered by a trained team of anesthetists and psychiatrists and a nurse with advanced training. ECT works quickly, and most patients require several sessions to achieve lasting improvement. This treatment is especially helpful for pregnant patients and the elderly, as it avoids side effects from psychotropic medications. Most patients respond well without major complications. 
        <br>
        <strong>At Sukoon, we use this therapy to treat: </strong>
          `,
        descriptionList: [
          `Treatment-resistant depression (unresponsive to multiple antidepressants) `,
          `Suicidal ideation`,
          `Bipolar disorders`,
          `Severe psychosis`,
          `Catatonia`,
        ],
        // approachDescription: `At Sukoon, we are dedicated to providing our clients with personalised and compassionate
        // care. Our team of mental health professionals has extensive experience in administering and
        // interpreting psychometric tests for mental health, ensuring accurate results and curating
        // meticulous and effective treatment plans.
        // We understand that seeking help for mental health issues can be daunting, which is why we
        // strive to create a welcoming and non-judgmental environment for all of our clients. Our goal
        // is to help you achieve optimal mental health and wellness so that you can live your life to the
        // fullest.`,
        // approachList: [],
        link: "/mental-health-consultation/electro-convulsive-therapy",
        bgImage: OutpatientBg,
        respBgImage: OutpatientBgResp,
      },
    ],
  },
];

export default ServiceData;
