"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
    children: ReactNode;
    id: string;
    className?: string;
    title?: string;
    subtitle?: string;
}

export function SectionWrapper({ children, id, className, title, subtitle }: SectionProps) {
    return (
        <section id={id} className={cn("py-20 md:py-32 w-full relative", className)}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="max-w-7xl mx-auto px-6 h-full flex flex-col"
            >
                {(title || subtitle) && (
                    <div className="mb-16 text-center">
                        {title && (
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
                                {title}
                            </h2>
                        )}
                        {subtitle && (
                            <p className="max-w-2xl mx-auto text-lg text-foreground/80">
                                {subtitle}
                            </p>
                        )}
                        <div className="w-24 h-1 bg-foreground mx-auto mt-6 rounded-full" />
                    </div>
                )}
                {children}
            </motion.div>
        </section>
    );
}
