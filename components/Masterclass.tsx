"use client";

import { motion } from "framer-motion";
import {
    Wine,
    GlassWater,
    Trophy,
    ChevronRight,
    PlayCircle,
} from "lucide-react";

const workshops = [
    {
        icon: Wine,
        title: "Masterclass Vin",
        description:
            "Découverte des grands terroirs, techniques de dégustation et accords mets-vins.",
        image:
            "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1600&auto=format&fit=crop",
    },
    {
        icon: GlassWater,
        title: "Spiritueux & Cocktails",
        description:
            "Immersion dans l'univers des spiritueux, mixologie et créations signatures.",
        image:
            "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1600&auto=format&fit=crop",
    },
    {
        icon: Trophy,
        title: "Service d'Excellence",
        description:
            "Protocoles haut de gamme, service de luxe et expérience client premium.",
        image:
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop",
    },
];

export default function Masterclass() {
    return (
        <section
            id="masterclass"
            className="relative bg-[#F9F6F1] py-28 overflow-hidden"
        >
            {/* décor */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 right-10 h-72 w-72 rounded-full bg-[#B8860B]/10 blur-3xl" />

                <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-yellow-300/20 blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center"
                >
          <span className="tracking-[0.35em] uppercase text-[#B8860B] font-semibold">
            Expérience WSA
          </span>

                    <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111]">
                        Masterclass & Ateliers Pratiques
                    </h2>

                    <p className="max-w-3xl mx-auto mt-8 text-gray-600 leading-relaxed text-lg">
                        Vivez des expériences immersives conçues pour les passionnés,
                        professionnels et entreprises souhaitant approfondir leurs
                        connaissances dans l'univers du vin, des spiritueux et du service.
                    </p>
                </motion.div>

                {/* Bloc principal */}
                <div className="grid lg:grid-cols-2 gap-12 mt-20 items-center">
                    {/* Grande vidéo */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative rounded-[32px] overflow-hidden shadow-2xl"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1569919659476-f0852f6834b7?q=80&w=1600&auto=format&fit=crop"
                            alt="Masterclass WSA"
                            className="h-[500px] w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-black/40" />

                        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-8">
                            <PlayCircle
                                size={80}
                                className="text-white mb-6"
                            />

                            <h3 className="text-3xl md:text-4xl font-bold text-white">
                                Moments d'Exception
                            </h3>

                            <p className="text-white/80 mt-4 max-w-md">
                                Cet espace accueillera vos futures vidéos, événements,
                                démonstrations et résumés de masterclass.
                            </p>
                        </div>
                    </motion.div>

                    {/* Texte */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="bg-white rounded-[32px] p-10 shadow-xl">
                            <h3 className="text-3xl font-bold text-[#111111]">
                                Une approche basée sur l'expérience
                            </h3>

                            <p className="mt-6 text-gray-600 leading-relaxed">
                                Chaque masterclass est conçue pour combiner connaissances,
                                pratique et immersion. Les participants développent des
                                compétences immédiatement applicables grâce à des ateliers
                                interactifs et des situations réelles.
                            </p>

                            <div className="mt-8 space-y-4">
                                <div className="flex items-center gap-3">
                                    <ChevronRight className="text-[#B8860B]" />
                                    <span className="text-gray-700">
                    Dégustations guidées
                  </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <ChevronRight className="text-[#B8860B]" />
                                    <span className="text-gray-700">
                    Analyses sensorielles
                  </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <ChevronRight className="text-[#B8860B]" />
                                    <span className="text-gray-700">
                    Accords mets-vins
                  </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <ChevronRight className="text-[#B8860B]" />
                                    <span className="text-gray-700">
                    Exercices pratiques
                  </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Cartes */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">
                    {workshops.map((workshop, index) => {
                        const Icon = workshop.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.1,
                                }}
                                whileHover={{ y: -10 }}
                                className="overflow-hidden rounded-[32px] bg-white shadow-xl"
                            >
                                <img
                                    src={workshop.image}
                                    alt={workshop.title}
                                    className="h-64 w-full object-cover"
                                />

                                <div className="p-8">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#B8860B] to-yellow-500 flex items-center justify-center mb-5">
                                        <Icon className="text-white" />
                                    </div>

                                    <h3 className="text-2xl font-bold text-[#111111]">
                                        {workshop.title}
                                    </h3>

                                    <p className="mt-4 text-gray-600 leading-relaxed">
                                        {workshop.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="mt-24 text-center"
                >
                    <div className="bg-[#111111] rounded-[32px] p-14">
                        <h3 className="text-3xl md:text-4xl font-bold text-white">
                            Préparez-vous aux prochaines expériences WSA
                        </h3>

                        <p className="max-w-2xl mx-auto mt-6 text-gray-400">
                            De nouvelles masterclass, dégustations et ateliers exclusifs
                            seront régulièrement proposés à notre communauté.
                        </p>

                        <button className="mt-8 px-8 py-4 rounded-full bg-[#B8860B] text-black font-semibold hover:bg-yellow-500 transition-all duration-300">
                            Être informé des prochaines sessions
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}