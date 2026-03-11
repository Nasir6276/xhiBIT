"use client";

import { useState } from "react";
import { SectionWrapper } from "./SectionWrapper";
import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { cn } from "@/lib/utils";

const rates = {
    NGN: 1,
    USD: 1 / 1500, // Example dummy rate
    EUR: 1 / 1600, // Example dummy rate
};

const currencySymbols = {
    NGN: "₦",
    USD: "$",
    EUR: "€",
};

const plans = [
    {
        name: "Basic",
        description: "Simple website",
        priceNGN: 150000,
        features: ["Up to 3 Pages", "Mobile Responsive", "Basic SEO", "Contact Form", "1 Month Support"],
    },
    {
        name: "Standard",
        description: "Business website",
        priceNGN: 350000,
        features: ["Up to 10 Pages", "CMS Integration", "Advanced SEO", "Custom Animations", "Performance Optimization", "3 Months Support"],
        popular: true,
    },
    {
        name: "Premium",
        description: "Full web or mobile application",
        priceNGN: 700000,
        features: ["Full-stack Development", "Database Integration", "User Authentication", "Admin Dashboard", "API Development", "6 Months Support"],
    }
];

export function Pricing() {
    const [currency, setCurrency] = useState<"NGN" | "USD" | "EUR">("NGN");

    const formatPrice = (priceNGN: number) => {
        const converted = priceNGN * rates[currency];
        return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(converted);
    };

    return (
        <SectionWrapper id="pricing" title="Pricing Plans" subtitle="Transparent pricing for quality digital solutions.">

            {/* Currency Toggle */}
            <div className="flex justify-center mb-16">
                <div className="flex bg-transparent p-1.5 rounded-full border-2 border-foreground relative">
                    {(["NGN", "USD", "EUR"] as const).map((c) => (
                        <button
                            key={c}
                            onClick={() => setCurrency(c)}
                            className={cn(
                                "relative z-10 px-8 py-2.5 rounded-full font-bold transition-all duration-300",
                                currency === c
                                    ? "text-background"
                                    : "text-foreground/60 hover:text-foreground"
                            )}
                        >
                            {currency === c && (
                                <motion.div
                                    layoutId="active-currency"
                                    className="absolute inset-0 bg-foreground rounded-full shadow-md pointer-events-none -z-10"
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                />
                            )}
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {plans.map((plan, index) => (
                    <motion.div
                        key={plan.name}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 }}
                        viewport={{ once: true }}
                        className={cn(
                            "relative bg-transparent rounded-3xl p-8 border-2 transition-shadow flex flex-col",
                            plan.popular
                                ? "border-foreground shadow-xl lg:-translate-y-4"
                                : "border-foreground/20 shadow-lg hover:border-foreground"
                        )}
                    >
                        {plan.popular && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-foreground text-background px-6 py-1.5 rounded-full text-sm font-bold shadow-md whitespace-nowrap">
                                Most Popular
                            </div>
                        )}

                        <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                        <p className="text-foreground/60 mb-8">{plan.description}</p>

                        <div className="mb-8 overflow-hidden">
                            <span className="text-foreground/80 font-medium text-lg">{currencySymbols[currency]}</span>
                            <motion.span
                                key={currency}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-5xl font-extrabold text-foreground tracking-tight ml-1 inline-block"
                            >
                                {formatPrice(plan.priceNGN)}
                            </motion.span>
                        </div>

                        <ul className="space-y-4 mb-10 flex-1">
                            {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3 text-foreground/80">
                                    <FiCheck className="text-foreground mt-1 flex-shrink-0" size={18} />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <button
                            className={cn(
                                "w-full py-4 rounded-xl font-bold transition-all duration-300 mt-auto border-2 border-foreground",
                                plan.popular
                                    ? "bg-foreground hover:opacity-90 text-background"
                                    : "bg-transparent text-foreground hover:bg-foreground hover:text-background"
                            )}
                        >
                            Get Started
                        </button>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}
