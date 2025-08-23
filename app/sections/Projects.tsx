"use client";

import { motion } from "framer-motion";
import Image from "next/image";


type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  image: string;
};

const projects: Project[] = [
  {
    title: "AmarBin – Smart Waste Management Platform",
    description:
      "Full-stack solution for modernizing municipal waste management in Bangladesh. Features real-time pickup scheduling, GPS-enabled service tracking, and intuitive admin dashboards.",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "TailwindCSS"],
    github: "https://github.com/RafatAiub",
    demo: "https://amarbin-client.vercel.app",
    image: "/projects/amarbin.png", // put an image in public/projects/
  },
  {
    title: "E-commerce Dashboard",
    description:
      "Analytics-driven admin panel with secure authentication, charts, and real-time order tracking.",
    tech: ["Next.js", "TypeScript", "Postgres"],
    github: "https://github.com/example",
    demo: "https://demo.com",
    image: "/projects/dashboard.png",
  },
  {
    title: "AI Resume Builder",
    description:
      "Generates interactive resumes using Next.js & OpenAI API with responsive design.",
    tech: ["Next.js", "OpenAI", "TailwindCSS"],
    github: "https://github.com/example",
    demo: "https://demo.com",
    image: "/projects/ai-builder.png",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 bg-gray-900 text-gray-100 relative"
    >
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-lg flex flex-col"
            >
              {/* Project Image */}
              {/* <div className="relative w-full h-48">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div> */}

              {/* Project Info */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-purple-300">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm mb-4 flex-1">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-700 text-gray-200 px-2 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-auto flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-purple-400 hover:underline"
                    >
                      GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-400 hover:underline"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
