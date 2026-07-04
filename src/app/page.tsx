import { site } from "@/content/site";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Journey from "@/components/journey/Journey";
import Research from "@/components/Research";
import Skills from "@/components/Skills";
import Work from "@/components/Work";

/** JSON-LD Person structured data for rich results. */
function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.jobTitle,
    email: `mailto:${site.contact.email}`,
    homeLocation: {
      "@type": "Place",
      name: site.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: "San Francisco",
        addressRegion: "CA",
        addressCountry: "US",
      },
    },
    sameAs: [site.contact.linkedin, site.contact.github, site.research.url],
    knowsAbout: site.skills.groups.flatMap((g) => [...g.items]),
    description: site.description,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function Page() {
  return (
    <>
      <PersonJsonLd />
      <Header />
      <main>
        <Hero />
        <Journey />
        <Skills />
        <Work />
        <Research />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
