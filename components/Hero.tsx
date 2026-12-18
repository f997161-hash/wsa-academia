"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    const shouldReduceMotion = useReducedMotion();

    const whatsappMessage = encodeURIComponent(
        "Bonjour WSA Academia 🍷,\n\nJe souhaite obtenir davantage d'informations concernant vos formations.\n\nMerci."
    );

    const whatsappUrl =
        `https://wa.me/237677596991?text=${whatsappMessage}`;

    return (
        <section
            id="home"
            className="
                relative
                isolate
                min-h-screen
                min-h-[100svh]
                overflow-hidden
                bg-[var(--wine-dark)]
                text-[var(--ivory)]
            "
        >
            {/* =====================================
                IMAGE PRINCIPALE
            ===================================== */}

            <div className="absolute inset-0 -z-20">
                <Image
                    src="/images/hero-bg.jpg"
                    alt="Univers de Wines & Spirits Academia"
                    fill
                    priority
                    sizes="100vw"
                    className="
                        object-cover
                        object-center
                        brightness-[0.8]
                        saturate-[0.9]
                    "
                />
            </div>

            {/* =====================================
                DÉGRADÉS CINÉMATOGRAPHIQUES
            ===================================== */}

            <div
                className="
                    absolute
                    inset-0
                    -z-10
                    bg-gradient-to-r
                    from-[#210D18]/95
                    via-[#35101F]/85
                    to-[#432438]/35
                "
            />

            <div
                className="
                    absolute
                    inset-0
                    -z-10
                    bg-gradient-to-t
                    from-[#210D18]/80
                    via-transparent
                    to-[#210D18]/30
                "
            />

            {/* =====================================
                LUMIÈRE CHAMPAGNE
            ===================================== */}

            <motion.div
                aria-hidden="true"
                animate={
                    shouldReduceMotion
                        ? undefined
                        : {
                            scale: [1, 1.12, 1],
                            opacity: [0.2, 0.4, 0.2],
                        }
                }
                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute
                    -top-32
                    -left-32
                    -z-10
                    h-[300px]
                    w-[300px]
                    md:h-[550px]
                    md:w-[550px]
                    rounded-full
                    bg-[var(--gold-champagne)]/15
                    blur-[100px]
                    md:blur-[130px]
                    pointer-events-none
                "
            />

            {/* =====================================
                LUMIÈRE BORDEAUX
            ===================================== */}

            <motion.div
                aria-hidden="true"
                animate={
                    shouldReduceMotion
                        ? undefined
                        : {
                            scale: [1.15, 1, 1.15],
                            opacity: [0.35, 0.55, 0.35],
                        }
                }
                transition={{
                    duration: 11,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute
                    -bottom-40
                    -right-32
                    -z-10
                    h-[350px]
                    w-[350px]
                    md:h-[600px]
                    md:w-[600px]
                    rounded-full
                    bg-[var(--wine-light)]/30
                    blur-[110px]
                    md:blur-[140px]
                    pointer-events-none
                "
            />

            {/* =====================================
                CONTENU PRINCIPAL
            ===================================== */}

            <div
                className="
                    relative
                    z-10
                    mx-auto
                    flex
                    min-h-screen
                    min-h-[100svh]
                    w-full
                    max-w-7xl
                    items-center
                    px-5
                    pt-32
                    pb-16
                    sm:px-8
                    md:pt-36
                    md:pb-24
                    lg:px-12
                "
            >
                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 35 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.9,
                        ease: "easeOut",
                    }}
                    className="w-full max-w-3xl"
                >

                    {/* =====================================
                        LABEL SUPÉRIEUR
                    ===================================== */}

                    <div
                        className="
                            mb-6
                            flex
                            flex-wrap
                            items-center
                            gap-3
                        "
                    >
                        <span
                            className="
                                h-[2px]
                                w-9
                                bg-[var(--gold-champagne)]
                                sm:w-12
                            "
                        />

                        <span
                            className="
                                text-[10px]
                                font-semibold
                                uppercase
                                tracking-[0.16em]
                                text-[var(--gold-champagne)]
                                sm:text-xs
                                sm:tracking-[0.25em]
                            "
                        >
                            L&apos;art du vin et des spiritueux
                        </span>
                    </div>

                    {/* =====================================
                        TITRE PRINCIPAL
                        VERSION PLUS ÉLÉGANTE
                    ===================================== */}

                    <h1
                        className="
                            font-title
                            text-[clamp(2.15rem,5.2vw,4.5rem)]
                            font-semibold
                            leading-[1.12]
                            tracking-[-0.025em]
                        "
                    >

                        {/* WINES & */}

                        <span
                            className="
                                block
                                text-[var(--ivory)]
                            "
                        >
                            WINES{" "}

                            <span
                                className="
                                    inline-block
                                    align-baseline
                                    text-[0.65em]
                                    font-normal
                                    italic
                                    tracking-normal
                                    text-[var(--gold-champagne)]
                                "
                            >
                                &amp;
                            </span>
                        </span>

                        {/* SPIRITS */}

                        <span
                            className="
                                block
                                text-[var(--ivory)]
                            "
                        >
                            SPIRITS
                        </span>

                        {/* ACADEMIA */}

                        <span
                            className="
                                gold-gradient
                                mt-2
                                block
                            "
                        >
                            ACADEMIA
                        </span>

                    </h1>

                    {/* =====================================
                        SIGNATURE GÉOGRAPHIQUE
                    ===================================== */}

                    <div
                        className="
                            mt-7
                            flex
                            flex-wrap
                            items-center
                            gap-x-3
                            gap-y-2
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.12em]
                            text-[var(--gold-champagne)]
                            sm:text-xs
                            sm:tracking-[0.2em]
                        "
                    >
                        <span>DOUALA</span>

                        <span
                            className="
                                h-1
                                w-1
                                rounded-full
                                bg-[var(--copper-light)]
                            "
                        />

                        <span>AFRIQUE CENTRALE</span>

                        <span
                            className="
                                h-1
                                w-1
                                rounded-full
                                bg-[var(--copper-light)]
                            "
                        />

                        <span>STANDARDS INTERNATIONAUX</span>
                    </div>

                    {/* =====================================
                        TEXTE DE PRÉSENTATION
                    ===================================== */}

                    <p
                        className="
                            mt-8
                            max-w-2xl
                            text-base
                            leading-relaxed
                            text-[#F1E8DB]
                            sm:text-lg
                            md:text-xl
                            md:leading-[1.8]
                        "
                    >
                        La première académie de sommellerie
                        à vocation sous-régionale dédiée à
                        l&apos;excellence des métiers du vin,
                        des spiritueux et du service professionnel.
                    </p>

                    {/* =====================================
                        SÉPARATEUR
                    ===================================== */}

                    <div
                        aria-hidden="true"
                        className="
                            mt-8
                            h-px
                            w-24
                            bg-gradient-to-r
                            from-[var(--gold-champagne)]
                            to-transparent
                        "
                    />

                    {/* =====================================
                        BOUTONS
                    ===================================== */}

                    <div
                        className="
                            mt-10
                            flex
                            w-full
                            max-w-xl
                            flex-col
                            gap-4
                            sm:flex-row
                        "
                    >

                        {/* FORMATIONS */}

                        <motion.a
                            href="#programs"
                            whileHover={
                                shouldReduceMotion
                                    ? undefined
                                    : { y: -3 }
                            }
                            whileTap={
                                shouldReduceMotion
                                    ? undefined
                                    : { scale: 0.98 }
                            }
                            className="
                                inline-flex
                                min-h-14
                                flex-1
                                items-center
                                justify-center
                                rounded-full
                                border
                                border-[var(--gold-champagne)]
                                bg-[var(--gold-champagne)]
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-bold
                                text-[var(--wine-dark)]
                                transition-colors
                                duration-300
                                hover:border-[var(--gold-light)]
                                hover:bg-[var(--gold-light)]
                                focus-visible:outline
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-[var(--gold-light)]
                                sm:text-base
                            "
                        >
                            Découvrir les formations
                        </motion.a>

                        {/* CONTACT WHATSAPP */}

                        <motion.a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={
                                shouldReduceMotion
                                    ? undefined
                                    : { y: -3 }
                            }
                            whileTap={
                                shouldReduceMotion
                                    ? undefined
                                    : { scale: 0.98 }
                            }
                            className="
                                inline-flex
                                min-h-14
                                flex-1
                                items-center
                                justify-center
                                rounded-full
                                border
                                border-[var(--gold-champagne)]/70
                                bg-[var(--wine-dark)]/35
                                px-6
                                py-4
                                text-center
                                text-sm
                                font-semibold
                                text-[var(--gold-champagne)]
                                backdrop-blur-md
                                transition-colors
                                duration-300
                                hover:bg-[var(--gold-champagne)]
                                hover:text-[var(--wine-dark)]
                                focus-visible:outline
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-[var(--gold-light)]
                                sm:text-base
                            "
                        >
                            Nous contacter
                        </motion.a>

                    </div>

                    {/* =====================================
                        SIGNATURE INFÉRIEURE
                    ===================================== */}

                    <div
                        className="
                            mt-12
                            flex
                            items-center
                            gap-3
                            opacity-80
                        "
                    >
                        <span
                            className="
                                h-px
                                w-7
                                bg-[var(--copper-light)]
                            "
                        />

                        <p
                            className="
                                text-[10px]
                                uppercase
                                tracking-[0.2em]
                                text-[var(--cream)]
                                sm:text-xs
                            "
                        >
                            Excellence • Transmission • Passion
                        </p>

                    </div>

                </motion.div>
            </div>
        </section>
    );
}