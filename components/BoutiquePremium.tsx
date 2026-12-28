"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    Wine,
    Award,
    Sparkles,
    Camera,
} from "lucide-react";

const experiences = [
    {
        category: "Rencontres professionnelles",
        title: "L'excellence du partage",
        description:
            "Des rencontres qui réunissent passionnés et professionnels autour de la culture des vins et spiritueux.",
        image: "/images/boutique/rencontre-professionnelle.webp",
    },
    {
        category: "Transmission du savoir",
        title: "Apprendre et découvrir",
        description:
            "La transmission des connaissances et le développement des compétences au cœur de notre démarche.",
        image: "/images/boutique/atelier-et-prise-de-notes.webp",
    },
    {
        category: "Art du service",
        title: "L'expérience de la dégustation",
        description:
            "Découvrir les subtilités des produits et maîtriser les codes du service professionnel.",
        image: "/images/boutique/service-et-degustation.webp",
    },
    {
        category: "Communauté WSA",
        title: "Une passion commune",
        description:
            "Des personnalités et des professionnels réunis par une même passion et une ambition commune.",
        image: "/images/boutique/equipe-wsa.webp",
    },
    {
        category: "Expertise",
        title: "Le savoir-faire en action",
        description:
            "Des échanges et des expériences qui valorisent les métiers des vins et spiritueux.",
        image: "/images/boutique/partage-dexpertise.webp",
    },
    {
        category: "Univers WSA",
        title: "Une vision internationale",
        description:
            "Une académie tournée vers l'excellence, la découverte et les standards professionnels.",
        image: "/images/boutique/presentation-wsa.webp",
    },
];

const pillars = [
    {
        icon: Wine,
        title: "Culture",
        text: "Découvrir l'univers des vins et spiritueux.",
    },
    {
        icon: Award,
        title: "Excellence",
        text: "Valoriser les compétences et le savoir-faire.",
    },
    {
        icon: Sparkles,
        title: "Expérience",
        text: "Apprendre à travers des expériences authentiques.",
    },
];

