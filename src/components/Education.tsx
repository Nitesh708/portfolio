"use client";

import { GraduationCap, School, LucideIcon } from "lucide-react";
import { motion, Variants } from "framer-motion";

type EduItem = {
  icon: LucideIcon;
  institute: string;
  degree: string;
  period: string;
  highlight?: string;
};

const education: EduItem[] = [
  {
    icon: GraduationCap,
    institute: "ITM Gwalior",
    degree: "Bachelor of Technology in Computer Science",
    period: "Aug 2017 – Aug 2021",
    highlight: "CGPA: 7.9",
  },
  {
    icon: School,
    institute: "Orchid Higher School",
    degree: "Class 12th",
    period: "July 2016 – Apr 2017",
    highlight: "70%",
  },
  {
    icon: School,
    institute: "Orchid Higher School",
    degree: "Class 10th",
    period: "Apr 2014 – May 2015",
    highlight: "72%",
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 bg-[#0d0d1a] text-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-14xl">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4 text-teal-400 tracking-tight">
            Education
          </h3>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="bg-[#1a1a2b] p-6 rounded-2xl border-t-4 border-teal-400/50 transition-all duration-300 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-3">
                {/* Non-neon neutral icons for all */}
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#2a2a3d]">
                  <edu.icon className="w-5 h-5 text-gray-300" />
                </div>

                <h4 className="text-xl font-extrabold text-teal-400">
                  {edu.institute}
                </h4>
              </div>

              <p className="text-gray-300">{edu.degree}</p>
              <p className="text-gray-400 text-sm mt-1">{edu.period}</p>
              {edu.highlight && (
                <p className="text-teal-400 font-semibold text-sm mt-3">
                  {edu.highlight}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
