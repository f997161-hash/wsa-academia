"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function Masterclass() {
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="masterclass"
            className="relative overflow-hidden bg-black py-12 sm:py-16 md:py-24"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10 lg:px-12">

                {/* EN-TÊTE */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-8 text-center sm:mb-10 md:mb-14"
                >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D4AF37] sm:text-xs md:text-sm md:tracking-[0.3em]">
                        Expérience WSA
                    </span>

                    <h2 className="mx-auto mt-3 max-w-3xl text-2xl font-bold leading-tight text-white sm:mt-4 sm:text-3xl md:text-5xl lg:text-6xl">
                        Masterclass
                        <span className="text-[#D4AF37]"> & </span>
                        Ateliers Pratiques
                    </h2>

                    <div className="mx-auto mt-4 h-[2px] w-12 bg-[#D4AF37] sm:mt-5 sm:w-16" />
                </motion.div>

                {/* MOMENTS D'EXCEPTION */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative mx-auto max-w-6xl"
                >
                    <div className="relative flex min-h-[230px] items-center justify-center overflow-hidden rounded-xl border border-[#D4AF37]/40 sm:min-h-[300px] sm:rounded-2xl md:min-h-[420px] lg:min-h-[500px]">

                        {/* IMAGE DE DÉGUSTATION */}
                        <Image
                            src="/images/actualites/degustation-professionnelle.webp"
                            alt="Séance de dégustation professionnelle WSA Academia"
                            fill
                            priority={false}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
                            className="object-cover object-center"
                        />

                        {/* VOILE SOMBRE POUR LA LISIBILITÉ */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/35" />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                        {/* CADRE DORÉ */}
                        <div className="pointer-events-none absolute inset-3 z-10 rounded-lg border border-[#D4AF37]/30 sm:inset-5 sm:rounded-xl" />

                        {/* LUMIÈRE DORÉE */}
                        <div className="pointer-events-none absolute -left-20 -top-20 z-10 h-48 w-48 rounded-full bg-[#D4AF37]/10 blur-3xl sm:h-72 sm:w-72" />

                        <div className="pointer-events-none absolute -bottom-24 -right-20 z-10 h-56 w-56 rounded-full bg-[#D4AF37]/10 blur-3xl sm:h-80 sm:w-80" />

                        {/* CONTENU */}
                        <div className="relative z-20 px-4 py-10 text-center sm:px-8">

                            <div className="mx-auto mb-4 h-[2px] w-10 bg-[#D4AF37] sm:mb-6 sm:w-16" />

                            <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.3em] text-[#D4AF37] sm:text-xs sm:tracking-[0.4em]">
                                L'art de transmettre
                            </p>

                            <h3 className="text-3xl font-bold leading-tight tracking-wide text-white sm:text-4xl md:text-6xl lg:text-7xl">
                                Moments
                                <span className="mt-1 block text-[#D4AF37] sm:mt-2">
                                    d'Exception
                                </span>
                            </h3>

                            <div className="mx-auto mt-4 h-[2px] w-10 bg-[#D4AF37] sm:mt-6 sm:w-16" />

                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}