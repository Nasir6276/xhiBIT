"use client";

import { useEffect, useState } from "react";

export function Footer() {
    const [mounted, setMounted] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        setMounted(true);
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formattedDate = currentTime.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    const formattedTime = currentTime.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });

    return (
        <footer className="w-full py-8 border-t-2 border-foreground bg-background/80 backdrop-blur-sm mt-auto relative z-10">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-foreground/80 font-medium text-sm">
                    © {mounted ? currentTime.getFullYear() : '2026'} Ismail Nasiru Oladapo
                </p>
                <div className="text-foreground/80 text-sm font-medium flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-foreground animate-pulse hidden sm:inline-block"></span>
                    {mounted && (
                        <span>
                            {formattedDate} <span className="mx-2">|</span> {formattedTime}
                        </span>
                    )}
                </div>
            </div>
        </footer>
    );
}
