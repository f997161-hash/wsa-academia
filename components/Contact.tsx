"use client";

import {
  FaWhatsapp,
  FaFacebookF,
  FaFacebookMessenger,
} from "react-icons/fa";

const socialContacts = [
  {
    name: "WhatsApp",
    detail: "+237 677 59 69 91",
    href: "https://wa.me/237677596991",
    icon: FaWhatsapp,
  },
  {
    name: "Facebook",
    detail: "Wines & Spirits Academia",
    href: "https://facebook.com/winesandspirit.academia",
    icon: FaFacebookF,
  },
  {
    name: "Messenger",
    detail: "Contact direct",
    href: "https://m.me/winesandspirit.academia",
    icon: FaFacebookMessenger,
  },
];

export default function Contact() {
  return (
      <section
          id="contact"
          className="relative overflow-hidden py-14 sm:py-20 lg:py-24 px-5 sm:px-8 bg-gradient-to-b from-black to-[#0d0d0d]"
      >
        {/* Décoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 sm:w-96 sm:h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto text-center">

          {/* En-tête */}
          <p className="text-[#D4AF37] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[10px] sm:text-sm font-semibold">
            Contact
          </p>

          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4 text-white leading-tight">
            Prêt à rejoindre l'élite des métiers du vin ?
          </h2>

          <p className="text-gray-400 mt-4 sm:mt-6 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg leading-relaxed">
            Rejoignez Wines & Spirits Academia et découvrez des
            formations d'excellence dédiées aux futurs professionnels
            du vin, des spiritueux et du service premium.
          </p>

          {/* Bouton principal */}
          <div className="mt-7 sm:mt-10">
            <a
                href="https://wa.me/237677596991"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#D4AF37] text-black px-7 sm:px-8 py-3 sm:py-4 rounded-full text-sm sm:text-base font-semibold hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all duration-300"
            >
              Commencer maintenant
            </a>
          </div>

          {/* Réseaux sociaux */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 lg:gap-8 mt-12 sm:mt-16 lg:mt-20">
            {socialContacts.map((contact) => {
              const Icon = contact.icon;

              return (
                  <a
                      key={contact.name}
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center sm:flex-col text-left sm:text-center gap-4 sm:gap-0 p-5 sm:p-7 lg:p-9 rounded-2xl sm:rounded-3xl border border-[#D4AF37]/20 hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 sm:hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-300"
                  >
                    <div className="shrink-0">
                      <Icon
                          size={30}
                          className="text-[#D4AF37] sm:w-10 sm:h-10 lg:w-12 lg:h-12 group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>

                    <div>
                      <h3 className="font-title text-lg sm:text-xl lg:text-2xl text-white">
                        {contact.name}
                      </h3>

                      <p className="text-gray-400 text-xs sm:text-sm mt-1 sm:mt-3 break-words">
                        {contact.detail}
                      </p>
                    </div>
                  </a>
              );
            })}
          </div>

          {/* Informations pratiques */}
          <div className="mt-8 sm:mt-12 p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-[#111111] border border-[#D4AF37]/20">

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-5">

              {/* Email */}
              <div className="text-center">
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-[0.2em] mb-2">
                  Email
                </p>

                <a
                    href="mailto:office@wsa-cameroun.com"
                    className="text-[#D4AF37] text-sm sm:text-base hover:text-white transition-colors break-all"
                >
                  office@wsa-cameroun.com
                </a>
              </div>

              {/* Site web */}
              <div className="text-center">
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-[0.2em] mb-2">
                  Site Web
                </p>

                <a
                    href="https://www.wsa-cameroun.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D4AF37] text-sm sm:text-base hover:text-white transition-colors"
                >
                  www.wsa-cameroun.com
                </a>
              </div>

              {/* Localisation */}
              <div className="text-center">
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-[0.2em] mb-2">
                  Localisation
                </p>

                <p className="text-white text-sm sm:text-base">
                  Yaounde, Cameroun
                </p>
              </div>

            </div>
          </div>

          {/* Signature */}
          <div className="mt-10 sm:mt-14">
            <div className="w-12 sm:w-16 h-px bg-[#D4AF37]/60 mx-auto mb-5" />

            <p className="text-gray-500 text-[10px] sm:text-xs tracking-[0.2em] uppercase">
              Wines & Spirits Academia
            </p>

            <p className="text-gray-600 text-[10px] sm:text-xs mt-2">
              Excellence • Transmission • Passion
            </p>
          </div>

        </div>
      </section>
  );
}