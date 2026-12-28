"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Vision() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            aria-labelledby="vision-title"
            className="relative overflow-hidden bg-[#070707] px-5 py-12 sm:px-8 sm:py-16 lg:py-20"
        >
            <div className="max-w-5xl mx-auto text-center">

                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >

                    <p className="text-[#D4AF37] uppercase tracking-[0.25em] sm:tracking-[0.4em] text-[10px] sm:text-sm font-semibold">
                        Notre Vision
                    </p>

                    <h2
                        id="vision-title"
                        className="font-title text-2xl leading-snug sm:text-4xl lg:text-5xl mt-4 sm:mt-6 text-white"
                    >
                        Former les leaders du vin
                        <span className="block text-[#D4AF37]">
                            et des spiritueux en Afrique Centrale
                        </span>
                    </h2>

                    <div className="mx-auto mt-5 sm:mt-7 h-px w-12 sm:w-16 bg-[#D4AF37]/70" />

                    <p className="text-gray-300 mt-5 sm:mt-8 text-sm sm:text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto">
                        Développer une nouvelle génération de professionnels
                        capables d'évoluer selon les standards internationaux
                        de la sommellerie, du service et de la culture des vins
                        et spiritueux.
                    </p>

                </motion.div>

            </div>
        </section>
    );
}