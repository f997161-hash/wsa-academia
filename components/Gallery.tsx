"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from "framer-motion";

import {
    ArrowLeft,
    ArrowRight,
    Camera,
    Play,
    X,
} from "lucide-react";

/* =========================================
   TYPES DE MÉDIAS
========================================= */

type GalleryMedia =
    | {
    type: "image";
    src: string;
    title: string;
    description: string;
}
    | {
    type: "video";
    src: string;
    title: string;
    description: string;
    poster?: string;
};

/* =========================================
   PHOTOGRAPHIES WSA
========================================= */

const images: GalleryMedia[] = [
    {
        type: "image",
        src: "/images/gallery-1.jpg",
        title: "Excellence",
        description: "L'univers de Wines & Spirits Academia.",
    },
    {
        type: "image",
        src: "/images/gallery-2.jpg",
        title: "Formation",
        description: "Apprendre et développer ses connaissances.",
    },
    {
        type: "image",
        src: "/images/gallery-3.jpg",
        title: "Sommellerie",
        description: "Découvrir les métiers du vin.",
    },
    {
        type: "image",
        src: "/images/gallery-4.jpg",
        title: "Prestige",
        description: "L'élégance de l'univers des spiritueux.",
    },
    {
        type: "image",
        src: "/images/gallery-5.jpg",
        title: "Expérience",
        description: "La découverte et la dégustation.",
    },
    {
        type: "image",
        src: "/images/gallery-6.jpg",
        title: "Professionnalisme",
        description: "La transmission des bonnes pratiques.",
    },
];

/* =========================================
   VIDÉOS
   Ajouter ici les véritables vidéos WSA
========================================= */

const videos: GalleryMedia[] = [];

/* =========================================
   MÉDIAS DE LA GALERIE
========================================= */

const media = [...images, ...videos];

/* =========================================
   COULEURS DES CARTES
========================================= */

const cardAccents = [
    "border-[#B87550]/40",
    "border-[#87977B]/50",
    "border-[#651D32]/30",
    "border-[#D4AF37]/40",
    "border-[#684257]/40",
    "border-[#B87550]/40",
];

/* =========================================
   COMPOSANT PRINCIPAL
========================================= */

