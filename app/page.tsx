import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Prestige from "@/components/Prestige";
import Founder from "@/components/Founder";
import Stats from "@/components/Stats";
import Programs from "@/components/Programs";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
    return (
        <main className="bg-black text-white">

            <Navbar />

            <Hero />

            <Prestige />

            <Founder />

            <Stats />

            <Programs />

            <Gallery />

            <Testimonials />

            <Contact />

            <Footer />

            <WhatsAppFloat />

        </main>
    );
}