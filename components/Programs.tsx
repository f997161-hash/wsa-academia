"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from "framer-motion";
import {
    ArrowRight,
    Check,
    X,
    Wine,
    BriefcaseBusiness,
} from "lucide-react";

/* =========================================
   DONNÉES DES FORMATIONS
========================================= */

const programs = [
    {
        title: "Sommelier Professionnel",

        image: "/images/program-sommelier.jpg",

        description:
            "Maîtrisez la dégustation, les accords mets-vins et les standards internationaux du service.",

        details: [
            "Dégustation professionnelle",
            "Accords mets-vins",
            "Service du vin",
            "Œnologie fondamentale",
            "Standards internationaux",
        ],

        career: [
            "Sommelier",
            "Responsable de cave",
            "Conseiller vin",
            "Maître d’hôtel",
        ],

        cardColor: "bg-[#F8F3EA]",
        textColor: "text-[#35101F]",
        descriptionColor: "text-[#654C52]",
        accentColor: "bg-[#651D32]",
        buttonColor: "text-[#651D32]",
        borderColor: "border-[#D4AF37]/30",
        glowColor: "bg-[#D4AF37]/20",
    },

    {
        title: "Caviste Conseil",

        image: "/images/program-caviste.jpg",

        description:
            "Développez une expertise pointue dans la gestion, le conseil et la valorisation des vins.",

        details: [
            "Gestion de cave",
            "Conseil clientèle",
            "Techniques de vente",
            "Merchandising",
            "Valorisation des vins",
        ],

        career: [
            "Caviste",
            "Responsable boutique",
            "Conseiller commercial",
            "Acheteur vins",
        ],

        cardColor: "bg-[#DCE5D7]",
        textColor: "text-[#263529]",
        descriptionColor: "text-[#405447]",
        accentColor: "bg-[#536750]",
        buttonColor: "text-[#354E39]",
        borderColor: "border-[#87977B]/40",
        glowColor: "bg-[#87977B]/30",
    },

    {
        title: "Barman Mixologue",

        image: "/images/program-mixologie.jpg",

        description:
            "Découvrez les techniques modernes de mixologie et l'univers des spiritueux premium.",

        details: [
            "Cocktails classiques",
            "Cocktails premium",
            "Spiritueux",
            "Mixologie moderne",
            "Service bar professionnel",
        ],

        career: [
            "Barman",
            "Chef Barman",
            "Mixologue Professionnel",
            "Consultant Bar",
        ],

        cardColor: "bg-[#F1DFE1]",
        textColor: "text-[#35101F]",
        descriptionColor: "text-[#684257]",
        accentColor: "bg-[#B87550]",
        buttonColor: "text-[#651D32]",
        borderColor: "border-[#B87550]/30",
        glowColor: "bg-[#B87550]/20",
    },
];

type Program = (typeof programs)[number];

/* =========================================
   COMPOSANT PRINCIPAL
========================================= */

