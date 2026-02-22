import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { properties } from "./data/properties";

export const metadata: Metadata = {
  title: "Property App | Find Your Next Home",
  description:
    "Explore curated residential listings with transparent pricing, location insights, and modern amenities.",
};

export default function Home() {
  const featuredProperties = properties.slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Bricklane Realty
          </Link>

          <div className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <Link href="/property" className="hover:text-slate-900">
              Properties
            </Link>
            <a href="#featured" className="hover:text-slate-900">
              Featured
            </a>
            <a href="#footer" className="hover:text-slate-900">
              Contact
            </a>
          </div>

          <Link
            href="/property"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Browse Listings
          </Link>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#cbd5e1_0%,_#f1f5f9_45%,_#f8fafc_100%)]" />
          <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 md:items-center md:py-20">
            <div>
              <p className="inline-flex rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
                Trusted Property Advisors
              </p>
              <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Find a Home That Matches Your Lifestyle and Budget
              </h1>
              <p className="mt-4 max-w-xl text-sm text-slate-700 sm:text-base">
                Discover apartments and premium residences across Noida and Delhi with verified details,
                transparent pricing, and easy comparisons.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/property"
                  className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700"
                >
                  Explore Properties
                </Link>
                <a
                  href="#featured"
                  className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  View Featured
                </a>
              </div>
            </div>

            <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">Listings</p>
                <p className="mt-1 text-2xl font-bold">{properties.length}+</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">Cities</p>
                <p className="mt-1 text-2xl font-bold">2</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 sm:col-span-2">
                <p className="text-xs uppercase tracking-wide text-slate-500">Avg. Response Time</p>
                <p className="mt-1 text-2xl font-bold">30 mins</p>
              </div>
            </div>
          </div>
        </section>

        <section id="featured" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:py-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Featured Properties</h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Handpicked listings with strong value and high livability.
              </p>
            </div>
            <Link
              href="/property"
              className="hidden rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 sm:inline-flex"
            >
              See All
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {featuredProperties.map((property) => (
              <article
                key={property.slug}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative h-44 w-full">
                  <Image
                    src={property.image}
                    alt={`${property.name} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{property.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{property.location}</p>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="font-semibold text-emerald-700">{property.price}</span>
                    <span className="text-slate-700">{property.size}</span>
                  </div>
                  <Link
                    href={`/property/${property.slug}`}
                    className="mt-4 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 sm:hidden">
            <Link
              href="/property"
              className="inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              See All Properties
            </Link>
          </div>
        </section>
      </main>

      <footer id="footer" className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold">Bricklane Realty</p>
            <p className="mt-3 text-sm text-slate-600">
              Helping buyers find the right property with reliable information and smooth discovery.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Quick Links</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>
                <Link href="/" className="hover:text-slate-900">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/property" className="hover:text-slate-900">
                  All Properties
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>+91 98XXX XXXXX</li>
              <li>hello@bricklane.example</li>
              <li>Noida, Uttar Pradesh</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 px-4 py-4 text-center text-xs text-slate-500 sm:px-6">
          © 2026 Bricklane Realty. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
