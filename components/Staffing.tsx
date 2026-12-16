"use client";

import { motion } from "framer-motion";
import {
    UserCheck,
    Wine,
    Martini,
    Users,
    Briefcase,
    ShieldCheck,
    ArrowRight,
} from "lucide-react";

const profiles = [
    {
        icon: Wine,
        title: "Sommeliers",
        description:
            "Professionnels qualifiés pour événements, restaurants, hôtels et dégustations privées.",
    },
    {
        icon: Martini,
        title: "Barmen & Mixologues",
        description:
            "Experts en cocktails, service de bar et animation premium d'événements.",
    },
    {
        icon: Users,
        title: "Serveurs Professionnels",
        description:
            "Personnel formé aux standards élevés de l'hospitalité et du service.",
    },
    {
        icon: Briefcase,
        title: "Responsables de Salle",
        description:
            "Encadrement d'équipes, coordination opérationnelle et excellence du service.",
    },
];

export default function Staffing() {
    return (
        <section
            id="staffing"
            className="relative overflow-hidden bg-gradient-to-b from-[#0F0F0F] to-black py-28"
        >
            {/* Effets lumineux */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#B8860B]/10 blur-3xl" />

                <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-yellow-500/5 blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .7 }}
                    className="text-center"
                >
          <span className="uppercase tracking-[0.4em] text-[#B8860B] font-semibold">
            Solutions Professionnelles
          </span>

                    <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                        Mise à disposition du personnel
                    </h2>

                    <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-400 leading-relaxed">
                        WSA Cameroun accompagne les hôtels, restaurants, entreprises et
                        organisateurs d'événements en mettant à disposition des talents
                        formés aux standards modernes de l'accueil, du service et de
                        l'excellence opérationnelle.
                    </p>
                </motion.div>

                {/* Bloc principal */}
                <div className="grid lg:grid-cols-2 gap-12 mt-20 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: .8 }}
                    >
                        <div className="relative rounded-[36px] overflow-hidden h-[580px]">

                            <img
                                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop"
                                alt="Personnel WSA"
                                className="w-full h-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                            <div className="absolute bottom-10 left-10 right-10">
                                <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#D4AF37] text-black font-semibold">
                                    <UserCheck size={18} />
                                    Personnel Qualifié
                                </div>

                                <h3 className="mt-6 text-3xl md:text-4xl font-bold text-white">
                                    Des professionnels prêts à intervenir
                                </h3>
                            </div>

                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: .8 }}
                    >
                        <h3 className="text-3xl md:text-4xl font-bold text-white">
                            Recruter en toute confiance
                        </h3>

                        <p className="mt-6 text-gray-400 leading-relaxed text-lg">
                            Nos candidats sont sélectionnés selon leur savoir-faire,
                            leur professionnalisme et leur capacité à représenter
                            l'excellence du service dans différents environnements.
                        </p>

                        <div className="mt-10 space-y-5">

                            <div className="flex gap-4">
                                <ShieldCheck className="text-[#B8860B]" />
                                <p className="text-gray-300">
                                    Personnel formé selon les standards WSA.
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <ShieldCheck className="text-[#B8860B]" />
                                <p className="text-gray-300">
                                    Disponible pour événements ponctuels ou missions longues.
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <ShieldCheck className="text-[#B8860B]" />
                                <p className="text-gray-300">
                                    Sélection adaptée à chaque besoin.
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <ShieldCheck className="text-[#B8860B]" />
                                <p className="text-gray-300">
                                    Accompagnement professionnel personnalisé.
                                </p>
                            </div>

                        </div>

                        <button className="mt-10 flex items-center gap-3 px-8 py-4 rounded-full bg-[#B8860B] text-black font-semibold hover:bg-[#D4AF37] transition-all duration-300">
                            Demander un profil
                            <ArrowRight size={18} />
                        </button>
                    </motion.div>

                </div>

                {/* Profils */}
                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-24">

                    {profiles.map((profile, index) => {
                        const Icon = profile.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: .6,
                                    delay: index * 0.08,
                                }}
                                whileHover={{
                                    y: -12,
                                }}
                                className="rounded-[32px] bg-[#121212] border border-[#222] p-8"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#B8860B] to-[#D4AF37] flex items-center justify-center mb-6">
                                    <Icon className="text-black" />
                                </div>

                                <h3 className="text-2xl font-bold text-white">
                                    {profile.title}
                                </h3>

                                <p className="mt-4 text-gray-400 leading-relaxed">
                                    {profile.description}
                                </p>
                            </motion.div>
                        );
                    })}

                </div>

                {/* CTA final */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="mt-24"
                >
                    <div className="rounded-[40px] border border-[#B8860B]/20 bg-gradient-to-r from-[#111111] to-[#1A1A1A] p-14 text-center">

                        <h3 className="text-3xl md:text-4xl font-bold text-white">
                            Besoin d'un personnel qualifié ?
                        </h3>

                        <p className="max-w-2xl mx-auto mt-6 text-gray-400">
                            Nous identifions les profils adaptés à votre établissement,
                            votre événement ou vos besoins opérationnels.
                        </p>

                        <button className="mt-8 px-8 py-4 rounded-full bg-[#D4AF37] text-black font-semibold hover:scale-105 transition-all">
                            Nous contacter
                        </button>

                    </div>
                </motion.div>

            </div>
        </section>
    );
}