import reviewerImage from "../../images/disorders/Dr_Satish_Ramaiah.webp";
import emotionalClarityPhoto from "../../images/therapists/why-4.jpg";
import diagnosisPhoto from "../../images/therapists/why-1.jpg";
import treatmentPhoto from "../../images/therapists/why-2.jpg";
import dailyFunctioningPhoto from "../../images/facilities/bengaluru-facility/fitnessstudio.webp";
import longTermSupportPhoto from "../../images/facilities/bengaluru-facility/inpersonactive.webp";

// Published Bengaluru roster used when the CMS has no location records.
const psychiatrist = { Slug: "psychiatrist", Team: "Psychiatrists" };
export const bengaluruDoctors = [
  {
    Slug: "dr-satish-ramaiah",
    title: "Dr. Satish Ramaiah",
    qualification: "MBBS, MRCPsych (UK), CCT (UK), DHE (UK)",
    designation: "Executive Director, Psychiatry Services",
    specialisation: "Sleep disorders, addiction and liaison psychiatry",
    languages: "English, Hindi and Kannada",
    profile: { url: reviewerImage },
    multidisciplinary_team: psychiatrist,
  },
  {
    Slug: "dr-ravikumar-bellubbi",
    title: "Dr. Ravikumar Bellubbi",
    qualification: "MBBS, MD (Psychiatry)",
    designation: "Consultant Psychiatrist",
    profile: { url: "https://static.wixstatic.com/media/ef0159_047c598c099f48849c35c271e0244be4~mv2.jpg" },
    multidisciplinary_team: psychiatrist,
  },
  {
    Slug: "dr-sharan-roy-chowdhury",
    title: "Dr. Sharan Roy Chowdhury",
    qualification: "MBBS, DNB (Psychiatry), MRCPsych (UK)",
    designation: "Consultant Psychiatrist",
    specialisation: "Child and adolescent psychiatry",
    profile: { url: "https://static.wixstatic.com/media/ef0159_bae9f17206394797920bd7d763cded7c~mv2.jpg" },
    multidisciplinary_team: psychiatrist,
  },
  {
    Slug: "neema-pramod",
    title: "Neema Pramod",
    designation: "Clinical Psychologist",
    profile: { url: "https://static.wixstatic.com/media/ef0159_0b49b1996b2e44aa8c490802bfc00212~mv2.jpg" },
    multidisciplinary_team: { Slug: "psychologist", Team: "Psychologists" },
  },
  {
    Slug: "renita-george",
    title: "Renita George",
    designation: "Occupational Therapist",
    profile: { url: "https://static.wixstatic.com/media/ef0159_991aa58d614e4ca1856b16da686516a8~mv2.jpg" },
    multidisciplinary_team: { Slug: "occupational-therapist", Team: "Occupational Therapists" },
  },
  {
    Slug: "manjula-r",
    title: "Manjula R",
    designation: "Psychiatric Social Worker",
    profile: { url: "https://static.wixstatic.com/media/ef0159_7faf0197e43847a3b232243b62472066~mv2.jpg" },
    multidisciplinary_team: { Slug: "psychiatric-social-worker", Team: "Psychiatric Social Workers" },
  },
].map((doctor, rank) => ({ ...doctor, id: doctor.Slug, rank }));

export const conditions = [
  ["Alcohol Addiction", "alcohol-deaddiction-india"],
  ["Drug Addiction", "drug-deaddiction-india"],
  ["Borderline Personality Disorder", "borderline-personality-disorder-india"],
  ["Narcissistic Personality Disorder", "narcissistic-personality-disorder-india"],
  ["Antisocial Personality Disorder", "antisocial-personality-disorder-india"],
  ["Bipolar Disorder", "bipolar-disorder-india"],
  ["Schizophrenia", "schizophrenia-india"],
  ["Persistent Depressive Disorder (Dysthymia)", "persistent-depressive-disorder-india"],
  ["Seasonal Affective Disorder (SAD)", "seasonal-affective-disorder-india"],
  ["Social Anxiety Disorder", "social-anxiety-disorder-india"],
  ["Claustrophobia", "claustrophobia-india"],
];

export const recoveryStages = [
  {
    title: "Acute Phase",
    summary: "Addressing the immediate crisis",
    steps: [
      "Urgent symptom management & stabilisation.",
      "Ensuring patient safety and intensive support – understand the current state of the mood.",
      "Sets the foundation for the next phases of the treatment.",
    ],
  },
  {
    title: "Stabilise Phase",
    summary: "Reducing symptoms and developing coping strategies",
    steps: [
      "Focus on self-awareness, emotional skills & interpersonal healing",
      "Safe therapeutic relationships that support change",
      "Developing effective coping mechanisms for the regulation of mood.",
    ],
  },
  {
    title: "Embed Phase",
    summary: "Preparing for long-term stability",
    steps: [
      "Focus on relapse-prevention and long-term well-being",
      "Build strong support systems—family, community, and aftercare",
      "Prepares for a successful community transition",
    ],
  },
];

