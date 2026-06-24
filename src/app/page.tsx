import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Collection from "@/components/Collection";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import { business, HERO_IMAGE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GardenStore",
  name: business.name,
  alternateName: business.nameHi,
  description:
    "Latur's largest plant nursery — flowers, fruit saplings, ornamental greens and Chandan (sandalwood) plants shipped across India.",
  image: HERO_IMAGE,
  telephone: "+919260000083",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${business.address.line1}, ${business.address.line2}`,
    addressLocality: "Khadgaon",
    addressRegion: "Maharashtra",
    postalCode: "413531",
    addressCountry: "IN",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.rating,
    reviewCount: business.reviewCount,
  },
  openingHours: "Mo-Su 09:00-20:00",
  founder: business.owner,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Collection />
        <Features />
        <Gallery />
        <Testimonials />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
