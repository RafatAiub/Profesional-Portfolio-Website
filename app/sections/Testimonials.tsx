"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Md. Rakib Hasan",
    role: "Software Engineer, Dhaka",
    quote:
      "Tanvir is highly skilled in frontend development. His attention to detail and ability to solve problems efficiently really impressed our team.",
  },
  {
    name: "Nusrat Jahan",
    role: "UI/UX Designer, Chattogram",
    quote:
      "Collaborating with Tanvir was smooth and inspiring. He not only writes clean code but also adds a creative touch to every project.",
  },
  {
    name: "Shahriar Kabir",
    role: "Project Manager, Sylhet",
    quote:
      "I appreciated Tanvir’s professionalism and dedication. He always delivers on time and ensures the product meets high standards.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-950 text-gray-100">
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-3xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Testimonials
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transform transition-transform duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-300 mb-4">“{t.quote}”</p>
              <div>
                <h4 className="font-semibold text-purple-300">{t.name}</h4>
                <p className="text-sm text-gray-400">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
