"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    UserCheck,
    ShieldCheck,
    ArrowRight,
} from "lucide-react";

const advantages = [
    "Des professionnels sélectionnés avec rigueur.",
    "Des compétences adaptées aux métiers de l'hospitalité.",
    "Des interventions pour événements et missions professionnelles.",
    "Un accompagnement adapté aux besoins de chaque établissement.",
];

export default function Staffing() {
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="staffing"
            className="relative overflow-hidden bg-black py-12 sm:py-16 md:py-28"
        >
            <div className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-[#D4AF37]/[0.05] blur-[100px]" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-8 md:px-10 lg:px-12">

                {/* EN-TÊTE */}

                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 max-w-3xl sm:mb-12 md:mb-16"
                >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37] sm:text-xs md:text-sm">
                        Solutions professionnelles
                    </span>

                    <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:mt-4 sm:text-4xl md:text-5xl">
                        Mise à disposition
                        <span className="block text-[#D4AF37]">
                            du personnel
                        </span>
                    </h2>

                    <p className="mt-3 text-xs leading-relaxed text-gray-400 sm:mt-5 sm:text-base md:text-lg">
                        WSA Cameroun accompagne les hôtels, restaurants,
                        entreprises et organisateurs d'événements en mettant
                        à disposition des professionnels qualifiés dans
                        les métiers de l'hospitalité et du service.
                    </p>
                </motion.div>


                {/* CONTENU PRINCIPAL */}

                <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-2 lg:gap-16">

                    {/* IMAGE */}

                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        <div className="group relative h-[230px] overflow-hidden rounded-xl border border-white/10 sm:h-[350px] sm:rounded-2xl lg:h-[490px]">

                            <img
                                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop"
                                alt="Service professionnel en restauration"
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />

                            <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 lg:bottom-9 lg:left-9">

                                <div className="flex items-center gap-2 text-[10px] font-semibold text-[#D4AF37] sm:text-sm">
                                    <UserCheck size={16} />
                                    Excellence professionnelle
                                </div>

                                <h3 className="mt-2 max-w-lg text-xl font-bold leading-tight text-white sm:mt-3 sm:text-3xl">
                                    Des talents au service de vos exigences.
                                </h3>

                            </div>
                        </div>
                    </motion.div>


                    {/* INFORMATIONS */}

                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >

                        <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl md:text-3xl">
                            Le bon profil pour chaque besoin.
                        </h3>

                        <p className="mt-3 text-xs leading-relaxed text-gray-400 sm:mt-5 sm:text-base md:text-lg">
                            Nous mettons notre expertise au service des
                            établissements et des organisateurs qui recherchent
                            des collaborateurs compétents, sérieux et
                            parfaitement adaptés à leurs activités.
                        </p>


                        {/* POINTS FORTS */}

                        <div className="mt-5 space-y-3 sm:mt-8 sm:space-y-5">

                            {advantages.map((item, index) => (

                                <motion.div
                                    key={index}
                                    initial={reduceMotion ? false : { opacity: 0, x: 10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.08,
                                    }}
                                    className="flex items-start gap-2.5 sm:gap-4"
                                >
                                    <ShieldCheck
                                        size={18}
                                        className="mt-0.5 shrink-0 text-[#D4AF37] sm:h-[21px] sm:w-[21px]"
                                    />

                                    <p className="text-[11px] leading-relaxed text-gray-300 sm:text-sm md:text-base">
                                        {item}
                                    </p>
                                </motion.div>

                            ))}

                        </div>


                        {/* CONTACT */}

                        <a
                            href="https://wa.me/237677596991"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-xs font-semibold text-black transition-all duration-300 hover:bg-[#E7C65A] sm:mt-10 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
                        >
                            Demander un profil
                            <ArrowRight size={17} />
                        </a>

                    </motion.div>

                </div>

            </div>
        </section>
    );
}