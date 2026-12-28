"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Crown, Sparkles, Gift } from "lucide-react";

export default function ClubWSA() {
    const reduceMotion = useReducedMotion();

    const benefits = [
        "Invitations exclusives",
        "Réductions spéciales membres",
        "Rencontres privées",
        "Accès prioritaire aux masterclass",
    ];

    return (
        <section
            id="club-wsa"
            className="relative overflow-hidden bg-gradient-to-br from-[#3B0F19] via-[#4A1421] to-[#120608] py-12 sm:py-16 md:py-24 lg:py-28"
        >
            {/* Effets lumineux */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-20 top-10 h-48 w-48 rounded-full bg-[#D4AF37]/10 blur-3xl sm:h-72 sm:w-72" />
                <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-3xl sm:h-[400px] sm:w-[400px]" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-10 lg:px-12">

                {/* TITRE */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center"
                >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D4AF37] sm:text-xs sm:tracking-[0.4em]">
                        Communauté WSA
                    </span>

                    <h2 className="mt-3 text-2xl font-bold leading-tight text-white sm:mt-4 sm:text-3xl md:text-5xl lg:text-6xl">
                        Club WSA <span className="text-[#D4AF37]">Prestige</span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:mt-6 sm:text-base md:text-lg">
                        Rejoignez une communauté d'amateurs, de passionnés et de professionnels
                        partageant la même vision de l'excellence, de la découverte et du
                        raffinement.
                    </p>
                </motion.div>

                {/* PARTIE PRINCIPALE */}
                <div className="mt-10 grid items-center gap-8 sm:mt-12 md:gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-14">

                    {/* CARTE MEMBRE EN OR */}
                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#D4AF37] via-[#F0D37B] to-[#B8860B] p-5 shadow-[0_0_50px_rgba(212,175,55,0.18)] sm:rounded-3xl sm:p-8 md:p-10">

                            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/15 blur-3xl sm:h-64 sm:w-64" />

                            <div className="relative">

                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-black/70 sm:text-xs sm:tracking-[0.3em]">
                                            Membership
                                        </p>

                                        <h3 className="mt-2 text-2xl font-bold text-black sm:mt-3 sm:text-4xl">
                                            Club WSA
                                        </h3>
                                    </div>

                                    <Crown
                                        className="h-7 w-7 text-black sm:h-10 sm:w-10"
                                    />
                                </div>

                                <div className="mt-10 sm:mt-16 md:mt-20">
                                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-black/70 sm:text-sm">
                                        Accès privilégié
                                    </p>

                                    <p className="mt-1 text-xl font-semibold text-black sm:mt-2 sm:text-2xl">
                                        Prestige Member
                                    </p>
                                </div>

                                <div className="mt-6 flex items-center gap-2 border-t border-black/20 pt-4 sm:mt-10 sm:gap-3 sm:pt-5">
                                    <Sparkles className="h-4 w-4 shrink-0 text-black sm:h-5 sm:w-5" />

                                    <span className="text-[10px] font-medium text-black sm:text-sm">
                                        Expériences • Réseautage • Dégustations
                                    </span>
                                </div>

                            </div>
                        </div>
                    </motion.div>

                    {/* DESCRIPTION ET AVANTAGES */}
                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:pl-2"
                    >
                        <h3 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                            Bien plus qu'un club
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-white/70 sm:mt-5 sm:text-base md:text-lg">
                            Le Club WSA est un espace privilégié pensé pour celles et ceux qui
                            souhaitent approfondir leur passion, vivre des expériences
                            exclusives et développer leur réseau dans un environnement
                            inspirant et raffiné.
                        </p>

                        {/* AVANTAGES */}
                        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">

                            {benefits.map((benefit, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3 text-sm text-white sm:text-base"
                                >
                                    <Gift className="h-4 w-4 shrink-0 text-[#D4AF37] sm:h-5 sm:w-5" />

                                    <span>{benefit}</span>
                                </div>
                            ))}

                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}