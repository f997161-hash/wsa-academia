"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
    Eye,
    Target,
    Award,
    BookOpen,
    Heart,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

const values = [
    {
        name: "EXCELLENCE",
        description: "Qualité et rigueur",
        icon: Award,
    },
    {
        name: "TRANSMISSION",
        description: "Partager le savoir",
        icon: BookOpen,
    },
    {
        name: "PASSION",
        description: "Cultiver la curiosité",
        icon: Heart,
    },
    {
        name: "PROFESSIONNALISME",
        description: "Promouvoir les bonnes pratiques",
        icon: ShieldCheck,
    },
];

export default function VisionMissionValues() {
    const shouldReduceMotion = useReducedMotion();

    const reveal = {
        initial: shouldReduceMotion ? false : { opacity: 0, y: 25 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
    };

    return (
        <section
            id="vision"
            aria-labelledby="vmv-title"
            className="
                relative isolate overflow-hidden
                bg-[#F8F3EA]
                px-3 py-10
                sm:px-6 sm:py-14
                md:px-8 md:py-24
                lg:py-28
            "
        >
            {/* DÉCORATIONS */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute -left-40 top-0 -z-10
                    h-[300px] w-[300px] sm:h-[450px] sm:w-[450px]
                    rounded-full bg-[#F1DFE1]/60 blur-[100px]
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute -right-40 bottom-0 -z-10
                    h-[300px] w-[300px] sm:h-[500px] sm:w-[500px]
                    rounded-full bg-[#E8D5A3]/35 blur-[110px]
                "
            />

            <div className="relative mx-auto max-w-7xl">

                {/* EN-TÊTE */}
                <motion.div
                    {...reveal}
                    transition={{ duration: 0.7 }}
                    className="mb-7 text-center sm:mb-12 lg:mb-16"
                >
                    <div className="
                        mb-3 flex items-center justify-center gap-3
                        sm:mb-5 sm:gap-4
                    ">
                        <span className="h-px w-6 sm:w-9 bg-[#B87550]" />

                        <p className="
                            text-[9px] font-semibold uppercase
                            tracking-[0.18em] text-[#651D32]
                            sm:text-xs sm:tracking-[0.3em]
                        ">
                            WINES AND SPIRIT ACADEMIA
                        </p>

                        <span className="h-px w-6 sm:w-9 bg-[#B87550]" />
                    </div>

                    <h2
                        id="vmv-title"
                        className="
                            font-title font-semibold tracking-tight
                            text-2xl leading-tight text-[#35101F]
                            sm:text-4xl md:text-5xl lg:text-6xl
                        "
                    >
                        Mission, vision
                        <span className="block text-[#85364D]">
                            et valeurs
                        </span>
                    </h2>

                    <div className="
                        mx-auto mt-4 h-[2px] w-16
                        bg-gradient-to-r from-[#651D32]
                        via-[#B87550] to-[#D4AF37]
                        sm:mt-6 sm:w-24
                    " />
                </motion.div>

                {/* MISSION ET VISION */}
                <div className="
                    grid grid-cols-2
                    gap-2 sm:gap-5 lg:gap-8
                ">

                    {/* MISSION */}
                    <motion.article
                        {...reveal}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        whileHover={
                            shouldReduceMotion ? undefined : { y: -5 }
                        }
                        className="
                            relative overflow-hidden
                            rounded-xl sm:rounded-2xl lg:rounded-[28px]
                            border border-[#85364D]/40
                            bg-gradient-to-br
                            from-[#651D32] via-[#502033] to-[#35101F]
                            p-3 sm:p-6 lg:p-11
                            text-[#F8F3EA]
                            shadow-[0_15px_40px_rgba(101,29,50,0.15)]
                        "
                    >
                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none absolute
                                -right-12 -top-12
                                h-28 w-28 sm:h-48 sm:w-48
                                rounded-full bg-[#B87550]/20 blur-3xl
                            "
                        />

                        <div className="relative z-10">

                            <div className="
                                mb-3 flex h-9 w-9 items-center justify-center
                                rounded-xl border border-[#E8D5A3]/30
                                bg-[#E8D5A3]/15
                                sm:mb-5 sm:h-14 sm:w-14 sm:rounded-2xl
                            ">
                                <Target
                                    size={20}
                                    strokeWidth={1.6}
                                    className="text-[#F4DF8C] sm:hidden"
                                />
                                <Target
                                    size={28}
                                    strokeWidth={1.6}
                                    className="hidden text-[#F4DF8C] sm:block"
                                />
                            </div>

                            <div className="
                                mb-3 h-[2px] w-7 bg-[#D4AF37]
                                sm:mb-5 sm:w-12
                            " />

                            <h3 className="
                                mb-2 font-title font-semibold
                                text-sm text-[#F4DF8C]
                                sm:mb-4 sm:text-2xl lg:text-4xl
                            ">
                                Notre mission
                            </h3>

                            <p className="
                                text-[10px] leading-relaxed
                                text-[#F8F3EA]
                                sm:text-sm sm:leading-7
                                lg:text-lg lg:leading-[1.9]
                            ">
                                Transmettre, former et développer la culture
                                du vin et des spiritueux à travers des
                                formations, des masterclasses et des
                                expériences de découverte et de dégustation.
                            </p>

                        </div>
                    </motion.article>

                    {/* VISION */}
                    <motion.article
                        {...reveal}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        whileHover={
                            shouldReduceMotion ? undefined : { y: -5 }
                        }
                        className="
                            relative overflow-hidden
                            rounded-xl sm:rounded-2xl lg:rounded-[28px]
                            border border-[#D4AF37]/35
                            bg-gradient-to-br
                            from-[#F4E8D3] via-[#EDE0C8] to-[#E8D5A3]
                            p-3 sm:p-6 lg:p-11
                            text-[#35101F]
                            shadow-[0_15px_40px_rgba(101,29,50,0.10)]
                        "
                    >
                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none absolute
                                -right-12 -top-12
                                h-28 w-28 sm:h-48 sm:w-48
                                rounded-full bg-[#D4AF37]/25 blur-3xl
                            "
                        />

                        <div className="relative z-10">

                            <div className="
                                mb-3 flex h-9 w-9 items-center justify-center
                                rounded-xl border border-[#651D32]/15
                                bg-[#651D32]/10
                                sm:mb-5 sm:h-14 sm:w-14 sm:rounded-2xl
                            ">
                                <Eye
                                    size={20}
                                    strokeWidth={1.6}
                                    className="text-[#651D32] sm:hidden"
                                />
                                <Eye
                                    size={28}
                                    strokeWidth={1.6}
                                    className="hidden text-[#651D32] sm:block"
                                />
                            </div>

                            <div className="
                                mb-3 h-[2px] w-7 bg-[#651D32]
                                sm:mb-5 sm:w-12
                            " />

                            <h3 className="
                                mb-2 font-title font-semibold
                                text-sm text-[#651D32]
                                sm:mb-4 sm:text-2xl lg:text-4xl
                            ">
                                Notre vision
                            </h3>

                            <p className="
                                text-[10px] leading-relaxed
                                text-[#35101F]
                                sm:text-sm sm:leading-7
                                lg:text-lg lg:leading-[1.9]
                            ">
                                Devenir une référence dans la formation
                                et la transmission du savoir autour du
                                vin et des spiritueux.
                            </p>

                        </div>
                    </motion.article>

                </div>

                {/* NOS VALEURS */}
                <div className="mt-10 sm:mt-16 lg:mt-24">

                    <motion.div
                        {...reveal}
                        transition={{ duration: 0.7 }}
                        className="mb-5 text-center sm:mb-9"
                    >
                        <Sparkles
                            size={20}
                            strokeWidth={1.5}
                            className="mx-auto mb-2 text-[#B87550] sm:mb-4 sm:h-7 sm:w-7"
                        />

                        <h3 className="
                            font-title font-semibold tracking-wide
                            text-xl text-[#651D32]
                            sm:text-3xl lg:text-4xl
                        ">
                            NOS VALEURS
                        </h3>

                        <div className="
                            mx-auto mt-3 h-[2px] w-12 bg-[#B87550]
                            sm:mt-5 sm:w-16
                        " />
                    </motion.div>

                    {/* GRILLE DES VALEURS */}
                    <div className="
                        grid grid-cols-2
                        gap-2 sm:gap-4 lg:gap-6
                    ">
                        {values.map((value, index) => {
                            const Icon = value.icon;

                            return (
                                <motion.article
                                    key={value.name}
                                    {...reveal}
                                    transition={{
                                        duration: 0.6,
                                        delay: shouldReduceMotion
                                            ? 0
                                            : index * 0.08,
                                    }}
                                    whileHover={
                                        shouldReduceMotion
                                            ? undefined
                                            : { y: -4 }
                                    }
                                    className="
                                        group flex min-h-[105px]
                                        flex-row items-center
                                        gap-2 sm:gap-4
                                        overflow-hidden
                                        rounded-xl sm:rounded-2xl
                                        border border-[#651D32]/10
                                        bg-[#F1DFE1]
                                        p-2.5 sm:p-5 lg:p-7
                                        shadow-[0_10px_25px_rgba(101,29,50,0.05)]
                                        transition-colors duration-300
                                        hover:border-[#B87550]/40
                                        hover:bg-[#EBD5D9]
                                    "
                                >
                                    <div className="
                                        flex h-8 w-8 shrink-0
                                        items-center justify-center
                                        rounded-full bg-[#651D32]/10
                                        sm:h-12 sm:w-12
                                    ">
                                        <Icon
                                            size={17}
                                            strokeWidth={1.7}
                                            className="
                                                text-[#651D32]
                                                sm:h-6 sm:w-6
                                            "
                                        />
                                    </div>

                                    <div className="min-w-0">
                                        <h4 className="
                                            text-[9px] font-bold
                                            uppercase tracking-tight
                                            leading-tight text-[#651D32]
                                            sm:text-xs sm:tracking-wider
                                            lg:text-base
                                        ">
                                            {value.name}
                                        </h4>

                                        <p className="
                                            mt-1 font-title italic
                                            text-[10px] leading-tight
                                            text-[#684257]
                                            sm:text-sm lg:text-lg
                                        ">
                                            {value.description}
                                        </p>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>

                </div>

                {/* SIGNATURE WSA */}
                <motion.div
                    {...reveal}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="mt-8 sm:mt-14 lg:mt-20"
                >
                    <div className="
                        relative mx-auto max-w-5xl
                        overflow-hidden
                        rounded-xl sm:rounded-2xl lg:rounded-[28px]
                        border border-[#D4AF37]/25
                        bg-gradient-to-br
                        from-[#651D32] via-[#750D28] to-[#35101F]
                        px-4 py-6 sm:px-8 sm:py-10 lg:px-12 lg:py-16
                        text-center
                        shadow-[0_20px_50px_rgba(101,29,50,0.18)]
                    ">
                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none absolute
                                -right-16 -top-16
                                h-40 w-40 sm:h-64 sm:w-64
                                rounded-full bg-[#D4AF37]/15 blur-[70px]
                            "
                        />

                        <div className="relative z-10">

                            <p className="
                                mb-3 text-[9px] font-semibold
                                uppercase tracking-[0.2em]
                                text-[#E8D5A3]
                                sm:mb-5 sm:text-xs sm:tracking-[0.3em]
                            ">
                                SIGNATURE WSA
                            </p>

                            <div className="
                                mx-auto mb-3 h-px w-12
                                bg-[#D4AF37] sm:mb-5 sm:w-20
                            " />

                            <p className="
                                mx-auto max-w-3xl
                                font-title italic
                                text-base leading-relaxed
                                text-[#F8F3EA]
                                sm:text-2xl md:text-3xl lg:text-4xl
                            ">
                                L&apos;art de connaître, de comprendre
                                et de valoriser le vin et les spiritueux.
                            </p>

                            <div className="
                                mx-auto mt-3 h-px w-12
                                bg-[#D4AF37] sm:mt-5 sm:w-20
                            " />

                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}