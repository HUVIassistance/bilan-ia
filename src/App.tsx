import { Cpu } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Features from "./components/Features";
import Faq from "./components/Faq";
import Logo from "./components/Logo";

export default function App() {
  // Fillout URL configuration (Hardcoded for maximum security and locking)
  const filloutUrl = "https://huvi-bilan-ia.zite.so" + window.location.search;
  
  return (
    <div className="min-h-screen bg-[#111a2e] text-white">
      {/* Premium Header */}
      <Header />

      {/* Styled Hero representing the Sleek Interface Layout */}
      <Hero />

      {/* Section 2 (Le problème) : "Tu te reconnais ?" */}
      <Problem />

      {/* CORE CORE VALUE EXPLANATIONS */}
      <Features />

      {/* Main interactive Bilan Section (Sleek Centered Fillout Form) */}
      <section 
        id="wizard" 
        className="py-16 bg-[#111a2e] relative overflow-hidden"
      >
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#F47B20]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          {/* Section title - Minimalist and extremely direct to avoid redundancy with the Hero */}
          <div className="text-center max-w-3xl mx-auto mb-8 space-y-4">
            <div className="flex flex-wrap justify-center gap-2 mb-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-[#F47B20]/10 border border-[#F47B20]/25 text-[#F47B20]">
                Personnalisé
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-[#F47B20]/10 border border-[#F47B20]/25 text-[#F47B20]">
                Sans engagement
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-[#F47B20]/10 border border-[#F47B20]/25 text-[#F47B20]">
                2 minutes
              </span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
              Complète ton <span className="text-[#F47B20]">Bilan IA gratuit</span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base font-light max-w-2xl mx-auto leading-relaxed">
              Mesure tes pertes de temps, calcule tes gains potentiels, cible tes 3 priorités d’intégration et reçois ton rapport PDF personnalisé selon ta catégorie la plus faible.
            </p>
          </div>

          {/* Centered Fillout Frame Card Container */}
          <div 
            id="fillout-card"
            className="bg-[#111a2e]/95 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative transition-all duration-300 hover:border-white/20"
          >
            {/* Window Top Navigation Simulation bar */}
            <div className="flex items-center justify-between px-6 py-4.5 border-b border-white/10 bg-[#17243A]/60">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div className="h-6 w-px bg-white/10 hidden sm:block" />
                <span className="text-xs text-gray-300 font-mono hidden sm:inline-block truncate max-w-xs md:max-w-md select-none">
                  https://huvioptimisation.com/bilan-ia
                </span>
              </div>
            </div>

            {/* Frame/Form Embed Display Section */}
            <div className="w-full h-[660px] bg-[#17243A]/50 relative overflow-hidden">
              
              {/* Spinner Background placeholder rendering */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#17243A]/60 -z-10">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#F47B20]/25 rounded-full blur-xl scale-125 animate-pulse" />
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#F47B20] to-amber-500 flex items-center justify-center animate-spin duration-3000 shadow-md">
                    <Cpu className="w-7 h-7 text-white" />
                  </div>
                </div>
                <p className="text-gray-300 text-xs mt-4 font-mono font-medium tracking-wider uppercase">
                  Chargement de l’Espace Fillout...
                </p>
                <p className="text-gray-300 text-xs mt-1">Scurisé et anonymisé via SSL/TLS</p>
              </div>

              {/* Real Iframe element loading the form */}
              <iframe
                id="fillout-iframe"
                src={filloutUrl}
                width="100%"
                height="100%"
                style={{ border: "none" }}
                title="Huvi Optimisation - Bilan IA Fillout Form"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                className="w-full h-full relative z-10 transition-opacity duration-500"
              />
            </div>

            {/* Premium security Footer of the card */}
            <div className="px-6 py-4 border-t border-white/5 bg-[#17243A]/45 text-center text-xs text-gray-300 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="flex items-center gap-1.5 justify-center sm:justify-start">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F47B20] animate-pulse"></span>
                Traitement stratégique confidentiel. Aucun spam garanti.
              </span>
              <a
                href="#faq"
                className="text-gray-300 hover:text-[#F47B20] hover:underline transition-colors font-medium"
              >
                Comment tes données sont traitées →
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* FAQS SECTION */}
      <Faq />

      {/* SLEEK CORE THEME FOOTER */}
      <footer className="bg-[#17243A] border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between pb-8 border-b border-white/5">
            
            {/* Header Columns details from Sleek Theme definition */}
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <span className="text-[#F47B20] font-bold text-xs uppercase mb-1.5 tracking-wider block font-mono">I. DIAGNOSTIC</span>
                <span className="text-xs text-gray-300 font-light block">Analyse sur-mesure</span>
              </div>
              <div>
                <span className="text-[#F47B20] font-bold text-xs uppercase mb-1.5 tracking-wider block font-mono">II. STRATÉGIE</span>
                <span className="text-xs text-gray-300 font-light block font-sans">Plan d’action ciblé</span>
              </div>
              <div>
                <span className="text-[#F47B20] font-bold text-xs uppercase mb-1.5 tracking-wider block font-mono">III. IMPACT</span>
                <span className="text-xs text-gray-300 font-light block">Optimisation des marges</span>
              </div>
            </div>

            {/* Small description brand details (Col 4) */}
            <div className="md:col-span-4 flex flex-col items-start md:items-end space-y-1.5">
              <div className="h-10 w-auto">
                <Logo className="h-10 w-auto" />
              </div>
              <p className="text-xs text-gray-300 font-light leading-relaxed text-left md:text-right">
                Bâtir des systèmes<br />
                qui bâtissent des<br />
                entreprises
              </p>
            </div>

          </div>

          {/* Copyright information */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-300 font-light">
            <p>
              © 2026 Bilan IA - Propulsé par{" "}
              <a
                href="https://www.huvioptimisation.com/"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#F47B20] transition-colors"
              >
                HUVI Optimisation
              </a>
              . Tous droits réservés.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 items-center justify-center">
              <a
                href="https://www.huvioptimisation.com/ressources/"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#F47B20] transition-colors"
              >
                Guides & ressources
              </a>
              <span>Politique de confidentialité</span>
              <span>Charte de sécurité</span>
              <span>Mentions légales</span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
