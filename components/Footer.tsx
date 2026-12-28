import Image from "next/image";
import {
    FaFacebookF,
    FaInstagram,
    FaTiktok,
    FaWhatsapp,
} from "react-icons/fa";

const navigation = [
    { label: "Accueil", href: "/" },
    { label: "Fondateur", href: "#founder" },
    { label: "Formations", href: "#programs" },
    { label: "Galerie", href: "#gallery" },
    { label: "Partenaires", href: "#partners" },
    { label: "Contact", href: "#contact" },
];

const socialLinks = [
    {
        label: "Facebook",
        href: "https://facebook.com/winesandspirit.academia",
        icon: FaFacebookF,
    },
    {
        label: "Instagram",
        href: "https://instagram.com/winesandspirit.academia",
        icon: FaInstagram,
    },
    {
        label: "TikTok",
        href: "https://tiktok.com/@wine_spirits_academia",
        icon: FaTiktok,
    },
    {
        label: "WhatsApp",
        href: "https://wa.me/237677596991",
        icon: FaWhatsapp,
    },
];

export default function Footer() {
    return (
        <footer className="bg-black border-t border-[#D4AF37]/20 py-10 sm:py-14 lg:py-16">

            <div className="max-w-7xl mx-auto px-5 sm:px-8">

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-9 sm:gap-x-10 sm:gap-y-12">

                    {/* IDENTITÉ WSA */}

                    <div className="col-span-2 lg:col-span-1">

                        <Image
                            src="/images/logo-wsa.jpg"
                            alt="Logo Wines & Spirits Academia"
                            width={100}
                            height={100}
                            className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
                        />

                        <h3 className="font-title text-lg sm:text-xl text-white mt-3">
                            Wines & Spirits Academia
                        </h3>

                        <p className="text-gray-400 text-xs sm:text-sm mt-2 leading-relaxed max-w-sm">
                            La première académie de sommellerie à vocation
                            sous-régionale dédiée aux métiers du vin,
                            des spiritueux et du service professionnel.
                        </p>

                    </div>


                    {/* NAVIGATION */}

                    <div>

                        <h4 className="text-[#D4AF37] font-semibold text-sm sm:text-base mb-3 sm:mb-5">
                            Navigation
                        </h4>

                        <ul className="space-y-2 sm:space-y-3">

                            {navigation.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        className="text-gray-400 text-xs sm:text-sm hover:text-[#D4AF37] transition-colors"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}

                        </ul>

                    </div>


                    {/* CONTACT */}

                    <div>

                        <h4 className="text-[#D4AF37] font-semibold text-sm sm:text-base mb-3 sm:mb-5">
                            Contact
                        </h4>

                        <div className="space-y-3 text-gray-400 text-xs sm:text-sm">

                            <p className="leading-relaxed">
                                📍 Yaoundé, Cameroun
                            </p>

                            <a
                                href="https://wa.me/237677596991"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block hover:text-[#D4AF37] transition-colors"
                            >
                                +237 677 59 69 91
                            </a>

                            <a
                                href="mailto:office@wsa-cameroun.com"
                                className="block break-all hover:text-[#D4AF37] transition-colors"
                            >
                                office@wsa-cameroun.com
                            </a>

                            <a
                                href="https://wsa-cameroun.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block hover:text-[#D4AF37] transition-colors"
                            >
                                wsa-cameroun.com
                            </a>

                        </div>

                    </div>


                    {/* RÉSEAUX SOCIAUX */}

                    <div className="col-span-2 lg:col-span-1">

                        <h4 className="text-[#D4AF37] font-semibold text-sm sm:text-base mb-3 sm:mb-5">
                            Suivez WSA
                        </h4>

                        <p className="text-gray-400 text-xs sm:text-sm mb-4">
                            Retrouvez notre actualité et nos activités.
                        </p>

                        <div className="flex gap-3 flex-wrap">

                            {socialLinks.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-gray-300 hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] transition-all duration-300"
                                    >
                                        <Icon size={15} />
                                    </a>
                                );
                            })}

                        </div>

                    </div>

                </div>


                {/* SIGNATURE ET MENTIONS */}

                <div className="border-t border-[#D4AF37]/15 mt-9 sm:mt-12 pt-6 sm:pt-8 text-center">

                    <p className="text-gray-500 text-xs sm:text-sm">
                        © 2026 Wines & Spirits Academia.
                        Tous droits réservés.
                    </p>

                    <p className="text-gray-600 text-[10px] sm:text-xs mt-3 leading-relaxed">
                        L'abus d'alcool est dangereux pour la santé.
                        À consommer avec modération.
                    </p>

                </div>

            </div>

        </footer>
    );
}