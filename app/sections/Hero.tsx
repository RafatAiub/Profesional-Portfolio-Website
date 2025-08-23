'use client';

import { motion } from "framer-motion";
import { Button } from "../components/ui/Button";

type HeroProps = {
  name: string;
  title: string;
  tagline: string;
};

export default function Hero({ name, title, tagline }: HeroProps) {
  return (
    <section
      id="hero"
      className="h-screen flex flex-col items-center justify-center text-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800"
    >
      {/* Floating animated blobs */}
      <motion.div
        className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: -360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 1 }}
      />
      <motion.div
        className="absolute top-20 right-10 w-40 h-40 bg-pink-500 rounded-full mix-blend-multiply filter blur-2xl opacity-20"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 45, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Name */}
      <motion.h1
        className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text mb-4"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {name}
      </motion.h1>

      {/* Title */}
      <motion.h2
        className="text-2xl md:text-3xl text-purple-300 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        {title}
      </motion.h2>

      {/* Tagline */}
      <motion.p
        className="text-lg text-gray-300 max-w-2xl mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        {tagline}
      </motion.p>

      {/* Scroll down indicator */}
      <motion.div
        className="absolute bottom-10 flex justify-center w-full"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <span className="text-gray-300 animate-bounce text-2xl">↓</span>
      </motion.div>
    </section>
  );
}
