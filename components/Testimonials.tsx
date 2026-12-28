"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
    {
        name: "Jean M.",
        text: "Une formation d'une qualité exceptionnelle. L'approche est professionnelle et inspirante.",
    },
    {
        name: "Sarah B.",
        text: "Une expérience unique qui allie élégance, expertise et excellence.",
    },
    {
        name: "Patrick T.",
        text: "WSA représente le futur des métiers du vin et des spiritueux en Afrique Centrale.",
    },
];

export default function Testimonials() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            aria-labelledby="testimonials-title"
            className="bg-black px-5 py-12 sm:px-8 sm:py-16 lg:py-20"
        >
            <div className="max-w-7xl mx-auto">

                {/* EN-TÊTE */}

                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-9 sm:mb-12"
                >
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
                        Paroles & expériences
                    </p>

                    <h2
                        id="testimonials-title"
                        className="font-title text-2xl sm:text-4xl md:text-5xl text-[#D4AF37]"
                    >
                        Témoignages
                    </h2>

                    <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto mt-3 leading-relaxed">
                        Ils nous font confiance pour leur montée en compétence
                        dans l'univers du vin, des spiritueux et du service professionnel.
                    </p>
                </motion.div>


                {/* TÉMOIGNAGES */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">

                    {testimonials.map((item, index) => (
                        <motion.article
                            key={item.name}
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : { opacity: 0, y: 20 }
                            }
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: shouldReduceMotion
                                    ? 0
                                    : index * 0.12,
                            }}
                            whileHover={
                                shouldReduceMotion
                                    ? undefined
                                    : { y: -5 }
                            }
                            className="relative bg-[#111111] border border-[#D4AF37]/20 rounded-xl sm:rounded-2xl p-5 sm:p-7 transition-colors duration-300 hover:border-[#D4AF37]/60"
                        >

                            <div className="flex items-center justify-between mb-4">

                                <FaQuoteLeft
                                    className="text-xl sm:text-2xl text-[#D4AF37]/70"
                                    aria-hidden="true"
                                />

                                <div
                                    className="flex gap-1 text-[#D4AF37] text-[10px]"
                                    aria-label="Témoignage"
                                >
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <FaStar key={star} aria-hidden="true" />
                                    ))}
                                </div>

                            </div>

                            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                                {item.text}
                            </p>

                            <div className="mt-5 pt-4 border-t border-[#D4AF37]/15">

                                <h3 className="text-[#D4AF37] text-sm font-semibold">
                                    {item.name}
                                </h3>

                            </div>

                        </motion.article>
                    ))}

                </div>

            </div>
        </section>
    );
}