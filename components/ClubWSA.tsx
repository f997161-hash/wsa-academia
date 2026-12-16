"use client";

import { motion } from "framer-motion";
import {
    Crown,
    Wine,
    CalendarDays,
    Users,
    Star,
    Sparkles,
    Gift,
} from "lucide-react";

const benefits = [
    {
        icon: Wine,
        title: "Dégustations Exclusives",
        description:
            "Accédez à des découvertes uniques de vins et spiritueux sélectionnés avec soin.",
    },
    {
        icon: CalendarDays,
        title: "Événements Privés",
        description:
            "Invitations prioritaires aux masterclass, ateliers et rencontres WSA.",
    },
    {
        icon: Users,
        title: "Networking Premium",
        description:
            "Développez votre réseau auprès de professionnels et passionnés du secteur.",
    },
    {
        icon: Star,
        title: "Avantages Membres",
        description:
            "Tarifs préférentiels sur les formations, événements et expériences partenaires.",
    },
];

export default function ClubWSA() {
    return (
        <section
            id="club-wsa"
            className="relative overflow-hidden py-28 bg-gradient-to-br from-[#3B0F19] via-[#4A1421] to-[#120608]"
        >
            {/* effets lumineux */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />

                <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full bg-[#D4AF37]/10 blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">

                {/* titre */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .7 }}
                    className="text-center"
                >
          <span className="tracking-[0.4em] uppercase text-[#D4AF37] font-semibold">
            Communauté WSA
          </span>

                    <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                        Club WSA Prestige
                    </h2>

                    <p className="max-w-3xl mx-auto mt-8 text-lg text-white/70 leading-relaxed">
                        Rejoignez une communauté d'amateurs, de passionnés et de professionnels
                        partageant la même vision de l'excellence, de la découverte et du
                        raffinement.
                    </p>
                </motion.div>

                {/* partie principale */}
                <div className="grid lg:grid-cols-2 gap-12 mt-20 items-center">

                    {/* carte membre */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: .8 }}
                    >
                        <div className="relative rounded-[36px] overflow-hidden p-10 bg-gradient-to-br from-[#D4AF37] via-[#F0D37B] to-[#B8860B] shadow-[0_0_80px_rgba(212,175,55,0.25)]">

                            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl" />

                            <div className="relative">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="uppercase tracking-[0.3em] text-black/70 text-sm">
                                            Membership
                                        </p>

                                        <h3 className="text-4xl font-bold text-black mt-3">
                                            Club WSA
                                        </h3>
                                    </div>

                                    <Crown
                                        className="text-black"
                                        size={42}
                                    />
                                </div>

                                <div className="mt-20">
                                    <p className="text-black/70 text-sm uppercase tracking-[0.2em]">
                                        Accès privilégié
                                    </p>

                                    <p className="text-2xl text-black font-semibold mt-2">
                                        Prestige Member
                                    </p>
                                </div>

                                <div className="mt-12 flex items-center gap-3">
                                    <Sparkles className="text-black" />

                                    <span className="text-black font-medium">
                    Expériences • Réseautage • Dégustations
                  </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* description */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: .8 }}
                    >
                        <h3 className="text-3xl md:text-4xl font-bold text-white">
                            Bien plus qu'un club
                        </h3>

                        <p className="mt-6 text-white/70 leading-relaxed text-lg">
                            Le Club WSA est un espace privilégié pensé pour celles et ceux qui
                            souhaitent approfondir leur passion, vivre des expériences
                            exclusives et développer leur réseau dans un environnement
                            inspirant et raffiné.
                        </p>

                        <div className="mt-8 space-y-4">
                            <div className="flex items-center gap-3 text-white">
                                <Gift className="text-[#D4AF37]" size={20} />
                                Invitations exclusives
                            </div>

                            <div className="flex items-center gap-3 text-white">
                                <Gift className="text-[#D4AF37]" size={20} />
                                Réductions spéciales membres
                            </div>

                            <div className="flex items-center gap-3 text-white">
                                <Gift className="text-[#D4AF37]" size={20} />
                                Rencontres privées
                            </div>

                            <div className="flex items-center gap-3 text-white">
                                <Gift className="text-[#D4AF37]" size={20} />
                                Accès prioritaire aux masterclass
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* avantages */}
                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-24">
                    {benefits.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: .6,
                                    delay: index * 0.08,
                                }}
                                whileHover={{
                                    y: -10,
                                }}
                                className="rounded-[28px] bg-white/5 backdrop-blur-sm border border-white/10 p-8"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-[#D4AF37] flex items-center justify-center mb-6">
                                    <Icon className="text-black" />
                                </div>

                                <h3 className="text-xl font-bold text-white">
                                    {item.title}
                                </h3>

                                <p className="mt-4 text-white/70 leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="mt-24"
                >
                    <div className="rounded-[36px] bg-white text-center p-12 md:p-16">
                        <h3 className="text-3xl md:text-4xl font-bold text-[#111111]">
                            Rejoignez le Club WSA
                        </h3>

                        <p className="max-w-2xl mx-auto mt-6 text-gray-600">
                            Accédez à des expériences privilégiées, enrichissez votre réseau
                            et vivez votre passion dans un cadre exclusif.
                        </p>

                        <button className="mt-8 px-8 py-4 rounded-full bg-[#B8860B] text-black font-semibold hover:bg-[#D4AF37] transition-all duration-300">
                            Devenir membre
                        </button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}