import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Skills from "./components/Skills";
import Featured from "./components/Featured";
import Recommendations from "./components/Recommendations";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://ryanjrichards.io/#profilepage",
  url: "https://ryanjrichards.io",
  name: "Ryan J. Richards | Enterprise Account Executive at CoreStory",
  dateModified: "2026-12-14T10:10:00-05:00",
  isPartOf: { "@id": "https://ryanjrichards.io/#website" },
  mainEntity: { "@id": "https://ryanjrichards.io/#person" },
};

export default function Home() {
  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Certifications />
        <Featured />
        <Recommendations />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
