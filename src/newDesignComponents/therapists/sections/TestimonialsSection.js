import React from "react";
import { Perspectives } from "../../../components/homeV22/Collections";

const stories = [
  [
    "I came in convinced I wasn’t the kind of person who needed therapy. I’d managed everything on my own for fifteen years. My therapist at Sukoon didn’t try to change that overnight. She listened, asked questions I had never been asked before, and gave me space to understand myself. That made it easier to keep coming back.",
    "Senior Manager, 38, Delhi",
  ],
  [
    "We’d tried marriage counselling before, but it felt like being told what we were doing wrong. At Sukoon, our therapist helped us slow down and actually listen to each other. It sounds simple. For us, it wasn’t.",
    "Couple in their 40s, Gurgaon",
  ],
  [
    "I had spent six months barely getting out of bed. My therapist didn’t rush me through the first session or make me feel like I had to have the right words. She simply stayed with me and helped me make sense of what I was going through. For the first time in a long time, I felt hopeful.",
    "Freelance Designer, 29, Bangalore",
  ],
];

export default function TestimonialsSection() {
  return (
    <Perspectives
      id="therapy-stories"
      eyebrow="Therapy experiences"
      title="Stories of Hope"
      items={stories}
    />
  );
}
