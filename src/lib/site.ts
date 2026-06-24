// Central content + business data for Ankur Haitech Ropvatika.
// Sourced from the nursery's Google Business listing.

export const HERO_IMAGE =
  "https://res.cloudinary.com/datcgiuci/image/upload/v1782338582/6fd3b624-0e3c-4971-983e-48f495141609_wjztpw.png";

const U = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const business = {
  name: "Ankur Haitech Ropvatika",
  nameHi: "अंकुर हाईटेक रोपवाटिका",
  tagline: "Latur's largest plant nursery",
  blurb:
    "A living collection of flowers, ornamental plants and trees — and the home of Dhananjay Raut's renowned Chandan (sandalwood) saplings, grown and shipped across India.",
  rating: 4.0,
  reviewCount: 10,
  owner: "Dhananjay Raut",
  phoneDisplay: "092600 00083",
  phoneHref: "tel:+919260000083",
  whatsappHref: "https://wa.me/919260000083",
  address: {
    line1: "Shop No. 1, Ring Road",
    line2: "near Bhakti Shakti Mangal Karyalay, Sona Nagar",
    line3: "Khadgaon, Maharashtra 413531",
    plusCode: "9GXV+CG Khadgaon, Maharashtra",
  },
  hours: "Opens 9:00 AM daily",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Ankur+Haitech+Ropvatika+Khadgaon+Maharashtra+413531",
  mapEmbed:
    "https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Ankur%20Haitech%20Ropvatika%20Ring%20Road%20Khadgaon%20Maharashtra%20413531&t=&z=15&ie=UTF8&iwloc=B&output=embed",
} as const;

export const stats = [
  { value: "20+", label: "Years rooted in Latur" },
  { value: "500+", label: "Plant & tree varieties" },
  { value: "All-India", label: "Chandan sapling delivery" },
  { value: "4.0★", label: "Across 10 Google reviews" },
] as const;

export type Plant = {
  name: string;
  hindi?: string;
  category: string;
  description: string;
  image: string;
  featured?: boolean;
};

export const collection: Plant[] = [
  {
    name: "Chandan (Sandalwood)",
    hindi: "चंदन",
    category: "Signature",
    description:
      "Our specialty. Premium sandalwood saplings raised by Dhananjay Raut and dispatched to growers across India.",
    image: U("1459156212016-c812468e2115"),
    featured: true,
  },
  {
    name: "White Jasmine",
    hindi: "मोगरा",
    category: "Flowering",
    description:
      "Fragrant mogra that flowers within weeks of planting — a customer favourite.",
    image: U("1462530260150-162092dbf011"),
  },
  {
    name: "Fruit Saplings",
    hindi: "फळ रोपे",
    category: "Orchard",
    description:
      "Mango, guava, pomegranate and more — sturdy grafted saplings ready for your farm.",
    image: U("1523348837708-15d4a09cfac2"),
  },
  {
    name: "Marigold & Seasonals",
    hindi: "झेंडू",
    category: "Flowering",
    description:
      "Vibrant marigold and seasonal bloomers for festivals, gardens and farmhouses.",
    image: U("1463320726281-696a485928c7"),
  },
  {
    name: "Ornamental Greens",
    hindi: "शोभेची झाडे",
    category: "Indoor & Decor",
    description:
      "Monstera, palms and foliage plants to bring calm, living colour indoors.",
    image: U("1485955900006-10f4d324d411"),
  },
  {
    name: "Shade & Avenue Trees",
    hindi: "सावली वृक्ष",
    category: "Plantation",
    description:
      "Hardy native trees for farms, roadsides and large plantations.",
    image: U("1466692476868-aef1dfb1e735"),
  },
];

export const features = [
  {
    title: "Huge living collection",
    body: "All kinds of flowers, plants and trees under one roof — the largest selection in the Latur region.",
    icon: "leaf",
  },
  {
    title: "Sandalwood specialists",
    body: "Decades of expertise in Chandan cultivation, trusted by farmers planting across the country.",
    icon: "sprout",
  },
  {
    title: "Grower's guidance",
    body: "Honest advice on what thrives in your soil and climate before you plant a single sapling.",
    icon: "hand",
  },
  {
    title: "Healthy, hardy stock",
    body: "Well-rooted, acclimatised plants — visit farmers say they flower and fruit beautifully.",
    icon: "shield",
  },
] as const;

export const gallery = [
  { src: U("1416879595882-3373a0480b5b", 1200), alt: "Rows of young plants at the nursery", tall: true },
  { src: U("1591857177580-dc82b9ac4e1e"), alt: "Greenhouse full of greenery" },
  { src: U("1512428813834-c702c7702b78"), alt: "Potting fresh saplings" },
  { src: U("1604762524889-3e2fcc145683"), alt: "Seedlings ready for planting" },
  { src: U("1545241047-6083a3684587"), alt: "Ornamental succulents" },
  { src: U("1521334884684-d80222895322", 1200), alt: "Blooming flowers", tall: true },
];

export type Review = {
  name: string;
  meta: string;
  date: string;
  rating: number;
  text: string;
};

export const reviews: Review[] = [
  {
    name: "Abhishek Saudagar",
    meta: "Local Guide · 303 reviews",
    date: "a year ago",
    rating: 5,
    text: "This is the largest nursery in the Latur city area. You can get all kinds of flowers, plants and trees here. I bought white jasmine plants — after a month it gave good flowers. If you want to plant trees or flowers, this nursery is a great option. Definitely visit once.",
  },
  {
    name: "Shashikant Patil",
    meta: "Local Guide · 363 reviews",
    date: "4 years ago",
    rating: 5,
    text: "One of the biggest and most popular nurseries in Latur. Owner Dhananjay Raut maintains it very well. His major work is in Chandan (sandalwood) plants all over India. A huge collection of variety plants — farmers must visit once before planting.",
  },
  {
    name: "Visitor review",
    meta: "Google review",
    date: "Recently",
    rating: 4,
    text: "Huge collection of plants here. Nice location and a great variety to choose from.",
  },
];

// Relative popularity per hour for the "popular times" visual (Thursdays).
export const popularTimes = [
  { h: "6a", v: 10 },
  { h: "8a", v: 35 },
  { h: "9a", v: 55 },
  { h: "10a", v: 72 },
  { h: "12p", v: 88 },
  { h: "2p", v: 64 },
  { h: "4p", v: 70 },
  { h: "6p", v: 92 },
  { h: "8p", v: 48 },
  { h: "9p", v: 18 },
] as const;
