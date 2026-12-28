"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  Building2,
  Handshake,
  Globe,
  ShieldCheck,
  Star,
} from "lucide-react";

const partners = [
  {
    icon: Building2,
    title: "Hôtels & Resorts",
  },
  {
    icon: Handshake,
    title: "Entreprises",
  },
  {
    icon: Globe,
    title: "Institutions",
  },
  {
    icon: Award,
    title: "Partenaires Premium",
  },
];

const values = [
  {
    title: "Expertise",
    description: "Formations et accompagnement de haut niveau.",
  },
  {
    title: "Réseau",
    description: "Connexions avec des professionnels et institutions clés.",
  },
  {
    title: "Impact",
    description: "Des collaborations génératrices de valeur durable.",
  },
];

export default function Partners() {
  const shouldReduceMotion = useReducedMotion();

  return (
      <section
          id="partners"
          className="relative py-14 sm:py-20 lg:py-28 overflow-hidden bg-white"
      >
        {/* Décoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-48 h-48 sm:w-72 sm:h-72 bg-[#D4AF37]/10 rounded-full blur-3xl" />

          <div className="absolute bottom-10 right-10 w-48 h-48 sm:w-72 sm:h-72 bg-yellow-200/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">

          {/* En-tête */}
          <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
          >
                    <span className="uppercase tracking-[0.25em] sm:tracking-[0.4em] text-[10px] sm:text-xs text-[#B8860B] font-semibold">
                        Réseau & Confiance
                    </span>

            <h2 className="mt-3 sm:mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111]">
              Nos Partenaires
            </h2>

            <p className="max-w-3xl mx-auto mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg leading-relaxed text-gray-600">
              WSA Cameroun développe un écosystème d'excellence réunissant
              entreprises, établissements hôteliers, institutions et acteurs
              majeurs de l'univers du vin et des spiritueux.
            </p>
          </motion.div>

          {/* Catégories de partenaires */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-8 mt-10 sm:mt-14 lg:mt-20">
            {partners.map((partner, index) => {
              const Icon = partner.icon;

              return (
                  <motion.div
                      key={partner.title}
                      initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 20 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: shouldReduceMotion ? 0 : index * 0.08,
                      }}
                      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                      className="bg-[#FAFAFA] rounded-2xl sm:rounded-[25px] p-4 sm:p-7 lg:p-10 border border-gray-100 text-center"
                  >
                    <div className="w-11 h-11 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl mx-auto bg-gradient-to-br from-[#B8860B] to-[#D4AF37] flex items-center justify-center">
                      <Icon
                          size={21}
                          className="text-black sm:w-6 sm:h-6"
                      />
                    </div>

                    <h3 className="mt-3 sm:mt-5 text-sm sm:text-lg lg:text-xl font-bold text-[#111111]">
                      {partner.title}
                    </h3>

                    <div className="mt-4 sm:mt-6 h-12 sm:h-16 lg:h-20 flex items-center justify-center border border-dashed border-[#D4AF37]/30 rounded-lg text-gray-400 text-[10px] sm:text-xs">
                      Logo partenaire
                    </div>
                  </motion.div>
              );
            })}
          </div>

          {/* Appel aux partenariats */}
          <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 sm:mt-16 lg:mt-24 rounded-2xl sm:rounded-[30px] bg-[#111111] px-5 py-8 sm:p-10 lg:p-14 text-center"
          >
            <ShieldCheck
                size={34}
                className="mx-auto text-[#D4AF37] sm:w-11 sm:h-11"
            />

            <h3 className="mt-4 sm:mt-6 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">
              Construisons des partenariats durables
            </h3>

            <p className="max-w-2xl mx-auto mt-3 sm:mt-5 text-xs sm:text-sm lg:text-base leading-relaxed text-gray-400">
              Nous collaborons avec les organisations qui partagent notre vision
              de l'excellence, de la formation et du développement des talents.
            </p>

            <a
                href="https://wa.me/237677596991?text=Bonjour%20WSA%20Cameroun%2C%20je%20souhaite%20devenir%20partenaire."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex mt-6 sm:mt-8 px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-[#D4AF37] text-black text-sm sm:text-base font-semibold hover:scale-105 transition-transform"
            >
              Devenir partenaire
            </a>
          </motion.div>

          {/* Valeurs du partenariat */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:gap-8 mt-10 sm:mt-14 lg:mt-16">
            {values.map((value, index) => (
                <motion.div
                    key={value.title}
                    initial={
                      shouldReduceMotion
                          ? false
                          : { opacity: 0, y: 15 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : index * 0.08,
                    }}
                    className="text-center"
                >
                  <Star
                      size={18}
                      className="mx-auto text-[#D4AF37] sm:w-6 sm:h-6"
                  />

                  <h4 className="mt-2 sm:mt-4 text-xs sm:text-lg lg:text-xl font-bold text-[#111111]">
                    {value.title}
                  </h4>

                  <p className="mt-1 sm:mt-2 text-[10px] sm:text-sm lg:text-base leading-relaxed text-gray-600">
                    {value.description}
                  </p>
                </motion.div>
            ))}
          </div>

        </div>
      </section>
  );
}