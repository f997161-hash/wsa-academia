"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden">

            <Image
                src="/images/hero-bg.jpg"
                alt="WSA Background"
                fill
                priority
                className="object-cover"
            />

            <div className="absolute inset-0 bg-black/75" />

            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />

            <motion.div
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                }}
                className="
                    absolute
                    -top-40
                    -left-40
                    w-[280px]
                    h-[280px]
                    md:w-[500px]
                    md:h-[500px]
                    rounded-full
                    bg-[#D4AF37]/20
                    blur-[120px]
                "
            />

            <motion.div
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.5, 0.2, 0.5],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                }}
                className="
                    absolute
                    -bottom-40
                    -right-40
                    w-[280px]
                    h-[280px]
                    md:w-[500px]
                    md:h-[500px]
                    rounded-full
                    bg-[#D4AF37]/20
                    blur-[120px]
                "
            />

            <div
                className="
                    relative
                    z-10
                    min-h-screen
                    flex
                    items-center
                    pt-32
                    md:pt-20
                    pb-10
                "
            >

                <div className="max-w-7xl mx-auto px-6 md:px-8 w-full">

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="max-w-2xl"
                    >

                        <h1
                            className="
                                font-title
                                text-3xl
                                sm:text-4xl
                                md:text-5xl
                                lg:text-6xl
                                leading-tight
                                font-semibold
                            "
                        >
                            <span className="block text-white">
                                WINES & SPIRITS
                            </span>

                            <span className="block gold-text mt-2">
                                ACADEMIA
                            </span>
                        </h1>

                        <p
                            className="
                                mt-5
                                text-[#D4AF37]
                                uppercase
                                tracking-[0.15em]
                                text-[11px]
                                sm:text-xs
                            "
                        >
                            Douala • Afrique Centrale • Standards Internationaux
                        </p>

                        <p
                            className="
                                mt-8
                                text-base
                                md:text-lg
                                text-gray-300
                                leading-relaxed
                                max-w-xl
                            "
                        >
                            La première académie de sommellerie à vocation
                            sous-régionale dédiée à l'excellence des métiers
                            du vin, des spiritueux et du service professionnel.
                        </p>

                        <div
                            className="
                                flex
                                flex-col
                                gap-3
                                mt-10
                                max-w-md
                                sm:flex-row
                            "
                        >

                            <a
                                href="#about"
                                className="
                                    text-center
                                    bg-[#D4AF37]
                                    text-black
                                    px-6
                                    py-4
                                    rounded-full
                                    font-semibold
                                    hover:scale-105
                                    transition-all
                                "
                            >
                                Découvrir WSA
                            </a>

                            <a
                                href="https://wa.me/237677596991"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    text-center
                                    border
                                    border-[#D4AF37]
                                    text-[#D4AF37]
                                    px-6
                                    py-4
                                    rounded-full
                                    hover:bg-[#D4AF37]
                                    hover:text-black
                                    transition-all
                                "
                            >
                                WhatsApp
                            </a>

                        </div>

                    </motion.div>

                </div>

            </div>

        </section>
    );
}