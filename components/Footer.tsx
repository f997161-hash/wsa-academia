import Image from "next/image";
import {
    FaFacebookF,
    FaInstagram,
    FaTiktok,
    FaWhatsapp,
    FaGlobe,
    FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-black border-t border-[#D4AF37]/20 py-20">

            <div className="max-w-7xl mx-auto px-8">

                <div className="grid lg:grid-cols-4 gap-12">

                    {/* LOGO */}

                    <div>
                        <Image
                            src="/images/logo-wsa.jpg"
                            alt="WSA"
                            width={100}
                            height={100}
                        />

                        <h3 className="font-title text-2xl text-white mt-5">
                            Wines & Spirits Academia
                        </h3>

                        <p className="text-gray-400 mt-4 leading-7">
                            La première académie de sommellerie à vocation
                            sous-régionale dédiée aux métiers du vin,
                            des spiritueux et du service professionnel.
                        </p>
                    </div>

                    {/* NAVIGATION */}

                    <div>

                        <h4 className="text-[#D4AF37] mb-6 text-lg">
                            Navigation
                        </h4>

                        <ul className="space-y-4 text-gray-400">

                            <li>
                                <a
                                    href="/"
                                    className="hover:text-[#D4AF37] transition"
                                >
                                    Accueil
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#about"
                                    className="hover:text-[#D4AF37] transition"
                                >
                                    Fondateur
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#programs"
                                    className="hover:text-[#D4AF37] transition"
                                >
                                    Formations
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#gallery"
                                    className="hover:text-[#D4AF37] transition"
                                >
                                    Galerie
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#contact"
                                    className="hover:text-[#D4AF37] transition"
                                >
                                    Contact
                                </a>
                            </li>

                        </ul>

                    </div>

                    {/* CONTACT */}

                    <div>

                        <h4 className="text-[#D4AF37] mb-6 text-lg">
                            Contact
                        </h4>

                        <div className="space-y-4 text-gray-400">

                            <p>
                                📍 Yaoundé, Cameroun
                            </p>

                            <a
                                href="https://wa.me/237677596991"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block hover:text-[#D4AF37]"
                            >
                                📞 +237 677 59 69 91
                            </a>

                            <a
                                href="mailto:office@wsa-cameroun.com"
                                className="block hover:text-[#D4AF37]"
                            >
                                ✉️ office@wsa-cameroun.com
                            </a>

                            <a
                                href="https://wsa-cameroun.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block hover:text-[#D4AF37]"
                            >
                                🌐 wsa-cameroun.com
                            </a>

                        </div>

                    </div>

                    {/* RESEAUX */}

                    <div>

                        <h4 className="text-[#D4AF37] mb-6 text-lg">
                            Réseaux Sociaux
                        </h4>

                        <div className="flex gap-4 flex-wrap">

                            <a
                                href="https://facebook.com/winesandspirit.academia"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    w-12
                                    h-12
                                    rounded-full
                                    border
                                    border-[#D4AF37]/30
                                    flex
                                    items-center
                                    justify-center
                                    hover:bg-[#D4AF37]
                                    hover:text-black
                                    transition-all
                                "
                            >
                                <FaFacebookF />
                            </a>

                            <a
                                href="https://instagram.com/winesandspirit.academia"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    w-12
                                    h-12
                                    rounded-full
                                    border
                                    border-[#D4AF37]/30
                                    flex
                                    items-center
                                    justify-center
                                    hover:bg-[#D4AF37]
                                    hover:text-black
                                    transition-all
                                "
                            >
                                <FaInstagram />
                            </a>

                            <a
                                href="https://tiktok.com/@wine_spirits_academia"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    w-12
                                    h-12
                                    rounded-full
                                    border
                                    border-[#D4AF37]/30
                                    flex
                                    items-center
                                    justify-center
                                    hover:bg-[#D4AF37]
                                    hover:text-black
                                    transition-all
                                "
                            >
                                <FaTiktok />
                            </a>

                            <a
                                href="https://wa.me/237677596991"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    w-12
                                    h-12
                                    rounded-full
                                    border
                                    border-[#D4AF37]/30
                                    flex
                                    items-center
                                    justify-center
                                    hover:bg-[#D4AF37]
                                    hover:text-black
                                    transition-all
                                "
                            >
                                <FaWhatsapp />
                            </a>

                        </div>

                    </div>

                </div>

                <div className="border-t border-[#D4AF37]/10 mt-16 pt-10 text-center">

                    <p className="text-gray-500">
                        © 2026 Wines & Spirits Academia. Tous droits réservés.
                    </p>

                    <p className="text-gray-600 text-sm mt-4">
                        L'abus d'alcool est dangereux pour la santé.
                        À consommer avec modération.
                    </p>

                </div>

            </div>

        </footer>
    );
}