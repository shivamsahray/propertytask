import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { properties } from "../../data/properties";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);

  if (!property) {
    return {
      title: "Property Not Found",
      description: "The requested property listing could not be found.",
    };
  }

  const title = `${property.name} - ${property.location} | Property Details`;
  const description = `Discover ${property.name} in ${property.location} for ${property.price}. Size: ${property.size}. Affordable luxury living.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/property/${property.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: property.image,
          width: 1200,
          height: 675,
          alt: `${property.name} in ${property.location}`,
        },
      ],
    },
  };
}

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);

  if (!property) return notFound();

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 md:py-12">
      <article className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <header className="grid gap-4 md:grid-cols-2">
          <div className="relative min-h-56 md:min-h-80">
            <Image
              src={property.image}
              alt={`${property.name} exterior view`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-5 py-6 sm:px-8">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Property Details
            </p>
            <h1 className="mt-2 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
              {property.name}
            </h1>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              {property.description}
            </p>
          </div>
        </header>

        <section
          aria-label="Property summary"
          className="grid gap-3 border-t border-slate-200 p-5 sm:grid-cols-2 sm:p-8 lg:grid-cols-3"
        >
          <div className="rounded-xl bg-slate-50 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Location
            </h2>
            <p className="mt-1 text-base font-medium text-slate-900">{property.location}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Price
            </h2>
            <p className="mt-1 text-base font-medium text-emerald-700">{property.price}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 sm:col-span-2 lg:col-span-1">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Size
            </h2>
            <p className="mt-1 text-base font-medium text-slate-900">{property.size}</p>
          </div>
        </section>
      </article>

    </main>
  );
}
