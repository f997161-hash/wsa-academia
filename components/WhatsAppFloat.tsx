"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppFloat() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.a
            href="https://wa.me/237677596991"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contacter WSA Academia sur WhatsApp"
            initial={
                shouldReduceMotion
                    ? false
                    : { opacity: 0, scale: 0.7 }
            }
            animate={{ opacity: 1, scale: 1 }}
            whileHover={
                shouldReduceMotion
                    ? undefined
                    : { scale: 1.1 }
            }
            whileTap={
                shouldReduceMotion
                    ? undefined
                    : { scale: 0.94 }
            }
            transition={{ duration: 0.3 }}
            className="
                fixed
                bottom-5
                right-4
                sm:bottom-6
                sm:right-6
                z-[999]
                w-12
                h-12
                sm:w-14
                sm:h-14
                md:w-16
                md:h-16
                rounded-full
                bg-[#25D366]
                flex
                items-center
                justify-center
                text-white
                shadow-[0_5px_25px_rgba(37,211,102,0.3)]
                hover:shadow-[0_5px_30px_rgba(37,211,102,0.55)]
                transition-shadow
                duration-300
            "
        >
            <FaWhatsapp className="text-2xl sm:text-3xl md:text-4xl" />
        </motion.a>
    );
}