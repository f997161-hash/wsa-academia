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
                className="object-cover scale-105"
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
          w-[300px]
          h-[300px]
          md:w-[550px]
          md:h-[550px]
          rounded-full
          bg-[#D4AF37]/20
          blur-[130px]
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
          w-[300px]
          h-[300px]
          md:w-[550px]
          md:h-[550px]
          rounded-full
          bg-[#D4AF37]/20
          blur-[130px]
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
                        className="max-w-3xl"
                    >

                        <h1
                            className="
                font-title
                text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-7xl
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
                mt-6
                text-[#D4AF37]
                uppercase
                tracking-[0.20em]
                text-xs
                sm:text-sm
              "
                        >
                            Douala • Afrique Centrale • Standards Internationaux
                        </p>

                        <div className="flex flex-wrap gap-3 mt-8">

              <span
                  className="
                  px-4
                  py-2
                  rounded-full
                  bg-white/10
                  backdrop-blur-md
                  border
                  border-white/10
                  text-white
                  text-sm
                "
              >
                🍷 Sommellerie
              </span>

                            <span
                                className="
                  px-4
                  py-2
                  rounded-full
                  bg-white/10
                  backdrop-blur-md
                  border
                  border-white/10
                  text-white
                  text-sm
                "
                            >
                🥃 Spiritueux
              </span>

                            <span
                                className="
                  px-4
                  py-2
                  rounded-full
                  bg-white/10
                  backdrop-blur-md
                  border
                  border-white/10
                  text-white
                  text-sm
                "
                            >
                🎓 Certification Professionnelle
              </span>

                        </div>

                        <p
                            className="
                mt-8
                text-base
                md:text-xl
                text-gray-300
                leading-relaxed
                max-w-2xl
              "
                        >
                            La première académie de sommellerie à vocation
                            sous-régionale dédiée à l'excellence des métiers
                            du vin, des spiritueux et du service professionnel.
                        </p>

                        <div className="flex flex-wrap gap-8 mt-10">

                            <div>
                                <h3 className="text-3xl font-bold text-[#D4AF37]">
                                    10+
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Années d'expérience FMCG
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold text-[#D4AF37]">
                                    1ère
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Académie sous-régionale
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold text-[#D4AF37]">
                                    100%
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Excellence & Passion
                                </p>
                            </div>

                        </div>

                        <div
                            className="
                flex
                flex-col
                gap-4
                mt-12
                max-w-lg
                sm:flex-row
              "
                        >

                            <a
                                href="#programs"
                                className="
                  flex-1
                  text-center
                  bg-[#D4AF37]
                  text-black
                  px-8
                  py-4
                  rounded-full
                  font-bold
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:shadow-[0_0_40px_rgba(212,175,55,0.40)]
                "
                            >
                                Découvrir les formations
                            </a>

                            <a
                                href={`https://wa.me/237677596991?text=${encodeURIComponent(
                                    `Bonjour WSA Academia 🍷,

Je souhaite obtenir davantage d'informations concernant vos formations.

Merci.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                  flex-1
                  text-center
                  border
                  border-[#D4AF37]
                  text-[#D4AF37]
                  px-8
                  py-4
                  rounded-full
                  font-semibold
                  transition-all
                  duration-300
                  hover:bg-[#D4AF37]
                  hover:text-black
                  hover:scale-105
                "
                            >
                                Nous contacter sur WhatsApp
                            </a>

                        </div>

                    </motion.div>

                </div>
            </div>

        </section>
    );
}