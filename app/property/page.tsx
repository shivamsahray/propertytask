import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { properties } from "../data/properties";

export const metadata: Metadata = {
  title: "All Properties | Property App",
  description: "Browse all available property listings and open full details for each property.",
};

export default function PropertyListPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 md:py-12">
      <section className="mx-auto max-w-6xl">
        <header className="mb-6 sm:mb-8">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Available Properties</h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Select a property to view complete details.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <article
              key={property.slug}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative h-44 w-full">
                <Image
                  src={property.image}
                  alt={`${property.name} preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-4">
                <h2 className="text-lg font-semibold text-slate-900">{property.name}</h2>
                <p className="mt-1 text-sm text-slate-600">{property.location}</p>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="font-medium text-emerald-700">{property.price}</span>
                  <span className="text-slate-700">{property.size}</span>
                </div>
                <Link
                  href={`/property/${property.slug}`}
                  className="mt-4 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
