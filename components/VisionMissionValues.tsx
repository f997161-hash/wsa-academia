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
        description: "qualité et rigueur",
        icon: Award,
    },
    {
        name: "TRANSMISSION",
        description: "partager le savoir",
        icon: BookOpen,
    },
    {
        name: "PASSION",
        description: "cultiver la curiosité",
        icon: Heart,
    },
    {
        name: "PROFESSIONNALISME",
        description: "promouvoir les bonnes pratiques",
        icon: ShieldCheck,
    },
];

export default function VisionMissionValues() {
    const shouldReduceMotion = useReducedMotion();

    const reveal = {
        initial: shouldReduceMotion
            ? false
            : { opacity: 0, y: 35 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
    };

    return (
        <section
            id="vision"
            aria-labelledby="vmv-title"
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
            {/* =====================================
                DÉCORATIONS DE FOND
            ===================================== */}

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    -left-40
                    top-0
                    -z-10
                    h-[450px]
                    w-[450px]
                    rounded-full
                    bg-[#F1DFE1]/60
                    blur-[100px]
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    -right-40
                    bottom-0
                    -z-10
                    h-[500px]
                    w-[500px]
                    rounded-full
                    bg-[#E8D5A3]/35
                    blur-[110px]
                "
            />

            <div className="relative mx-auto max-w-7xl">

                {/* =====================================
                    EN-TÊTE
                ===================================== */}

                <motion.div
                    {...reveal}
                    transition={{ duration: 0.7 }}
                    className="mb-16 text-center md:mb-20"
                >
                    <div
                        className="
                            mb-6
                            flex
                            items-center
                            justify-center
                            gap-4
                        "
                    >
                        <span className="h-px w-9 bg-[#B87550]" />

                        <p
                            className="
                                text-xs
                                font-semibold
                                uppercase
                                tracking-[0.2em]
                                text-[#651D32]
                                sm:text-sm
                                sm:tracking-[0.3em]
                            "
                        >
                            WINES AND SPIRIT ACADEMIA
                        </p>

                        <span className="h-px w-9 bg-[#B87550]" />
                    </div>

                    <h2
                        id="vmv-title"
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
                        Mission, vision
                        <span className="block text-[#85364D]">
                            et valeurs
                        </span>
                    </h2>

                    <div
                        aria-hidden="true"
                        className="
                            mx-auto
                            mt-7
                            h-[2px]
                            w-24
                            bg-gradient-to-r
                            from-[#651D32]
                            via-[#B87550]
                            to-[#D4AF37]
                        "
                    />
                </motion.div>

                {/* =====================================
                    MISSION ET VISION
                ===================================== */}

                <div
                    className="
                        grid
                        grid-cols-1
                        gap-6
                        lg:grid-cols-2
                        lg:gap-8
                    "
                >

                    {/* NOTRE MISSION */}

                    <motion.article
                        {...reveal}
                        transition={{
                            duration: 0.7,
                            delay: 0.1,
                        }}
                        whileHover={
                            shouldReduceMotion
                                ? undefined
                                : { y: -6 }
                        }
                        className="
                            relative
                            overflow-hidden
                            rounded-[28px]
                            border
                            border-[#85364D]/40
                            bg-gradient-to-br
                            from-[#651D32]
                            via-[#502033]
                            to-[#35101F]
                            p-7
                            text-[#F8F3EA]
                            shadow-[0_20px_60px_rgba(101,29,50,0.18)]
                            sm:p-9
                            lg:p-11
                        "
                    >
                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none
                                absolute
                                -right-16
                                -top-16
                                h-56
                                w-56
                                rounded-full
                                bg-[#B87550]/20
                                blur-3xl
                            "
                        />

                        <div className="relative z-10">

                            <div
                                className="
                                    mb-8
                                    flex
                                    h-16
                                    w-16
                                    items-center
                                    justify-center
                                    rounded-2xl
                                    border
                                    border-[#E8D5A3]/30
                                    bg-[#E8D5A3]/15
                                "
                            >
                                <Target
                                    size={30}
                                    strokeWidth={1.6}
                                    className="text-[#F4DF8C]"
                                    aria-hidden="true"
                                />
                            </div>

                            <div
                                aria-hidden="true"
                                className="
                                    mb-6
                                    h-[2px]
                                    w-14
                                    bg-[#D4AF37]
                                "
                            />

                            <h3
                                className="
                                    font-title
                                    mb-6
                                    text-3xl
                                    font-semibold
                                    text-[#F4DF8C]
                                    sm:text-4xl
                                "
                            >
                                Notre mission
                            </h3>

                            <p
                                className="
                                    text-base
                                    leading-[1.9]
                                    text-[#F8F3EA]
                                    sm:text-lg
                                "
                            >
                                Transmettre, former et développer
                                la culture du vin et des spiritueux
                                à travers des formations pédagogiques,
                                des masterclasses et des expériences
                                de découverte et de dégustation.
                            </p>

                        </div>
                    </motion.article>

                    {/* NOTRE VISION */}

                    <motion.article
                        {...reveal}
                        transition={{
                            duration: 0.7,
                            delay: 0.2,
                        }}
                        whileHover={
                            shouldReduceMotion
                                ? undefined
                                : { y: -6 }
                        }
                        className="
                            relative
                            overflow-hidden
                            rounded-[28px]
                            border
                            border-[#D4AF37]/35
                            bg-gradient-to-br
                            from-[#F4E8D3]
                            via-[#EDE0C8]
                            to-[#E8D5A3]
                            p-7
                            text-[#35101F]
                            shadow-[0_20px_60px_rgba(101,29,50,0.10)]
                            sm:p-9
                            lg:p-11
                        "
                    >
                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none
                                absolute
                                -right-16
                                -top-16
                                h-56
                                w-56
                                rounded-full
                                bg-[#D4AF37]/25
                                blur-3xl
                            "
                        />

                        <div className="relative z-10">

                            <div
                                className="
                                    mb-8
                                    flex
                                    h-16
                                    w-16
                                    items-center
                                    justify-center
                                    rounded-2xl
                                    border
                                    border-[#651D32]/15
                                    bg-[#651D32]/10
                                "
                            >
                                <Eye
                                    size={30}
                                    strokeWidth={1.6}
                                    className="text-[#651D32]"
                                    aria-hidden="true"
                                />
                            </div>

                            <div
                                aria-hidden="true"
                                className="
                                    mb-6
                                    h-[2px]
                                    w-14
                                    bg-[#651D32]
                                "
                            />

                            <h3
                                className="
                                    font-title
                                    mb-6
                                    text-3xl
                                    font-semibold
                                    text-[#651D32]
                                    sm:text-4xl
                                "
                            >
                                Notre vision
                            </h3>

                            <p
                                className="
                                    text-base
                                    leading-[1.9]
                                    text-[#35101F]
                                    sm:text-lg
                                "
                            >
                                Devenir une référence dans
                                la formation et la transmission
                                du savoir autour du vin
                                et des spiritueux.
                            </p>

                        </div>
                    </motion.article>

                </div>

                {/* =====================================
                    NOS VALEURS
                ===================================== */}

                <div className="mt-20 md:mt-28">

                    <motion.div
                        {...reveal}
                        transition={{ duration: 0.7 }}
                        className="mb-12 text-center"
                    >
                        <div
                            className="
                                mb-5
                                flex
                                items-center
                                justify-center
                            "
                        >
                            <Sparkles
                                size={28}
                                strokeWidth={1.5}
                                className="text-[#B87550]"
                                aria-hidden="true"
                            />
                        </div>

                        <h3
                            className="
                                font-title
                                text-3xl
                                font-semibold
                                tracking-wide
                                text-[#651D32]
                                sm:text-4xl
                            "
                        >
                            NOS VALEURS
                        </h3>

                        <div
                            aria-hidden="true"
                            className="
                                mx-auto
                                mt-6
                                h-[2px]
                                w-16
                                bg-[#B87550]
                            "
                        />

                    </motion.div>

                    {/* CARTES DES VALEURS */}

                    <div
                        className="
                            grid
                            grid-cols-1
                            gap-5
                            sm:grid-cols-2
                            lg:gap-6
                        "
                    >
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
                                            : index * 0.1,
                                    }}
                                    whileHover={
                                        shouldReduceMotion
                                            ? undefined
                                            : { y: -5 }
                                    }
                                    className="
                                        group
                                        relative
                                        flex
                                        min-h-[185px]
                                        flex-col
                                        items-center
                                        justify-center
                                        overflow-hidden
                                        rounded-[24px]
                                        border
                                        border-[#651D32]/10
                                        bg-[#F1DFE1]
                                        px-5
                                        py-8
                                        text-center
                                        shadow-[0_12px_35px_rgba(101,29,50,0.06)]
                                        transition-colors
                                        duration-300
                                        hover:border-[#B87550]/40
                                        hover:bg-[#EBD5D9]
                                        sm:px-8
                                    "
                                >
                                    <div
                                        aria-hidden="true"
                                        className="
                                            mb-5
                                            flex
                                            h-12
                                            w-12
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-[#651D32]/10
                                        "
                                    >
                                        <Icon
                                            size={24}
                                            strokeWidth={1.7}
                                            className="text-[#651D32]"
                                        />
                                    </div>

                                    <h4
                                        className="
                                            mb-3
                                            text-sm
                                            font-bold
                                            uppercase
                                            tracking-[0.12em]
                                            text-[#651D32]
                                            sm:text-base
                                        "
                                    >
                                        {value.name}
                                    </h4>

                                    <p
                                        className="
                                            font-title
                                            text-lg
                                            italic
                                            leading-relaxed
                                            text-[#684257]
                                            sm:text-xl
                                        "
                                    >
                                        {value.description}
                                    </p>

                                </motion.article>
                            );
                        })}
                    </div>

                </div>

                {/* =====================================
                    SIGNATURE OFFICIELLE WSA
                ===================================== */}

                <motion.div
                    {...reveal}
                    transition={{
                        duration: 0.8,
                        delay: 0.1,
                    }}
                    className="mt-20 md:mt-28"
                >

                    <div
                        className="
                            relative
                            mx-auto
                            max-w-5xl
                            overflow-hidden
                            rounded-[28px]
                            border
                            border-[#D4AF37]/25
                            bg-gradient-to-br
                            from-[#651D32]
                            via-[#750D28]
                            to-[#35101F]
                            px-6
                            py-12
                            text-center
                            shadow-[0_25px_70px_rgba(101,29,50,0.20)]
                            sm:px-12
                            md:py-16
                        "
                    >

                        {/* LUMIÈRE DÉCORATIVE */}

                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none
                                absolute
                                -right-20
                                -top-20
                                h-64
                                w-64
                                rounded-full
                                bg-[#D4AF37]/15
                                blur-[80px]
                            "
                        />

                        <div className="relative z-10">

                            <p
                                className="
                                    mb-7
                                    text-xs
                                    font-semibold
                                    uppercase
                                    tracking-[0.3em]
                                    text-[#E8D5A3]
                                    sm:text-sm
                                "
                            >
                                SIGNATURE WSA
                            </p>

                            <div
                                aria-hidden="true"
                                className="
                                    mx-auto
                                    mb-7
                                    h-px
                                    w-20
                                    bg-[#D4AF37]
                                "
                            />

                            <p
                                className="
                                    font-title
                                    mx-auto
                                    max-w-3xl
                                    text-2xl
                                    italic
                                    leading-[1.6]
                                    text-[#F8F3EA]
                                    sm:text-3xl
                                    md:text-4xl
                                "
                            >
                                L&apos;art de connaître, de comprendre
                                et de valoriser le vin et les spiritueux.
                            </p>

                            <div
                                aria-hidden="true"
                                className="
                                    mx-auto
                                    mt-9
                                    h-px
                                    w-20
                                    bg-[#D4AF37]
                                "
                            />

                        </div>
                    </div>

                </motion.div>

            </div>
        </section>
    );
}