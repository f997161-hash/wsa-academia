"use client";

import { motion } from "framer-motion";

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
    const whatsappMessage = encodeURIComponent(
        "Bonjour WSA Cameroun, je souhaite recevoir des informations concernant vos formations entreprises."
    );

    return (
        <section
            id="corporate"
            className="relative py-20 md:py-24 overflow-hidden bg-gradient-to-b from-black via-[#090909] to-[#111111]"
        >
            {/* Effets lumineux discrets */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-[#B8860B]/10 blur-3xl" />
                <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-yellow-500/5 blur-3xl" />
            </div>

            <div className="relative max-w-6xl mx-auto px-6 lg:px-12">

                {/* Présentation */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <span className="tracking-[0.35em] uppercase text-[#B8860B] text-sm font-semibold">
                        Formation Entreprise
                    </span>

                    <h2 className="mt-5 text-3xl md:text-5xl lg:text-6xl font-bold">
                        Développez le potentiel de vos équipes
                    </h2>

                    <p className="max-w-3xl mx-auto mt-6 text-gray-400 text-base md:text-lg leading-relaxed">
                        WSA Cameroun accompagne les entreprises, établissements
                        hôteliers, restaurants et organisations dans le
                        renforcement des compétences, de la culture du service
                        et de la performance professionnelle.
                    </p>
                </motion.div>

                {/* Domaines de formation : présentation verticale */}
                <div className="max-w-4xl mx-auto mt-12 md:mt-16">

                    {trainings.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.07,
                            }}
                            viewport={{ once: true }}
                            className="group py-5 md:py-6 border-b border-[#B8860B]/20"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:gap-10">

                                <h3 className="text-lg md:text-xl font-semibold text-white md:w-[35%] shrink-0 group-hover:text-[#D4AF37] transition-colors">
                                    {item.title}
                                </h3>

                                <p className="mt-2 md:mt-0 text-sm md:text-base text-gray-400 leading-relaxed">
                                    {item.description}
                                </p>

                            </div>
                        </motion.div>
                    ))}

                </div>

                {/* Appel à l'action */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-12 md:mt-16 text-center"
                >
                    <h3 className="text-2xl md:text-3xl font-bold">
                        Construisons ensemble votre programme de formation
                    </h3>

                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
                        Nos experts conçoivent des programmes adaptés à votre
                        secteur, votre culture et vos ambitions.
                    </p>

                    <a
                        href={`https://wa.me/237677596991?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-7 inline-block px-8 py-3.5 rounded-full bg-[#B8860B] text-black font-semibold hover:bg-yellow-500 transition-all duration-300"
                    >
                        Demander une consultation
                    </a>
                </motion.div>

            </div>
        </section>
    );
}