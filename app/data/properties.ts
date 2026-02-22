export type Property = {
  slug: string;
  name: string;
  location: string;
  price: string;
  size: string;
  description: string;
  image: string;
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const propertySeed = {
  name: "Jaypee Kosmos 2BHK",
  location: "Sector 134 Noida",
  price: "85 Lakhs",
  size: "1050 sq ft",
  description:
    "Discover spacious, well-ventilated living with modern amenities, secure gated access, and excellent connectivity in Noida.",
  image: "/property-placeholder.svg",
};

export const properties: Property[] = [
  {
    ...propertySeed,
    slug: slugify(propertySeed.name),
  },
  {
    slug: slugify("DLF Kings Court 3BHK"),
    name: "DLF Kings Court 3BHK",
    location: "Greater Kailash Delhi",
    price: "2.5 Crores",
    size: "2500 sq ft",
    description:
      "Experience luxury living with premium finishes, expansive green spaces, club facilities, and prime location in South Delhi.",
    image: "/property-placeholder.svg",
  },
  {
    slug: slugify("Godrej Palm Retreat 1BHK"),
    name: "Godrej Palm Retreat 1BHK",
    location: "Sector 150 Noida",
    price: "60 Lakhs",
    size: "800 sq ft",
    description:
      "Enjoy resort-style amenities, lush landscapes, modern interiors, and seamless connectivity to major highways in Noida.",
    image: "/property-placeholder.svg",
  },
  {
    slug: slugify("ATS Pristine 4BHK"),
    name: "ATS Pristine 4BHK",
    location: "Sector 150 Noida",
    price: "1.8 Crores",
    size: "3200 sq ft",
    description:
      "Indulge in elegant design, high-end security, sports facilities, and eco-friendly surroundings in a premium Noida sector.",
    image: "/property-placeholder.svg",
  },
  {
    slug: slugify("Supertech Romano 2BHK"),
    name: "Supertech Romano 2BHK",
    location: "Sector 118 Noida",
    price: "70 Lakhs",
    size: "1260 sq ft",
    description:
      "Inspired by Roman architecture, offering spacious rooms, modern conveniences, and excellent community features in Noida.",
    image: "/property-placeholder.svg",
  },
  {
    slug: slugify("Mahagun Moderne 3BHK"),
    name: "Mahagun Moderne 3BHK",
    location: "Sector 78 Noida",
    price: "1.2 Crores",
    size: "1850 sq ft",
    description:
      "Contemporary living with smart home features, recreational areas, and strategic location near metro and expressways.",
    image: "/property-placeholder.svg",
  },
  {
    slug: slugify("Amrapali Zodiac 1BHK"),
    name: "Amrapali Zodiac 1BHK",
    location: "Sector 120 Noida",
    price: "45 Lakhs",
    size: "650 sq ft",
    description:
      "Affordable comfort with well-planned layouts, green views, essential amenities, and easy access to urban conveniences.",
    image: "/property-placeholder.svg",
  },
];