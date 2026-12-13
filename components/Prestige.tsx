"use client";

import { motion } from "framer-motion";

export default function Prestige() {
    const brands = [
        "Diageo Guinness Cameroun",
        "Pernod Ricard",
        "Castel Frères",
    ];

    return (
        <section className="bg-[#080808] border-y border-[#D4AF37]/10 overflow-hidden">

            <div className="max-w-7xl mx-auto px-8 py-20">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-14"
                >
                    <p className="text-[#D4AF37] uppercase tracking-[0.4em] text-sm">
                        Expertise & Références
                    </p>

                    <h2 className="text-white text-4xl lg:text-5xl font-title mt-5">
                        Une expérience bâtie auprès
                        <span className="block text-[#D4AF37]">
                            des plus grandes maisons
                        </span>
                    </h2>

                    <p className="text-gray-400 max-w-3xl mx-auto mt-6 leading-8">
                        Une expertise professionnelle développée au contact
                        d'acteurs majeurs de l'industrie mondiale des vins,
                        spiritueux et boissons premium.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">

                    {brands.map((brand, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.15,
                            }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                            }}
                            className="
                                bg-black
                                border
                                border-[#D4AF37]/20
                                rounded-3xl
                                p-8
                                text-center
                                transition-all
                                duration-500
                                hover:border-[#D4AF37]
                                hover:shadow-[0_0_35px_rgba(212,175,55,0.20)]
                            "
                        >
                            <div
                                className="
                                    w-16
                                    h-16
                                    mx-auto
                                    mb-6
                                    rounded-full
                                    bg-[#D4AF37]/10
                                    flex
                                    items-center
                                    justify-center
                                    text-[#D4AF37]
                                    text-2xl
                                    font-bold
                                "
                            >
                                ✦
                            </div>

                            <h3 className="text-white text-xl font-semibold">
                                {brand}
                            </h3>
                        </motion.div>
                    ))}

                </div>

            </div>

        </section>
    );
}