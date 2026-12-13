"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const images = [
    {
        src: "/images/gallery-1.jpg",
        title: "Excellence",
    },
    {
        src: "/images/gallery-2.jpg",
        title: "Formation",
    },
    {
        src: "/images/gallery-3.jpg",
        title: "Sommellerie",
    },
    {
        src: "/images/gallery-4.jpg",
        title: "Prestige",
    },
    {
        src: "/images/gallery-5.jpg",
        title: "Expérience",
    },
    {
        src: "/images/gallery-6.jpg",
        title: "Professionnalisme",
    },
];

export default function Gallery() {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const nextImage = () => {
        if (selectedImage === null) return;
        setSelectedImage((selectedImage + 1) % images.length);
    };

    const previousImage = () => {
        if (selectedImage === null) return;
        setSelectedImage(
            (selectedImage - 1 + images.length) % images.length
        );
    };

    return (
        <>
            <section
                id="gallery"
                className="bg-black py-24 px-8"
            >
                <div className="max-w-7xl mx-auto">

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <p className="text-[#D4AF37] uppercase tracking-[0.3em] text-sm">
                            Galerie
                        </p>

                        <h2 className="font-title text-5xl text-white mt-4">
                            L'Univers WSA
                        </h2>

                        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
                            Découvrez l'élégance, l'excellence et le savoir-faire
                            qui définissent Wines & Spirits Academia.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">

                        {images.map((image, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.1,
                                }}
                                whileHover={{
                                    y: -10,
                                }}
                                onClick={() => setSelectedImage(index)}
                                className="
                                    relative
                                    h-96
                                    overflow-hidden
                                    rounded-3xl
                                    group
                                    border
                                    border-[#D4AF37]/20
                                    hover:border-[#D4AF37]
                                    transition-all
                                    duration-500
                                    cursor-pointer
                                "
                            >

                                <Image
                                    src={image.src}
                                    alt={image.title}
                                    fill
                                    className="
                                        object-cover
                                        transition-all
                                        duration-700
                                        group-hover:scale-110
                                    "
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                                <div
                                    className="
                                        absolute
                                        inset-0
                                        bg-[#D4AF37]/0
                                        group-hover:bg-[#D4AF37]/10
                                        transition-all
                                        duration-500
                                    "
                                />

                                <div
                                    className="
                                        absolute
                                        bottom-0
                                        left-0
                                        right-0
                                        p-6
                                    "
                                >
                                    <h3
                                        className="
                                            text-white
                                            text-2xl
                                            font-semibold
                                            translate-y-4
                                            opacity-0
                                            group-hover:translate-y-0
                                            group-hover:opacity-100
                                            transition-all
                                            duration-500
                                        "
                                    >
                                        {image.title}
                                    </h3>
                                </div>

                            </motion.div>
                        ))}

                    </div>

                </div>
            </section>

            <AnimatePresence>

                {selectedImage !== null && (

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="
                            fixed
                            inset-0
                            z-[9999]
                            bg-black/95
                            flex
                            items-center
                            justify-center
                            px-4
                        "
                    >

                        <button
                            onClick={() => setSelectedImage(null)}
                            className="
                                absolute
                                top-6
                                right-6
                                text-white
                                text-4xl
                                z-10
                            "
                        >
                            ✕
                        </button>

                        <button
                            onClick={previousImage}
                            className="
                                absolute
                                left-4
                                md:left-10
                                text-white
                                text-4xl
                                z-10
                            "
                        >
                            ←
                        </button>

                        <div className="relative w-full max-w-5xl h-[80vh]">

                            <Image
                                src={images[selectedImage].src}
                                alt={images[selectedImage].title}
                                fill
                                className="object-contain"
                            />

                        </div>

                        <button
                            onClick={nextImage}
                            className="
                                absolute
                                right-4
                                md:right-10
                                text-white
                                text-4xl
                                z-10
                            "
                        >
                            →
                        </button>

                        <div
                            className="
                                absolute
                                bottom-8
                                text-center
                            "
                        >
                            <h3 className="text-2xl text-white">
                                {images[selectedImage].title}
                            </h3>
                        </div>

                    </motion.div>

                )}

            </AnimatePresence>
        </>
    );
}