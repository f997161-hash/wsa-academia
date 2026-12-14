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
        career: [
            "Sommelier",
            "Responsable de cave",
            "Conseiller vin",
            "Maître d’hôtel",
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
        career: [
            "Caviste",
            "Responsable boutique",
            "Conseiller commercial",
            "Acheteur vins",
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
        career: [
            "Barman",
            "Chef Barman",
            "Mixologue Professionnel",
            "Consultant Bar",
        ],
    },
];

export default function Programs() {
    const [selectedProgram, setSelectedProgram] = useState<any>(null);

    return (
        <>
            <section
                id="programs"
                className="bg-[#050505] py-24 px-6 lg:px-8"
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

                        <h2 className="font-title text-4xl md:text-5xl lg:text-6xl text-white mt-4">
                            L'Excellence des Métiers du Vin
                        </h2>

                        <p className="text-gray-400 max-w-3xl mx-auto mt-6 leading-8">
                            Des parcours de formation conçus selon les standards internationaux
                            afin de former la nouvelle génération d’experts du vin, des
                            spiritueux et du service premium.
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
                  cursor-pointer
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

                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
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
              bg-black/85
              backdrop-blur-md
              flex
              items-center
              justify-center
              px-4
            "
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 30 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9 }}
                            className="
                bg-[#111111]
                border
                border-[#D4AF37]/20
                rounded-3xl
                p-6
                md:p-8
                max-w-2xl
                w-full
                max-h-[90vh]
                overflow-y-auto
              "
                        >
                            <div className="flex justify-between items-start">

                                <h3 className="text-2xl md:text-4xl font-title text-white">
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

                            <div className="mt-8">
                                <h4 className="text-[#D4AF37] font-semibold text-lg mb-4">
                                    Débouchés Professionnels
                                </h4>

                                <div className="flex flex-wrap gap-3">
                                    {selectedProgram.career.map(
                                        (job: string, i: number) => (
                                            <span
                                                key={i}
                                                className="
                          px-4
                          py-2
                          rounded-full
                          bg-[#D4AF37]/10
                          border
                          border-[#D4AF37]/30
                          text-[#D4AF37]
                          text-sm
                        "
                                            >
                        {job}
                      </span>
                                        )
                                    )}
                                </div>
                            </div>

                            <a
                                href={`https://wa.me/237677596991?text=${encodeURIComponent(
                                    `Bonjour WSA Academia 🍷,

Je souhaite obtenir des informations concernant la formation "${selectedProgram.title}".

Merci.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                  mt-10
                  w-full
                  flex
                  justify-center
                  items-center
                  gap-3
                  bg-gradient-to-r
                  from-[#D4AF37]
                  to-[#F5D76E]
                  text-black
                  py-4
                  rounded-full
                  font-bold
                  transition-all
                  duration-300
                  hover:scale-105
                "
                            >
                                📲 Demander des informations sur WhatsApp
                            </a>

                        </motion.div>
                    </motion.div>
                )}

            </AnimatePresence>
        </>
    );
}