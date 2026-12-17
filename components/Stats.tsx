"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
    FaGraduationCap,
    FaHandshake,
    FaBuilding,
} from "react-icons/fa";

const statistics = [
    {
        icon: FaGraduationCap,
        value: "~5",
        label: "Professionnels formés",
        description: "Des compétences développées dans l'univers des vins et spiritueux.",
    },
    {
        icon: FaHandshake,
        value: "~5",
        label: "Personnes accompagnées",
        description: "Un accompagnement orienté vers le développement professionnel.",
    },
    {
        icon: FaBuilding,
        value: "2",
        label: "Entreprises accompagnées",
        description: "Des collaborations au service du développement des équipes.",
    },
];

export default function Stats() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="stats"
            aria-labelledby="stats-title"
            className="relative overflow-hidden bg-[#080808] px-5 py-16 sm:px-8 md:py-24"
        >
            <div className="mx-auto max-w-6xl">

                {/* EN-TÊTE */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-14 max-w-3xl text-center md:mb-20"
                >
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#D4AF37] sm:text-sm">
                        Notre impact
                    </p>

                    <h2
                        id="stats-title"
                        className="mt-5 font-title text-3xl font-semibold text-white sm:text-4xl md:text-5xl"
                    >
                        WSA <span className="text-[#D4AF37]">EN CHIFFRES</span>
                    </h2>

                    <div className="mx-auto mt-6 h-px w-16 bg-[#D4AF37]/70" />

                    <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">
                        Des premiers résultats qui témoignent de notre engagement
                        dans la formation, l'accompagnement et le développement
                        des compétences professionnelles.
                    </p>
                </motion.div>

                {/* INDICATEURS */}
                <div className="grid grid-cols-1 divide-y divide-[#D4AF37]/25 md:grid-cols-3 md:divide-x md:divide-y-0">

                    {statistics.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.article
                                key={item.label}
                                initial={
                                    shouldReduceMotion
                                        ? false
                                        : { opacity: 0, y: 25 }
                                }
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.6,
                                    delay: shouldReduceMotion ? 0 : index * 0.12,
                                }}
                                className="flex flex-col items-center px-5 py-9 text-center md:px-7 md:py-5"
                            >
                                <Icon
                                    className="mb-5 text-2xl text-[#D4AF37]"
                                    aria-hidden="true"
                                />

                                <p className="font-title text-5xl font-semibold text-[#D4AF37] sm:text-6xl">
                                    {item.value}
                                </p>

                                <h3 className="mt-4 text-base font-semibold text-white sm:text-lg">
                                    {item.label}
                                </h3>

                                <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-400">
                                    {item.description}
                                </p>
                            </motion.article>
                        );
                    })}

                </div>

                {/* NOTE */}
                <p className="mt-12 text-center text-xs italic text-gray-500">
                    Chiffres indicatifs reflétant les premières réalisations de WSA Academia.
                </p>

            </div>
        </section>
    );
}