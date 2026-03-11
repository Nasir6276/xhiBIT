"use client";

import { SectionWrapper } from "./SectionWrapper";
import { motion } from "framer-motion";
import {
    SiReact, SiNextdotjs, SiNodedotjs,
    SiTypescript, SiTailwindcss, SiMongodb
} from "react-icons/si";

const skills = [
    { name: "React", icon: <SiReact size={24} /> },
    { name: "Next.js", icon: <SiNextdotjs size={24} /> },
    { name: "Node.js", icon: <SiNodedotjs size={24} /> },
    { name: "TypeScript", icon: <SiTypescript size={24} /> },
    { name: "React Native", icon: <SiReact size={24} /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={24} /> },
    { name: "MongoDB", icon: <SiMongodb size={24} /> }
];

export function About() {
    return (
        <SectionWrapper id="about" title="About Me" subtitle="Get to know me and my technical background.">
            <div className="flex flex-col md:flex-row gap-12 items-center">
                {/* Bio */}
                <div className="flex-1 space-y-6">
                    <p className="text-foreground/80 text-lg leading-relaxed">
                        Hello! I&apos;m Ismail Nasiru, a dedicated full-stack developer based in the tech hub. I specialize in building top-notch web and mobile applications using modern frameworks.
                    </p>
                    <p className="text-foreground/80 text-lg leading-relaxed">
                        With over 5 years of professional experience, I have helped startups and large enterprises build scalable architectures and beautiful user interfaces that solve real-world problems.
                    </p>

                    <motion.a
                        href="/cv.pdf"
                        download
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block mt-4 px-8 py-4 bg-foreground text-background font-medium rounded-full shadow-lg transition-colors hover:opacity-90"
                    >
                        Download CV
                    </motion.a>
                </div>

                {/* Tech Stack */}
                <div className="flex-1 w-full">
                    <h3 className="text-2xl font-bold mb-6 text-foreground">Tech Stack</h3>
                    <div className="flex flex-wrap gap-4">
                        {skills.map((skill, index) => (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-2 px-4 py-3 bg-transparent border-2 border-foreground rounded-xl transition-shadow text-foreground"
                            >
                                <span>{skill.icon}</span>
                                <span className="font-medium">{skill.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
