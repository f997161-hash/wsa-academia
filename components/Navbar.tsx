"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function Navbar() {
    const [visible, setVisible] = useState(true);
    const [lastScroll, setLastScroll] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScroll = window.scrollY;

            if (currentScroll < 100) {
                setVisible(true);
            } else {
                setVisible(currentScroll < lastScroll);
            }

            setLastScroll(currentScroll);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [lastScroll]);

    return (
        <motion.nav
            initial={{ y: 0 }}
            animate={{
                y: visible ? 0 : -120,
            }}
            transition={{
                duration: 0.3,
            }}
            className="fixed top-0 left-0 w-full z-50 px-3 py-3"
        >
            <div
                className="
                    max-w-7xl
                    mx-auto
                    bg-black/50
                    backdrop-blur-xl
                    border
                    border-[#D4AF37]/20
                    rounded-full
                    px-4
                    py-2
                    flex
                    justify-between
                    items-center
                "
            >
                <a href="/" className="flex items-center gap-2 min-w-0">

                    <Image
                        src="/images/logo-wsa.jpg"
                        alt="WSA"
                        width={45}
                        height={45}
                        className="rounded-full"
                    />

                    <div className="min-w-0">

                        <h2 className="text-white font-bold text-xl leading-none">
                            WSA
                        </h2>

                        <p
                            className="
                                text-[#D4AF37]
                                text-[10px]
                                md:text-xs
                                truncate
                            "
                        >
                            Wines & Spirits Academia
                        </p>

                    </div>

                </a>

                <div
                    className="
                        hidden
                        lg:flex
                        items-center
                        gap-8
                        text-white
                    "
                >
                    <a href="#about" className="hover:text-[#D4AF37] transition">
                        Fondateur
                    </a>

                    <a href="#programs" className="hover:text-[#D4AF37] transition">
                        Formations
                    </a>

                    <a href="#gallery" className="hover:text-[#D4AF37] transition">
                        Galerie
                    </a>

                    <a href="#contact" className="hover:text-[#D4AF37] transition">
                        Contact
                    </a>
                </div>

                <a
                    href="https://wa.me/237677596991"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        w-14
                        h-14
                        md:w-auto
                        md:h-auto
                        md:px-5
                        md:py-3
                        rounded-full
                        bg-[#D4AF37]
                        text-black
                        flex
                        items-center
                        justify-center
                        font-semibold
                        transition-all
                        duration-300
                    "
                >
                    <FaWhatsapp size={22} />

                    <span className="hidden md:inline ml-2">
                        WhatsApp
                    </span>
                </a>

            </div>
        </motion.nav>
    );
}