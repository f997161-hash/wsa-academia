"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppFloat() {
    return (
        <a
            href="https://wa.me/237677596991"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp WSA Academia"
            className="
                fixed
                bottom-3
                right-3
                md:bottom-6
                md:right-6
                z-[999]
                w-10
                h-10
                md:w-16
                md:h-16
                rounded-full
                bg-[#25D366]
                flex
                items-center
                justify-center
                text-white
                shadow-2xl
                hover:scale-110
                transition-all
                duration-300
            "
        >
            <FaWhatsapp className="text-xl md:text-4xl" />
        </a>
    );
}