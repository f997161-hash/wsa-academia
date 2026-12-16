"use client";

import { motion } from "framer-motion";
import {
    Award,
    Users,
    Briefcase,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

const points = [
    {
        icon: Award,
        title: "Excellence",
        text: "Des contenus alignés sur les standards professionnels et internationaux."
    },
    {
        icon: Users,
        title: "Experts",
        text: "Des formateurs expérimentés issus du terrain."
    },
    {
        icon: Briefcase,
        title: "Approche pratique",
        text: "Des ateliers conçus pour une mise en application immédiate."
    },
    {
        icon: ShieldCheck,
        title: "Confiance",
        text: "Une académie engagée dans la qualité et l'accompagnement."
    },
    {
        icon: Sparkles,
        title: "Expérience premium",
        text: "Un univers où l'élégance rencontre la performance."
    }
];

export default function WhyWSA() {
    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center">
          <span className="uppercase tracking-[0.35em] text-[#B8860B] font-semibold">
            Nos engagements
          </span>

                    <h2 className="mt-4 text-5xl font-bold text-black">
                        Pourquoi choisir WSA ?
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-8 mt-16">

                    {points.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={index}
                                whileHover={{ y: -8 }}
                                className="text-center p-8 rounded-3xl bg-[#FAFAFA]"
                            >
                                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#B8860B] to-[#D4AF37] flex items-center justify-center">
                                    <Icon className="text-black" />
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-black">
                                    {item.title}
                                </h3>

                                <p className="mt-4 text-gray-600">
                                    {item.text}
                                </p>
                            </motion.div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}