import React from "react";
import { Faq } from "../../../components/homeV22/Collections";

const questions = [
  {
    id: 1,
    attributes: {
      title: "What does a therapist do?",
      answer: "<p>A therapist gives you a safe, confidential space to talk about what you’re going through. They listen, help you understand patterns in your thoughts and emotions, and use evidence-based techniques to help you cope and move forward. Unlike a psychiatrist, a therapist does not prescribe medication. At Sukoon Health, therapists work as part of a multidisciplinary clinical team, so you can access psychiatric support when needed.</p>",
    },
  },
  {
    id: 2,
    attributes: {
      title: "What happens during the first therapy session?",
      answer: "<p>The first session is about getting to know you, not fixing everything at once. Your therapist will ask about what you’re experiencing, your history, and what you would like help with. You don’t need to prepare or know exactly what to say. Together, you’ll decide what the next steps should look like. <a href=\"https://patient.sukoonhealth.com/\">You can book a first session here.</a></p>",
    },
  },
  {
    id: 3,
    attributes: {
      title: "What if I don't know what to say in therapy?",
      answer: "<p>That’s completely okay. You can simply start by saying, “I don’t know where to begin.” Your therapist will help you from there. You don’t need to have the right words or know exactly what you need. Therapy is a space where you can take your time and talk at your own pace.</p>",
    },
  },
  {
    id: 4,
    attributes: {
      title: "What is the difference between a therapist, counsellor, and psychiatrist in India?",
      answer: "<p>A psychiatrist is a medical doctor who can diagnose mental health conditions and prescribe medication. A therapist works with you through psychological approaches such as CBT, DBT, or family therapy. A counsellor may support you through concerns such as grief, relationship difficulties, or stressful life changes.</p><p>Sometimes, you may benefit from more than one type of support. At Sukoon Health, these professionals work within the same Multidisciplinary Team (MDT), helping keep your care connected.</p>",
    },
  },
  {
    id: 5,
    attributes: {
      title: "How do I find a good therapist in India?",
      answer: "<p>Start with three things: their qualifications, their experience, and whether their approach suits what you’re going through. It can also help to choose a therapist who has access to clinical supervision and a wider mental health team when needed.</p><p>Sukoon Health has therapists supporting people across Delhi, Gurgaon, Bangalore, and Hyderabad, with care tailored to each person’s needs.</p>",
    },
  },
  {
    id: 6,
    attributes: {
      title: "Is online therapy as effective as in-person therapy?",
      answer: "<p>For many concerns, including anxiety, low mood, grief, relationship difficulties, and life changes, online therapy can be a helpful option. What matters most is having a qualified therapist and a space where you feel comfortable and can speak privately.</p><p>For more acute or complex concerns, in-person care may be more appropriate. If you’re unsure, Sukoon Health’s team can help you understand which option may suit you.</p>",
    },
  },
  {
    id: 7,
    attributes: {
      title: "How many therapy sessions will I need?",
      answer: "<p>There’s no fixed number. Some people may feel better after a few focused sessions, while others may need longer-term support. It depends on what you’re going through and what you want to work on.</p><p>Your therapist will check in on your progress and adjust the approach when needed. The goal isn’t to complete a certain number of sessions. It’s to help you make meaningful, lasting progress.</p>",
    },
  },
  {
    id: 8,
    attributes: {
      title: "What types of therapy does Sukoon offer?",
      answer: "<p>Sukoon Health offers several evidence-based approaches, including CBT, DBT (Dialectical Behaviour Therapy), MET, ACT, family therapy, couples counselling, and art therapy.</p><p>Your therapist will recommend an approach based on your concerns and what you need. When inpatient care is involved, therapy is also part of the A2R+ (Acute to Recovery Plus) care model, with therapists working alongside the wider clinical team. For substance dependence, therapy is included as part of the programme at our rehabilitation centre in Delhi.</p>",
    },
  },
  {
    id: 9,
    attributes: {
      title: "Can a therapist help with anxiety and depression?",
      answer: "<p>Yes. Therapy can be very helpful for anxiety and depression, particularly in mild to moderate cases. Approaches such as CBT can help you understand difficult thought patterns, manage emotions, and gradually change behaviours that may be keeping you stuck.</p><p>If symptoms are severe or affecting your safety, a psychiatrist may also need to be involved. At Sukoon Health, the MDT looks at the whole picture and helps determine what combination of support is right for you.</p>",
    },
  },
];

export default function FaqSection() {
  return <Faq id="therapist-faq" items={questions} />;
}
