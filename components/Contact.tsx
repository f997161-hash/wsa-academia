"use client";

import {
    FaWhatsapp,
    FaFacebookF,
    FaFacebookMessenger,
} from "react-icons/fa";

export default function Contact() {
    return (
        <section
            id="contact"
            className="py-24 px-8 bg-gradient-to-b from-black to-[#0d0d0d]"
        >
            <div className="max-w-6xl mx-auto text-center">

                <p className="text-[#D4AF37] uppercase tracking-[0.3em] text-sm">
                    Contact
                </p>

                <h2 className="font-title text-5xl lg:text-6xl mt-4 text-white">
                    Prêt à rejoindre l'élite des métiers du vin ?
                </h2>

                <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
                    Rejoignez Wines & Spirits Academia et découvrez des
                    formations d'excellence dédiées aux futurs professionnels
                    du vin, des spiritueux et du service premium.
                </p>

                <div className="mt-10">

                    <a
                        href="https://wa.me/237677596991"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            bg-[#D4AF37]
                            text-black
                            px-8
                            py-4
                            rounded-full
                            font-semibold
                            hover:scale-105
                            hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]
                            transition-all
                            duration-300
                        "
                    >
                        Commencer maintenant
                    </a>

                </div>

                <div className="grid md:grid-cols-3 gap-8 mt-20">

                    {/* WHATSAPP */}

                    <a
                        href="https://wa.me/237677596991"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            p-10
                            rounded-3xl
                            border
                            border-[#D4AF37]/20
                            hover:border-[#D4AF37]
                            hover:-translate-y-2
                            hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]
                            transition-all
                            duration-500
                        "
                    >
                        <FaWhatsapp
                            size={50}
                            className="mx-auto text-[#D4AF37]"
                        />

                        <h3 className="font-title text-2xl mt-6 text-white">
                            WhatsApp
                        </h3>

                        <p className="text-gray-400 mt-4">
                            +237 677 59 69 91
                        </p>
                    </a>

                    {/* FACEBOOK */}

                    <a
                        href="https://facebook.com/winesandspirit.academia"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            p-10
                            rounded-3xl
                            border
                            border-[#D4AF37]/20
                            hover:border-[#D4AF37]
                            hover:-translate-y-2
                            hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]
                            transition-all
                            duration-500
                        "
                    >
                        <FaFacebookF
                            size={50}
                            className="mx-auto text-[#D4AF37]"
                        />

                        <h3 className="font-title text-2xl mt-6 text-white">
                            Facebook
                        </h3>

                        <p className="text-gray-400 mt-4">
                            Wines & Spirits Academia
                        </p>
                    </a>

                    {/* MESSENGER */}

                    <a
                        href="https://m.me/winesandspirit.academia"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            p-10
                            rounded-3xl
                            border
                            border-[#D4AF37]/20
                            hover:border-[#D4AF37]
                            hover:-translate-y-2
                            hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]
                            transition-all
                            duration-500
                        "
                    >
                        <FaFacebookMessenger
                            size={50}
                            className="mx-auto text-[#D4AF37]"
                        />

                        <h3 className="font-title text-2xl mt-6 text-white">
                            Messenger
                        </h3>

                        <p className="text-gray-400 mt-4">
                            Contact direct
                        </p>
                    </a>

                </div>

                <div
                    className="
                        mt-16
                        p-8
                        rounded-3xl
                        bg-[#111111]
                        border
                        border-[#D4AF37]/20
                    "
                >

                    <p className="text-gray-400 mb-3">
                        Email
                    </p>

                    <a
                        href="mailto:office@wsa-cameroun.com"
                        className="text-[#D4AF37] text-lg"
                    >
                        office@wsa-cameroun.com
                    </a>

                    <p className="text-gray-400 mt-8 mb-3">
                        Site Web
                    </p>

                    <a
                        href="https://wsa-academia.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#D4AF37] text-lg"
                    >
                        wsa-academia.vercel.app
                    </a>

                    <p className="text-gray-400 mt-8 mb-3">
                        Localisation
                    </p>

                    <p className="text-white">
                        Yaoundé, Cameroun
                    </p>

                </div>

            </div>
        </section>
    );
}