"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const trainings = [
    {
        title: "Hôtellerie & Luxe",
        description:
            "Améliorez les standards de service, l'accueil client et l'expérience haut de gamme de vos équipes.",
    },
    {
        title: "Restauration",
        description:
            "Développez les compétences en service, vente additionnelle et excellence opérationnelle.",
    },
    {
        title: "Culture Vin & Spiritueux",
        description:
            "Formations adaptées aux équipes commerciales, sommeliers et professionnels du secteur.",
    },
    {
        title: "Relation Client",
        description:
            "Techniques de communication, gestion des attentes et fidélisation client.",
    },
    {
        title: "Leadership",
        description:
            "Management d’équipe, performance collective et excellence professionnelle.",
    },
    {
        title: "Programmes Sur Mesure",
        description:
            "Des contenus conçus spécifiquement pour les besoins de votre entreprise.",
    },
];

export default function CorporateTraining() {
    const shouldReduceMotion = useReducedMotion();

    const whatsappMessage = encodeURIComponent(
        "Bonjour WSA Cameroun, je souhaite recevoir des informations concernant vos formations entreprises."
    );

    return (
        <section
            id="corporate"
            className="
                relative isolate overflow-hidden
                bg-gradient-to-b
                from-black via-[#090909] to-[#111111]
                px-4 py-12
                sm:px-8 sm:py-20
                md:py-24
            "
        >
            {/* EFFETS LUMINEUX */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
            >
                <div className="absolute right-0 top-20 h-64 w-64 rounded-full bg-[#B8860B]/10 blur-3xl sm:h-80 sm:w-80" />

                <div className="absolute bottom-10 left-0 h-56 w-56 rounded-full bg-yellow-500/5 blur-3xl sm:h-72 sm:w-72" />
            </div>

            <div className="relative mx-auto max-w-6xl">

                {/* PRÉSENTATION */}

                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <span
                        className="
                            text-[10px] font-semibold uppercase
                            tracking-[0.25em] text-[#B8860B]
                            sm:text-sm sm:tracking-[0.35em]
                        "
                    >
                        Formation Entreprise
                    </span>

                    <h2
                        className="
                            mx-auto mt-3 max-w-4xl
                            font-title text-2xl font-semibold
                            leading-tight text-white
                            sm:mt-5 sm:text-4xl
                            lg:text-6xl
                        "
                    >
                        Développez le potentiel
                        <span className="block text-[#D4AF37]">
                            de vos équipes
                        </span>
                    </h2>

                    <p
                        className="
                            mx-auto mt-4 max-w-3xl
                            text-sm leading-relaxed text-gray-400
                            sm:mt-6 sm:text-lg
                        "
                    >
                        WSA Cameroun accompagne les entreprises,
                        établissements hôteliers, restaurants et
                        organisations dans le renforcement des compétences,
                        de la culture du service et de la performance
                        professionnelle.
                    </p>
                </motion.div>

                {/* DOMAINES DE FORMATION */}

                <div
                    className="
                        mx-auto mt-7 max-w-4xl
                        border-t border-[#B8860B]/25
                        sm:mt-14
                    "
                >
                    {trainings.map((item, index) => (
                        <motion.article
                            key={item.title}
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : { opacity: 0, x: -15 }
                            }
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{
                                duration: 0.45,
                                delay: shouldReduceMotion
                                    ? 0
                                    : index * 0.06,
                            }}
                            viewport={{ once: true }}
                            className="
                                group grid grid-cols-1
                                gap-1 border-b
                                border-[#B8860B]/20
                                py-3
                                sm:grid-cols-[35%_1fr]
                                sm:items-center sm:gap-8
                                sm:py-5
                            "
                        >
                            <h3
                                className="
                                    text-sm font-semibold
                                    text-[#E8D5A3]
                                    transition-colors
                                    group-hover:text-[#D4AF37]
                                    sm:text-lg
                                "
                            >
                                {item.title}
                            </h3>

                            <p
                                className="
                                    text-xs leading-relaxed
                                    text-gray-400
                                    sm:text-sm md:text-base
                                "
                            >
                                {item.description}
                            </p>
                        </motion.article>
                    ))}
                </div>

                {/* APPEL À L'ACTION */}

                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 15 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="
                        mx-auto mt-8 max-w-3xl
                        text-center
                        sm:mt-14
                    "
                >
                    <h3
                        className="
                            font-title text-xl font-semibold
                            leading-snug text-white
                            sm:text-3xl
                        "
                    >
                        Construisons ensemble votre programme
                        de formation
                    </h3>

                    <p
                        className="
                            mx-auto mt-2 max-w-2xl
                            text-xs leading-relaxed text-gray-400
                            sm:mt-4 sm:text-base
                        "
                    >
                        Nos experts conçoivent des programmes adaptés
                        à votre secteur, votre culture et vos ambitions.
                    </p>

                    <a
                        href={`https://wa.me/237677596991?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            mt-5 inline-flex min-h-11
                            items-center justify-center gap-2
                            rounded-full bg-[#B8860B]
                            px-6 py-3
                            text-xs font-semibold text-black
                            transition-all duration-300
                            hover:bg-[#D4AF37]
                            hover:shadow-[0_0_25px_rgba(212,175,55,0.2)]
                            sm:mt-7 sm:min-h-12
                            sm:px-8 sm:text-sm
                        "
                    >
                        Demander une consultation

                        <ArrowUpRight
                            size={17}
                            aria-hidden="true"
                        />
                    </a>
                </motion.div>

            </div>
        </section>
    );
}