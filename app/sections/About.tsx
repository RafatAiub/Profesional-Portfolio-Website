"use client";

import { motion } from "framer-motion";

const skills = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Redux",
  "Tailwind CSS",
  "Bootstrap",
  "Responsive Design",
  "Cross-Browser Compatibility",
];

const counters = [
  { label: "Years Experience", value: 3 },
  { label: "Projects Delivered", value: 5 },
  { label: "Teams Mentored", value: 3 },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-950 text-gray-100 relative">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side: Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-lg border-4 border-purple-500">
            <img
              src="/my_photo.png" // put your photo in the public folder
              alt="Tanvir Mahtab Rafat"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Right Side: Bio */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            Detail-oriented Frontend Developer with{" "}
            <span className="font-semibold">3+ years</span> of experience in
            building modern, responsive, and user-focused web applications using
            React.js, Next.js, and TypeScript. Proven expertise in collaborating
            with UI/UX teams, integrating APIs, and optimizing frontend
            performance across devices. Adept at debugging, state management,
            and version control, with a passion for learning emerging tools and
            delivering scalable, accessible user experiences.
          </p>

          {/* Skills Badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-800 rounded-full text-sm text-purple-300"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Counters */}
          <div className="flex gap-6">
            {counters.map((counter, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="text-3xl font-bold text-purple-400">
                  {counter.value}+
                </h3>
                <p className="text-sm text-gray-400">{counter.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
