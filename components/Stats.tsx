"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    FaGraduationCap,
    FaHandshake,
    FaGlobeAfrica,
    FaWineGlassAlt,
} from "react-icons/fa";

const pillars = [
    {
        icon: FaGraduationCap,
        title: "Une académie naissante",
        description:
            "Une nouvelle structure qui construit progressivement son identité, ses programmes et son positionnement dans l'univers des vins et spiritueux.",
    },
    {
        icon: FaWineGlassAlt,
        title: "La transmission du savoir",
        description:
            "Partager les connaissances, développer les compétences et promouvoir une meilleure compréhension des vins et spiritueux.",
    },
    {
        icon: FaHandshake,
        title: "Une expertise professionnelle",
        description:
            "Placer les exigences du métier, la qualité de l'apprentissage et les standards professionnels au cœur de notre démarche.",
    },
    {
        icon: FaGlobeAfrica,
        title: "Une ambition sous-régionale",
        description:
            "Développer progressivement une académie de référence et contribuer à la valorisation des métiers du secteur en Afrique centrale.",
    },
];

export default function Stats() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="stats"
            aria-labelledby="stats-title"
            className="relative isolate overflow-hidden bg-[#080808] px-5 py-24 sm:px-8 md:py-32"
        >
            {/* DÉCORATIONS */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[130px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#D4AF37]/5 blur-[130px]"
            />

            <div className="relative mx-auto max-w-7xl">

                {/* EN-TÊTE */}

                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 30 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mx-auto mb-20 max-w-4xl text-center"
                >
                    <div className="mb-7 flex items-center justify-center gap-4">
                        <span className="h-px w-12 bg-[#D4AF37]" />

                        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#D4AF37] sm:text-sm">
                            Notre impact
                        </p>

                        <span className="h-px w-12 bg-[#D4AF37]" />
                    </div>

                    <h2
                        id="stats-title"
                        className="font-title text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl"
                    >
                        Une vision ambitieuse,
                        <span className="mt-3 block text-[#D4AF37]">
                            une croissance progressive.
                        </span>
                    </h2>

                    <div className="mx-auto mt-9 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

                    <p className="mx-auto mt-9 max-w-3xl text-base leading-relaxed text-gray-400 sm:text-lg md:text-xl">
                        WSA ACADEMIA est une jeune structure en plein
                        développement. Notre histoire commence avec une
                        ambition claire : transmettre les savoirs,
                        valoriser les métiers des vins et spiritueux
                        et construire progressivement une académie
                        tournée vers l'excellence.
                    </p>
                </motion.div>

                {/* AXES DE DÉVELOPPEMENT */}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {pillars.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.article
                                key={item.title}
                                initial={
                                    shouldReduceMotion
                                        ? false
                                        : {
                                            opacity: 0,
                                            y: 35,
                                        }
                                }
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.2,
                                }}
                                transition={{
                                    duration: 0.7,
                                    delay: shouldReduceMotion
                                        ? 0
                                        : index * 0.12,
                                }}
                                whileHover={
                                    shouldReduceMotion
                                        ? undefined
                                        : { y: -8 }
                                }
                                className="group relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#191919] to-[#0D0D0D] px-7 py-12 text-center transition-all duration-500 hover:border-[#D4AF37]/60 hover:shadow-[0_15px_50px_rgba(212,175,55,0.08)]"
                            >

                                {/* LUMIÈRE */}

                                <div
                                    aria-hidden="true"
                                    className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#D4AF37]/5 blur-3xl transition-all duration-500 group-hover:bg-[#D4AF37]/15"
                                />

                                {/* ICÔNE */}

                                <div className="relative z-10 mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 transition-all duration-500 group-hover:bg-[#D4AF37]">

                                    <Icon className="text-3xl text-[#D4AF37] transition-colors duration-500 group-hover:text-black" />

                                </div>

                                {/* TITRE */}

                                <h3 className="relative z-10 mb-5 text-xl font-semibold leading-snug text-white">
                                    {item.title}
                                </h3>

                                {/* SÉPARATEUR */}

                                <div className="relative z-10 mb-5 h-[2px] w-12 bg-[#D4AF37] transition-all duration-500 group-hover:w-20" />

                                {/* DESCRIPTION */}

                                <p className="relative z-10 text-sm leading-relaxed text-gray-400">
                                    {item.description}
                                </p>

                            </motion.article>
                        );
                    })}

                </div>

                {/* SIGNATURE */}

                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 20 }
                    }
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mx-auto mt-20 max-w-3xl text-center"
                >
                    <div className="mx-auto mb-8 h-px w-20 bg-[#D4AF37]/50" />

                    <p className="font-title text-xl italic leading-relaxed text-[#D4AF37] sm:text-2xl">
                        Chaque grande institution commence
                        par une vision, un engagement
                        et la volonté de construire.
                    </p>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.35em] text-gray-500">
                        WSA — Wines & Spirits Academia
                    </p>
                </motion.div>

            </div>
        </section>
    );
}