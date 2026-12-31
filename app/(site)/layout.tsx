import GlassEntrance from "@/components/GlassEntrance";
import PrestigeEffects from "@/components/PrestigeEffects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductFinder from "@/components/ProductFinder";
import PageTransition from "@/components/PageTransition";
import SpaceBackdrop from "@/components/SpaceBackdrop";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GlassEntrance />
      <SpaceBackdrop />
      <div className="theme-indigo relative z-[1] flex flex-1 flex-col">
      <PrestigeEffects />
      <Navbar />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <WhatsAppButton />
      <ProductFinder />
      </div>
    </>
  );
}