export const benefits = [
  ["Emotional Clarity", "A psychiatrist helps identify emotional and behavioural patterns affecting daily life.", emotionalClarityPhoto],
  ["Accurate Diagnosis", "Professional evaluation helps understand mental health conditions more clearly.", diagnosisPhoto],
  ["Personalised Treatment", "Treatment plans are tailored to individual emotional and psychological needs.", treatmentPhoto],
  ["Better Daily Functioning", "Psychiatric support can improve sleep, focus, relationships, and routine functioning.", dailyFunctioningPhoto],
  ["Long-Term Support", "Regular guidance helps individuals manage symptoms and build healthier coping strategies.", longTermSupportPhoto],
];

export const signs = [
  "You’ve been feeling low, anxious, or overwhelmed for a while",
  "Changes in sleep, appetite, or energy",
  "Everyday tasks feel harder to manage",
  "Strong emotions or thoughts feel difficult to control",
  "It still feels heavy, even after trying to cope on your own",
];

export const bengaluruStories = [
  {
    title: "Rohit Mehra",
    headLetter: "R",
    content: "“I never understood the reason behind my unstable sleep patterns. I felt confused and was unable to control it. During manic phases, I barely slept, and in depressive phases, I could sleep for hours and still feel exhausted. Sukoon helped me understand my patterns and guided me toward treatment that truly works. Today, I feel more balanced and in control, and I finally enjoy restful nights.”",
  },
  {
    title: "Ajay Verma",
    headLetter: "A",
    content: "“Before I landed at Sukoon, everything hit me like a tidal wave. Out of nowhere, I had this wild energy that just wouldn’t quit. Honestly, I felt unstoppable, like I was about to do something huge. I went four nights without sleep and didn’t even care. My brain was on fire, racing with ideas and schemes, convinced I was on some kind of mission. I called up everyone I knew, sure I was meant to change the world. At one point, I even tried to pull out all my savings to start a business overnight, never mind that I had no real plan.\n\nMy family freaked out. I got mad, refused to slow down, and then, just like that, I crashed. Later, the doctors explained to me what a manic episode looks like. Suddenly, my actions made sense. But at Sukoon, I finally learned how to spot those warning signs and find some balance, without losing that spark that drives me.”",
  },
  {
    title: "Nayana Rao",
    headLetter: "N",
    content: "“For a long time, I couldn’t understand what was happening to me. Some weeks I felt full of energy, talking fast, making plans, and barely sleeping. Then, suddenly, everything would slow down. I’d lose interest, stop replying to messages, skip work, and just want to be alone. It wasn’t full-blown depression or mania, but the constant shifts were exhausting.\n\nWhen I came to Sukoon, my psychiatrist explained that it’s called Cyclothymic Disorder, a milder form of bipolar. Finally, things made sense. I realised I wasn’t unstable or lazy, I just needed to understand my mind better. With therapy and medication, I’ve learned to notice the changes early and manage them. Life still has ups and downs, but it feels steady enough to keep going.”",
  },
];

export const faqs = [
  ["What does a psychiatrist do, and how is it different from a psychologist?", "A psychiatrist is a medical doctor who understands mental health from both emotional and biological perspectives. They can diagnose conditions, provide therapy, and prescribe medication if needed. A psychologist focuses mainly on therapy and behavioural support. Both aim to help you feel better, often working together when required."],
  ["When should I see a psychiatrist?", "If your feelings of anxiety, low mood, stress, or overwhelm persist and begin affecting your daily life, it may be time to seek help. Changes in sleep, appetite, or energy are also important signs. When coping on your own feels difficult, reaching out can make a difference."],
  ["What happens in the first appointment at Sukoon Bangalore?", "Your first session is a safe, open conversation where the psychiatrist gently understands your concerns and experiences. There is no pressure—just space to share at your own pace. Based on this, they guide you with a personalised plan for support and recovery."],
  ["Do Sukoon's psychiatrists offer both therapy and medication management?", "Yes, Sukoon’s psychiatrists provide both therapy and medication support when needed. The approach is always tailored to what feels right for you. The focus is on finding a balanced, comfortable path to healing."],
  ["Is treatment kept confidential?", "Yes, your privacy is a priority. Everything you share is handled with complete confidentiality and respect. You can feel safe knowing your information is protected."],
  ["How do I choose the right psychiatrist for me?", "The right psychiatrist is someone you feel comfortable and understood with. It’s okay to take time to find a good fit. Feeling heard and supported is an important part of the process."],
  ["Do you offer online/teleconsultation with Bangalore psychiatrists?", "Yes, Sukoon offers online consultations for your convenience. This allows you to access support from wherever you feel most comfortable. Care remains just as thoughtful and personalised."],
  ["How can families support a loved one during psychiatric treatment?", "Support from family can make a big difference. Listening without judgment, being patient, and encouraging treatment help create a safe environment. Small acts of understanding can go a long way in someone’s recovery."],
];
