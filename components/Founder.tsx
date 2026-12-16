"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Founder() {
    return (
        <section
            id="founder"
            className="bg-black py-20 md:py-28 px-6 md:px-8 relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-[#D4AF37]/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-[#D4AF37]/10 blur-[120px] rounded-full" />

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">

                <motion.div
                    initial={{ opacity: 0, x: -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div
                        className="
                            absolute
                            -inset-4
                            bg-[#D4AF37]/10
                            blur-3xl
                            rounded-3xl
                        "
                    />

                    <Image
                        src="/images/founder.jpg"
                        alt="Fondateur WSA"
                        width={650}
                        height={800}
                        className="
                            relative
                            rounded-3xl
                            border
                            border-[#D4AF37]/30
                            shadow-2xl
                            w-full
                            h-auto
                        "
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <p
                        className="
                            text-[#D4AF37]
                            uppercase
                            tracking-[0.25em]
                            md:tracking-[0.4em]
                            text-xs
                            md:text-sm
                        "
                    >
                        Fondateur & Promoteur
                    </p>

                    <h2
                        className="
                            font-title
                            text-3xl
                            md:text-5xl
                            lg:text-6xl
                            text-white
                            mt-4
                            md:mt-6
                            leading-tight
                        "
                    >
                        Une passion

                        <span className="block text-[#D4AF37]">
                            devenue mission
                        </span>
                    </h2>

                    <div className="w-20 md:w-24 h-1 bg-[#D4AF37] mt-6 md:mt-8 mb-8 md:mb-10"></div>

                    <p className="text-gray-300 leading-8 text-base md:text-lg">
                        Pendant plus de 10 ans, j'ai évolué dans l'univers du FMCG chez
                        Diageo Guinness Cameroun puis aux Boissons du Cameroun sur les
                        portefeuilles Pernod Ricard et Castel Frères.
                    </p>

                    <p className="text-gray-300 leading-8 text-base md:text-lg mt-6">
                        Des dégustations aux formations, des rencontres avec les
                        producteurs aux voyages dans les vignobles de Bordeaux et
                        Saint-Émilion, une conviction s'est progressivement imposée :
                        transmettre cette culture du vin et des spiritueux.
                    </p>

                    <p className="text-gray-300 leading-8 text-base md:text-lg mt-6">
                        Après plus de deux années de réflexion et de préparation,
                        Wines & Spirits Academia voit aujourd'hui le jour avec
                        une ambition claire : former une nouvelle génération
                        de professionnels capables d'évoluer selon les standards
                        internationaux.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mt-10 md:mt-12">

                        <div
                            className="
                                bg-[#111111]
                                border
                                border-[#D4AF37]/20
                                rounded-2xl
                                p-6
                            "
                        >
                            <h3 className="text-[#D4AF37] text-3xl font-bold">
                                10+
                            </h3>

                            <p className="text-gray-400 mt-2">
                                Années d'expertise
                            </p>
                        </div>

                        <div
                            className="
                                bg-[#111111]
                                border
                                border-[#D4AF37]/20
                                rounded-2xl
                                p-6
                            "
                        >
                            <h3
                                className="
                                    text-[#D4AF37]
                                    text-2xl
                                    md:text-3xl
                                    font-bold
                                "
                            >
                                Vision
                            </h3>

                            <p className="text-gray-400 mt-2">
                                Standards Internationaux
                            </p>
                        </div>

                    </div>

                </motion.div>

            </div>
        </section>
    );
}