"use client";

import { SectionWrapper } from "./SectionWrapper";
import { motion } from "framer-motion";
import { FiPlayCircle, FiCode, FiBookOpen, FiYoutube, FiCommand, FiActivity } from "react-icons/fi";

const hobbies = [
    { name: "Playing Football", icon: <FiActivity size={24} /> },
    { name: "Watching Tech Videos", icon: <FiYoutube size={24} /> },
    { name: "Building Side Projects", icon: <FiCode size={24} /> },
    { name: "Reading about Startups", icon: <FiBookOpen size={24} /> },
    { name: "Gaming", icon: <FiCommand size={24} /> },
    { name: "Exploring New Technologies", icon: <FiPlayCircle size={24} /> },
];

export function Hobbies() {
    return (
        <SectionWrapper id="hobbies" title="My Hobbies" subtitle="When I'm not coding, you'll probably find me doing one of these.">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {hobbies.map((hobby, index) => (
                    <motion.div
                        key={hobby.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -5 }}
                        className="bg-transparent p-6 rounded-2xl border-2 border-foreground flex flex-col items-center justify-center text-center gap-4 group hover:bg-foreground transition-colors"
                    >
                        <div className={`p-4 rounded-full border-2 border-foreground text-foreground group-hover:text-background transition-transform group-hover:border-background group-hover:scale-110 duration-300`}>
                            {hobby.icon}
                        </div>
                        <h3 className="font-semibold text-foreground group-hover:text-background transition-colors">
                            {hobby.name}
                        </h3>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}
