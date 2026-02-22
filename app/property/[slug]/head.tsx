import { properties } from "../../data/properties";

type HeadProps = {
  params: Promise<{ slug: string }>;
};

export default async function Head({ params }: HeadProps) {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);

  if (!property) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.name,
    description: property.description,
    image: property.image,
    address: {
      "@type": "PostalAddress",
      addressLocality: property.location,
      addressCountry: "IN",
    },
    additionalProperty: {
      "@type": "PropertyValueSpecification",
      name: "Built-up area",
      value: property.size,
    },
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
