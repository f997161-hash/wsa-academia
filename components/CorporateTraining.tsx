"use client";

import { motion } from "framer-motion";
import {
    Building2,
    Users,
    Briefcase,
    UtensilsCrossed,
    Wine,
    Award,
} from "lucide-react";

const trainings = [
    {
        icon: Building2,
        title: "Hôtellerie & Luxe",
        description:
            "Améliorez les standards de service, l'accueil client et l'expérience haut de gamme de vos équipes.",
    },
    {
        icon: UtensilsCrossed,
        title: "Restauration",
        description:
            "Développez les compétences en service, vente additionnelle et excellence opérationnelle.",
    },
    {
        icon: Wine,
        title: "Culture Vin & Spiritueux",
        description:
            "Formations adaptées aux équipes commerciales, sommeliers et professionnels du secteur.",
    },
    {
        icon: Users,
        title: "Relation Client",
        description:
            "Techniques de communication, gestion des attentes et fidélisation client.",
    },
    {
        icon: Briefcase,
        title: "Leadership",
        description:
            "Management d’équipe, performance collective et excellence professionnelle.",
    },
    {
        icon: Award,
        title: "Programmes Sur Mesure",
        description:
            "Des contenus conçus spécifiquement pour les besoins de votre entreprise.",
    },
];

export default function CorporateTraining() {
    return (
        <section
            id="entreprise"
            className="relative py-28 overflow-hidden bg-gradient-to-b from-black via-[#090909] to-[#111111]"
        >
            {/* Effets */}
            <div className="absolute inset-0">
                <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-[#B8860B]/10 blur-3xl" />
                <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-yellow-500/5 blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
          <span className="tracking-[0.4em] uppercase text-[#B8860B] font-semibold">
            Formation Entreprise
          </span>

                    <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold">
                        Développez le potentiel de vos équipes
                    </h2>

                    <p className="max-w-3xl mx-auto mt-8 text-gray-400 text-lg leading-relaxed">
                        WSA Cameroun accompagne les entreprises, établissements hôteliers,
                        restaurants et organisations dans le renforcement des compétences,
                        de la culture du service et de la performance professionnelle.
                    </p>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="grid md:grid-cols-3 gap-6 mt-16"
                >
                    <div className="bg-[#111111] rounded-3xl p-8 border border-[#222] text-center">
                        <div className="text-4xl font-bold text-[#B8860B]">100%</div>
                        <p className="text-gray-400 mt-2">
                            Programmes personnalisables
                        </p>
                    </div>

                    <div className="bg-[#111111] rounded-3xl p-8 border border-[#222] text-center">
                        <div className="text-4xl font-bold text-[#B8860B]">B2B</div>
                        <p className="text-gray-400 mt-2">
                            Approche adaptée aux entreprises
                        </p>
                    </div>

                    <div className="bg-[#111111] rounded-3xl p-8 border border-[#222] text-center">
                        <div className="text-4xl font-bold text-[#B8860B]">
                            Premium
                        </div>

                        <p className="text-gray-400 mt-2">
                            Standards internationaux
                        </p>
                    </div>
                </motion.div>

                {/* Services */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">
                    {trainings.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.08,
                                }}
                                viewport={{ once: true }}
                                whileHover={{
                                    y: -12,
                                }}
                                className="group border border-[#222] bg-[#121212] rounded-3xl p-8 transition-all duration-500 hover:border-[#B8860B]/40"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B8860B] to-yellow-500 flex items-center justify-center mb-8">
                                    <Icon className="text-white" />
                                </div>

                                <h3 className="text-2xl font-semibold mb-4">
                                    {item.title}
                                </h3>

                                <p className="text-gray-400 leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="mt-24 text-center"
                >
                    <div className="rounded-3xl border border-[#B8860B]/20 bg-gradient-to-r from-[#111111] to-[#1A1A1A] p-12">
                        <h3 className="text-3xl md:text-4xl font-bold">
                            Construisons ensemble votre programme de formation
                        </h3>

                        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
                            Chaque entreprise possède des objectifs spécifiques. Nos experts
                            conçoivent des programmes adaptés à votre secteur, votre culture
                            et vos ambitions.
                        </p>

                        <a
                            href="https://wa.me/237677596991?text=Bonjour%20WSA%20Cameroun,%20je%20souhaite%20recevoir%20des%20informations%20concernant%20vos%20formations%20entreprises."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-8 inline-block px-8 py-4 rounded-full bg-[#B8860B] text-black font-semibold hover:bg-yellow-500 transition-all duration-300"
                        >
                            Demander une consultation
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}