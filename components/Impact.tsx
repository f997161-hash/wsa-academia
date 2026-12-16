"use client";

import { motion } from "framer-motion";
import { Users, Award, Building2, GlassWater } from "lucide-react";

const stats = [
    {
        icon: Users,
        value: "500+",
        label: "Professionnels formés",
    },
    {
        icon: GlassWater,
        value: "50+",
        label: "Masterclass & événements",
    },
    {
        icon: Building2,
        value: "20+",
        label: "Entreprises accompagnées",
    },
    {
        icon: Award,
        value: "95%",
        label: "Satisfaction des participants",
    },
];

export default function Impact() {
    return (
        <section
            id="impact"
            className="relative py-28 overflow-hidden bg-gradient-to-br from-[#111111] via-[#161616] to-black"
        >
            <div className="absolute inset-0">
                <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />

                <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-[#B8860B]/10 blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
          <span className="uppercase tracking-[0.4em] text-[#D4AF37] font-semibold">
            Notre Impact
          </span>

                    <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                        WSA en chiffres
                    </h2>

                    <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-400 leading-relaxed">
                        Derrière chaque formation, chaque masterclass et chaque
                        partenariat, il y a des professionnels accompagnés, des
                        compétences développées et des expériences mémorables.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-20">
                    {stats.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.1,
                                }}
                                whileHover={{
                                    y: -10,
                                }}
                                className="bg-[#161616] rounded-[32px] border border-[#2A2A2A] p-10 text-center"
                            >
                                <div className="w-16 h-16 rounded-2xl mx-auto bg-gradient-to-br from-[#B8860B] to-[#D4AF37] flex items-center justify-center">
                                    <Icon className="text-black" />
                                </div>

                                <h3 className="mt-8 text-5xl font-bold text-white">
                                    {item.value}
                                </h3>

                                <p className="mt-4 text-gray-400">
                                    {item.label}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-24"
                >
                    <div className="rounded-[40px] bg-gradient-to-r from-[#B8860B] to-[#D4AF37] p-14 text-center">

                        <h3 className="text-3xl md:text-4xl font-bold text-black">
                            Une vision tournée vers l'excellence
                        </h3>

                        <p className="max-w-2xl mx-auto mt-6 text-black/80">
                            Nous croyons que la formation, la passion et l'exigence
                            sont les fondations d'une industrie plus forte, plus
                            professionnelle et plus inspirante.
                        </p>

                    </div>
                </motion.div>

            </div>
        </section>
    );
}