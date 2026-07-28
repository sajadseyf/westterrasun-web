import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { Products } from "@/components/Products";
import { Kitchen } from "@/components/Kitchen";
import { WhyUs } from "@/components/WhyUs";
import { GlobalReach } from "@/components/GlobalReach";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Story />
        <Products />
        <Kitchen />
        <WhyUs />
        <GlobalReach />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
