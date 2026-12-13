"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const programs = [
    {
        title: "Sommelier Professionnel",
        image: "/images/program-sommelier.jpg",
        description:
            "Maîtrisez la dégustation, les accords mets-vins et les standards internationaux du service.",
        details: [
            "Dégustation professionnelle",
            "Accords mets-vins",
            "Service du vin",
            "Œnologie fondamentale",
            "Standards internationaux",
        ],
    },
    {
        title: "Caviste Conseil",
        image: "/images/program-caviste.jpg",
        description:
            "Développez une expertise pointue dans la gestion, le conseil et la valorisation des vins.",
        details: [
            "Gestion de cave",
            "Conseil clientèle",
            "Techniques de vente",
            "Merchandising",
            "Valorisation des vins",
        ],
    },
    {
        title: "Barman Mixologue",
        image: "/images/program-mixologie.jpg",
        description:
            "Découvrez les techniques modernes de mixologie et l'univers des spiritueux premium.",
        details: [
            "Cocktails classiques",
            "Cocktails premium",
            "Spiritueux",
            "Mixologie moderne",
            "Service bar professionnel",
        ],
    },
];

export default function Programs() {
    const [selectedProgram, setSelectedProgram] = useState<any>(null);

    return (
        <>
            <section
                id="programs"
                className="bg-[#050505] py-24 px-8"
            >
                <div className="max-w-7xl mx-auto">

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <p className="text-[#D4AF37] uppercase tracking-[0.3em] text-sm">
                            Formations Professionnelles
                        </p>

                        <h2 className="font-title text-5xl lg:text-6xl text-white mt-4">
                            L'Excellence des Métiers du Vin
                        </h2>

                        <p className="text-gray-400 max-w-3xl mx-auto mt-6">
                            Des parcours de formation conçus selon les standards
                            internationaux afin de former la nouvelle génération
                            d'experts du vin, des spiritueux et du service premium.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

                        {programs.map((program, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.15,
                                }}
                                whileHover={{ y: -12 }}
                                className="
                                    group
                                    overflow-hidden
                                    rounded-3xl
                                    bg-[#111111]
                                    border
                                    border-[#D4AF37]/20
                                    hover:border-[#D4AF37]
                                    transition-all
                                    duration-500
                                    hover:shadow-[0_0_40px_rgba(212,175,55,0.20)]
                                "
                            >

                                <div className="relative h-64 overflow-hidden">

                                    <Image
                                        src={program.image}
                                        alt={program.title}
                                        fill
                                        className="
                                            object-cover
                                            transition-all
                                            duration-700
                                            group-hover:scale-110
                                        "
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                                </div>

                                <div className="p-8">

                                    <h3 className="font-title text-2xl text-white">
                                        {program.title}
                                    </h3>

                                    <p className="text-gray-300 mt-5 leading-8">
                                        {program.description}
                                    </p>

                                    <button
                                        onClick={() => setSelectedProgram(program)}
                                        className="
                                            mt-8
                                            text-[#D4AF37]
                                            font-semibold
                                            flex
                                            items-center
                                            gap-2
                                            transition-all
                                            duration-300
                                            group-hover:gap-4
                                        "
                                    >
                                        Découvrir
                                        <span>→</span>
                                    </button>

                                </div>

                            </motion.div>
                        ))}

                    </div>

                </div>
            </section>

            <AnimatePresence>

                {selectedProgram && (

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="
                            fixed
                            inset-0
                            z-[9999]
                            bg-black/80
                            backdrop-blur-sm
                            flex
                            items-center
                            justify-center
                            px-5
                        "
                    >

                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="
                                bg-[#111111]
                                border
                                border-[#D4AF37]/20
                                rounded-3xl
                                p-8
                                max-w-xl
                                w-full
                            "
                        >

                            <div className="flex justify-between items-start">

                                <h3 className="text-3xl font-title text-white">
                                    {selectedProgram.title}
                                </h3>

                                <button
                                    onClick={() => setSelectedProgram(null)}
                                    className="
                                        text-gray-400
                                        hover:text-white
                                        text-2xl
                                    "
                                >
                                    ✕
                                </button>

                            </div>

                            <p className="text-gray-300 mt-6">
                                Cette formation comprend notamment :
                            </p>

                            <ul className="mt-6 space-y-3">

                                {selectedProgram.details.map(
                                    (detail: string, i: number) => (
                                        <li
                                            key={i}
                                            className="text-gray-300"
                                        >
                                            ✓ {detail}
                                        </li>
                                    )
                                )}

                            </ul>

                            <a
                                href="https://wa.me/237677596991"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    inline-block
                                    mt-8
                                    bg-[#D4AF37]
                                    text-black
                                    px-6
                                    py-3
                                    rounded-full
                                    font-semibold
                                "
                            >
                                Demander des informations
                            </a>

                        </motion.div>

                    </motion.div>

                )}

            </AnimatePresence>
        </>
    );
}