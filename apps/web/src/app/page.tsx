"use client";

import { Button, Text } from "@fluentui/react-components";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h1 className="text-5xl font-bold mb-6">
          WorldOfAISchool
        </h1>
        <p className="text-xl mb-8 text-gray-600">
          AI-powered course generation and learning platform
        </p>
        <p className="text-lg mb-12 text-gray-500">
          One-click generation of complete educational ecosystems from a roadmap URL or topic prompt.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Button appearance="primary" size="large">
            Get Started
          </Button>
          <Button appearance="secondary" size="large">
            Learn More
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-2">AI Course Generation</h3>
            <p className="text-gray-600">Automatically create modules, lessons, quizzes, and videos from any topic.</p>
          </div>
          <div className="p-6 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-2">Roadmap Import</h3>
            <p className="text-gray-600">Import learning roadmaps from roadmap.sh and other sources.</p>
          </div>
          <div className="p-6 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-2">AI Learning Assistant</h3>
            <p className="text-gray-600">Specialist AI tutors for every niche and skill level.</p>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
