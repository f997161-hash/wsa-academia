"use client";

import { motion } from "framer-motion";
import {
    UserCheck,
    ShieldCheck,
    ArrowRight,
} from "lucide-react";

export default function Staffing() {
    return (
        <section
            id="staffing"
            className="relative bg-black py-20 md:py-28 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-12">

                {/* EN-TÊTE */}

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl mb-12 md:mb-16"
                >
                    <span className="text-[#D4AF37] text-xs md:text-sm font-semibold uppercase tracking-[0.25em]">
                        Solutions professionnelles
                    </span>

                    <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
                        Mise à disposition
                        <span className="block text-[#D4AF37]">
                            du personnel
                        </span>
                    </h2>

                    <p className="mt-5 text-gray-400 text-base md:text-lg leading-relaxed">
                        WSA Cameroun accompagne les hôtels, restaurants,
                        entreprises et organisateurs d'événements en mettant
                        à disposition des professionnels qualifiés dans
                        les métiers de l'hospitalité et du service.
                    </p>
                </motion.div>


                {/* CONTENU PRINCIPAL */}

                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

                    {/* IMAGE */}

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative h-[300px] sm:h-[400px] lg:h-[490px] overflow-hidden rounded-2xl border border-white/10">

                            <img
                                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop"
                                alt="Service professionnel en restauration"
                                className="w-full h-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                            <div className="absolute bottom-6 left-6 md:bottom-9 md:left-9">

                                <div className="flex items-center gap-2 text-[#D4AF37] text-sm font-semibold">
                                    <UserCheck size={19} />
                                    Excellence professionnelle
                                </div>

                                <h3 className="mt-3 text-2xl md:text-3xl font-bold text-white">
                                    Des talents au service de vos exigences.
                                </h3>

                            </div>
                        </div>
                    </motion.div>


                    {/* INFORMATIONS */}

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >

                        <h3 className="text-2xl md:text-3xl font-bold text-white">
                            Le bon profil pour chaque besoin.
                        </h3>

                        <p className="mt-5 text-gray-400 leading-relaxed text-base md:text-lg">
                            Nous mettons notre expertise au service des
                            établissements et des organisateurs qui recherchent
                            des collaborateurs compétents, sérieux et
                            parfaitement adaptés à leurs activités.
                        </p>


                        {/* POINTS FORTS */}

                        <div className="mt-8 space-y-6">

                            {[
                                "Des professionnels sélectionnés avec rigueur.",
                                "Des compétences adaptées aux métiers de l'hospitalité.",
                                "Des interventions pour événements et missions professionnelles.",
                                "Un accompagnement adapté aux besoins de chaque établissement."
                            ].map((item, index) => (

                                <div
                                    key={index}
                                    className="flex items-start gap-4"
                                >
                                    <ShieldCheck
                                        size={21}
                                        className="text-[#D4AF37] shrink-0 mt-1"
                                    />

                                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                                        {item}
                                    </p>
                                </div>

                            ))}

                        </div>


                        {/* CONTACT */}

                        <a
                            href="https://wa.me/237677596991"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-3 mt-10 px-7 py-4 bg-[#D4AF37] text-black font-semibold rounded-lg hover:bg-[#E7C65A] transition-all duration-300"
                        >
                            Demander un profil
                            <ArrowRight size={19} />
                        </a>

                    </motion.div>

                </div>

            </div>
        </section>
    );
}