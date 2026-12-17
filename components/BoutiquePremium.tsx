"use client";

import { motion } from "framer-motion";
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

export default function BoutiquePremium() {
    return (
        <section
            id="boutique"
            className="relative overflow-hidden bg-[#0B0B0B] py-20 md:py-28"
        >

            {/* DECORATION DISCRETE */}

            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -top-40 right-0 h-[400px] w-[400px] rounded-full bg-[#D4AF37]/[0.06] blur-[120px]" />
                <div className="absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-[#D4AF37]/[0.04] blur-[110px]" />
            </div>

            <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

                {/* EN-TETE */}

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14 text-center md:mb-20"
                >
                    <div className="mb-6 flex items-center justify-center gap-3">
                        <span className="h-px w-10 bg-[#D4AF37]" />

                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF37] md:text-sm">
                            L'univers WSA
                        </span>

                        <span className="h-px w-10 bg-[#D4AF37]" />
                    </div>

                    <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                        Boutique{" "}
                        <span className="text-[#D4AF37]">
                            Premium
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base md:text-lg">
                        Découvrez l'univers de Wines & Spirits Academia :
                        des rencontres, des expériences et un savoir-faire
                        dédiés à l'excellence des vins et spiritueux.
                    </p>
                </motion.div>


                {/* GRANDE PHOTOGRAPHIE */}

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 md:rounded-[30px]"
                >
                    <div className="relative h-[380px] sm:h-[480px] lg:h-[580px]">

                        <img
                            src="/images/boutique/equipe-wsa.webp"
                            alt="Équipe et communauté WSA ACADEMIA"
                            className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                        <div className="absolute inset-0 flex items-end">
                            <div className="max-w-3xl p-6 sm:p-10 md:p-14">

                                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-black/50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] backdrop-blur-md">
                                    <Award size={15} />
                                    L'esprit WSA
                                </span>

                                <h3 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-6xl">
                                    L'excellence se construit
                                    <span className="block text-[#D4AF37]">
                                        ensemble.
                                    </span>
                                </h3>

                                <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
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

                <div className="mt-14 grid gap-5 sm:grid-cols-3 md:mt-20">

                    {[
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
                    ].map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.12,
                                }}
                                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#141414] p-5 transition-colors duration-300 hover:border-[#D4AF37]/40 sm:p-6"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/10">
                                    <Icon
                                        size={23}
                                        className="text-[#D4AF37]"
                                    />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-relaxed text-gray-400">
                                        {item.text}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}

                </div>


                {/* GALERIE */}

                <div className="mt-20 md:mt-28">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="mb-9"
                    >
                        <div className="flex items-center gap-3 text-[#D4AF37]">
                            <Camera size={21} />

                            <span className="text-xs font-semibold uppercase tracking-[0.3em] sm:text-sm">
                                Galerie WSA
                            </span>
                        </div>

                        <h3 className="mt-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                            Au cœur de nos expériences.
                        </h3>

                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">
                            Quelques instants qui illustrent notre
                            engagement, nos rencontres et notre
                            univers professionnel.
                        </p>
                    </motion.div>


                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {experiences.map((item, index) => (

                            <motion.article
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{
                                    once: true,
                                    amount: 0.1,
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: (index % 3) * 0.1,
                                }}
                                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#141414] transition-all duration-500 hover:-translate-y-1 hover:border-[#D4AF37]/50"
                            >

                                {/* PHOTOGRAPHIE */}

                                <div className="relative h-[260px] overflow-hidden sm:h-[280px]">

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                                    <span className="absolute bottom-4 left-4 rounded-full border border-[#D4AF37]/50 bg-black/60 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37] backdrop-blur-md sm:text-xs">
                                        {item.category}
                                    </span>

                                </div>


                                {/* TEXTE */}

                                <div className="p-5 sm:p-6">

                                    <h4 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#D4AF37]">
                                        {item.title}
                                    </h4>

                                    <p className="mt-3 text-sm leading-relaxed text-gray-400">
                                        {item.description}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">

                                        <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                                            WSA ACADEMIA
                                        </span>

                                        <ArrowRight
                                            size={18}
                                            className="text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-2"
                                        />

                                    </div>

                                </div>

                            </motion.article>

                        ))}

                    </div>

                </div>


                {/* SIGNATURE FINALE */}

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-20 border-t border-[#D4AF37]/20 pt-12 text-center md:mt-28 md:pt-16"
                >

                    <Wine
                        size={34}
                        className="mx-auto text-[#D4AF37]"
                    />

                    <h3 className="mt-6 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                        Wines & Spirits Academia
                    </h3>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
                        Cultiver la passion, transmettre l'expertise
                        et accompagner l'excellence des métiers
                        des vins et spiritueux.
                    </p>

                    <a
                        href="#contact"
                        className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:scale-105 hover:bg-[#E8C75A]"
                    >
                        Contacter WSA
                        <ArrowRight size={18} />
                    </a>

                </motion.div>

            </div>
        </section>
    );
}