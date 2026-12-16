"use client";

import { motion } from "framer-motion";
import {
    Calendar,
    Camera,
    Video,
    ArrowRight,
} from "lucide-react";

const featuredEvents = [
    {
        category: "Masterclass",
        title: "Découverte des Grands Vins",
        image:
            "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?q=80&w=1600&auto=format&fit=crop",
    },
    {
        category: "Évènement",
        title: "Soirée Dégustation Premium",
        image:
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop",
    },
    {
        category: "Formation",
        title: "Excellence du Service",
        image:
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop",
    },
];

export default function Events() {
    return (
        <section
            id="actualites"
            className="relative py-28 bg-[#F5F1EA] overflow-hidden"
        >
            {/* effets */}
            <div className="absolute inset-0">
                <div className="absolute top-10 left-0 w-[450px] h-[450px] bg-[#D4AF37]/10 rounded-full blur-3xl" />

                <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-yellow-200/20 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">

                {/* titre */}
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .7 }}
                    className="text-center"
                >
          <span className="uppercase tracking-[0.4em] text-[#B8860B] font-semibold">
            Actualités & Média
          </span>

                    <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111]">
                        La vie de WSA Cameroun
                    </h2>

                    <p className="max-w-3xl mx-auto mt-8 text-gray-600 text-lg leading-relaxed">
                        Découvrez nos événements, formations, masterclass,
                        partenariats et moments marquants à travers une sélection
                        d'images, de vidéos et de reportages.
                    </p>
                </motion.div>

                {/* événement vedette */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-20"
                >
                    <div className="relative overflow-hidden rounded-[40px] h-[650px]">
                        <img
                            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2000&auto=format&fit=crop"
                            alt="Event featured"
                            className="w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                        <div className="absolute bottom-0 p-10 md:p-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37] text-black font-semibold">
                <Calendar size={18} />
                Événement à la Une
              </span>

                            <h3 className="mt-6 text-4xl md:text-5xl font-bold text-white max-w-3xl">
                                Une expérience immersive autour du vin, du service et du networking
                            </h3>

                            <p className="max-w-2xl mt-6 text-white/80">
                                Cet espace mettra en avant vos événements majeurs,
                                vidéos récapitulatives, galeries photos et reportages.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* statistiques médias */}
                <div className="grid md:grid-cols-3 gap-8 mt-20">

                    <div className="bg-white rounded-[30px] p-8 shadow-xl">
                        <Camera className="text-[#B8860B]" size={40} />

                        <h3 className="text-3xl font-bold text-[#111111] mt-6">
                            Photos
                        </h3>

                        <p className="text-gray-600 mt-4">
                            Albums premium de nos événements et formations.
                        </p>
                    </div>

                    <div className="bg-white rounded-[30px] p-8 shadow-xl">
                        <Video className="text-[#B8860B]" size={40} />

                        <h3 className="text-3xl font-bold text-[#111111] mt-6">
                            Vidéos
                        </h3>

                        <p className="text-gray-600 mt-4">
                            Retours d'expériences, interviews et résumés vidéo.
                        </p>
                    </div>

                    <div className="bg-white rounded-[30px] p-8 shadow-xl">
                        <Calendar className="text-[#B8860B]" size={40} />

                        <h3 className="text-3xl font-bold text-[#111111] mt-6">
                            Actualités
                        </h3>

                        <p className="text-gray-600 mt-4">
                            Dernières activités et annonces importantes.
                        </p>
                    </div>

                </div>

                {/* cartes événements */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">

                    {featuredEvents.map((event, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10 }}
                            transition={{
                                duration: .6,
                                delay: index * .1,
                            }}
                            className="bg-white overflow-hidden rounded-[32px] shadow-xl"
                        >
                            <img
                                src={event.image}
                                alt={event.title}
                                className="h-72 w-full object-cover"
                            />

                            <div className="p-8">
                <span className="text-[#B8860B] text-sm uppercase tracking-[0.2em] font-semibold">
                  {event.category}
                </span>

                                <h3 className="mt-3 text-2xl font-bold text-[#111111]">
                                    {event.title}
                                </h3>

                                <button className="mt-6 flex items-center gap-2 text-[#B8860B] font-semibold">
                                    Découvrir
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))}

                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="mt-24"
                >
                    <div className="rounded-[40px] bg-[#111111] text-center p-14">
                        <h3 className="text-3xl md:text-4xl font-bold text-white">
                            Chaque événement raconte une histoire
                        </h3>

                        <p className="max-w-2xl mx-auto mt-6 text-gray-400">
                            Retrouvez régulièrement de nouvelles photos,
                            vidéos et moments marquants de la communauté WSA.
                        </p>

                        <button className="mt-8 px-8 py-4 rounded-full bg-[#D4AF37] text-black font-semibold hover:scale-105 transition">
                            Explorer toutes les actualités
                        </button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}