"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function Founder() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="founder"
            className="
                bg-black
                px-4 py-10
                sm:px-6 sm:py-14
                md:px-8 md:py-24
                lg:py-28
                relative overflow-hidden
            "
        >
            {/* LUMIÈRES DÉCORATIVES */}
            <div className="
                absolute top-0 right-0
                w-64 h-64 md:w-96 md:h-96
                bg-[#D4AF37]/10 blur-[120px] rounded-full
                pointer-events-none
            " />

            <div className="
                absolute bottom-0 left-0
                w-64 h-64 md:w-96 md:h-96
                bg-[#D4AF37]/10 blur-[120px] rounded-full
                pointer-events-none
            " />

            <div className="
                max-w-7xl mx-auto
                grid grid-cols-1 lg:grid-cols-2
                gap-6 sm:gap-10 lg:gap-20
                items-center relative z-10
            ">

                {/* PHOTOGRAPHIE DU FONDATEUR */}
                <motion.div
                    initial={
                        shouldReduceMotion ? false : { opacity: 0, x: -50 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.9 }}
                    viewport={{ once: true }}
                    className="
                        relative mx-auto w-full
                        max-w-[300px] sm:max-w-[420px]
                        lg:max-w-none
                    "
                >
                    <div className="
                        absolute -inset-3
                        bg-[#D4AF37]/10 blur-3xl rounded-3xl
                    " />

                    <div className="
                        relative overflow-hidden
                        rounded-2xl sm:rounded-3xl
                        border border-[#D4AF37]/30
                        shadow-2xl
                    ">
                        <Image
                            src="/images/founder.jpg"
                            alt="Fondateur de WSA Academia"
                            width={650}
                            height={800}
                            priority
                            sizes="(max-width: 768px) 85vw, 50vw"
                            className="
                                relative w-full
                                h-[240px] sm:h-[380px]
                                lg:h-auto
                                object-cover object-center
                            "
                        />
                    </div>
                </motion.div>

                {/* PRÉSENTATION */}
                <motion.div
                    initial={
                        shouldReduceMotion ? false : { opacity: 0, x: 50 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.9 }}
                    viewport={{ once: true }}
                    className="w-full"
                >

                    {/* INTRODUCTION */}
                    <p className="
                        text-[#D4AF37]
                        uppercase tracking-[0.2em] md:tracking-[0.4em]
                        text-[10px] sm:text-xs md:text-sm
                    ">
                        Fondateur & Promoteur
                    </p>

                    <h2 className="
                        font-title text-2xl sm:text-4xl
                        lg:text-6xl text-white
                        mt-3 sm:mt-5
                        leading-tight
                    ">
                        Une passion
                        <span className="block text-[#D4AF37]">
                            devenue mission
                        </span>
                    </h2>

                    <div className="
                        w-14 sm:w-20 md:w-24
                        h-[2px] bg-[#D4AF37]
                        mt-4 sm:mt-6
                        mb-5 sm:mb-7
                    " />

                    {/* PARCOURS */}
                    <div className="
                        space-y-3 sm:space-y-5
                        text-gray-300
                        text-xs sm:text-sm lg:text-lg
                        leading-relaxed sm:leading-7 lg:leading-8
                    ">
                        <p>
                            Pendant plus de 10 ans, j&apos;ai évolué dans
                            l&apos;univers du FMCG chez Diageo Guinness
                            Cameroun puis aux Boissons du Cameroun sur les
                            portefeuilles Pernod Ricard et Castel Frères.
                        </p>

                        <p>
                            Des dégustations aux formations, des rencontres
                            avec les producteurs aux voyages dans les
                            vignobles de Bordeaux et Saint-Émilion, une
                            conviction s&apos;est progressivement imposée :
                            transmettre cette culture du vin et des spiritueux.
                        </p>

                        <p>
                            Après plus de deux années de réflexion et de
                            préparation, Wines & Spirits Academia voit
                            aujourd&apos;hui le jour avec une ambition claire :
                            former une nouvelle génération de professionnels
                            capables d&apos;évoluer selon les standards
                            internationaux.
                        </p>
                    </div>

                    {/* REPÈRES */}
                    <div className="
                        grid grid-cols-2
                        gap-2 sm:gap-4
                        mt-6 sm:mt-9 lg:mt-12
                    ">

                        <div className="
                            bg-[#111111]
                            border border-[#D4AF37]/20
                            rounded-xl sm:rounded-2xl
                            px-3 py-3 sm:p-5 lg:p-6
                        ">
                            <h3 className="
                                text-[#D4AF37]
                                text-2xl sm:text-3xl lg:text-4xl
                                font-bold
                            ">
                                10+
                            </h3>

                            <p className="
                                text-gray-400
                                text-[10px] sm:text-sm
                                mt-1 sm:mt-2
                            ">
                                Années d&apos;expertise
                            </p>
                        </div>

                        <div className="
                            bg-[#111111]
                            border border-[#D4AF37]/20
                            rounded-xl sm:rounded-2xl
                            px-3 py-3 sm:p-5 lg:p-6
                        ">
                            <h3 className="
                                text-[#D4AF37]
                                text-xl sm:text-3xl lg:text-4xl
                                font-bold
                            ">
                                Vision
                            </h3>

                            <p className="
                                text-gray-400
                                text-[10px] sm:text-sm
                                mt-1 sm:mt-2
                            ">
                                Standards internationaux
                            </p>
                        </div>

                    </div>

                </motion.div>

            </div>
        </section>
    );
}