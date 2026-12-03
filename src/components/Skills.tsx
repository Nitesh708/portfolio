"use client";

import { motion, Variants } from "framer-motion";

interface Skill {
  name: string;
  icon?: string; // devicon class
}

interface SkillCategory {
  title: string;
  accent: "teal" | "fuchsia";
  skills: Skill[];
}

const AWS = "devicon-amazonwebservices-plain-wordmark";

// Grouped exactly like the resume
const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    accent: "teal",
    skills: [
      { name: "Java", icon: "devicon-java-plain" },
      { name: "Python", icon: "devicon-python-plain" },
      { name: "JavaScript", icon: "devicon-javascript-plain" },
      { name: "C++", icon: "devicon-cplusplus-plain" },
      { name: "C", icon: "devicon-c-plain" },
    ],
  },
  {
    title: "Backend",
    accent: "fuchsia",
    skills: [
      { name: "Spring Boot", icon: "devicon-spring-plain" },
      { name: "Spring Security", icon: "devicon-spring-plain" },
      { name: "REST APIs" },
      { name: "Microservices" },
      { name: "Flask", icon: "devicon-flask-original" },
    ],
  },
  {
    title: "Frontend",
    accent: "teal",
    skills: [
      { name: "Angular", icon: "devicon-angularjs-plain" },
      { name: "React", icon: "devicon-react-original" },
      { name: "HTML5", icon: "devicon-html5-plain" },
      { name: "CSS3", icon: "devicon-css3-plain" },
    ],
  },
  {
    title: "Cloud & Distributed Systems",
    accent: "fuchsia",
    skills: [
      { name: "EC2", icon: AWS },
      { name: "S3", icon: AWS },
      { name: "Lambda", icon: AWS },
      { name: "CloudWatch", icon: AWS },
      { name: "Secrets Manager", icon: AWS },
      { name: "IoT Core", icon: AWS },
      { name: "Kinesis Data Streams", icon: AWS },
      { name: "Kinesis Data Analytics", icon: AWS },
    ],
  },
  {
    title: "Databases & Caching",
    accent: "teal",
    skills: [
      { name: "MySQL", icon: "devicon-mysql-plain" },
      { name: "DynamoDB", icon: AWS },
      { name: "Timestream", icon: AWS },
      { name: "Redis", icon: "devicon-redis-plain" },
    ],
  },
  {
    title: "DevOps & Tools",
    accent: "fuchsia",
    skills: [
      { name: "Git", icon: "devicon-git-plain" },
      { name: "Bitbucket", icon: "devicon-bitbucket-original" },
      { name: "Jira", icon: "devicon-jira-plain" },
      { name: "CodeDeploy", icon: AWS },
      { name: "IntelliJ IDEA", icon: "devicon-intellij-plain" },
      { name: "Visual Studio", icon: "devicon-visualstudio-plain" },
    ],
  },
  {
    title: "Testing & Automation",
    accent: "teal",
    skills: [
      { name: "Selenium", icon: "devicon-selenium-original" },
      { name: "Appium" },
    ],
  },
  {
    title: "AI Tools & Development",
    accent: "fuchsia",
    skills: [
      { name: "ChatGPT" },
      { name: "Claude" },
      { name: "Google Gemini" },
      { name: "GitHub Copilot", icon: "devicon-github-original" },
      { name: "AI-assisted coding" },
      { name: "Custom GPT agents" },
    ],
  },
];

const styles = {
  teal: {
    title: "text-teal-400",
    bar: "bg-teal-400",
    chip: "hover:border-teal-400/60 hover:bg-teal-400/10",
    icon: "text-teal-400",
  },
  fuchsia: {
    title: "text-fuchsia-400",
    bar: "bg-fuchsia-500",
    chip: "hover:border-fuchsia-400/60 hover:bg-fuchsia-400/10",
    icon: "text-fuchsia-400",
  },
};

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-24 bg-[#0a0f1c] text-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-teal-400 mb-4 tracking-tight">
            Skills & <span className="text-fuchsia-500">Expertise</span>
          </h2>
          <div className="h-1 w-20 bg-fuchsia-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
        >
          {skillCategories.map((category) => {
            const c = styles[category.accent];
            return (
              <motion.div
                key={category.title}
                variants={fadeUp}
                className="bg-[#11172b] rounded-2xl p-5 border border-white/5 shadow-xl"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className={`h-5 w-1 rounded-full ${c.bar}`} />
                  <h3 className={`text-lg font-bold ${c.title}`}>{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0a0f1c] border border-white/10 text-gray-200 text-sm font-medium transition-colors duration-200 ${c.chip}`}
                    >
                      {skill.icon && <i className={`${skill.icon} text-base ${c.icon}`} />}
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
