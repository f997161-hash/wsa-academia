"use client";

import { motion } from "framer-motion";
import {
    Award,
    Building2,
    Handshake,
    Globe,
    ShieldCheck,
    Star,
} from "lucide-react";

const partners = [
    {
        icon: Building2,
        title: "Hôtels & Resorts",
    },
    {
        icon: Handshake,
        title: "Entreprises",
    },
    {
        icon: Globe,
        title: "Institutions",
    },
    {
        icon: Award,
        title: "Partenaires Premium",
    },
];

export default function Partners() {
    return (
        <section
            id="partenaires"
            className="relative py-28 overflow-hidden bg-white"
        >
            <div className="absolute inset-0">
                <div className="absolute top-10 left-10 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl" />

                <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-200/20 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
          <span className="uppercase tracking-[0.4em] text-[#B8860B] font-semibold">
            Réseau & Confiance
          </span>

                    <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111]">
                        Nos Partenaires
                    </h2>

                    <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-600">
                        WSA Cameroun développe un écosystème d'excellence réunissant
                        entreprises, établissements hôteliers, institutions et acteurs
                        majeurs de l'univers du vin et des spiritueux.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-20">
                    {partners.map((partner, index) => {
                        const Icon = partner.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.08,
                                }}
                                whileHover={{
                                    y: -8,
                                }}
                                className="bg-[#FAFAFA] rounded-[30px] p-10 border border-gray-100 text-center"
                            >
                                <div className="w-16 h-16 rounded-2xl mx-auto bg-gradient-to-br from-[#B8860B] to-[#D4AF37] flex items-center justify-center">
                                    <Icon className="text-black" />
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-[#111111]">
                                    {partner.title}
                                </h3>

                                <div className="mt-8 h-20 flex items-center justify-center border-2 border-dashed border-[#D4AF37]/30 rounded-xl text-gray-400 text-sm">
                                    Logo partenaire
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                <div className="mt-24 rounded-[36px] bg-[#111111] p-14 text-center">
                    <ShieldCheck
                        size={50}
                        className="mx-auto text-[#D4AF37]"
                    />

                    <h3 className="mt-6 text-3xl md:text-4xl font-bold text-white">
                        Construisons des partenariats durables
                    </h3>

                    <p className="max-w-2xl mx-auto mt-6 text-gray-400">
                        Nous collaborons avec les organisations qui partagent notre vision
                        de l'excellence, de la formation et du développement des talents.
                    </p>

                    <button className="mt-8 px-8 py-4 rounded-full bg-[#D4AF37] text-black font-semibold hover:scale-105 transition-all">
                        Devenir partenaire
                    </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mt-16">

                    <div className="text-center">
                        <Star className="mx-auto text-[#D4AF37]" />
                        <h4 className="mt-4 text-xl font-bold text-[#111111]">
                            Expertise
                        </h4>
                        <p className="mt-2 text-gray-600">
                            Formations et accompagnement de haut niveau.
                        </p>
                    </div>

                    <div className="text-center">
                        <Star className="mx-auto text-[#D4AF37]" />
                        <h4 className="mt-4 text-xl font-bold text-[#111111]">
                            Réseau
                        </h4>
                        <p className="mt-2 text-gray-600">
                            Connexions avec des professionnels et institutions clés.
                        </p>
                    </div>

                    <div className="text-center">
                        <Star className="mx-auto text-[#D4AF37]" />
                        <h4 className="mt-4 text-xl font-bold text-[#111111]">
                            Impact
                        </h4>
                        <p className="mt-2 text-gray-600">
                            Des collaborations génératrices de valeur durable.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}