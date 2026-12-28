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

            setScrolled(currentScroll > 30);

            if (currentScroll < 100 || mobileOpen) {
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
    }, [mobileOpen]);

    const closeMenus = () => {
        setMobileOpen(false);
        setActiveDropdown(null);
    };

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

            const offset = window.innerWidth < 768 ? 70 : 100;

            window.scrollTo({
                top: Math.max(0, sectionPosition - offset),
                behavior: "smooth",
            });
        }, 100);
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: visible ? 0 : -120 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
                scrolled
                    ? "border-b border-[#D4AF37]/20 bg-black/95 shadow-2xl backdrop-blur-xl"
                    : "bg-black/75 backdrop-blur-md"
            }`}
        >
            <div className="mx-auto max-w-[1500px] px-4 sm:px-5 lg:px-10">

                {/* BARRE PRINCIPALE */}
                <div className="flex h-16 items-center justify-between sm:h-20 lg:h-24">

                    {/* LOGO */}
                    <button
                        onClick={() => scrollToSection("#home")}
                        className="flex shrink-0 items-center gap-2 sm:gap-3"
                        aria-label="Retour à l'accueil"
                    >
                        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[#D4AF37]/50 sm:h-12 sm:w-12 lg:h-14 lg:w-14">
                            <Image
                                src="/images/logo-wsa.jpg"
                                alt="WSA Academia"
                                fill
                                priority
                                sizes="56px"
                                className="object-cover"
                            />
                        </div>

                        <div className="text-left leading-tight">
                            <span className="block text-lg font-bold tracking-[0.12em] text-white sm:text-xl lg:text-2xl">
                                WSA
                            </span>

                            <span className="block text-[7px] uppercase tracking-[0.13em] text-[#D4AF37] sm:text-[9px] sm:tracking-[0.2em] lg:text-[10px]">
                                Wines & Spirits Academia
                            </span>
                        </div>
                    </button>

                    {/* NAVIGATION DESKTOP */}
                    <div className="hidden items-center gap-5 xl:flex">

                        {navigation.map((item) => (
                            <div
                                key={item.label}
                                className="relative"
                                onMouseEnter={() =>
                                    item.dropdown &&
                                    setActiveDropdown(item.label)
                                }
                                onMouseLeave={() =>
                                    setActiveDropdown(null)
                                }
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
                                        className="flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-[#D4AF37]"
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
                                        onClick={() =>
                                            scrollToSection(item.href!)
                                        }
                                        className="text-sm font-medium text-white/80 transition-colors hover:text-[#D4AF37]"
                                    >
                                        {item.label}
                                    </button>
                                )}

                                {/* SOUS-MENUS DESKTOP */}
                                <AnimatePresence>
                                    {item.dropdown &&
                                        activeDropdown === item.label && (
                                            <motion.div
                                                initial={{
                                                    opacity: 0,
                                                    y: 10,
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    y: 0,
                                                }}
                                                exit={{
                                                    opacity: 0,
                                                    y: 10,
                                                }}
                                                transition={{
                                                    duration: 0.2,
                                                }}
                                                className="absolute left-0 top-full mt-5 w-64 overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#111111] shadow-2xl"
                                            >
                                                {item.dropdown.map(
                                                    (subItem) => (
                                                        <button
                                                            key={subItem.href}
                                                            onClick={() =>
                                                                scrollToSection(
                                                                    subItem.href
                                                                )
                                                            }
                                                            className="block w-full px-5 py-3 text-left text-sm text-white/75 transition-all hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
                                                        >
                                                            {subItem.label}
                                                        </button>
                                                    )
                                                )}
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
                        className="flex h-10 w-10 items-center justify-center text-xl text-[#D4AF37] transition-colors hover:text-white xl:hidden"
                        aria-label={
                            mobileOpen
                                ? "Fermer le menu"
                                : "Ouvrir le menu"
                        }
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <FaTimes /> : <FaBars />}
                    </button>

                </div>
            </div>

            {/* MENU MOBILE */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{
                            opacity: 0,
                            height: 0,
                        }}
                        animate={{
                            opacity: 1,
                            height: "auto",
                        }}
                        exit={{
                            opacity: 0,
                            height: 0,
                        }}
                        transition={{
                            duration: 0.25,
                        }}
                        className="overflow-hidden border-t border-[#D4AF37]/20 bg-[#090909] xl:hidden"
                    >
                        <div className="max-h-[75vh] space-y-1 overflow-y-auto px-5 py-3 sm:px-6 sm:py-5">

                            {navigation.map((item) => (
                                <div key={item.label}>

                                    {item.dropdown ? (
                                        <>
                                            <button
                                                onClick={() =>
                                                    setActiveDropdown(
                                                        activeDropdown ===
                                                        item.label
                                                            ? null
                                                            : item.label
                                                    )
                                                }
                                                className="flex w-full items-center justify-between py-3 text-sm font-medium text-white transition-colors hover:text-[#D4AF37] sm:text-base"
                                            >
                                                {item.label}

                                                <FaChevronDown
                                                    className={`text-[10px] transition-transform ${
                                                        activeDropdown ===
                                                        item.label
                                                            ? "rotate-180"
                                                            : ""
                                                    }`}
                                                />
                                            </button>

                                            <AnimatePresence>
                                                {activeDropdown ===
                                                    item.label && (
                                                        <motion.div
                                                            initial={{
                                                                opacity: 0,
                                                                height: 0,
                                                            }}
                                                            animate={{
                                                                opacity: 1,
                                                                height: "auto",
                                                            }}
                                                            exit={{
                                                                opacity: 0,
                                                                height: 0,
                                                            }}
                                                            className="ml-2 overflow-hidden border-l border-[#D4AF37]/30 pl-4"
                                                        >
                                                            {item.dropdown.map(
                                                                (subItem) => (
                                                                    <button
                                                                        key={
                                                                            subItem.href
                                                                        }
                                                                        onClick={() =>
                                                                            scrollToSection(
                                                                                subItem.href
                                                                            )
                                                                        }
                                                                        className="block w-full py-2.5 text-left text-xs text-white/65 transition-colors hover:text-[#D4AF37] sm:text-sm"
                                                                    >
                                                                        {subItem.label}
                                                                    </button>
                                                                )
                                                            )}
                                                        </motion.div>
                                                    )}
                                            </AnimatePresence>
                                        </>
                                    ) : (
                                        <button
                                            onClick={() =>
                                                scrollToSection(item.href!)
                                            }
                                            className="block w-full py-3 text-left text-sm font-medium text-white transition-colors hover:text-[#D4AF37] sm:text-base"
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