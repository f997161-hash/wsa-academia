"use client";

import { motion } from "framer-motion";

export default function Masterclass() {
    return (
        <section
            id="masterclass"
            className="relative bg-black py-16 md:py-24 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-12">

                {/* EN-TÊTE */}

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-10 md:mb-14"
                >
                    <span className="text-[#D4AF37] text-xs md:text-sm font-semibold uppercase tracking-[0.3em]">
                        Expérience WSA
                    </span>

                    <h2 className="mt-4 text-3xl md:text-5xl lg:text-6xl font-bold text-white">
                        Masterclass & Ateliers Pratiques
                    </h2>
                </motion.div>


                {/* MOMENTS D'EXCEPTION */}

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative max-w-6xl mx-auto"
                >
                    <div className="relative h-[300px] sm:h-[400px] md:h-[480px] lg:h-[540px] overflow-hidden rounded-xl md:rounded-2xl border border-[#D4AF37]/20">

                        <img
                            src="https://images.unsplash.com/photo-1569919659476-f0852f6834b7?q=80&w=2000&auto=format&fit=crop"
                            alt="Moments d'exception WSA"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-black/45" />

                        <div className="absolute inset-0 flex items-center justify-center text-center px-5">

                            <div>
                                <div className="w-14 md:w-20 h-[2px] bg-[#D4AF37] mx-auto mb-6" />

                                <h3 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white tracking-wide">
                                    Moments
                                    <span className="block text-[#D4AF37] mt-2">
                                        d'Exception
                                    </span>
                                </h3>

                                <div className="w-14 md:w-20 h-[2px] bg-[#D4AF37] mx-auto mt-6" />
                            </div>

                        </div>

                    </div>
                </motion.div>

            </div>
        </section>
    );
}