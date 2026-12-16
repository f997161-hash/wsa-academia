"use client";

import { motion } from "framer-motion";
import {
    ShoppingBag,
    Wine,
    Star,
    Gift,
    ArrowRight,
} from "lucide-react";

const products = [
    {
        category: "Vin Rouge",
        title: "Sélection Prestige",
        description:
            "Une collection de vins soigneusement choisis pour les amateurs de grands crus.",
        image:
            "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1600&auto=format&fit=crop",
    },
    {
        category: "Spiritueux",
        title: "Collection Signature",
        description:
            "Whiskies, rhums et spiritueux raffinés pour les connaisseurs.",
        image:
            "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?q=80&w=1600&auto=format&fit=crop",
    },
    {
        category: "Coffrets",
        title: "Expériences Cadeaux",
        description:
            "Des coffrets élégants pour offrir des moments de dégustation uniques.",
        image:
            "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?q=80&w=1600&auto=format&fit=crop",
    },
];

export default function BoutiquePremium() {
    return (
        <section
            id="boutique"
            className="relative overflow-hidden py-28 bg-[#F8F5F0]"
        >
            {/* effets décoratifs */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-0 w-[400px] h-[400px] bg-[#D4AF37]/10 rounded-full blur-3xl" />

                <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-amber-200/20 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">

                {/* titre */}
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .7 }}
                    className="text-center"
                >
          <span className="uppercase tracking-[0.4em] text-[#B8860B] font-semibold">
            Cave Digitale
          </span>

                    <h2 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111]">
                        Boutique WSA
                    </h2>

                    <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-600 leading-relaxed">
                        Découvrez une sélection exclusive de vins, spiritueux,
                        coffrets cadeaux et accessoires choisis avec exigence
                        pour les passionnés et amateurs de belles découvertes.
                    </p>
                </motion.div>

                {/* Bannière */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-20"
                >
                    <div className="rounded-[40px] overflow-hidden relative h-[500px]">

                        <img
                            src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2000&auto=format&fit=crop"
                            alt="Boutique WSA"
                            className="w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />

                        <div className="absolute inset-0 flex items-center">
                            <div className="max-w-xl px-10 md:px-16">

                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37] text-black font-semibold">
                                    <ShoppingBag size={18} />
                                    Nouveau
                                </div>

                                <h3 className="mt-6 text-4xl md:text-5xl font-bold text-white">
                                    L'univers des saveurs et du raffinement
                                </h3>

                                <p className="mt-6 text-white/80">
                                    Une boutique pensée pour offrir une expérience
                                    premium et préparer les futures ventes en ligne.
                                </p>
                            </div>
                        </div>

                    </div>
                </motion.div>

                {/* avantages */}
                <div className="grid md:grid-cols-3 gap-8 mt-20">

                    <div className="bg-white rounded-[30px] p-8 shadow-xl">
                        <Wine className="text-[#B8860B]" size={40} />

                        <h3 className="mt-5 text-2xl font-bold text-[#111111]">
                            Sélections Premium
                        </h3>

                        <p className="mt-4 text-gray-600">
                            Produits choisis avec expertise et exigence.
                        </p>
                    </div>

                    <div className="bg-white rounded-[30px] p-8 shadow-xl">
                        <Star className="text-[#B8860B]" size={40} />

                        <h3 className="mt-5 text-2xl font-bold text-[#111111]">
                            Recommandations WSA
                        </h3>

                        <p className="mt-4 text-gray-600">
                            Nos coups de cœur et sélections du moment.
                        </p>
                    </div>

                    <div className="bg-white rounded-[30px] p-8 shadow-xl">
                        <Gift className="text-[#B8860B]" size={40} />

                        <h3 className="mt-5 text-2xl font-bold text-[#111111]">
                            Coffrets Cadeaux
                        </h3>

                        <p className="mt-4 text-gray-600">
                            Des expériences élégantes à offrir ou partager.
                        </p>
                    </div>

                </div>

                {/* Produits */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">

                    {products.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: .6,
                                delay: index * .1,
                            }}
                            whileHover={{ y: -12 }}
                            className="bg-white rounded-[32px] overflow-hidden shadow-xl"
                        >
                            <img
                                src={product.image}
                                alt={product.title}
                                className="h-72 w-full object-cover"
                            />

                            <div className="p-8">
                <span className="uppercase tracking-[0.2em] text-[#B8860B] text-sm font-semibold">
                  {product.category}
                </span>

                                <h3 className="mt-3 text-2xl font-bold text-[#111111]">
                                    {product.title}
                                </h3>

                                <p className="mt-4 text-gray-600">
                                    {product.description}
                                </p>

                                <button className="mt-6 flex items-center gap-2 text-[#B8860B] font-semibold">
                                    Découvrir
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))}

                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-24"
                >
                    <div className="rounded-[40px] bg-[#111111] p-14 text-center">

                        <h3 className="text-3xl md:text-4xl font-bold text-white">
                            Bientôt disponible en ligne
                        </h3>

                        <p className="max-w-2xl mx-auto mt-6 text-gray-400">
                            Notre boutique évoluera prochainement vers une plateforme
                            complète de vente en ligne avec catalogue, panier,
                            paiement sécurisé et gestion des commandes.
                        </p>

                        <button className="mt-8 px-8 py-4 rounded-full bg-[#D4AF37] text-black font-semibold hover:scale-105 transition-all">
                            Être informé du lancement
                        </button>

                    </div>
                </motion.div>

            </div>
        </section>
    );
}