"use client";

import { useState } from "react";
import { SectionWrapper } from "./SectionWrapper";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const dummyProjects = [
    {
        id: 1,
        title: "AI Productivity Dashboard",
        description: "A smart dashboard to manage daily tasks with AI-powered insights and analytics.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 2,
        title: "E-commerce Platform",
        description: "Full-stack e-commerce solution with dynamic routing, cart management, and payment gateway integration.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 3,
        title: "Real Estate Listing Website",
        description: "Modern directory for property listings with advanced filtering and integrated map view.",
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 4,
        title: "Food Delivery Mobile App",
        description: "A React Native app for food delivery service featuring real-time tracking.",
        image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 5,
        title: "SaaS Analytics Dashboard",
        description: "Comprehensive analytics tool for SaaS businesses to monitor growth metrics.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 6,
        title: "Freelancer Marketplace",
        description: "A platform connecting businesses with top freelance talents across the globe.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
    }
];

export function Projects() {
    const [showAll, setShowAll] = useState(false);
    const displayedProjects = showAll ? dummyProjects : dummyProjects.slice(0, 3);

    return (
        <SectionWrapper id="projects" title="Featured Projects" subtitle="A selection of my recent work and personal projects.">
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence>
                    {displayedProjects.map((project, index) => (
                        <motion.div
                            layout
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.4 }}
                            className="group relative h-[400px] rounded-3xl overflow-hidden shadow-lg border-2 border-foreground"
                        >
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url(${project.image})` }}
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/80 transition-opacity duration-300" />

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                                <h3 className="text-2xl font-bold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-white">
                                    {project.title}
                                </h3>
                                <p className="text-white/80 text-sm mb-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100">
                                    {project.description}
                                </p>
                                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-200">
                                    <a href="#" className="p-3 bg-white text-black hover:bg-gray-200 rounded-full transition-colors shadow-lg">
                                        <FiExternalLink size={20} />
                                    </a>
                                    <a href="#" className="p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full transition-colors text-white shadow-lg">
                                        <FiGithub size={20} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            <div className="mt-16 text-center">
                <button
                    onClick={() => setShowAll(!showAll)}
                    className="px-8 py-4 border-2 border-foreground text-foreground rounded-full font-bold hover:bg-foreground hover:text-background transition-all duration-300"
                >
                    {showAll ? "Show Less" : "Show More Projects"}
                </button>
            </div>
        </SectionWrapper>
    );
}
