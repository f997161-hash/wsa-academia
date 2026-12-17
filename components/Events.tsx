"use client";

import { motion } from "framer-motion";

import {
    Calendar,
    Camera,
    Video,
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
            className="relative overflow-hidden bg-[#080808] py-28"
        >

            {/* DECORATION */}

            <div className="absolute inset-0 pointer-events-none">

                <div className="absolute -top-20 left-0 h-[450px] w-[450px] rounded-full bg-[#D4AF37]/10 blur-[140px]" />

                <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#D4AF37]/5 blur-[130px]" />

            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-12">

                {/* HEADER */}

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mx-auto max-w-4xl text-center"
                >

                    <div className="flex items-center justify-center gap-4">

                        <span className="h-px w-12 bg-[#D4AF37]" />

                        <span className="text-sm font-semibold uppercase tracking-[0.4em] text-[#D4AF37]">
                            Actualités & Média
                        </span>

                        <span className="h-px w-12 bg-[#D4AF37]" />

                    </div>

                    <h2 className="mt-8 text-4xl font-bold text-white md:text-6xl lg:text-7xl">

                        L'histoire de

                        <span className="block mt-3 text-[#D4AF37]">
                            WSA ACADEMIA
                        </span>

                    </h2>

                    <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-gray-400 md:text-xl">

                        Derrière notre ambition, il y a des rencontres,
                        des échanges, des expériences et des femmes et
                        des hommes qui participent à la construction
                        progressive de WSA ACADEMIA.

                    </p>

                </motion.div>


                {/* PHOTO PRINCIPALE */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9 }}
                    className="mt-20"
                >

                    <div className="group relative h-[450px] overflow-hidden rounded-[35px] border border-[#D4AF37]/20 md:h-[650px]">

                        <img
                            src="/images/actualites/equipe-et-participants.webp"
                            alt="Rencontre professionnelle autour de WSA ACADEMIA"
                            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

                        <div className="absolute bottom-0 left-0 max-w-4xl p-8 md:p-16">

                            <div className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-3 font-semibold text-black">

                                <Camera size={18} />

                                Notre histoire en images

                            </div>

                            <h3 className="mt-7 text-3xl font-bold leading-tight text-white md:text-5xl">

                                Construire aujourd'hui
                                l'académie de demain.

                            </h3>

                            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">

                                Des rencontres authentiques,
                                des échanges professionnels et
                                une ambition commune : faire
                                grandir la culture des vins
                                et spiritueux.

                            </p>

                        </div>

                    </div>

                </motion.div>


                {/* UNIVERS MEDIA */}

                <div className="mt-24 grid gap-7 md:grid-cols-3">

                    {[
                        {
                            icon: Camera,
                            title: "Photographies",
                            description:
                                "Revivez les rencontres et les moments marquants de WSA.",
                        },
                        {
                            icon: Video,
                            title: "Vidéos",
                            description:
                                "Un espace destiné à accueillir nos futurs reportages et contenus vidéo.",
                        },
                        {
                            icon: Calendar,
                            title: "Événements",
                            description:
                                "Suivez progressivement les activités et initiatives de notre académie.",
                        },
                    ].map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.12,
                                }}
                                className="rounded-3xl border border-[#D4AF37]/20 bg-[#151515] p-9 transition-all duration-500 hover:border-[#D4AF37]/60 hover:-translate-y-2"
                            >

                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4AF37]/15">

                                    <Icon
                                        size={32}
                                        className="text-[#D4AF37]"
                                    />

                                </div>

                                <h3 className="mt-7 text-2xl font-bold text-white">

                                    {item.title}

                                </h3>

                                <p className="mt-4 leading-relaxed text-gray-400">

                                    {item.description}

                                </p>

                            </motion.div>

                        );

                    })}

                </div>


                {/* GALERIE PHOTOGRAPHIQUE */}

                <div className="mt-28">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-14"
                    >

                        <div className="flex items-center gap-3 text-[#D4AF37]">

                            <Images size={23} />

                            <span className="text-sm font-semibold uppercase tracking-[0.35em]">
                                Galerie photographique
                            </span>

                        </div>

                        <h3 className="mt-5 text-3xl font-bold text-white md:text-5xl">

                            Les moments qui nous construisent.

                        </h3>

                        <p className="mt-5 max-w-2xl leading-relaxed text-gray-400">

                            Découvrez quelques moments authentiques
                            de la vie de WSA ACADEMIA à travers
                            nos propres photographies.

                        </p>

                    </motion.div>


                    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                        {featuredEvents.map((event, index) => (

                            <motion.article
                                key={event.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{
                                    once: true,
                                    amount: 0.15,
                                }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.08,
                                }}
                                whileHover={{ y: -10 }}
                                className="group overflow-hidden rounded-[30px] border border-white/10 bg-[#151515] transition-all duration-500 hover:border-[#D4AF37]/50"
                            >

                                {/* IMAGE */}

                                <div className="relative h-[330px] overflow-hidden">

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


                                {/* CONTENU */}

                                <div className="p-8">

                                    <h4 className="text-2xl font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#D4AF37]">

                                        {event.title}

                                    </h4>

                                    <p className="mt-4 leading-relaxed text-gray-400">

                                        {event.description}

                                    </p>

                                    <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-[#D4AF37]">

                                        <span>WSA ACADEMIA</span>

                                        <ArrowRight
                                            size={18}
                                            className="transition-transform duration-300 group-hover:translate-x-2"
                                        />

                                    </div>

                                </div>

                            </motion.article>

                        ))}

                    </div>

                </div>


                {/* SIGNATURE */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mt-28 overflow-hidden rounded-[35px] border border-[#D4AF37]/30 bg-gradient-to-br from-[#1C1A13] to-[#0D0D0D] px-8 py-16 text-center md:px-16"
                >

                    <Wine
                        size={42}
                        className="mx-auto text-[#D4AF37]"
                    />

                    <h3 className="mx-auto mt-8 max-w-3xl text-3xl font-bold text-white md:text-5xl">

                        Une histoire qui commence.
                        <span className="block mt-3 text-[#D4AF37]">
                            Une ambition qui grandit.
                        </span>

                    </h3>

                    <p className="mx-auto mt-7 max-w-2xl leading-relaxed text-gray-400">

                        WSA ACADEMIA avance progressivement,
                        portée par une vision, un engagement
                        et la volonté de valoriser les métiers
                        des vins et spiritueux.

                    </p>

                    <a
                        href="#contact"
                        className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-9 py-4 font-bold text-black transition-all duration-300 hover:scale-105 hover:bg-[#E5C45C]"
                    >

                        Entrer en contact

                        <ArrowRight size={19} />

                    </a>

                </motion.div>

            </div>

        </section>
    );
}