"use client";

import { motion, useReducedMotion } from "framer-motion";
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
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="actualites"
            className="relative overflow-hidden bg-[#080808] py-12 sm:py-16 md:py-20 lg:py-24"
        >
            {/* DÉCORATION */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-[100px] sm:h-[450px] sm:w-[450px] sm:blur-[140px]" />

                <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#D4AF37]/5 blur-[100px] sm:h-[400px] sm:w-[400px] sm:blur-[130px]" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-10 lg:px-12">

                {/* EN-TÊTE */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto max-w-4xl text-center"
                >
                    <div className="flex items-center justify-center gap-3 sm:gap-4">
                        <span className="h-px w-7 bg-[#D4AF37] sm:w-12" />

                        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D4AF37] sm:text-xs sm:tracking-[0.35em]">
                            Actualités & Médias
                        </span>

                        <span className="h-px w-7 bg-[#D4AF37] sm:w-12" />
                    </div>

                    <h2 className="mt-4 font-serif text-2xl font-medium tracking-wide text-white sm:mt-5 sm:text-3xl md:text-4xl lg:text-5xl">
                        L'histoire de{" "}
                        <span className="text-[#D4AF37] italic">
                            WSA ACADEMIA
                        </span>
                    </h2>

                    <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-gray-400 sm:mt-4 sm:text-sm md:text-base">
                        Derrière notre ambition, il y a des rencontres,
                        des échanges, des expériences et des femmes et
                        des hommes qui participent à la construction
                        progressive de WSA ACADEMIA.
                    </p>
                </motion.div>

                {/* PHOTO PRINCIPALE */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mt-8 sm:mt-10 md:mt-14"
                >
                    <div className="group relative h-[260px] overflow-hidden rounded-xl border border-[#D4AF37]/20 sm:h-[350px] sm:rounded-2xl md:h-[480px] lg:h-[550px]">

                        <img
                            src="/images/actualites/equipe-et-participants.webp"
                            alt="Rencontre professionnelle autour de WSA ACADEMIA"
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

                        <div className="absolute bottom-0 left-0 max-w-4xl p-4 sm:p-7 md:p-12">

                            <div className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-3 py-1.5 text-[10px] font-semibold text-black sm:px-4 sm:py-2 sm:text-sm">
                                <Camera size={14} />
                                Notre histoire en images
                            </div>

                            <h3 className="mt-3 text-xl font-bold leading-tight text-white sm:mt-5 sm:text-2xl md:text-4xl">
                                Construire aujourd'hui
                                l'académie de demain.
                            </h3>

                            <p className="mt-2 max-w-xl text-xs leading-relaxed text-white/80 sm:mt-4 sm:text-sm md:text-base">
                                Des rencontres authentiques, des échanges
                                professionnels et une ambition commune :
                                faire grandir la culture des vins et spiritueux.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* GALERIE PHOTOGRAPHIQUE */}
                <div className="mt-12 sm:mt-16 md:mt-20">

                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-6 sm:mb-8"
                    >
                        <div className="flex items-center gap-2 text-[#D4AF37] sm:gap-3">
                            <Images size={19} className="sm:h-[22px] sm:w-[22px]" />

                            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] sm:text-xs sm:tracking-[0.3em]">
                                Galerie photographique
                            </span>
                        </div>

                        <h3 className="mt-3 font-serif text-xl font-medium text-white sm:mt-4 sm:text-2xl md:text-4xl">
                            Les moments qui nous construisent.
                        </h3>

                        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-gray-400 sm:mt-3 sm:text-sm md:text-base">
                            Découvrez quelques moments authentiques
                            de la vie de WSA ACADEMIA à travers
                            nos propres photographies.
                        </p>
                    </motion.div>

                    {/* GRILLE DES PHOTOS */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">

                        {featuredEvents.map((event, index) => (
                            <motion.article
                                key={event.title}
                                initial={
                                    reduceMotion
                                        ? false
                                        : { opacity: 0, y: 20 }
                                }
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{
                                    once: true,
                                    amount: 0.1,
                                }}
                                transition={{
                                    duration: 0.5,
                                    delay: reduceMotion ? 0 : index * 0.06,
                                }}
                                className="group overflow-hidden rounded-xl border border-white/10 bg-[#151515] transition-all duration-300 hover:border-[#D4AF37]/50 sm:rounded-2xl"
                            >
                                {/* IMAGE */}
                                <div className="relative h-[125px] overflow-hidden sm:h-[190px] md:h-[220px] lg:h-[240px]">

                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                                    <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4">
                                        <span className="inline-block rounded-full border border-[#D4AF37]/50 bg-black/75 px-2 py-1 text-[8px] font-semibold uppercase tracking-wider text-[#D4AF37] backdrop-blur-md sm:px-3 sm:py-1.5 sm:text-[10px]">
                                            {event.category}
                                        </span>
                                    </div>
                                </div>

                                {/* CONTENU */}
                                <div className="p-3 sm:p-5 md:p-6">

                                    <h4 className="text-xs font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#D4AF37] sm:text-base md:text-lg">
                                        {event.title}
                                    </h4>

                                    <p className="mt-2 text-[10px] leading-relaxed text-gray-400 sm:mt-3 sm:text-xs md:text-sm">
                                        {event.description}
                                    </p>

                                    <div className="mt-3 flex items-center gap-2 text-[9px] font-semibold text-[#D4AF37] sm:mt-5 sm:gap-3 sm:text-xs">
                                        <span>WSA ACADEMIA</span>

                                        <ArrowRight
                                            size={13}
                                            className="transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4"
                                        />
                                    </div>

                                </div>
                            </motion.article>
                        ))}

                    </div>
                </div>

                {/* SIGNATURE FINALE */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-10 rounded-xl border border-[#D4AF37]/25 bg-gradient-to-br from-[#1C1A13] to-[#0D0D0D] px-5 py-8 text-center sm:mt-14 sm:rounded-2xl sm:px-10 sm:py-10 md:mt-20 md:px-16 md:py-14"
                >
                    <Wine
                        size={28}
                        className="mx-auto text-[#D4AF37] sm:h-9 sm:w-9"
                    />

                    <h3 className="mx-auto mt-4 max-w-3xl font-serif text-xl font-medium text-white sm:mt-5 sm:text-2xl md:text-4xl">
                        Une histoire qui commence.
                        <span className="mt-1 block text-[#D4AF37] italic sm:mt-2">
                            Une ambition qui grandit.
                        </span>
                    </h3>

                    <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-gray-400 sm:mt-4 sm:text-sm md:text-base">
                        WSA ACADEMIA avance progressivement,
                        portée par une vision, un engagement
                        et la volonté de valoriser les métiers
                        des vins et spiritueux.
                    </p>

                    <a
                        href="#contact"
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-black transition-all duration-300 hover:scale-105 hover:bg-[#E5C45C] sm:mt-7 sm:gap-3 sm:px-8 sm:py-3.5 sm:text-sm"
                    >
                        Entrer en contact
                        <ArrowRight size={15} />
                    </a>

                </motion.div>

            </div>
        </section>
    );
}