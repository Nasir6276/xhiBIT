"use client";

import { SectionWrapper } from "./SectionWrapper";
import { motion } from "framer-motion";
import { FiMessageSquare, FiPhone, FiMail } from "react-icons/fi";
import { FormEvent, useState } from "react";

export function Contact() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("loading");

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (res.ok) {
                setStatus("success");
                (e.target as HTMLFormElement).reset();
                setTimeout(() => setStatus("idle"), 5000);
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    };

    const contactMethods = [
        { name: "WhatsApp", icon: <FiMessageSquare size={24} />, href: "https://wa.me/1234567890", text: "Chat with me" },
        { name: "Call Me", icon: <FiPhone size={24} />, href: "tel:+1234567890", text: "Give me a ring" },
        { name: "Email", icon: <FiMail size={24} />, href: "mailto:contact@example.com", text: "Drop a line" },
    ];

    return (
        <SectionWrapper id="contact">
            <div className="flex flex-col lg:flex-row gap-16 items-start">
                {/* Left Side: Contact Methods text and info */}
                <div className="flex-1 space-y-8">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
                            Get In Touch
                        </h2>
                        <p className="text-foreground/80 text-lg leading-relaxed">
                            Have a project in mind or just want to say hi? Feel free to reach out.
                            I&apos;m currently available for new opportunities and freelance projects.
                        </p>
                    </div>

                    <div className="flex flex-col gap-6">
                        {contactMethods.map((method, index) => (
                            <motion.a
                                key={method.name}
                                href={method.href}
                                target={method.name === "Email" ? "_self" : "_blank"}
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-4 p-4 bg-transparent rounded-2xl border-2 border-foreground hover:bg-foreground transition-colors group"
                            >
                                <div className="p-4 border-2 border-foreground text-foreground group-hover:border-background group-hover:text-background rounded-xl group-hover:scale-110 transition-all">
                                    {method.icon}
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground group-hover:text-background text-lg transition-colors">{method.name}</h4>
                                    <p className="text-foreground/60 group-hover:text-background/80 text-sm transition-colors">{method.text}</p>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Right Side: Contact Form */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex-1 w-full bg-transparent p-8 md:p-10 rounded-3xl border-2 border-foreground"
                >
                    <h3 className="text-3xl font-bold mb-8 text-foreground">Send a Message</h3>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Your Name</label>
                                <input required name="name" type="text" className="w-full px-4 py-3 rounded-xl bg-transparent border-2 border-foreground focus:outline-none focus:ring-4 focus:ring-foreground/20 transition-all text-foreground" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Your Phone</label>
                                <input name="phone" type="tel" className="w-full px-4 py-3 rounded-xl bg-transparent border-2 border-foreground focus:outline-none focus:ring-4 focus:ring-foreground/20 transition-all text-foreground" placeholder="+123 456 7890" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Email Address</label>
                            <input required name="email" type="email" className="w-full px-4 py-3 rounded-xl bg-transparent border-2 border-foreground focus:outline-none focus:ring-4 focus:ring-foreground/20 transition-all text-foreground" placeholder="john@example.com" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Your Message</label>
                            <textarea required name="message" rows={5} className="w-full px-4 py-3 rounded-xl bg-transparent border-2 border-foreground focus:outline-none focus:ring-4 focus:ring-foreground/20 transition-all resize-none text-foreground" placeholder="I'd like to talk about..."></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={status === "loading"}
                            className="w-full py-4 bg-foreground hover:opacity-90 text-background font-bold rounded-xl transition-all disabled:opacity-70 flex justify-center items-center"
                        >
                            {status === "loading" ? "Sending..." : "Send Message"}
                        </button>

                        {status === "success" && (
                            <p className="text-foreground text-center font-bold border-2 border-foreground py-2 rounded-lg mt-4">Message sent successfully!</p>
                        )}
                        {status === "error" && (
                            <p className="text-foreground text-center font-bold border-2 border-foreground py-2 rounded-lg mt-4">Something went wrong. Please try again.</p>
                        )}
                    </form>
                </motion.div>
            </div>
        </SectionWrapper>
    );
}
