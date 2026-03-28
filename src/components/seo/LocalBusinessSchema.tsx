export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Ideal Painting",
    description: "Expert residential painting in Greater Alpena, MI. Interior, exterior, and specialty finishes.",
    telephone: "(989) 657-5446",
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: { "@type": "GeoCoordinates", latitude: 45.0617, longitude: -83.4327 },
      geoRadius: "50000",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Alpena",
      addressRegion: "MI",
      addressCountry: "US",
    },
    sameAs: ["https://www.facebook.com/idealpaintingcompany"],
    priceRange: "$$",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
