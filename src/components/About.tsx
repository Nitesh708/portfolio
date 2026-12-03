"use client";

import { motion, Variants } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 text-white relative overflow-hidden bg-[#0d0d1a]
                 before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-br
                 before:from-[#0d0d1a] before:via-[#0d0d1a] before:to-[#1a1a2b] before:opacity-80 min-h-[65vh]"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-14xl relative z-10">
        {/* About Me */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-teal-400 tracking-tight">
            About <span className="text-fuchsia-500">Me</span>
          </h2>
          <div className="h-1 w-20 bg-fuchsia-500 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex justify-center"
        >
          <div
            className="
              w-full 
              max-w-[45%] md:max-w-[80%] sm:max-w-[80%] 
              text-center
            "
          >
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed md:leading-8">
              Hello! I'm Nitesh, a Senior Full Stack Developer and Technical Lead with 5+ years of experience designing and developing scalable enterprise SaaS applications using Java, Spring Boot, Angular, Python, and AWS. I build high-performance backend services, REST APIs, microservices, and distributed systems, with a strong background in system design, cloud-native architecture, performance optimization, and technical leadership — focused on reliable, secure, and maintainable applications.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
