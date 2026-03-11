"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";

export function Hero() {
    return (
        <section id="home" className="min-h-screen flex flex-col items-center justify-center relative bg-[var(--background)] text-[var(--foreground)] overflow-hidden">
            <div className="flex flex-col items-center justify-center w-full h-[80vh] relative mt-20">
                {/* The xhiBIT text wrapper */}
                <div className="relative inline-block">
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                        className="text-[18vw] leading-none font-black tracking-tighter uppercase relative z-10"
                    >
                        xhiBIT
                    </motion.h1>

                    {/* The splitting line */}
                    {/* <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.8, duration: 0.6, ease: "easeInOut" }}
                        className="absolute top-1/2 left-0 right-0 h-1 md:h-2 bg-[var(--background)] origin-left z-20"
                        style={{ y: "0%" }}
                    /> */}
                </div>
            </div>

            {/* Social Icons */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="flex gap-6 pb-10 mt-auto"
            >
                <SocialIcon href="https://github.com" icon={<FiGithub size={28} />} />
                <SocialIcon href="https://linkedin.com" icon={<FiLinkedin size={28} />} />
                <SocialIcon href="https://twitter.com" icon={<FiTwitter size={28} />} />
                <SocialIcon href="mailto:contact@example.com" icon={<FiMail size={28} />} />
            </motion.div>
        </section>
    );
}

function SocialIcon({ href, icon }: { href: string; icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-full border-2 border-[var(--foreground)] text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-colors duration-300"
        >
            {icon}
        </a>
    );
}
