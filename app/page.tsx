import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-[#0a0a0a]">
      <div id="home">
        <Hero />
      </div>
      <Projects />
      <About />
      <Footer />
    </main>
  );
}