export default function BoutiquePremium() {
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="boutique"
            className="relative overflow-hidden bg-[#0B0B0B] py-12 sm:py-16 md:py-28"
        >
            {/* DECORATION DISCRETE */}

            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -top-40 right-0 h-[300px] w-[300px] rounded-full bg-[#D4AF37]/[0.06] blur-[100px] sm:h-[400px] sm:w-[400px]" />

                <div className="absolute bottom-0 left-0 h-[250px] w-[250px] rounded-full bg-[#D4AF37]/[0.04] blur-[90px] sm:h-[350px] sm:w-[350px]" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">

                {/* EN-TETE */}

                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 text-center sm:mb-12 md:mb-20"
                >
                    <div className="mb-4 flex items-center justify-center gap-3 sm:mb-6">
                        <span className="h-px w-7 bg-[#D4AF37] sm:w-10" />

                        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D4AF37] sm:text-xs md:text-sm">
                            L'univers WSA
                        </span>

                        <span className="h-px w-7 bg-[#D4AF37] sm:w-10" />
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                        Boutique{" "}
                        <span className="text-[#D4AF37]">
                            Premium
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-xs leading-6 text-gray-400 sm:mt-6 sm:text-base sm:leading-7 md:text-lg">
                        Découvrez l'univers de Wines & Spirits Academia :
                        des rencontres, des expériences et un savoir-faire
                        dédiés à l'excellence des vins et spiritueux.
                    </p>
                </motion.div>


                {/* GRANDE PHOTOGRAPHIE */}

                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="group relative overflow-hidden rounded-xl border border-[#D4AF37]/20 sm:rounded-2xl md:rounded-[30px]"
                >
                    <div className="relative h-[250px] sm:h-[380px] md:h-[480px] lg:h-[580px]">

                        <img
                            src="/images/boutique/equipe-wsa.webp"
                            alt="Équipe et communauté WSA ACADEMIA"
                            className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />

                        <div className="absolute inset-0 flex items-end">
                            <div className="max-w-3xl p-4 sm:p-8 md:p-14">

                                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-black/60 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#D4AF37] backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs">
                                    <Award size={13} />
                                    L'esprit WSA
                                </span>

                                <h3 className="mt-3 text-2xl font-bold leading-tight text-white sm:mt-5 sm:text-4xl md:text-6xl">
                                    L'excellence se construit
                                    <span className="block text-[#D4AF37]">
                                        ensemble.
                                    </span>
                                </h3>

                                <p className="mt-2 max-w-xl text-[11px] leading-relaxed text-white/80 sm:mt-5 sm:text-base md:text-lg">
                                    Des expériences authentiques, des
                                    rencontres enrichissantes et une
                                    passion commune pour les métiers
                                    des vins et spiritueux.
                                </p>

                            </div>
                        </div>
                    </div>
                </motion.div>


                {/* TROIS PILIERS */}

                <div className="mt-8 grid grid-cols-3 gap-2 sm:mt-12 sm:gap-4 md:mt-20">

                    {pillars.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.title}
                                initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                                className="rounded-xl border border-white/10 bg-[#141414] p-3 transition-colors duration-300 hover:border-[#D4AF37]/40 sm:flex sm:items-start sm:gap-4 sm:rounded-2xl sm:p-5 md:p-6"
                            >
                                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4AF37]/10 sm:mb-0 sm:h-11 sm:w-11 sm:shrink-0 sm:rounded-xl">
                                    <Icon
                                        size={17}
                                        className="text-[#D4AF37] sm:h-6 sm:w-6"
                                    />
                                </div>

                                <div>
                                    <h3 className="text-[11px] font-bold text-white sm:text-base md:text-lg">
                                        {item.title}
                                    </h3>

                                    <p className="mt-1 text-[10px] leading-relaxed text-gray-400 sm:mt-2 sm:text-xs md:text-sm">
                                        {item.text}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}

                </div>


                {/* GALERIE */}

                <div className="mt-12 sm:mt-16 md:mt-28">

                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-5 sm:mb-8"
                    >
                        <div className="flex items-center gap-2 text-[#D4AF37] sm:gap-3">
                            <Camera size={18} />

                            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] sm:text-sm">
                                Galerie WSA
                            </span>
                        </div>

                        <h3 className="mt-3 text-2xl font-bold text-white sm:mt-4 sm:text-4xl md:text-5xl">
                            Au cœur de nos expériences.
                        </h3>

                        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-gray-400 sm:mt-4 sm:text-base">
                            Quelques instants qui illustrent notre
                            engagement, nos rencontres et notre
                            univers professionnel.
                        </p>
                    </motion.div>


                    {/* PHOTOGRAPHIES */}

                    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-5">

                        {experiences.map((item, index) => (

                            <motion.article
                                key={item.title}
                                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{
                                    once: true,
                                    amount: 0.1,
                                }}
                                transition={{
                                    duration: 0.5,
                                    delay: (index % 3) * 0.08,
                                }}
                                className="group overflow-hidden rounded-xl border border-white/10 bg-[#141414] transition-all duration-500 hover:-translate-y-1 hover:border-[#D4AF37]/50 sm:rounded-2xl"
                            >

                                {/* PHOTOGRAPHIE */}

                                <div className="relative h-[115px] overflow-hidden sm:h-[190px] md:h-[220px] lg:h-[240px]">

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                                    <span className="absolute bottom-2 left-2 max-w-[90%] rounded-full border border-[#D4AF37]/50 bg-black/70 px-2 py-1 text-[7px] font-semibold uppercase tracking-wide text-[#D4AF37] backdrop-blur-md sm:bottom-4 sm:left-4 sm:px-3 sm:py-2 sm:text-[10px] md:text-xs">
                                        {item.category}
                                    </span>

                                </div>


                                {/* TEXTE */}

                                <div className="p-2.5 sm:p-4 md:p-6">

                                    <h4 className="text-xs font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#D4AF37] sm:text-lg md:text-xl">
                                        {item.title}
                                    </h4>

                                    <p className="mt-1.5 text-[10px] leading-relaxed text-gray-400 sm:mt-3 sm:text-xs md:text-sm">
                                        {item.description}
                                    </p>

                                    <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 sm:mt-4 sm:pt-3">

                                        <span className="text-[8px] font-semibold uppercase tracking-wider text-[#D4AF37] sm:text-[10px] md:text-xs">
                                            WSA ACADEMIA
                                        </span>

                                        <ArrowRight
                                            size={14}
                                            className="text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-2 sm:h-[18px] sm:w-[18px]"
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
                    transition={{ duration: 0.6 }}
                    className="mt-12 border-t border-[#D4AF37]/20 pt-8 text-center sm:mt-16 sm:pt-12 md:mt-28 md:pt-16"
                >

                    <Wine
                        size={27}
                        className="mx-auto text-[#D4AF37] sm:h-[34px] sm:w-[34px]"
                    />

                    <h3 className="mt-4 text-xl font-bold text-white sm:mt-6 sm:text-3xl md:text-4xl">
                        Wines & Spirits Academia
                    </h3>

                    <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-gray-400 sm:mt-4 sm:text-base">
                        Cultiver la passion, transmettre l'expertise
                        et accompagner l'excellence des métiers
                        des vins et spiritueux.
                    </p>

                    <a
                        href="#contact"
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-black transition-all duration-300 hover:scale-105 hover:bg-[#E8C75A] sm:mt-8 sm:gap-3 sm:px-7 sm:py-3.5 sm:text-sm"
                    >
                        Contacter WSA
                        <ArrowRight size={16} />
                    </a>

                </motion.div>

            </div>
        </section>
    );
}