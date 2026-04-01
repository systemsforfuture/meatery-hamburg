import Hero from "@/components/hero";
import Services from "@/components/services";
import Marquee from "@/components/marquee";
import Gallery from "@/components/gallery";
import About from "@/components/about";
import Reviews from "@/components/reviews";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import PageLoader from "@/components/page-loader";
import ScrollProgress from "@/components/scroll-progress";

export default function Home() {
  return (
    <main>
      <PageLoader />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Gallery />
      <About />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
