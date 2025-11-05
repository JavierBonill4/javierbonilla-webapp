"use client";

import { motion } from "framer-motion";

export default function Home() {
  const sections = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Work" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <main className="min-h-screen bg-[#f9fafb] text-[#111827] font-sans scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-[#f9fafb]/80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#top" className="text-[#2563eb] font-bold text-lg">
            Javier Bonilla
          </a>
          <div className="space-x-6 hidden sm:flex">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-[#4b5563] hover:text-[#2563eb] transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="top" className="min-h-screen flex flex-col justify-center px-6 sm:px-24 pt-24">
        <motion.p
          className="text-[#2563eb] mb-3 font-mono"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Hello there, I’m
        </motion.p>

        <motion.h1
          className="text-6xl sm:text-7xl font-poppins font-semibold mb-2 text-[#111827]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Javier Bonilla
        </motion.h1>

        <motion.h2
          className="text-3xl sm:text-4xl text-[#f59e0b] mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Software & Data Engineer
        </motion.h2>

        <motion.p
          className="max-w-xl text-lg text-[#4b5563]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          I’m a fullstack software engineer with data engineering experience. I love building efficient
          software and learning new technologies and turning ideas into clean, fun side projects!
        </motion.p>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 sm:px-24 bg-white border-t border-gray-200">
        <h2 className="text-3xl font-poppins font-semibold text-[#2563eb] mb-6">
          About Me
        </h2>
        <p className="max-w-2xl text-[#4b5563] text-lg leading-relaxed">
          I’m a computer science student and software engineer who enjoys exploring how technology can simplify and enrich everyday experiences.
          I’ve worked with web frameworks like React, Flask, and Node, and I love blending clean design with robust backend logic.
        </p>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 px-6 sm:px-24 bg-[#f9fafb]">
        <h2 className="text-3xl font-poppins font-semibold text-[#2563eb] mb-6">
          Experience
        </h2>
        <ul className="space-y-4 text-[#4b5563]">
          <li>
            <strong>Operating Systems</strong> 
            <ul>
            — Designed and implemented a multi-threaded OS library, advanced paging system, and concurrent-safe filesystem in C++
            </ul>
          </li>
          <li>
            <strong>VS-Code Plugin</strong> 
            <ul>
              — Created a VSCode plugin leveraging OpenAI GPT-4 API, enabling direct interaction within markdown files. Enhanced organization with date-specific logs and conversation summaries.
            </ul>
          </li>
          <li>
            <strong>Web Development</strong>
            <ul> — Developed a full-stack Instagram clone, building a static site generator in Python, server-side dynamic pages with CRUD and SQL, and client-side dynamic pages with JavaScript and REST APIs(Deployed on AWS and is currently being used on a small scale by friends, with iterative updates based on user feedback).
            <li>
            - JaverBonill4.com built with React JavaScript and Tailwind CSS, organized as a single page application launched on AWS on a domain I purchased. This was a fun side project where I got to display my skills and myself online
            </li>
            </ul>
          </li>
          <li>
            <strong>Ethereum Staker</strong>
            <ul>
            — Constructed an Ethereum staker utilizing the Radxa Rock 5b to deepen my understanding of blockchain and crypto networks. Supported my staker on the nimbus and besu clients.
            </ul> 
          </li>
        </ul>
      </section>

      {/* Work Section */}
      <section id="work" className="py-32 px-6 sm:px-24 bg-white border-t border-gray-200">
        <h2 className="text-3xl font-poppins font-semibold text-[#2563eb] mb-6">
          Work
        </h2>
        <div className="grid sm:grid-cols-2 gap-8">
          <div className="p-6 border rounded-xl hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2 text-[#111827]">Moss & Associates</h3>
            <p className="text-[#4b5563]">
              Data Engineer Intern — As a member of the Data and AI team I managed pipelines worked on data flow solutions for internal purposes.
            </p>
          </div>
          <div className="p-6 border rounded-xl hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2 text-[#111827]">Gnosis</h3>
            <p className="text-[#4b5563]">
              Internship Project - Engaged in an AI development project with a focus on creating an autonomous agent capable of decision making and placing bets on a Prediction Market(Presagio).
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 sm:px-24 bg-[#f9fafb] border-t border-gray-200 text-center">
        <h2 className="text-3xl font-poppins font-semibold text-[#2563eb] mb-6">
          Get in Touch
        </h2>
        <p className="text-lg text-[#4b5563] max-w-xl mx-auto mb-8">
          I’m always open to new opportunities, collaborations, or just a chat about software and design.
        </p>
        <a
          href="mailto:bjavier@umich.edu"
          className="inline-block bg-[#2563eb] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#1d4ed8] transition"
        >
          Say Hello
        </a>
      </section>
    </main>
  );
}