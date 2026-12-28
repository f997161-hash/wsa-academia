"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    const shouldReduceMotion = useReducedMotion();

    const whatsappMessage = encodeURIComponent(
        "Bonjour WSA Academia 🍷,\n\nJe souhaite obtenir davantage d'informations concernant vos formations.\n\nMerci."
    );

    const whatsappUrl = `https://wa.me/237677596991?text=${whatsappMessage}`;

    return (
        <section
            id="home"
            className="
                relative isolate overflow-hidden
                min-h-[auto] md:min-h-screen md:min-h-[100svh]
                bg-[var(--wine-dark)] text-[var(--ivory)]
            "
        >
            {/* IMAGE PRINCIPALE */}

            <div className="absolute inset-0 -z-20">
                <Image
                    src="/images/hero-bg.jpg"
                    alt="Univers de Wines & Spirits Academia"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center brightness-[0.8] saturate-[0.9]"
                />
            </div>

            {/* DÉGRADÉS */}

            <div
                className="
                    absolute inset-0 -z-10
                    bg-gradient-to-r
                    from-[#210D18]/95
                    via-[#35101F]/85
                    to-[#432438]/35
                "
            />

            <div
                className="
                    absolute inset-0 -z-10
                    bg-gradient-to-t
                    from-[#210D18]/80
                    via-transparent
                    to-[#210D18]/30
                "
            />

            {/* LUMIÈRE CHAMPAGNE */}

            <motion.div
                aria-hidden="true"
                animate={
                    shouldReduceMotion
                        ? undefined
                        : { scale: [1, 1.12, 1], opacity: [0.2, 0.4, 0.2] }
                }
                transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute -top-32 -left-32 -z-10
                    h-[220px] w-[220px]
                    md:h-[550px] md:w-[550px]
                    rounded-full bg-[var(--gold-champagne)]/15
                    blur-[90px] md:blur-[130px]
                    pointer-events-none
                "
            />

            {/* LUMIÈRE BORDEAUX */}

            <motion.div
                aria-hidden="true"
                animate={
                    shouldReduceMotion
                        ? undefined
                        : { scale: [1.15, 1, 1.15], opacity: [0.35, 0.55, 0.35] }
                }
                transition={{
                    duration: 11,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    absolute -bottom-40 -right-32 -z-10
                    h-[250px] w-[250px]
                    md:h-[600px] md:w-[600px]
                    rounded-full bg-[var(--wine-light)]/30
                    blur-[100px] md:blur-[140px]
                    pointer-events-none
                "
            />

            {/* CONTENU */}

            <div
                className="
                    relative z-10 mx-auto
                    flex w-full max-w-7xl items-center
                    px-5 pt-28 pb-12
                    sm:px-8 sm:pt-32
                    md:min-h-screen md:min-h-[100svh]
                    md:px-12 md:pt-36 md:pb-24
                "
            >
                <motion.div
                    initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 35 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="w-full max-w-3xl"
                >

                    {/* LABEL */}

                    <div
                        className="
                            mb-4 md:mb-6
                            flex flex-wrap items-center gap-2 md:gap-3
                        "
                    >
                        <span
                            className="
                                h-[2px] w-7 sm:w-9 md:w-12
                                bg-[var(--gold-champagne)]
                            "
                        />

                        <span
                            className="
                                text-[9px] sm:text-[10px] md:text-xs
                                font-semibold uppercase
                                tracking-[0.13em] sm:tracking-[0.2em]
                                text-[var(--gold-champagne)]
                            "
                        >
                            L&apos;art du vin et des spiritueux
                        </span>
                    </div>

                    {/* TITRE */}

                    <h1
                        className="
                            font-title font-semibold
                            text-[clamp(2.15rem,8vw,3.2rem)]
                            md:text-[clamp(3.5rem,5.2vw,4.5rem)]
                            leading-[1.04] md:leading-[1.12]
                            tracking-[-0.035em]
                        "
                    >
                        <span className="block text-[var(--ivory)]">
                            WINES{" "}
                            <span
                                className="
                                    inline-block align-baseline
                                    text-[0.65em] font-normal italic
                                    tracking-normal text-[var(--gold-champagne)]
                                "
                            >
                                &amp;
                            </span>
                        </span>

                        <span className="block text-[var(--ivory)]">
                            SPIRITS
                        </span>

                        <span className="gold-gradient mt-1 md:mt-2 block">
                            ACADEMIA
                        </span>
                    </h1>

                    {/* SIGNATURE GÉOGRAPHIQUE */}

                    <div
                        className="
                            mt-4 md:mt-7
                            flex flex-wrap items-center
                            gap-x-2 md:gap-x-3 gap-y-1.5
                            text-[8px] sm:text-[10px] md:text-xs
                            font-semibold uppercase
                            tracking-[0.1em] md:tracking-[0.2em]
                            text-[var(--gold-champagne)]
                        "
                    >
                        <span>YAOUNDÉ</span>

                        <span className="h-1 w-1 rounded-full bg-[var(--copper-light)]" />

                        <span>AFRIQUE CENTRALE</span>

                        <span className="h-1 w-1 rounded-full bg-[var(--copper-light)]" />

                        <span>STANDARDS INTERNATIONAUX</span>
                    </div>

                    {/* PRÉSENTATION */}

                    <p
                        className="
                            mt-4 md:mt-8
                            max-w-2xl
                            text-[13px] sm:text-sm md:text-xl
                            leading-[1.55] md:leading-[1.8]
                            text-[#F1E8DB]
                        "
                    >
                        La première académie de sommellerie à vocation
                        sous-régionale dédiée à l&apos;excellence des métiers
                        du vin, des spiritueux et du service professionnel.
                    </p>

                    {/* SÉPARATEUR */}

                    <div
                        className="
                            mt-5 md:mt-8
                            h-px w-16 md:w-24
                            bg-gradient-to-r
                            from-[var(--gold-champagne)] to-transparent
                        "
                    />

                    {/* BOUTONS */}

                    <div
                        className="
                            mt-6 md:mt-10
                            flex w-full max-w-xl
                            flex-row gap-2 sm:gap-4
                        "
                    >
                        <motion.a
                            href="#programs"
                            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                            className="
                                inline-flex flex-1
                                min-h-11 md:min-h-14
                                items-center justify-center
                                rounded-full border
                                border-[var(--gold-champagne)]
                                bg-[var(--gold-champagne)]
                                px-3 sm:px-5 md:px-6
                                py-2.5 md:py-4
                                text-center
                                text-[10px] sm:text-xs md:text-sm
                                font-bold
                                text-[var(--wine-dark)]
                                transition-colors duration-300
                                hover:border-[var(--gold-light)]
                                hover:bg-[var(--gold-light)]
                            "
                        >
                            Découvrir les formations
                        </motion.a>

                        <motion.a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                            className="
                                inline-flex flex-1
                                min-h-11 md:min-h-14
                                items-center justify-center
                                rounded-full border
                                border-[var(--gold-champagne)]/70
                                bg-[var(--wine-dark)]/35
                                px-3 sm:px-5 md:px-6
                                py-2.5 md:py-4
                                text-center
                                text-[10px] sm:text-xs md:text-sm
                                font-semibold
                                text-[var(--gold-champagne)]
                                backdrop-blur-md
                                transition-colors duration-300
                                hover:bg-[var(--gold-champagne)]
                                hover:text-[var(--wine-dark)]
                            "
                        >
                            Nous contacter
                        </motion.a>
                    </div>

                    {/* SIGNATURE INFÉRIEURE */}

                    <div
                        className="
                            mt-6 md:mt-12
                            flex items-center gap-2 md:gap-3
                            opacity-80
                        "
                    >
                        <span
                            className="
                                h-px w-6 md:w-7
                                bg-[var(--copper-light)]
                            "
                        />

                        <p
                            className="
                                text-[8px] sm:text-[10px] md:text-xs
                                uppercase tracking-[0.15em] md:tracking-[0.2em]
                                text-[var(--cream)]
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