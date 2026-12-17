"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Stats() {
    const shouldReduceMotion = useReducedMotion();

    const stats = [
        {
            number: "≈20",
            title: "Participants aux Masterclasses",
            description: "La transmission du savoir au cœur de nos expériences.",
            cardClass:
                "bg-gradient-to-br from-[#651D32] to-[#35101F] text-[#F8F3EA] border-[#85364D]/50",
            numberClass: "text-[#E8D5A3]",
            descriptionClass: "text-[#F1DFE1]",
            accentClass: "bg-[#D4AF37]",
            glowClass: "bg-[#B87550]/25",
        },
        {
            number: "2",
            title: "Entreprises",
            description: "Des collaborations autour de notre vision.",
            cardClass:
                "bg-gradient-to-br from-[#DCE5D7] to-[#B9C9B0] text-[#263529] border-[#87977B]/50",
            numberClass: "text-[#354E39]",
            descriptionClass: "text-[#354E39]",
            accentClass: "bg-[#536750]",
            glowClass: "bg-[#87977B]/30",
        },
        {
            number: "1",
            title: "Partenaire",
            description: "Un engagement partagé pour notre développement.",
            cardClass:
                "bg-gradient-to-br from-[#432438] to-[#271721] text-[#F8F3EA] border-[#684257]/60",
            numberClass: "text-[#F4DF8C]",
            descriptionClass: "text-[#E8D5E0]",
            accentClass: "bg-[#B87550]",
            glowClass: "bg-[#B87550]/20",
        },
        {
            number: "10+",
            title: "Années d'expérience FMCG",
            description: "Une expertise professionnelle au service de l'excellence.",
            cardClass:
                "bg-gradient-to-br from-[#F4E8D3] to-[#E8D5A3] text-[#35101F] border-[#D4AF37]/40",
            numberClass: "text-[#651D32]",
            descriptionClass: "text-[#5D403A]",
            accentClass: "bg-[#B87550]",
            glowClass: "bg-[#D4AF37]/25",
        },
    ];

    return (
        <section
            id="stats"
            aria-labelledby="stats-title"
            className="
                relative
                isolate
                overflow-hidden
                bg-[#F8F3EA]
                px-5
                py-20
                sm:px-8
                md:py-28
                lg:py-32
            "
        >
            {/* DÉCORATIONS DE FOND */}

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    -left-32
                    -top-32
                    -z-10
                    h-80
                    w-80
                    rounded-full
                    bg-[#E8D5A3]/35
                    blur-[100px]
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    -bottom-32
                    -right-32
                    -z-10
                    h-96
                    w-96
                    rounded-full
                    bg-[#F1DFE1]/60
                    blur-[110px]
                "
            />

            <div className="relative mx-auto max-w-7xl">

                {/* EN-TÊTE */}

                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 25 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: 0.7,
                        ease: "easeOut",
                    }}
                    className="mx-auto mb-14 max-w-3xl text-center md:mb-20"
                >
                    <div className="mb-6 flex items-center justify-center gap-4">

                        <span className="h-px w-9 bg-[#B87550]" />

                        <p
                            className="
                                text-xs
                                font-semibold
                                uppercase
                                tracking-[0.25em]
                                text-[#651D32]
                                sm:text-sm
                            "
                        >
                            Notre Impact
                        </p>

                        <span className="h-px w-9 bg-[#B87550]" />

                    </div>

                    <h2
                        id="stats-title"
                        className="
                            font-title
                            text-4xl
                            font-semibold
                            leading-tight
                            tracking-tight
                            text-[#35101F]
                            sm:text-5xl
                            lg:text-6xl
                        "
                    >
                        L&apos;excellence
                        <span className="block text-[#85364D]">
                            en chiffres
                        </span>
                    </h2>

                    <div
                        aria-hidden="true"
                        className="
                            mx-auto
                            mt-7
                            h-[2px]
                            w-20
                            bg-gradient-to-r
                            from-[#B87550]
                            via-[#D4AF37]
                            to-[#B87550]
                        "
                    />

                    <p
                        className="
                            mx-auto
                            mt-7
                            max-w-2xl
                            text-base
                            leading-relaxed
                            text-[#5D4A4A]
                            md:text-lg
                        "
                    >
                        Des premiers pas de notre académie
                        aux expériences de transmission,
                        chaque réalisation participe à
                        construire notre histoire.
                    </p>

                </motion.div>

                {/* CARTES STATISTIQUES */}

                <div
                    className="
                        grid
                        grid-cols-1
                        gap-5
                        sm:grid-cols-2
                        lg:grid-cols-4
                        lg:gap-6
                    "
                >
                    {stats.map((item, index) => (

                        <motion.article
                            key={item.title}
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : {
                                        opacity: 0,
                                        y: 35,
                                    }
                            }
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.2,
                            }}
                            transition={{
                                duration: 0.65,
                                delay: shouldReduceMotion
                                    ? 0
                                    : index * 0.1,
                                ease: "easeOut",
                            }}
                            whileHover={
                                shouldReduceMotion
                                    ? undefined
                                    : {
                                        y: -7,
                                    }
                            }
                            className={`
                                group
                                relative
                                flex
                                min-h-[290px]
                                flex-col
                                items-center
                                justify-center
                                overflow-hidden
                                rounded-[28px]
                                border
                                px-6
                                py-10
                                text-center
                                shadow-[0_16px_45px_rgba(53,16,31,0.10)]
                                transition-shadow
                                duration-300
                                hover:shadow-[0_25px_55px_rgba(53,16,31,0.18)]
                                ${item.cardClass}
                            `}
                        >

                            {/* LUMIÈRE DÉCORATIVE */}

                            <div
                                aria-hidden="true"
                                className={`
                                    pointer-events-none
                                    absolute
                                    -right-14
                                    -top-14
                                    h-44
                                    w-44
                                    rounded-full
                                    blur-3xl
                                    ${item.glowClass}
                                `}
                            />

                            {/* NUMÉRO */}

                            <div
                                className={`
                                    relative
                                    z-10
                                    font-title
                                    text-6xl
                                    font-semibold
                                    leading-none
                                    tracking-tight
                                    sm:text-7xl
                                    ${item.numberClass}
                                `}
                            >
                                {item.number}
                            </div>

                            {/* SÉPARATEUR */}

                            <div
                                aria-hidden="true"
                                className={`
                                    relative
                                    z-10
                                    my-6
                                    h-[2px]
                                    w-12
                                    transition-all
                                    duration-300
                                    group-hover:w-20
                                    ${item.accentClass}
                                `}
                            />

                            {/* TITRE */}

                            <h3
                                className="
                                    relative
                                    z-10
                                    max-w-[230px]
                                    text-lg
                                    font-semibold
                                    leading-snug
                                    md:text-xl
                                "
                            >
                                {item.title}
                            </h3>

                            {/* DESCRIPTION */}

                            <p
                                className={`
                                    relative
                                    z-10
                                    mt-4
                                    max-w-[230px]
                                    text-sm
                                    leading-relaxed
                                    ${item.descriptionClass}
                                `}
                            >
                                {item.description}
                            </p>

                        </motion.article>

                    ))}
                </div>

                {/* SIGNATURE INFÉRIEURE */}

                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 15 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.7,
                        delay: 0.25,
                    }}
                    className="
                        mx-auto
                        mt-14
                        flex
                        max-w-2xl
                        flex-col
                        items-center
                        gap-4
                        text-center
                    "
                >

                    <span
                        aria-hidden="true"
                        className="
                            h-px
                            w-16
                            bg-[#B87550]/60
                        "
                    />

                    <p
                        className="
                            font-title
                            text-lg
                            italic
                            leading-relaxed
                            text-[#651D32]
                            md:text-xl
                        "
                    >
                        L&apos;art de connaître, de comprendre
                        et de valoriser le vin et les spiritueux.
                    </p>

                </motion.div>

            </div>
        </section>
    );
}