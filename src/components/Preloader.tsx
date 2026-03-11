"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHandPointer } from "react-icons/fa";
import { FaWalking } from "react-icons/fa";

export function Preloader({ children }: { children: React.ReactNode }) {
    const [loading, setLoading] = useState(true);
    const [counter, setCounter] = useState(0);

    useEffect(() => {
        const duration = 4500;
        const intervalTime = duration / 100;

        let current = 0;
        const interval = setInterval(() => {
            current += 1;
            if (current <= 100) {
                setCounter(current);
            } else {
                clearInterval(interval);
                setTimeout(() => setLoading(false), 500);
            }
        }, intervalTime);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <AnimatePresence>
                {loading && (
                    <motion.div
                        key="preloader"
                        initial={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="fixed inset-0 z-[100] flex flex-col justify-between bg-[var(--background)] text-[var(--foreground)] overflow-hidden"
                    >
                        {/* Top Section */}
                        <div className="relative z-10 w-full p-6 sm:p-10 flex justify-end">
                            <motion.h1
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-5xl md:text-7xl font-black tracking-tighter"
                            >
                                {counter}%
                            </motion.h1>
                        </div>

                        {/* Bottom Section - Full Width Progress Bar with 20px margin */}
                        <div className="w-full relative mb-[20px]">
                            {/* The Progress Bar */}
                            <div className="w-full h-2 md:h-3 relative">
                                <motion.div
                                    className="h-full bg-[var(--foreground)]"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${counter}%` }}
                                    transition={{ duration: 0.1, ease: "linear" }}
                                />
                            </div>

                            {/* The Dragging Hand */}
                            <motion.div
                                className="absolute top-1/2 -mt-4 text-[var(--foreground)]"
                                initial={{ left: 0 }}
                                animate={{ left: `${counter}%` }}
                                transition={{ duration: 0.1, ease: "linear" }}
                                style={{ transform: 'translate(-50%, -50%)' }}
                            >
                                <FaWalking size={24} />
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Wrapping the application content but ensuring it's not scrollable while loading */}
            <div className={`${loading ? 'h-screen overflow-hidden' : ''}`}>
                {children}
            </div>
        </>
    );
}
