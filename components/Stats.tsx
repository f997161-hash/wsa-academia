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
        description:
            "Des compétences développées dans l'univers des vins et spiritueux.",
    },
    {
        icon: FaHandshake,
        value: "~5",
        label: "Personnes accompagnées",
        description:
            "Un accompagnement orienté vers le développement professionnel.",
    },
    {
        icon: FaBuilding,
        value: "2",
        label: "Entreprises accompagnées",
        description:
            "Des collaborations au service du développement des équipes.",
    },
];

export default function Stats() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="stats"
            aria-labelledby="stats-title"
            className="relative overflow-hidden bg-[#080808] px-4 py-11 sm:px-8 sm:py-16 md:py-20"
        >
            <div className="mx-auto max-w-6xl">

                {/* EN-TÊTE */}

                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 15 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-9 max-w-3xl text-center sm:mb-14"
                >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D4AF37] sm:text-xs sm:tracking-[0.35em]">
                        Notre impact
                    </p>

                    <h2
                        id="stats-title"
                        className="mt-3 font-title text-2xl font-semibold text-white sm:mt-5 sm:text-4xl md:text-5xl"
                    >
                        WSA{" "}
                        <span className="text-[#D4AF37]">
                            EN CHIFFRES
                        </span>
                    </h2>

                    <div className="mx-auto mt-4 h-px w-12 bg-[#D4AF37]/70 sm:mt-6 sm:w-16" />

                    <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-gray-400 sm:mt-6 sm:text-base">
                        Des premiers résultats qui témoignent de notre
                        engagement dans la formation et le développement
                        des compétences professionnelles.
                    </p>
                </motion.div>


                {/* INDICATEURS */}

                <div className="grid grid-cols-3 divide-x divide-[#D4AF37]/20">

                    {statistics.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.article
                                key={item.label}
                                initial={
                                    shouldReduceMotion
                                        ? false
                                        : { opacity: 0, y: 15 }
                                }
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: shouldReduceMotion
                                        ? 0
                                        : index * 0.12,
                                }}
                                className="flex min-w-0 flex-col items-center px-2 py-3 text-center sm:px-5 sm:py-5"
                            >
                                <Icon
                                    className="mb-3 text-lg text-[#D4AF37] sm:mb-5 sm:text-2xl"
                                    aria-hidden="true"
                                />

                                <p className="font-title text-3xl font-semibold text-[#D4AF37] sm:text-5xl md:text-6xl">
                                    {item.value}
                                </p>

                                <h3 className="mt-2 text-[10px] font-semibold leading-tight text-white sm:mt-4 sm:text-base md:text-lg">
                                    {item.label}
                                </h3>

                                <p className="mt-2 hidden max-w-xs text-sm leading-relaxed text-gray-400 sm:block sm:mt-3">
                                    {item.description}
                                </p>
                            </motion.article>
                        );
                    })}

                </div>


                {/* NOTE */}

                <p className="mt-6 text-center text-[9px] italic text-gray-500 sm:mt-10 sm:text-xs">
                    Chiffres indicatifs reflétant les premières réalisations de WSA Academia.
                </p>

            </div>
        </section>
    );
}