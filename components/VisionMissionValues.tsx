"use client";

import { motion } from "framer-motion";
import { Eye, Target, Gem, Sparkles } from "lucide-react";

const values = [
    "Excellence",
    "Passion",
    "Transmission",
    "Élégance",
    "Innovation",
];

export default function VisionMissionValues() {
    return (
        <section
            id="vision"
            className="relative overflow-hidden bg-[#F8F5F0] py-24 lg:py-32"
        >
            {/* Décors de fond */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-10 left-10 w-72 h-72 bg-amber-300/20 rounded-full blur-3xl" />

                <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-amber-200/30 rounded-full" />

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-amber-200/20 rounded-full" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
          <span className="inline-block text-[#B8860B] font-semibold tracking-[0.4em] uppercase mb-4">
            Notre ADN
          </span>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111]">
                        Vision • Mission • Valeurs
                    </h2>

                    <div className="w-24 h-1 bg-[#B8860B] mx-auto mt-6 rounded-full" />

                    <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-600 leading-relaxed">
                        WSA Cameroun ne se limite pas à transmettre des connaissances.
                        Nous inspirons une culture de l’excellence, du raffinement et du
                        professionnalisme afin de façonner une nouvelle génération
                        d’ambassadeurs du vin, des spiritueux et des métiers du service.
                    </p>
                </motion.div>

                {/* Cartes */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Vision */}
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -12 }}
                        className="group bg-white rounded-3xl p-8 shadow-xl border border-amber-100 hover:border-[#B8860B]/30 transition-all duration-500"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B8860B] to-yellow-500 flex items-center justify-center mb-8">
                            <Eye size={30} className="text-white" />
                        </div>

                        <h3 className="text-3xl font-bold text-[#111111] mb-6">
                            Vision
                        </h3>

                        <p className="text-gray-600 leading-relaxed">
                            Faire de WSA Cameroun la référence africaine de la formation aux
                            métiers du vin, des spiritueux, du service et de l’hospitalité,
                            tout en développant une véritable culture de l’excellence à
                            l’échelle internationale.
                        </p>
                    </motion.div>

                    {/* Mission */}
                    <motion.div
                        initial={{ opacity: 0, y: 80 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -12 }}
                        className="group bg-[#111111] rounded-3xl p-8 shadow-2xl overflow-hidden relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#B8860B]/10 to-transparent" />

                        <div className="relative">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B8860B] to-yellow-500 flex items-center justify-center mb-8">
                                <Target size={30} className="text-white" />
                            </div>

                            <h3 className="text-3xl font-bold text-white mb-6">
                                Mission
                            </h3>

                            <p className="text-gray-300 leading-relaxed">
                                Former, accompagner et professionnaliser les acteurs de
                                l’hôtellerie, de la restauration et du secteur événementiel en
                                leur offrant une expertise reconnue, des expériences pratiques
                                et des standards alignés sur les meilleures références
                                internationales.
                            </p>
                        </div>
                    </motion.div>

                    {/* Valeurs */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -12 }}
                        className="group bg-white rounded-3xl p-8 shadow-xl border border-amber-100 hover:border-[#B8860B]/30 transition-all duration-500"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B8860B] to-yellow-500 flex items-center justify-center mb-8">
                            <Gem size={30} className="text-white" />
                        </div>

                        <h3 className="text-3xl font-bold text-[#111111] mb-6">
                            Valeurs
                        </h3>

                        <div className="space-y-4">
                            {values.map((value) => (
                                <div
                                    key={value}
                                    className="flex items-center gap-3"
                                >
                                    <Sparkles
                                        size={18}
                                        className="text-[#B8860B]"
                                    />

                                    <span className="text-gray-700">
                    {value}
                  </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Citation */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="mt-24"
                >
                    <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-10 border border-amber-100 text-center max-w-5xl mx-auto">
                        <p className="text-2xl md:text-3xl text-[#111111] italic font-light leading-relaxed">
                            « Nous formons les talents qui élèvent les standards de
                            l’hospitalité, du vin et du service en Afrique. »
                        </p>

                        <div className="mt-6 w-16 h-1 bg-[#B8860B] mx-auto rounded-full" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}