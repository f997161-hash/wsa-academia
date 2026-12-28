"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  Award,
  Users,
  Briefcase,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const points = [
  {
    icon: Award,
    title: "Excellence",
    text: "Des contenus pédagogiques inspirés des standards professionnels et internationaux.",
  },
  {
    icon: Users,
    title: "Expertise",
    text: "Des intervenants et professionnels partageant leur expérience du terrain.",
  },
  {
    icon: Briefcase,
    title: "Approche pratique",
    text: "Des ateliers et des apprentissages orientés vers les réalités du métier.",
  },
  {
    icon: ShieldCheck,
    title: "Engagement qualité",
    text: "Une attention particulière portée à la qualité de la formation et à l'accompagnement.",
  },
  {
    icon: Sparkles,
    title: "Expérience premium",
    text: "Un environnement où l'élégance, la découverte et la performance se rencontrent.",
  },
];

export default function WhyWSA() {
  const shouldReduceMotion = useReducedMotion();

  return (
      <section
          id="why-wsa"
          className="relative overflow-hidden bg-white px-4 py-10 sm:px-8 sm:py-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl">

          {/* EN-TÊTE */}
          <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-7 text-center sm:mb-10 md:mb-14"
          >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B8860B] sm:text-sm sm:tracking-[0.3em]">
                        Nos engagements
                    </span>

            <h2 className="mt-3 font-title text-2xl font-semibold leading-tight text-black sm:mt-4 sm:text-4xl md:text-5xl">
              Pourquoi choisir WSA ?
            </h2>

            <div className="mx-auto mt-4 h-[2px] w-12 bg-gradient-to-r from-[#B8860B] to-[#D4AF37] sm:mt-6 sm:w-16" />
          </motion.div>

          {/* ENGAGEMENTS */}
          <div className="border-t border-[#B8860B]/25">

            {points.map((item, index) => {
              const Icon = item.icon;

              return (
                  <motion.article
                      key={item.title}
                      initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 15 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: shouldReduceMotion ? 0 : index * 0.07,
                      }}
                      className="
                                    group flex items-center gap-3
                                    border-b border-[#B8860B]/25
                                    py-3.5
                                    sm:gap-6 sm:py-6
                                "
                  >
                    {/* ICÔNE */}
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B8860B]/10 transition-colors duration-300 group-hover:bg-[#B8860B]/20 sm:h-12 sm:w-12">
                      <Icon
                          size={19}
                          strokeWidth={1.6}
                          className="text-[#A47B16] sm:h-[21px] sm:w-[21px]"
                          aria-hidden="true"
                      />
                    </div>

                    {/* CONTENU */}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold leading-snug text-[#171717] sm:text-lg">
                        {item.title}
                      </h3>

                      <p className="mt-0.5 text-xs leading-relaxed text-gray-600 sm:mt-1 sm:text-base">
                        {item.text}
                      </p>
                    </div>

                    {/* NUMÉROTATION */}
                    <span className="hidden shrink-0 font-title text-sm italic text-[#B8860B]/70 sm:block">
                                    0{index + 1}
                                </span>

                  </motion.article>
              );
            })}

          </div>

        </div>
      </section>
  );
}