export default function Programs() {
    const [selectedProgram, setSelectedProgram] =
        useState<Program | null>(null);

    const shouldReduceMotion = useReducedMotion();

    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);

    /* =====================================
       GESTION DE LA FENÊTRE MODALE
    ===================================== */

    const openProgram = (program: Program) => {
        previousFocusRef.current =
            document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;

        setSelectedProgram(program);
    };

    const closeProgram = () => {
        setSelectedProgram(null);
    };

    /* =====================================
       VERROUILLAGE DU DÉFILEMENT
       ET ACCESSIBILITÉ
    ===================================== */

    useEffect(() => {
        if (!selectedProgram) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const focusTimer = window.setTimeout(() => {
            closeButtonRef.current?.focus();
        }, 0);

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                closeProgram();
            }

            if (event.key === "Tab") {
                const dialog = document.getElementById(
                    "program-details-dialog"
                );

                if (!dialog) return;

                const elements = Array.from(
                    dialog.querySelectorAll<HTMLElement>(
                        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
                    )
                );

                if (elements.length === 0) {
                    event.preventDefault();
                    return;
                }

                const first = elements[0];
                const last = elements[elements.length - 1];

                if (
                    event.shiftKey &&
                    document.activeElement === first
                ) {
                    event.preventDefault();
                    last.focus();
                } else if (
                    !event.shiftKey &&
                    document.activeElement === last
                ) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            window.clearTimeout(focusTimer);

            document.body.style.overflow = previousOverflow;

            document.removeEventListener(
                "keydown",
                handleKeyDown
            );

            previousFocusRef.current?.focus();
        };
    }, [selectedProgram]);

    /* =====================================
       ANIMATIONS
    ===================================== */

    const revealAnimation = {
        initial: shouldReduceMotion
            ? false
            : { opacity: 0, y: 35 },

        whileInView: {
            opacity: 1,
            y: 0,
        },

        viewport: {
            once: true,
            amount: 0.15,
        },
    };

    /* =====================================
       LIEN WHATSAPP
    ===================================== */

    const getWhatsAppUrl = (title: string) => {
        const message =
            `Bonjour WSA Academia 🍷,\n\n` +
            `Je souhaite obtenir des informations concernant ` +
            `la formation "${title}".\n\nMerci.`;

        return (
            `https://wa.me/237677596991?text=` +
            encodeURIComponent(message)
        );
    };

    return (
        <>
            {/* =====================================
                SECTION FORMATIONS
            ===================================== */}

            <section
                id="programs"
                aria-labelledby="programs-title"
                className="
                    relative
                    isolate
                    overflow-hidden
                    bg-gradient-to-br
                    from-[#271721]
                    via-[#432438]
                    to-[#35101F]
                    px-5
                    py-20
                    sm:px-8
                    md:py-28
                    lg:py-32
                "
            >

                {/* LUMIÈRES D'AMBIANCE */}

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none
                        absolute
                        -left-40
                        -top-40
                        -z-10
                        h-[500px]
                        w-[500px]
                        rounded-full
                        bg-[#B87550]/15
                        blur-[130px]
                    "
                />

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none
                        absolute
                        -bottom-40
                        -right-40
                        -z-10
                        h-[500px]
                        w-[500px]
                        rounded-full
                        bg-[#85364D]/30
                        blur-[130px]
                    "
                />

                <div className="relative mx-auto max-w-7xl">

                    {/* =====================================
                        EN-TÊTE
                    ===================================== */}

                    <motion.div
                        {...revealAnimation}
                        transition={{ duration: 0.8 }}
                        className="
                            mx-auto
                            mb-16
                            max-w-3xl
                            text-center
                            md:mb-20
                        "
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

                            <span
                                className="
                                    h-px
                                    w-9
                                    bg-[#B87550]
                                "
                            />

                            <p
                                className="
                                    text-xs
                                    font-semibold
                                    uppercase
                                    tracking-[0.2em]
                                    text-[#E8D5A3]
                                    sm:text-sm
                                    sm:tracking-[0.3em]
                                "
                            >
                                Formations Professionnelles
                            </p>

                            <span
                                className="
                                    h-px
                                    w-9
                                    bg-[#B87550]
                                "
                            />

                        </div>

                        <h2
                            id="programs-title"
                            className="
                                font-title
                                text-4xl
                                font-semibold
                                leading-tight
                                text-[#F8F3EA]
                                sm:text-5xl
                                lg:text-6xl
                            "
                        >
                            L&apos;Excellence des
                            <span
                                className="
                                    mt-2
                                    block
                                    text-[#E8D5A3]
                                "
                            >
                                Métiers du Vin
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
                                mt-8
                                max-w-3xl
                                text-base
                                leading-[1.9]
                                text-[#E8DDE1]
                                md:text-lg
                            "
                        >
                            Des parcours de formation conçus selon
                            les standards internationaux afin de former
                            la nouvelle génération d’experts du vin,
                            des spiritueux et du service premium.
                        </p>

                    </motion.div>

                    {/* =====================================
                        CARTES DES FORMATIONS
                    ===================================== */}

                    <div
                        className="
                            grid
                            grid-cols-1
                            gap-7
                            md:grid-cols-2
                            lg:grid-cols-3
                            lg:gap-8
                        "
                    >

                        {programs.map((program, index) => (

                            <motion.article
                                key={program.title}
                                {...revealAnimation}
                                transition={{
                                    duration: 0.7,
                                    delay: shouldReduceMotion
                                        ? 0
                                        : index * 0.12,
                                }}
                                whileHover={
                                    shouldReduceMotion
                                        ? undefined
                                        : { y: -8 }
                                }
                                className={`
                                    group
                                    relative
                                    flex
                                    h-full
                                    flex-col
                                    overflow-hidden
                                    rounded-[28px]
                                    border
                                    shadow-[0_20px_60px_rgba(0,0,0,0.18)]
                                    transition-shadow
                                    duration-300
                                    hover:shadow-[0_25px_70px_rgba(0,0,0,0.28)]
                                    ${program.cardColor}
                                    ${program.borderColor}
                                `}
                            >

                                {/* IMAGE */}

                                <div
                                    className="
                                        relative
                                        h-64
                                        overflow-hidden
                                        sm:h-72
                                        lg:h-64
                                    "
                                >

                                    <Image
                                        src={program.image}
                                        alt={program.title}
                                        fill
                                        sizes="
                                            (max-width: 767px) 100vw,
                                            (max-width: 1023px) 50vw,
                                            33vw
                                        "
                                        className="
                                            object-cover
                                            transition-transform
                                            duration-700
                                            group-hover:scale-105
                                        "
                                    />

                                    {/* DÉGRADÉ PHOTOGRAPHIQUE */}

                                    <div
                                        className="
                                            absolute
                                            inset-0
                                            bg-gradient-to-t
                                            from-[#210D18]/70
                                            via-transparent
                                            to-transparent
                                        "
                                    />

                                    {/* NUMÉRO */}

                                    <span
                                        className="
                                            absolute
                                            left-5
                                            top-5
                                            rounded-full
                                            border
                                            border-white/30
                                            bg-[#35101F]/70
                                            px-4
                                            py-2
                                            text-xs
                                            font-semibold
                                            tracking-widest
                                            text-white
                                            backdrop-blur-md
                                        "
                                    >
                                        0{index + 1}
                                    </span>

                                    {/* ACCENT LUMINEUX */}

                                    <div
                                        aria-hidden="true"
                                        className={`
                                            pointer-events-none
                                            absolute
                                            -bottom-12
                                            -right-12
                                            h-36
                                            w-36
                                            rounded-full
                                            blur-3xl
                                            ${program.glowColor}
                                        `}
                                    />

                                </div>

                                {/* CONTENU */}

                                <div
                                    className="
                                        flex
                                        flex-1
                                        flex-col
                                        p-7
                                        sm:p-8
                                    "
                                >

                                    <div
                                        aria-hidden="true"
                                        className={`
                                            mb-6
                                            h-[3px]
                                            w-12
                                            rounded-full
                                            ${program.accentColor}
                                        `}
                                    />

                                    <h3
                                        className={`
                                            font-title
                                            text-2xl
                                            font-semibold
                                            leading-tight
                                            sm:text-3xl
                                            ${program.textColor}
                                        `}
                                    >
                                        {program.title}
                                    </h3>

                                    <p
                                        className={`
                                            mt-5
                                            flex-1
                                            text-base
                                            leading-[1.8]
                                            ${program.descriptionColor}
                                        `}
                                    >
                                        {program.description}
                                    </p>

                                    {/* BOUTON DÉCOUVRIR */}

                                    <button
                                        type="button"
                                        onClick={() => openProgram(program)}
                                        aria-label={
                                            `Découvrir la formation ${program.title}`
                                        }
                                        className={`
                                            mt-8
                                            inline-flex
                                            min-h-11
                                            w-fit
                                            items-center
                                            gap-3
                                            rounded-full
                                            font-semibold
                                            transition-all
                                            duration-300
                                            group-hover:gap-5
                                            ${program.buttonColor}
                                        `}
                                    >

                                        <span>Découvrir la formation</span>

                                        <ArrowRight
                                            size={19}
                                            strokeWidth={2}
                                            aria-hidden="true"
                                        />

                                    </button>

                                </div>

                            </motion.article>

                        ))}

                    </div>

                </div>

            </section>

            {/* =====================================
                FENÊTRE DÉTAILS FORMATION
            ===================================== */}

            <AnimatePresence>

                {selectedProgram && (

                    <motion.div
                        key="program-modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) {
                                closeProgram();
                            }
                        }}
                        className="
                            fixed
                            inset-0
                            z-[9999]
                            flex
                            items-center
                            justify-center
                            overflow-y-auto
                            bg-[#210D18]/85
                            px-4
                            py-6
                            backdrop-blur-md
                            sm:px-6
                        "
                    >

                        <motion.div
                            id="program-details-dialog"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="program-modal-title"
                            tabIndex={-1}
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : {
                                        opacity: 0,
                                        scale: 0.95,
                                        y: 25,
                                    }
                            }
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0,
                            }}
                            exit={
                                shouldReduceMotion
                                    ? { opacity: 0 }
                                    : {
                                        opacity: 0,
                                        scale: 0.95,
                                        y: 15,
                                    }
                            }
                            transition={{ duration: 0.25 }}
                            className="
                                relative
                                my-auto
                                max-h-[90vh]
                                max-h-[90dvh]
                                w-full
                                max-w-2xl
                                overflow-y-auto
                                overscroll-contain
                                rounded-[28px]
                                border
                                border-[#D4AF37]/30
                                bg-[#F8F3EA]
                                p-6
                                text-[#35101F]
                                shadow-[0_30px_100px_rgba(0,0,0,0.35)]
                                sm:p-8
                                md:p-10
                            "
                        >

                            {/* DÉCORATION */}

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
                                    bg-[#E8D5A3]/40
                                    blur-[70px]
                                "
                            />

                            <div className="relative z-10">

                                {/* EN-TÊTE MODALE */}

                                <div
                                    className="
                                        flex
                                        items-start
                                        justify-between
                                        gap-4
                                    "
                                >

                                    <div>

                                        <p
                                            className="
                                                mb-3
                                                text-xs
                                                font-semibold
                                                uppercase
                                                tracking-[0.2em]
                                                text-[#85364D]
                                            "
                                        >
                                            Formation professionnelle
                                        </p>

                                        <h3
                                            id="program-modal-title"
                                            className="
                                                font-title
                                                text-2xl
                                                font-semibold
                                                leading-tight
                                                text-[#35101F]
                                                sm:text-3xl
                                                md:text-4xl
                                            "
                                        >
                                            {selectedProgram.title}
                                        </h3>

                                    </div>

                                    {/* FERMETURE */}

                                    <button
                                        ref={closeButtonRef}
                                        type="button"
                                        onClick={closeProgram}
                                        aria-label="Fermer les détails"
                                        className="
                                            flex
                                            h-11
                                            w-11
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-full
                                            border
                                            border-[#651D32]/20
                                            bg-[#F1DFE1]
                                            text-[#651D32]
                                            transition-colors
                                            hover:bg-[#E8D5A3]
                                        "
                                    >
                                        <X
                                            size={21}
                                            aria-hidden="true"
                                        />
                                    </button>

                                </div>

                                {/* SÉPARATEUR */}

                                <div
                                    aria-hidden="true"
                                    className="
                                        my-7
                                        h-[2px]
                                        w-16
                                        bg-[#B87550]
                                    "
                                />

                                {/* INTRODUCTION */}

                                <p
                                    className="
                                        mb-7
                                        text-base
                                        leading-relaxed
                                        text-[#5D4A4A]
                                    "
                                >
                                    Cette formation comprend notamment :
                                </p>

                                {/* CONTENU DE FORMATION */}

                                <div className="space-y-3">

                                    {selectedProgram.details.map(
                                        (detail) => (

                                            <div
                                                key={detail}
                                                className="
                                                    flex
                                                    items-start
                                                    gap-3
                                                    rounded-xl
                                                    border
                                                    border-[#651D32]/10
                                                    bg-white/70
                                                    px-4
                                                    py-3
                                                "
                                            >

                                                <span
                                                    className="
                                                        mt-1
                                                        flex
                                                        h-6
                                                        w-6
                                                        shrink-0
                                                        items-center
                                                        justify-center
                                                        rounded-full
                                                        bg-[#DCE5D7]
                                                    "
                                                >
                                                    <Check
                                                        size={15}
                                                        strokeWidth={2.5}
                                                        className="text-[#354E39]"
                                                        aria-hidden="true"
                                                    />
                                                </span>

                                                <span
                                                    className="
                                                        text-sm
                                                        leading-relaxed
                                                        text-[#35101F]
                                                        sm:text-base
                                                    "
                                                >
                                                    {detail}
                                                </span>

                                            </div>

                                        )
                                    )}

                                </div>

                                {/* DÉBOUCHÉS */}

                                <div className="mt-10">

                                    <div
                                        className="
                                            mb-5
                                            flex
                                            items-center
                                            gap-3
                                        "
                                    >

                                        <BriefcaseBusiness
                                            size={22}
                                            strokeWidth={1.8}
                                            className="text-[#651D32]"
                                            aria-hidden="true"
                                        />

                                        <h4
                                            className="
                                                text-lg
                                                font-semibold
                                                text-[#651D32]
                                            "
                                        >
                                            Débouchés Professionnels
                                        </h4>

                                    </div>

                                    <div className="flex flex-wrap gap-3">

                                        {selectedProgram.career.map(
                                            (job) => (

                                                <span
                                                    key={job}
                                                    className="
                                                        rounded-full
                                                        border
                                                        border-[#651D32]/20
                                                        bg-[#F1DFE1]
                                                        px-4
                                                        py-2
                                                        text-sm
                                                        font-medium
                                                        text-[#651D32]
                                                    "
                                                >
                                                    {job}
                                                </span>

                                            )
                                        )}

                                    </div>

                                </div>

                                {/* CONTACT WHATSAPP */}

                                <div className="mt-10">

                                    <a
                                        href={getWhatsAppUrl(
                                            selectedProgram.title
                                        )}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="
                                            inline-flex
                                            min-h-14
                                            w-full
                                            items-center
                                            justify-center
                                            gap-3
                                            rounded-full
                                            bg-[#651D32]
                                            px-5
                                            py-4
                                            text-center
                                            text-sm
                                            font-bold
                                            text-white
                                            transition-colors
                                            duration-300
                                            hover:bg-[#85364D]
                                            sm:text-base
                                        "
                                    >

                                        <Wine
                                            size={20}
                                            strokeWidth={1.8}
                                            className="shrink-0"
                                            aria-hidden="true"
                                        />

                                        <span>
                                            Demander des informations sur WhatsApp
                                        </span>

                                        <ArrowRight
                                            size={18}
                                            className="shrink-0"
                                            aria-hidden="true"
                                        />

                                    </a>

                                </div>

                            </div>

                        </motion.div>

                    </motion.div>

                )}

            </AnimatePresence>
        </>
    );
}