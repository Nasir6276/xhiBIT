"use client";

import { SectionWrapper } from "./SectionWrapper";
import { motion } from "framer-motion";
import { FiMonitor, FiLayout, FiSmartphone } from "react-icons/fi";

const services = [
    {
        title: "Custom Web Application",
        description: "I build scalable and high-performance web applications tailored to business needs.",
        icon: <FiMonitor size={32} />,
    },
    {
        title: "Website Redesign & Modernization",
        description: "Transform your legacy websites into modern, fast, and responsive digital experiences.",
        icon: <FiLayout size={32} />,
    },
    {
        title: "Mobile Application Development",
        description: "Develop seamless cross-platform mobile apps using React Native for iOS and Android.",
        icon: <FiSmartphone size={32} />,
    }
];

export function Services() {
    return (
        <SectionWrapper id="services" title="My Services" subtitle="What I can do for you and your business.">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <motion.div
                        key={service.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -10 }}
                        className="group relative bg-transparent p-8 rounded-3xl shadow-lg border-2 border-foreground overflow-hidden h-full flex flex-col hover:bg-foreground transition-colors duration-300"
                    >
                        <div className="relative z-10 flex flex-col h-full">
                            <div className="w-16 h-16 border-2 border-foreground text-foreground group-hover:border-background group-hover:text-background rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-foreground group-hover:text-background mb-4 transition-colors duration-300">
                                {service.title}
                            </h3>
                            <p className="text-foreground/80 group-hover:text-background/80 opacity-60 md:opacity-0 group-hover:opacity-100 transition-all duration-300 font-medium mt-auto">
                                {service.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}
