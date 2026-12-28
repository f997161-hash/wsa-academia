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
                (currentPosition +
                    direction +
                    filteredMedia.length) %
                filteredMedia.length;

            return filteredMedia[nextPosition].originalIndex;
        });
    };

    /* =====================================
       CLAVIER ET SCROLL
    ===================================== */

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;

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
                (item) => item.originalIndex === selectedMedia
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
                y: 20,
            },

        whileInView: {
            opacity: 1,
            y: 0,
        },

        viewport: {
            once: true,
            amount: 0.1,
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
                    relative isolate overflow-hidden
                    bg-[#F1E8DB]
                    px-4 py-12
                    sm:px-8 sm:py-16
                    md:py-28
                    lg:py-32
                "
            >
                {/* DÉCORATIONS */}

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute -left-40 -top-40
                        -z-10 h-[350px] w-[350px]
                        rounded-full bg-[#E8D5A3]/60
                        blur-[100px]
                        sm:h-[500px] sm:w-[500px]
                        sm:blur-[120px]
                    "
                />

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute -bottom-40 -right-40
                        -z-10 h-[350px] w-[350px]
                        rounded-full bg-[#F1DFE1]/70
                        blur-[100px]
                        sm:h-[500px] sm:w-[500px]
                        sm:blur-[120px]
                    "
                />

                <div className="relative mx-auto max-w-7xl">

                    {/* EN-TÊTE */}

                    <motion.div
                        {...revealAnimation}
                        transition={{ duration: 0.6 }}
                        className="
                            mx-auto mb-8 max-w-3xl text-center
                            sm:mb-12
                            md:mb-16
                        "
                    >
                        <div className="mb-4 flex items-center justify-center gap-3 sm:mb-6 sm:gap-4">

                            <span className="h-px w-7 bg-[#B87550] sm:w-9" />

                            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#651D32] sm:text-sm">
                                Galerie
                            </p>

                            <span className="h-px w-7 bg-[#B87550] sm:w-9" />

                        </div>

                        <h2
                            id="gallery-title"
                            className="
                                font-title text-3xl font-semibold
                                leading-tight text-[#35101F]
                                sm:text-5xl
                                lg:text-6xl
                            "
                        >
                            L&apos;Univers
                            <span className="ml-2 text-[#85364D] sm:ml-3">
                                WSA
                            </span>
                        </h2>

                        <div
                            aria-hidden="true"
                            className="
                                mx-auto mt-4 h-[2px] w-16
                                bg-gradient-to-r
                                from-[#651D32] via-[#B87550] to-[#D4AF37]
                                sm:mt-7 sm:w-20
                            "
                        />

                        <p className="
                            mx-auto mt-4 max-w-2xl
                            text-xs leading-6 text-[#654C52]
                            sm:mt-7 sm:text-base sm:leading-[1.9]
                            md:text-lg
                        ">
                            Découvrez l&apos;élégance,
                            l&apos;excellence et le savoir-faire
                            qui définissent Wines &amp;
                            Spirits Academia.
                        </p>
                    </motion.div>


                    {/* FILTRES */}

                    {hasVideos && (
                        <div className="
                            mb-8 flex flex-wrap items-center
                            justify-center gap-2
                            sm:mb-12 sm:gap-3
                        ">
                            {[
                                { label: "Tout découvrir", value: "all" },
                                { label: "Photographies", value: "image" },
                                { label: "Vidéos", value: "video" },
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
                                            rounded-full border
                                            px-4 py-2
                                            text-[11px] font-semibold
                                            transition-all duration-300
                                            sm:px-5 sm:py-3 sm:text-sm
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


                    {/* GRILLE DES MÉDIAS */}

                    <div className="
                        grid grid-cols-2 gap-2.5
                        sm:gap-5
                        lg:grid-cols-3 lg:gap-8
                    ">

                        {filteredMedia.map((item, index) => (

                            <motion.button
                                key={item.src}
                                type="button"
                                {...revealAnimation}
                                transition={{
                                    duration: 0.5,
                                    delay: shouldReduceMotion
                                        ? 0
                                        : index * 0.06,
                                }}
                                whileHover={
                                    shouldReduceMotion
                                        ? undefined
                                        : { y: -5 }
                                }
                                onClick={() =>
                                    openMedia(item.originalIndex)
                                }
                                aria-label={`Ouvrir ${item.title}`}
                                className={`
                                    group relative block
                                    h-[190px] w-full
                                    overflow-hidden rounded-xl
                                    border bg-[#432438]
                                    text-left
                                    shadow-[0_10px_30px_rgba(53,16,31,0.12)]
                                    transition-shadow duration-300
                                    hover:shadow-[0_20px_45px_rgba(53,16,31,0.22)]
                                    sm:h-80 sm:rounded-[22px]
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
                                            (max-width: 639px) 50vw,
                                            (max-width: 1023px) 50vw,
                                            33vw
                                        "
                                        className="
                                            object-cover
                                            transition-transform duration-700
                                            group-hover:scale-105
                                        "
                                    />
                                ) : item.poster ? (
                                    <Image
                                        src={item.poster}
                                        alt={item.title}
                                        fill
                                        sizes="50vw"
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="
                                        absolute inset-0
                                        bg-gradient-to-br
                                        from-[#651D32] to-[#271721]
                                    " />
                                )}


                                {/* DÉGRADÉ */}

                                <div
                                    aria-hidden="true"
                                    className="
                                        absolute inset-0
                                        bg-gradient-to-t
                                        from-[#210D18]/95
                                        via-[#210D18]/20
                                        to-transparent
                                    "
                                />


                                {/* ICÔNE */}

                                <div className="
                                    absolute right-2 top-2
                                    flex h-7 w-7 items-center justify-center
                                    rounded-full border border-white/30
                                    bg-[#35101F]/60 text-white
                                    backdrop-blur-md
                                    sm:right-5 sm:top-5
                                    sm:h-11 sm:w-11
                                ">
                                    {item.type === "video" ? (
                                        <Play
                                            size={14}
                                            className="sm:h-5 sm:w-5"
                                        />
                                    ) : (
                                        <Camera
                                            size={14}
                                            className="sm:h-5 sm:w-5"
                                        />
                                    )}
                                </div>


                                {/* DESCRIPTION */}

                                <div className="
                                    absolute bottom-0 left-0 right-0
                                    p-2.5
                                    sm:p-6
                                    md:p-7
                                ">
                                    <span className="
                                        mb-1.5 block
                                        text-[7px] font-semibold
                                        uppercase tracking-[0.15em]
                                        text-[#E8D5A3]
                                        sm:mb-3 sm:text-[10px]
                                        sm:tracking-[0.25em]
                                    ">
                                        {item.type === "video"
                                            ? "Vidéo WSA"
                                            : "Galerie WSA"}
                                    </span>

                                    <h3 className="
                                        font-title text-sm font-semibold
                                        leading-tight text-white
                                        sm:text-2xl
                                        md:text-3xl
                                    ">
                                        {item.title}
                                    </h3>

                                    <p className="
                                        mt-1 line-clamp-2
                                        text-[9px] leading-snug
                                        text-[#F1E8DB]
                                        sm:mt-2 sm:text-sm sm:leading-relaxed
                                    ">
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
                            fixed inset-0 z-[9999]
                            flex items-center justify-center
                            bg-[#210D18]/95
                            px-2 py-3
                            backdrop-blur-xl
                            sm:px-6 sm:py-4
                        "
                    >

                        <motion.div
                            ref={dialogRef}
                            role="dialog"
                            aria-modal="true"
                            aria-label={`Galerie WSA : ${currentMedia.title}`}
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
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="
                                relative flex h-full max-h-[95dvh]
                                w-full max-w-6xl flex-col
                                overflow-hidden rounded-2xl
                                border border-[#E8D5A3]/20
                                bg-[#1B1018]
                                shadow-[0_30px_100px_rgba(0,0,0,0.4)]
                                sm:rounded-[22px]
                            "
                        >

                            {/* EN-TÊTE */}

                            <div className="
                                flex shrink-0 items-center justify-between
                                gap-3 border-b border-white/10
                                px-3 py-3
                                sm:px-7 sm:py-4
                            ">
                                <div>
                                    <p className="
                                        text-[8px] font-semibold
                                        uppercase tracking-[0.2em]
                                        text-[#E8D5A3]
                                        sm:text-[10px]
                                    ">
                                        WSA Academia
                                    </p>

                                    <h3 className="
                                        font-title mt-1
                                        text-base text-white
                                        sm:text-2xl
                                    ">
                                        {currentMedia.title}
                                    </h3>
                                </div>

                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    onClick={closeMedia}
                                    aria-label="Fermer la galerie"
                                    className="
                                        flex h-9 w-9 shrink-0
                                        items-center justify-center
                                        rounded-full border border-white/20
                                        bg-white/10 text-white
                                        transition-colors hover:bg-[#651D32]
                                        sm:h-11 sm:w-11
                                    "
                                >
                                    <X size={19} />
                                </button>
                            </div>


                            {/* MÉDIA PRINCIPAL */}

                            <div className="
                                relative min-h-0 flex-1
                                bg-[#100B10]
                            ">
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
                                            h-full w-full object-contain
                                        "
                                    >
                                        Votre navigateur ne prend
                                        pas en charge cette vidéo.
                                    </video>
                                )}
                            </div>


                            {/* NAVIGATION ET LÉGENDE */}

                            <div className="
                                flex shrink-0 flex-col gap-2
                                border-t border-white/10
                                px-3 py-3
                                sm:flex-row sm:items-center
                                sm:justify-between sm:gap-4
                                sm:px-7 sm:py-4
                            ">
                                <div className="text-center sm:text-left">
                                    <p
                                        aria-live="polite"
                                        className="
                                            text-[10px] font-semibold
                                            tracking-widest text-[#E8D5A3]
                                            sm:text-xs
                                        "
                                    >
                                        {currentPosition + 1} /{" "}
                                        {filteredMedia.length}
                                    </p>

                                    <p className="
                                        mt-1 text-[10px] text-[#F1E8DB]
                                        sm:text-sm
                                    ">
                                        {currentMedia.description}
                                    </p>
                                </div>

                                <div className="
                                    flex items-center justify-center gap-3
                                ">
                                    <button
                                        type="button"
                                        onClick={() => navigateMedia(-1)}
                                        aria-label="Média précédent"
                                        className="
                                            flex h-10 w-10 items-center
                                            justify-center rounded-full
                                            border border-[#E8D5A3]/35
                                            bg-white/10 text-white
                                            transition-colors hover:bg-[#651D32]
                                            sm:h-12 sm:w-12
                                        "
                                    >
                                        <ArrowLeft size={19} />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => navigateMedia(1)}
                                        aria-label="Média suivant"
                                        className="
                                            flex h-10 w-10 items-center
                                            justify-center rounded-full
                                            border border-[#E8D5A3]/35
                                            bg-white/10 text-white
                                            transition-colors hover:bg-[#651D32]
                                            sm:h-12 sm:w-12
                                        "
                                    >
                                        <ArrowRight size={19} />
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