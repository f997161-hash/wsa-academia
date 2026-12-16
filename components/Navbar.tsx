"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
    FaBars,
    FaTimes,
    FaChevronDown,
} from "react-icons/fa";

const navigation = [
    {
        label: "Accueil",
        href: "#home",
    },
    {
        label: "L'Académie",
        dropdown: [
            { label: "Notre prestige", href: "#prestige" },
            { label: "Vision & Mission", href: "#vision" },
            { label: "Notre fondateur", href: "#founder" },
            { label: "Pourquoi WSA ?", href: "#why-wsa" },
        ],
    },
    {
        label: "Formations",
        href: "#programs",
    },
    {
        label: "Nos activités",
        dropdown: [
            { label: "Formation corporate", href: "#corporate" },
            { label: "Masterclass", href: "#masterclass" },
            { label: "Club WSA", href: "#club-wsa" },
            { label: "Actualités & Média", href: "#actualites" },
            { label: "Boutique premium", href: "#boutique" },
            { label: "Staffing", href: "#staffing" },
        ],
    },
    {
        label: "Galerie",
        href: "#gallery",
    },
    {
        label: "Partenaires",
        href: "#partners",
    },
    {
        label: "Contact",
        href: "#contact",
    },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [visible, setVisible] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    useEffect(() => {
        let lastScroll = window.scrollY;

        const handleScroll = () => {
            const currentScroll = window.scrollY;

            setScrolled(currentScroll > 50);

            if (currentScroll < 100) {
                setVisible(true);
            } else if (currentScroll > lastScroll + 5) {
                setVisible(false);
                setActiveDropdown(null);
            } else if (currentScroll < lastScroll - 5) {
                setVisible(true);
            }

            lastScroll = currentScroll;
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const closeMenus = () => {
        setMobileOpen(false);
        setActiveDropdown(null);
    };

    // NAVIGATION CORRIGÉE
    const scrollToSection = (href: string) => {
        const sectionId = href.replace("#", "");
        const section = document.getElementById(sectionId);

        closeMenus();

        if (!section) {
            console.error("Section introuvable :", href);
            return;
        }

        setTimeout(() => {
            const sectionPosition =
                section.getBoundingClientRect().top + window.scrollY;

            window.scrollTo({
                top: Math.max(0, sectionPosition - 100),
                behavior: "smooth",
            });
        }, 350);
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: visible ? 0 : -120 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
                scrolled
                    ? "bg-black/95 backdrop-blur-xl border-b border-[#D4AF37]/20 shadow-2xl"
                    : "bg-black/75 backdrop-blur-md"
            }`}
        >
            <div className="max-w-[1500px] mx-auto px-5 lg:px-10">

                <div className="flex items-center justify-between h-20 lg:h-24">

                    {/* LOGO */}
                    <button
                        onClick={() => scrollToSection("#home")}
                        className="flex items-center gap-3 shrink-0"
                        aria-label="Retour à l'accueil"
                    >
                        <div className="relative w-12 h-12 lg:w-14 lg:h-14 rounded-full overflow-hidden border border-[#D4AF37]/50">
                            <Image
                                src="/images/logo-wsa.jpg"
                                alt="WSA Academia"
                                fill
                                priority
                                sizes="56px"
                                className="object-cover"
                            />
                        </div>

                        <div className="leading-tight text-left">
                            <span className="block text-white text-xl lg:text-2xl font-bold tracking-[0.12em]">
                                WSA
                            </span>

                            <span className="block text-[#D4AF37] text-[9px] lg:text-[10px] tracking-[0.2em] uppercase">
                                Wines & Spirits Academia
                            </span>
                        </div>
                    </button>

                    {/* NAVIGATION DESKTOP */}
                    <div className="hidden xl:flex items-center gap-5">

                        {navigation.map((item) => (
                            <div
                                key={item.label}
                                className="relative"
                                onMouseEnter={() =>
                                    item.dropdown && setActiveDropdown(item.label)
                                }
                                onMouseLeave={() => setActiveDropdown(null)}
                            >

                                {item.dropdown ? (
                                    <button
                                        onClick={() =>
                                            setActiveDropdown(
                                                activeDropdown === item.label
                                                    ? null
                                                    : item.label
                                            )
                                        }
                                        className="flex items-center gap-2 text-white/80 hover:text-[#D4AF37] transition-colors text-sm font-medium"
                                    >
                                        {item.label}

                                        <FaChevronDown
                                            className={`text-[10px] transition-transform ${
                                                activeDropdown === item.label
                                                    ? "rotate-180"
                                                    : ""
                                            }`}
                                        />
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => scrollToSection(item.href!)}
                                        className="text-white/80 hover:text-[#D4AF37] transition-colors text-sm font-medium"
                                    >
                                        {item.label}
                                    </button>
                                )}

                                {/* SOUS-MENUS */}
                                <AnimatePresence>
                                    {item.dropdown &&
                                        activeDropdown === item.label && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 12 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 12 }}
                                                transition={{ duration: 0.2 }}
                                                className="absolute top-full left-0 mt-5 w-64 bg-[#111111] border border-[#D4AF37]/20 rounded-xl shadow-2xl overflow-hidden"
                                            >
                                                {item.dropdown.map((subItem) => (
                                                    <button
                                                        key={subItem.href}
                                                        onClick={() =>
                                                            scrollToSection(subItem.href)
                                                        }
                                                        className="block w-full text-left px-5 py-3 text-sm text-white/75 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
                                                    >
                                                        {subItem.label}
                                                    </button>
                                                ))}
                                            </motion.div>
                                        )}
                                </AnimatePresence>

                            </div>
                        ))}

                    </div>

                    {/* BOUTON MOBILE */}
                    <button
                        onClick={() => {
                            setMobileOpen(!mobileOpen);
                            setActiveDropdown(null);
                        }}
                        className="xl:hidden text-[#D4AF37] text-2xl p-2"
                        aria-label={
                            mobileOpen ? "Fermer le menu" : "Ouvrir le menu"
                        }
                    >
                        {mobileOpen ? <FaTimes /> : <FaBars />}
                    </button>

                </div>
            </div>

            {/* MENU MOBILE */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="xl:hidden bg-[#090909] border-t border-[#D4AF37]/20 overflow-hidden"
                    >
                        <div className="max-h-[75vh] overflow-y-auto px-6 py-6 space-y-2">

                            {navigation.map((item) => (
                                <div key={item.label}>

                                    {item.dropdown ? (
                                        <>
                                            <button
                                                onClick={() =>
                                                    setActiveDropdown(
                                                        activeDropdown === item.label
                                                            ? null
                                                            : item.label
                                                    )
                                                }
                                                className="w-full flex items-center justify-between py-3 text-white font-medium hover:text-[#D4AF37] transition-colors"
                                            >
                                                {item.label}

                                                <FaChevronDown
                                                    className={`text-xs transition-transform ${
                                                        activeDropdown === item.label
                                                            ? "rotate-180"
                                                            : ""
                                                    }`}
                                                />
                                            </button>

                                            <AnimatePresence>
                                                {activeDropdown === item.label && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: "auto" }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        className="pl-5 border-l border-[#D4AF37]/30 ml-2 overflow-hidden"
                                                    >
                                                        {item.dropdown.map((subItem) => (
                                                            <button
                                                                key={subItem.href}
                                                                onClick={() =>
                                                                    scrollToSection(subItem.href)
                                                                }
                                                                className="block w-full text-left py-3 text-sm text-white/60 hover:text-[#D4AF37] transition-colors"
                                                            >
                                                                {subItem.label}
                                                            </button>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </>
                                    ) : (
                                        <button
                                            onClick={() => scrollToSection(item.href!)}
                                            className="block w-full text-left py-3 text-white font-medium hover:text-[#D4AF37] transition-colors"
                                        >
                                            {item.label}
                                        </button>
                                    )}

                                </div>
                            ))}

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </motion.nav>
    );
}