export default function Gallery() {
    const [selectedMedia, setSelectedMedia] =
        useState<number | null>(null);

    const [activeFilter, setActiveFilter] =
        useState<"all" | "image" | "video">("all");

    const shouldReduceMotion = useReducedMotion();

    const closeButtonRef = useRef<HTMLButtonElement>(null);

    const previousFocusRef = useRef<HTMLElement | null>(null);

    const dialogRef = useRef<HTMLDivElement>(null);

    const isOpen = selectedMedia !== null;

    /* =====================================
       FILTRAGE
    ===================================== */

    const filteredMedia = media
        .map((item, index) => ({
            ...item,
            originalIndex: index,
        }))
        .filter((item) => {
            if (activeFilter === "all") return true;

            return item.type === activeFilter;
        });

    const hasVideos = videos.length > 0;

    /* =====================================
       OUVERTURE
    ===================================== */

    const openMedia = (index: number) => {
        previousFocusRef.current =
            document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;

        setSelectedMedia(index);
    };

    /* =====================================
       FERMETURE
    ===================================== */

    const closeMedia = () => {
        setSelectedMedia(null);
    };

    /* =====================================
       NAVIGATION
    ===================================== */

    const navigateMedia = (direction: number) => {
        setSelectedMedia((current) => {
            if (current === null) return null;

            const currentPosition = filteredMedia.findIndex(
                (item) => item.originalIndex === current
            );

            if (currentPosition === -1) return current;

            const nextPosition =
                (
                    currentPosition +
                    direction +
                    filteredMedia.length
                ) % filteredMedia.length;

            return filteredMedia[nextPosition].originalIndex;
        });
    };

    /* =====================================
       GESTION DU CLAVIER ET DU SCROLL
    ===================================== */

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const focusTimer = window.setTimeout(() => {
            closeButtonRef.current?.focus();
        }, 0);

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                setSelectedMedia(null);
            }

            if (event.key === "ArrowRight") {
                event.preventDefault();
                navigateMedia(1);
            }

            if (event.key === "ArrowLeft") {
                event.preventDefault();
                navigateMedia(-1);
            }

            if (event.key === "Tab") {
                const dialog = dialogRef.current;

                if (!dialog) return;

                const focusable = Array.from(
                    dialog.querySelectorAll<HTMLElement>(
                        'button:not([disabled]), a[href], video[controls], [tabindex]:not([tabindex="-1"])'
                    )
                );

                if (focusable.length === 0) {
                    event.preventDefault();
                    return;
                }

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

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

        document.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {
            window.clearTimeout(focusTimer);

            document.body.style.overflow =
                previousOverflow;

            document.removeEventListener(
                "keydown",
                handleKeyDown
            );

            previousFocusRef.current?.focus();
        };

        // La navigation utilise les médias du filtre actif.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, activeFilter]);

    /* =====================================
       MÉDIA ACTIF
    ===================================== */

    const currentMedia =
        selectedMedia !== null
            ? media[selectedMedia]
            : null;

    const currentPosition =
        selectedMedia !== null
            ? filteredMedia.findIndex(
                (item) =>
                    item.originalIndex === selectedMedia
            )
            : -1;

    /* =====================================
       ANIMATIONS
    ===================================== */

    const revealAnimation = {
        initial: shouldReduceMotion
            ? false
            : {
                opacity: 0,
                y: 30,
            },

        whileInView: {
            opacity: 1,
            y: 0,
        },

        viewport: {
            once: true,
            amount: 0.15,
        },
    };

    return (
        <>
            {/* =====================================
                SECTION GALERIE
            ===================================== */}

            <section
                id="gallery"
                aria-labelledby="gallery-title"
                className="
                    relative
                    isolate
                    overflow-hidden
                    bg-[#F1E8DB]
                    px-5
                    py-20
                    sm:px-8
                    md:py-28
                    lg:py-32
                "
            >
                {/* DÉCORATIONS */}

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
                        bg-[#E8D5A3]/60
                        blur-[120px]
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
                        bg-[#F1DFE1]/70
                        blur-[120px]
                    "
                />

                <div className="relative mx-auto max-w-7xl">

                    {/* =====================================
                        EN-TÊTE
                    ===================================== */}

                    <motion.div
                        {...revealAnimation}
                        transition={{ duration: 0.7 }}
                        className="
                            mx-auto
                            mb-14
                            max-w-3xl
                            text-center
                            md:mb-16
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
                                Galerie
                            </p>

                            <span className="h-px w-9 bg-[#B87550]" />
                        </div>

                        <h2
                            id="gallery-title"
                            className="
                                font-title
                                text-4xl
                                font-semibold
                                leading-tight
                                text-[#35101F]
                                sm:text-5xl
                                lg:text-6xl
                            "
                        >
                            L&apos;Univers
                            <span className="ml-3 text-[#85364D]">
                                WSA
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
                                from-[#651D32]
                                via-[#B87550]
                                to-[#D4AF37]
                            "
                        />

                        <p
                            className="
                                mx-auto
                                mt-7
                                max-w-2xl
                                text-base
                                leading-[1.9]
                                text-[#654C52]
                                md:text-lg
                            "
                        >
                            Découvrez l&apos;élégance,
                            l&apos;excellence et le savoir-faire
                            qui définissent Wines &amp;
                            Spirits Academia.
                        </p>
                    </motion.div>

                    {/* =====================================
                        FILTRES
                    ===================================== */}

                    {hasVideos && (
                        <div
                            className="
                                mb-12
                                flex
                                flex-wrap
                                items-center
                                justify-center
                                gap-3
                            "
                        >
                            {[
                                {
                                    label: "Tout découvrir",
                                    value: "all",
                                },
                                {
                                    label: "Photographies",
                                    value: "image",
                                },
                                {
                                    label: "Vidéos",
                                    value: "video",
                                },
                            ].map((filter) => {
                                const isActive =
                                    activeFilter === filter.value;

                                return (
                                    <button
                                        key={filter.value}
                                        type="button"
                                        onClick={() =>
                                            setActiveFilter(
                                                filter.value as
                                                    | "all"
                                                    | "image"
                                                    | "video"
                                            )
                                        }
                                        aria-pressed={isActive}
                                        className={`
                                            rounded-full
                                            border
                                            px-5
                                            py-3
                                            text-sm
                                            font-semibold
                                            transition-all
                                            duration-300
                                            ${
                                            isActive
                                                ? "border-[#651D32] bg-[#651D32] text-white"
                                                : "border-[#651D32]/20 bg-white/70 text-[#651D32] hover:bg-[#F1DFE1]"
                                        }
                                        `}
                                    >
                                        {filter.label}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* =====================================
                        GRILLE DES MÉDIAS
                    ===================================== */}

                    <div
                        className="
                            grid
                            grid-cols-1
                            gap-6
                            sm:grid-cols-2
                            lg:grid-cols-3
                            lg:gap-8
                        "
                    >
                        {filteredMedia.map((item, index) => (

                            <motion.button
                                key={item.src}
                                type="button"
                                {...revealAnimation}
                                transition={{
                                    duration: 0.6,
                                    delay: shouldReduceMotion
                                        ? 0
                                        : index * 0.08,
                                }}
                                whileHover={
                                    shouldReduceMotion
                                        ? undefined
                                        : { y: -7 }
                                }
                                onClick={() =>
                                    openMedia(item.originalIndex)
                                }
                                aria-label={
                                    `Ouvrir ${item.title}`
                                }
                                className={`
                                    group
                                    relative
                                    block
                                    h-72
                                    w-full
                                    overflow-hidden
                                    rounded-[26px]
                                    border
                                    bg-[#432438]
                                    text-left
                                    shadow-[0_16px_45px_rgba(53,16,31,0.12)]
                                    transition-shadow
                                    duration-300
                                    hover:shadow-[0_25px_60px_rgba(53,16,31,0.22)]
                                    sm:h-80
                                    lg:h-96
                                    ${cardAccents[index % cardAccents.length]}
                                `}
                            >
                                {/* IMAGE OU APERÇU VIDÉO */}

                                {item.type === "image" ? (
                                    <Image
                                        src={item.src}
                                        alt={item.title}
                                        fill
                                        sizes="
                                            (max-width: 639px) 100vw,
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
                                ) : item.poster ? (
                                    <Image
                                        src={item.poster}
                                        alt={item.title}
                                        fill
                                        sizes="
                                            (max-width: 639px) 100vw,
                                            (max-width: 1023px) 50vw,
                                            33vw
                                        "
                                        className="object-cover"
                                    />
                                ) : (
                                    <div
                                        className="
                                            absolute
                                            inset-0
                                            bg-gradient-to-br
                                            from-[#651D32]
                                            to-[#271721]
                                        "
                                    />
                                )}

                                {/* DÉGRADÉ */}

                                <div
                                    aria-hidden="true"
                                    className="
                                        absolute
                                        inset-0
                                        bg-gradient-to-t
                                        from-[#210D18]/90
                                        via-[#210D18]/15
                                        to-transparent
                                    "
                                />

                                {/* EFFET COLORÉ */}

                                <div
                                    aria-hidden="true"
                                    className="
                                        absolute
                                        inset-0
                                        bg-[#B87550]/0
                                        transition-colors
                                        duration-500
                                        group-hover:bg-[#B87550]/10
                                    "
                                />

                                {/* ICÔNE */}

                                <div
                                    className="
                                        absolute
                                        right-5
                                        top-5
                                        flex
                                        h-11
                                        w-11
                                        items-center
                                        justify-center
                                        rounded-full
                                        border
                                        border-white/30
                                        bg-[#35101F]/60
                                        text-white
                                        backdrop-blur-md
                                    "
                                >
                                    {item.type === "video" ? (
                                        <Play
                                            size={20}
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <Camera
                                            size={20}
                                            aria-hidden="true"
                                        />
                                    )}
                                </div>

                                {/* DESCRIPTION */}

                                <div
                                    className="
                                        absolute
                                        bottom-0
                                        left-0
                                        right-0
                                        p-6
                                        sm:p-7
                                    "
                                >
                                    <span
                                        className="
                                            mb-3
                                            block
                                            text-[10px]
                                            font-semibold
                                            uppercase
                                            tracking-[0.25em]
                                            text-[#E8D5A3]
                                        "
                                    >
                                        {item.type === "video"
                                            ? "Vidéo WSA"
                                            : "Galerie WSA"}
                                    </span>

                                    <h3
                                        className="
                                            font-title
                                            text-2xl
                                            font-semibold
                                            text-white
                                            sm:text-3xl
                                        "
                                    >
                                        {item.title}
                                    </h3>

                                    <p
                                        className="
                                            mt-2
                                            text-sm
                                            leading-relaxed
                                            text-[#F1E8DB]
                                        "
                                    >
                                        {item.description}
                                    </p>

                                </div>

                            </motion.button>

                        ))}
                    </div>

                </div>
            </section>

            {/* =====================================
                VISUALISATION GRAND FORMAT
            ===================================== */}

            <AnimatePresence>

                {currentMedia && (

                    <motion.div
                        key="gallery-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onMouseDown={(event) => {
                            if (
                                event.target === event.currentTarget
                            ) {
                                closeMedia();
                            }
                        }}
                        className="
                            fixed
                            inset-0
                            z-[9999]
                            flex
                            items-center
                            justify-center
                            bg-[#210D18]/95
                            px-3
                            py-4
                            backdrop-blur-xl
                            sm:px-6
                        "
                    >

                        <motion.div
                            ref={dialogRef}
                            role="dialog"
                            aria-modal="true"
                            aria-label={
                                `Galerie WSA : ${currentMedia.title}`
                            }
                            tabIndex={-1}
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : {
                                        opacity: 0,
                                        scale: 0.96,
                                    }
                            }
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                            }}
                            transition={{ duration: 0.25 }}
                            className="
                                relative
                                flex
                                h-full
                                max-h-[95dvh]
                                w-full
                                max-w-6xl
                                flex-col
                                overflow-hidden
                                rounded-[22px]
                                border
                                border-[#E8D5A3]/20
                                bg-[#1B1018]
                                shadow-[0_30px_100px_rgba(0,0,0,0.4)]
                            "
                        >

                            {/* EN-TÊTE */}

                            <div
                                className="
                                    flex
                                    shrink-0
                                    items-center
                                    justify-between
                                    gap-4
                                    border-b
                                    border-white/10
                                    px-5
                                    py-4
                                    sm:px-7
                                "
                            >

                                <div>

                                    <p
                                        className="
                                            text-[10px]
                                            font-semibold
                                            uppercase
                                            tracking-[0.2em]
                                            text-[#E8D5A3]
                                        "
                                    >
                                        WSA Academia
                                    </p>

                                    <h3
                                        className="
                                            font-title
                                            mt-1
                                            text-lg
                                            text-white
                                            sm:text-2xl
                                        "
                                    >
                                        {currentMedia.title}
                                    </h3>

                                </div>

                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    onClick={closeMedia}
                                    aria-label="Fermer la galerie"
                                    className="
                                        flex
                                        h-11
                                        w-11
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-full
                                        border
                                        border-white/20
                                        bg-white/10
                                        text-white
                                        transition-colors
                                        hover:bg-[#651D32]
                                    "
                                >
                                    <X
                                        size={22}
                                        aria-hidden="true"
                                    />
                                </button>

                            </div>

                            {/* MÉDIA PRINCIPAL */}

                            <div
                                className="
                                    relative
                                    min-h-0
                                    flex-1
                                    bg-[#100B10]
                                "
                            >

                                {currentMedia.type === "image" ? (

                                    <Image
                                        key={currentMedia.src}
                                        src={currentMedia.src}
                                        alt={currentMedia.title}
                                        fill
                                        sizes="100vw"
                                        className="object-contain"
                                    />

                                ) : (

                                    <video
                                        key={currentMedia.src}
                                        src={currentMedia.src}
                                        poster={currentMedia.poster}
                                        controls
                                        playsInline
                                        preload="metadata"
                                        className="
                                            h-full
                                            w-full
                                            object-contain
                                        "
                                    >
                                        Votre navigateur ne prend
                                        pas en charge cette vidéo.
                                    </video>

                                )}

                            </div>

                            {/* NAVIGATION ET LÉGENDE */}

                            <div
                                className="
                                    flex
                                    shrink-0
                                    flex-col
                                    gap-4
                                    border-t
                                    border-white/10
                                    px-4
                                    py-4
                                    sm:flex-row
                                    sm:items-center
                                    sm:justify-between
                                    sm:px-7
                                "
                            >

                                <div
                                    className="
                                        text-center
                                        sm:text-left
                                    "
                                >

                                    <p
                                        aria-live="polite"
                                        className="
                                            text-xs
                                            font-semibold
                                            tracking-widest
                                            text-[#E8D5A3]
                                        "
                                    >
                                        {currentPosition + 1} /{" "}
                                        {filteredMedia.length}
                                    </p>

                                    <p
                                        className="
                                            mt-1
                                            text-xs
                                            text-[#F1E8DB]
                                            sm:text-sm
                                        "
                                    >
                                        {currentMedia.description}
                                    </p>

                                </div>

                                <div
                                    className="
                                        flex
                                        items-center
                                        justify-center
                                        gap-3
                                    "
                                >

                                    <button
                                        type="button"
                                        onClick={() =>
                                            navigateMedia(-1)
                                        }
                                        aria-label="Média précédent"
                                        className="
                                            flex
                                            h-12
                                            w-12
                                            items-center
                                            justify-center
                                            rounded-full
                                            border
                                            border-[#E8D5A3]/35
                                            bg-white/10
                                            text-white
                                            transition-colors
                                            hover:bg-[#651D32]
                                        "
                                    >
                                        <ArrowLeft
                                            size={21}
                                            aria-hidden="true"
                                        />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            navigateMedia(1)
                                        }
                                        aria-label="Média suivant"
                                        className="
                                            flex
                                            h-12
                                            w-12
                                            items-center
                                            justify-center
                                            rounded-full
                                            border
                                            border-[#E8D5A3]/35
                                            bg-white/10
                                            text-white
                                            transition-colors
                                            hover:bg-[#651D32]
                                        "
                                    >
                                        <ArrowRight
                                            size={21}
                                            aria-hidden="true"
                                        />
                                    </button>

                                </div>

                            </div>

                        </motion.div>

                    </motion.div>

                )}

            </AnimatePresence>
        </>
    );
}