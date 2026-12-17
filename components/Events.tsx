"use client";

import { motion } from "framer-motion";
import {
    Camera,
    ArrowRight,
    Images,
    Wine,
} from "lucide-react";

const featuredEvents = [
    {
        category: "Rencontre professionnelle",
        title: "Des rencontres au cœur de WSA",
        description:
            "Des échanges professionnels qui contribuent à construire l'univers de Wines & Spirits Academia.",
        image: "/images/actualites/rencontre-professionnelle.webp",
    },
    {
        category: "Présentation pédagogique",
        title: "La transmission du savoir",
        description:
            "Des moments de présentation et de partage autour de la culture des vins et spiritueux.",
        image: "/images/actualites/presentation-formation.webp",
    },
    {
        category: "Préparation",
        title: "Le travail en amont",
        description:
            "La préparation et la réflexion font partie intégrante de toute démarche de formation.",
        image: "/images/actualites/preparation-atelier.webp",
    },
    {
        category: "Dégustation",
        title: "À la découverte des vins",
        description:
            "Des expériences de dégustation et de découverte au cœur de l'univers WSA.",
        image: "/images/actualites/degustation-professionnelle.webp",
    },
    {
        category: "Communauté",
        title: "Les rencontres WSA",
        description:
            "Des moments de convivialité et de partage avec les acteurs de notre environnement professionnel.",
        image: "/images/actualites/equipe-et-participants.webp",
    },
    {
        category: "Vie institutionnelle",
        title: "WSA en action",
        description:
            "Retour en images sur les rencontres et les initiatives qui accompagnent le développement de l'académie.",
        image: "/images/actualites/rencontre-wsa.jpg",
    },
];

export default function Events() {
    return (
        <section
            id="actualites"
            className="relative overflow-hidden bg-[#080808] py-20 md:py-24"
        >
            {/* Décoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-20 left-0 h-[450px] w-[450px] rounded-full bg-[#D4AF37]/10 blur-[140px]" />
                <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#D4AF37]/5 blur-[130px]" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-12">

                {/* En-tête */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mx-auto max-w-4xl text-center"
                >
                    <div className="flex items-center justify-center gap-4">
                        <span className="h-px w-12 bg-[#D4AF37]" />

                        <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
                            Actualités & Médias
                        </span>

                        <span className="h-px w-12 bg-[#D4AF37]" />
                    </div>

                    <h2 className="mt-7 font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-wide text-white">
                        L'histoire de{" "}
                        <span className="text-[#D4AF37] italic">
                            WSA ACADEMIA
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm md:text-base leading-relaxed text-gray-400">
                        Derrière notre ambition, il y a des rencontres,
                        des échanges, des expériences et des femmes et
                        des hommes qui participent à la construction
                        progressive de WSA ACADEMIA.
                    </p>
                </motion.div>

                {/* Photo principale */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9 }}
                    className="mt-14 md:mt-16"
                >
                    <div className="group relative h-[380px] md:h-[550px] overflow-hidden rounded-[28px] border border-[#D4AF37]/20">

                        <img
                            src="/images/actualites/equipe-et-participants.webp"
                            alt="Rencontre professionnelle autour de WSA ACADEMIA"
                            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

                        <div className="absolute bottom-0 left-0 max-w-4xl p-7 md:p-12">

                            <div className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-black">
                                <Camera size={17} />
                                Notre histoire en images
                            </div>

                            <h3 className="mt-5 text-2xl md:text-4xl font-bold leading-tight text-white">
                                Construire aujourd'hui
                                l'académie de demain.
                            </h3>

                            <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-white/80">
                                Des rencontres authentiques, des échanges
                                professionnels et une ambition commune :
                                faire grandir la culture des vins et spiritueux.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Galerie photographique */}
                <div className="mt-20 md:mt-24">

                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-10"
                    >
                        <div className="flex items-center gap-3 text-[#D4AF37]">
                            <Images size={22} />

                            <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.3em]">
                                Galerie photographique
                            </span>
                        </div>

                        <h3 className="mt-4 font-serif text-2xl md:text-4xl font-medium text-white">
                            Les moments qui nous construisent.
                        </h3>

                        <p className="mt-4 max-w-2xl text-sm md:text-base leading-relaxed text-gray-400">
                            Découvrez quelques moments authentiques
                            de la vie de WSA ACADEMIA à travers
                            nos propres photographies.
                        </p>
                    </motion.div>

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {featuredEvents.map((event, index) => (
                            <motion.article
                                key={event.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{
                                    once: true,
                                    amount: 0.15,
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.08,
                                }}
                                className="group overflow-hidden rounded-[24px] border border-white/10 bg-[#151515] transition-all duration-500 hover:border-[#D4AF37]/50"
                            >
                                {/* Image */}
                                <div className="relative h-[280px] overflow-hidden">

                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                                    <div className="absolute bottom-5 left-5">
                                        <span className="rounded-full border border-[#D4AF37]/50 bg-black/70 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] backdrop-blur-md">
                                            {event.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Contenu */}
                                <div className="p-7">

                                    <h4 className="text-xl font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#D4AF37]">
                                        {event.title}
                                    </h4>

                                    <p className="mt-3 text-sm leading-relaxed text-gray-400">
                                        {event.description}
                                    </p>

                                    <div className="mt-6 flex items-center gap-3 text-sm font-semibold text-[#D4AF37]">
                                        <span>WSA ACADEMIA</span>

                                        <ArrowRight
                                            size={17}
                                            className="transition-transform duration-300 group-hover:translate-x-2"
                                        />
                                    </div>

                                </div>
                            </motion.article>
                        ))}

                    </div>
                </div>

                {/* Signature finale */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mt-20 overflow-hidden rounded-[28px] border border-[#D4AF37]/30 bg-gradient-to-br from-[#1C1A13] to-[#0D0D0D] px-7 py-12 text-center md:px-16 md:py-14"
                >
                    <Wine
                        size={36}
                        className="mx-auto text-[#D4AF37]"
                    />

                    <h3 className="mx-auto mt-6 max-w-3xl font-serif text-2xl md:text-4xl font-medium text-white">
                        Une histoire qui commence.
                        <span className="block mt-2 text-[#D4AF37] italic">
                            Une ambition qui grandit.
                        </span>
                    </h3>

                    <p className="mx-auto mt-5 max-w-2xl text-sm md:text-base leading-relaxed text-gray-400">
                        WSA ACADEMIA avance progressivement,
                        portée par une vision, un engagement
                        et la volonté de valoriser les métiers
                        des vins et spiritueux.
                    </p>

                    <a
                        href="#contact"
                        className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-8 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:scale-105 hover:bg-[#E5C45C]"
                    >
                        Entrer en contact
                        <ArrowRight size={18} />
                    </a>

                </motion.div>

            </div>
        </section>
    );
}