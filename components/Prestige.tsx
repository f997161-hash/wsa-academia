"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Prestige() {
    const shouldReduceMotion = useReducedMotion();

    const brands = [
        "Diageo Guinness Cameroun",
        "Pernod Ricard",
        "Castel Frères",
    ];

    return (
        <section
            id="prestige"
            className="bg-[#080808] border-y border-[#D4AF37]/10 overflow-hidden"
        >
            <div className="
                max-w-7xl mx-auto
                px-4 py-10
                sm:px-6 sm:py-14
                lg:px-8 lg:py-20
            ">

                {/* EN-TÊTE */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-7 sm:mb-10 lg:mb-14"
                >
                    <p className="
                        text-[#D4AF37]
                        uppercase
                        tracking-[0.2em] sm:tracking-[0.3em]
                        text-[9px] sm:text-xs md:text-sm
                    ">
                        Expertise & Références
                    </p>

                    <h2 className="
                        text-white font-title
                        text-2xl sm:text-3xl lg:text-5xl
                        leading-tight
                        mt-3 sm:mt-4 lg:mt-5
                    ">
                        Une expérience bâtie auprès
                        <span className="block text-[#D4AF37]">
                            des plus grandes maisons
                        </span>
                    </h2>

                    <p className="
                        text-gray-400
                        max-w-3xl mx-auto
                        mt-3 sm:mt-4 lg:mt-6
                        text-xs sm:text-sm lg:text-base
                        leading-relaxed lg:leading-8
                    ">
                        Une expertise professionnelle développée au contact
                        d'acteurs majeurs de l'industrie mondiale des vins,
                        spiritueux et boissons premium.
                    </p>
                </motion.div>

                {/* RÉFÉRENCES */}
                <div className="
                    grid grid-cols-3
                    gap-2 sm:gap-4 lg:gap-8
                ">

                    {brands.map((brand, index) => (
                        <motion.div
                            key={brand}
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : { opacity: 0, y: 25 }
                            }
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.12,
                            }}
                            whileHover={
                                shouldReduceMotion
                                    ? undefined
                                    : { y: -6, scale: 1.02 }
                            }
                            className="
                                flex flex-col items-center justify-center
                                min-h-[105px] sm:min-h-[125px] lg:min-h-[190px]
                                rounded-xl sm:rounded-2xl lg:rounded-3xl
                                border border-[#D4AF37]/20
                                bg-black
                                p-2 sm:p-4 lg:p-8
                                text-center
                                transition-all duration-500
                                hover:border-[#D4AF37]
                                hover:shadow-[0_0_35px_rgba(212,175,55,0.20)]
                            "
                        >
                            <div className="
                                flex items-center justify-center
                                w-7 h-7 sm:w-10 sm:h-10 lg:w-16 lg:h-16
                                mb-2 sm:mb-3 lg:mb-6
                                rounded-full
                                bg-[#D4AF37]/10
                                text-[#D4AF37]
                                text-sm sm:text-lg lg:text-2xl
                                font-bold
                            ">
                                ✦
                            </div>

                            <h3 className="
                                text-white font-semibold
                                text-[9px] sm:text-xs lg:text-xl
                                leading-tight
                            ">
                                {brand}
                            </h3>
                        </motion.div>
                    ))}

                </div>

            </div>
        </section>
    );
}