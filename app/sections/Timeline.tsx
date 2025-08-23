"use client";

import { motion } from "framer-motion";
import TimeLineItem, { TimeLineItemProps } from "../components/ui/TimelineItem";

const timeline: TimeLineItemProps[] = [
  // ✅ Current company you asked to add
  {
    type: "work",
    title: "Frontend Developer (React/Next)",
    company: "BacBon Limited",
    duration: "Aug 2025 – Present",
    description:
      "Building and maintaining React/Next.js front-ends, collaborating with cross-functional teams, and delivering performant, responsive UI.",
    logoSrc: "/bacbon_logo.png", // optional: place a logo at public/logos/bacbon.png
  },
  // Updated EATL end date so there is a single 'Present' role
  {
    type: "work",
    title: "Frontend Developer",
    company: "EATL, Dhaka",
    duration: "Dec 2022 – Aug 2025",
    logoSrc: "/eatl_logo.svg",
    description:
      "Architected and scaled 5+ React/Next.js apps with TypeScript. Re-engineered 30+ UI components with Tailwind & Bootstrap, improved mobile usability by ~30%, reduced bugs via Redux refactors, mentored juniors, and led code reviews.",
  },
  {
    type: "work",
    title: "Frontend Developer (Contract)",
    company: "NTRCA, Dhaka",
    duration: "Mar 2022 – Nov 2022",
    logoSrc: "/eatl_logo.svg",
    description:
      "Built a secure role-based dashboard for 10k+ users. Implemented 10+ validated forms (Formik+Yup) and automated Git/CI workflows to reduce merge conflicts.",
  },
  {
    type: "education",
    title: "B.Sc. in Computer Science & Engineering (GPA 3.65/4.00)",
    company: "American International University – Bangladesh (AIUB)",
    duration: "2017 – 2022",
    logoSrc: "/aiub_logo.png",
    description:
      "Focused on web development and AI. Foundation in scalable, accessible frontend systems and modern JS tooling.",
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="py-20 bg-gray-900 text-gray-100">
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Experience & Education
        </motion.h2>

        <div className="max-w-3xl mx-auto">
          {timeline.map((item, index) => (
            <TimeLineItem key={index} {...item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
