"use client";

import { motion } from "framer-motion";

type Skill = {
  name: string;
  level: number; // 0 - 100
};

const frontend: Skill[] = [
  { name: "React.js", level: 90 },
  { name: "Next.js", level: 85 },
  { name: "TypeScript", level: 80 },
  { name: "Redux", level: 75 },
  { name: "TailwindCSS", level: 85 },
  { name: "Bootstrap", level: 80 },
];

const backend: Skill[] = [
  { name: "Node.js", level: 70 },
  { name: "Express.js", level: 65 },
  { name: "MongoDB", level: 60 },
];

const tools: Skill[] = [
  { name: "Git / GitHub", level: 90 },
  { name: "Chrome DevTools", level: 85 },
  { name: "Figma / Adobe XD", level: 70 },
];

function SkillBar({ skill }: { skill: Skill }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm text-gray-200">{skill.name}</span>
        <span className="text-sm text-purple-300">{skill.level}%</span>
      </div>
      <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-2 bg-gradient-to-r from-purple-500 to-blue-500"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-950 text-gray-100">
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Frontend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6 text-purple-300">
              Frontend
            </h3>
            {frontend.map((skill, index) => (
              <SkillBar key={index} skill={skill} />
            ))}
          </motion.div>

          {/* Backend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6 text-purple-300">
              Backend
            </h3>
            {backend.map((skill, index) => (
              <SkillBar key={index} skill={skill} />
            ))}
          </motion.div>

          {/* Tools */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6 text-purple-300">
              Tools & Other
            </h3>
            {tools.map((skill, index) => (
              <SkillBar key={index} skill={skill} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
