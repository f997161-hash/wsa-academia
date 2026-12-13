"use client";

import { motion } from "framer-motion";

const testimonials = [
    {
        name: "Jean M.",
        text: "Une formation d'une qualité exceptionnelle. L'approche est professionnelle et inspirante.",
    },
    {
        name: "Sarah B.",
        text: "Une expérience unique qui allie élégance, expertise et excellence.",
    },
    {
        name: "Patrick T.",
        text: "WSA représente le futur des métiers du vin et des spiritueux en Afrique Centrale.",
    },
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-black">

            <div className="max-w-7xl mx-auto px-8">

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-title text-4xl md:text-5xl gold-text mb-6">
                        Témoignages
                    </h2>

                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Ils nous font confiance pour leur montée en compétence
                        dans l'univers du vin, des spiritueux et du service professionnel.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">

                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            whileHover={{
                                y: -10,
                                scale: 1.02,
                            }}
                            className="
                                bg-[#111111]
                                border
                                border-[#D4AF37]/20
                                rounded-3xl
                                p-8
                                transition-all
                                duration-500
                                hover:border-[#D4AF37]
                                hover:shadow-[0_0_30px_rgba(212,175,55,0.25)]
                            "
                        >
                            <div className="text-[#D4AF37] text-4xl mb-4">
                                "
                            </div>

                            <p className="text-gray-300 leading-relaxed mb-6">
                                {item.text}
                            </p>

                            <h3 className="text-[#D4AF37] font-semibold">
                                {item.name}
                            </h3>
                        </motion.div>
                    ))}

                </div>

            </div>

        </section>
    );
}