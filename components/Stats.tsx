"use client";

import { motion } from "framer-motion";

export default function Stats() {
    const stats = [
        {
            number: "10+",
            title: "Années d'expérience FMCG",
        },
        {
            number: "2+",
            title: "Années de préparation",
        },
        {
            number: "1ère",
            title: "Académie à vocation sous-régionale",
        },
        {
            number: "100%",
            title: "Passion & Excellence",
        },
    ];

    return (
        <section className="bg-[#080808] py-24 px-8">
            <div className="max-w-7xl mx-auto">

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#D4AF37] uppercase tracking-[0.3em] text-sm">
                        Notre Impact
                    </p>

                    <h2 className="text-5xl font-title text-white mt-4">
                        L'excellence en chiffres
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {stats.map((item, index) => (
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
                                y: -10,
                                scale: 1.03,
                            }}
                            className="
                                relative
                                bg-black
                                border
                                border-[#D4AF37]/20
                                rounded-3xl
                                p-10
                                text-center
                                overflow-hidden
                                transition-all
                                duration-500
                                hover:border-[#D4AF37]
                                hover:shadow-[0_0_40px_rgba(212,175,55,0.20)]
                            "
                        >

                            <div
                                className="
                                    absolute
                                    -top-10
                                    -right-10
                                    w-32
                                    h-32
                                    bg-[#D4AF37]/10
                                    blur-3xl
                                    rounded-full
                                "
                            />

                            <h3
                                className="
                                    text-6xl
                                    font-bold
                                    text-[#D4AF37]
                                    mb-6
                                "
                            >
                                {item.number}
                            </h3>

                            <p
                                className="
                                    text-gray-300
                                    leading-relaxed
                                "
                            >
                                {item.title}
                            </p>

                        </motion.div>
                    ))}

                </div>

            </div>
        </section>
    );
}