import bridal from "@/assets/cat-bridal.jpg";
import saree from "@/assets/cat-saree.jpg";
import kurti from "@/assets/cat-kurti.jpg";
import lehenga from "@/assets/cat-lehenga.jpg";
import a1 from "@/assets/artist-1.jpg";
import a2 from "@/assets/artist-2.jpg";
import a3 from "@/assets/artist-3.jpg";
import a4 from "@/assets/artist-4.jpg";

export type Subcategory = { slug: string; name: string; image: string };
export type Category = {
  slug: string;
  name: string;
  image: string;
  count: number;
  subcategories: Subcategory[];
};

// Premium product preview imagery sourced from Unsplash CDN.
const u = (id: string) => `https://images.unsplash.com/${id}?w=900&q=80&auto=format&fit=crop`;

export const categories: Category[] = [
  {
    slug: "bridal",
    name: "Bridal Couture",
    image: bridal,
    count: 142,
    subcategories: [
      { slug: "a-line", name: "A-Line Gowns", image: u("photo-1594938298603-c8148c4dae35") },
      { slug: "ball-gown", name: "Ball Gowns", image: u("photo-1583391733956-6c78276477e2") },
      { slug: "mermaid", name: "Mermaid Gowns", image: u("photo-1566174053879-31528523f8ae") },
      { slug: "trumpet", name: "Trumpet Gowns", image: u("photo-1571513722275-4b41940f54b8") },
      { slug: "sheath", name: "Sheath Gowns", image: u("photo-1525257831700-e8cb5152dd45") },
      {
        slug: "fit-and-flare",
        name: "Fit-and-Flare Gowns",
        image: u("photo-1469334031218-e382a71b716b"),
      },
    ],
  },
  {
    slug: "sarees",
    name: "Signature Sarees",
    image: saree,
    count: 318,
    subcategories: [
      {
        slug: "kanchipuram",
        name: "Kanchipuram Sarees",
        image: u("photo-1610030469983-98e550d6193c"),
      },
      { slug: "banarasi", name: "Banarasi Sarees", image: u("photo-1610189025329-6bdf25d2bb87") },
      { slug: "silk", name: "Silk Sarees", image: u("photo-1583391733956-6c78276477e2") },
      { slug: "bridal", name: "Bridal Sarees", image: u("photo-1610030181087-540017dc9d61") },
      { slug: "designer", name: "Designer Sarees", image: u("photo-1583391733981-3fb6a4c8b1d0") },
      { slug: "handwoven", name: "Handwoven Sarees", image: u("photo-1591777334915-3a47a4ee20fa") },
    ],
  },
  {
    slug: "lehengas",
    name: "Lehengas",
    image: lehenga,
    count: 96,
    subcategories: [
      { slug: "bridal", name: "Bridal Lehengas", image: u("photo-1602173574767-37ac01994b2a") },
      { slug: "designer", name: "Designer Lehengas", image: u("photo-1606513542745-97629752a13b") },
      { slug: "party", name: "Party Wear Lehengas", image: u("photo-1610652492500-ded49ceeb378") },
      { slug: "velvet", name: "Velvet Lehengas", image: u("photo-1583391733938-9c47f6c0c4d4") },
      {
        slug: "embroidered",
        name: "Embroidered Lehengas",
        image: u("photo-1594736797933-d0c62a7c2cca"),
      },
      { slug: "silk", name: "Silk Lehengas", image: u("photo-1610652492500-ded49ceeb378") },
    ],
  },
  {
    slug: "kurtis",
    name: "Kurtis & Sets",
    image: kurti,
    count: 204,
    subcategories: [
      { slug: "anarkali", name: "Anarkali Sets", image: u("photo-1610030469668-8e4a5f70d29b") },
      {
        slug: "straight-cut",
        name: "Straight Cut Kurtis",
        image: u("photo-1591196437056-1a2f96b1f7b9"),
      },
      { slug: "a-line", name: "A-Line Kurtis", image: u("photo-1583391733975-b30c70b48f00") },
      { slug: "printed", name: "Printed Kurtis", image: u("photo-1596993100471-c3905dafa78e") },
      { slug: "palazzo", name: "Palazzo Sets", image: u("photo-1583391733956-6c78276477e2") },
      { slug: "co-ord", name: "Co-ord Sets", image: u("photo-1596993100586-1d24c5d2dba2") },
    ],
  },
];

export type Product = {
  id: string;
  name: string;
  boutique: string;
  price: number;
  mrp: number;
  category: string;
  image: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Onyx Zardozi Banarasi Saree",
    boutique: "House of Meera",
    price: 28500,
    mrp: 36000,
    category: "Sarees",
    image: saree,
    badge: "Bestseller",
  },
  {
    id: "p2",
    name: "Crimson Bridal Lehenga",
    boutique: "Aabhushan Atelier",
    price: 89000,
    mrp: 110000,
    category: "Bridal",
    image: bridal,
    badge: "Couture",
  },
  {
    id: "p3",
    name: "Ivory Pearl-Work Kurti",
    boutique: "Tilak Studio",
    price: 7200,
    mrp: 9800,
    category: "Kurtis",
    image: kurti,
  },
  {
    id: "p4",
    name: "Rose Quartz Sangeet Lehenga",
    boutique: "Saanjh Couture",
    price: 54000,
    mrp: 68000,
    category: "Lehengas",
    image: lehenga,
    badge: "New",
  },
  {
    id: "p5",
    name: "Midnight Tissue Saree",
    boutique: "House of Meera",
    price: 32000,
    mrp: 40000,
    category: "Sarees",
    image: saree,
  },
  {
    id: "p6",
    name: "Heirloom Red Lehenga",
    boutique: "Aabhushan Atelier",
    price: 124000,
    mrp: 150000,
    category: "Bridal",
    image: bridal,
    badge: "Bespoke",
  },
  {
    id: "p7",
    name: "Champagne Resort Kurti",
    boutique: "Tilak Studio",
    price: 5400,
    mrp: 7200,
    category: "Kurtis",
    image: kurti,
  },
  {
    id: "p8",
    name: "Emerald Silk Drape",
    boutique: "Saanjh Couture",
    price: 41000,
    mrp: 52000,
    category: "Sarees",
    image: saree,
    badge: "New",
  },
];

export type Artist = {
  id: string;
  name: string;
  city: string;
  speciality: string;
  rating: number;
  bookings: number;
  startingFrom: number;
  image: string;
  bio: string;
};

export const artists: Artist[] = [
  {
    id: "a1",
    name: "Priya Sharma",
    city: "Mumbai",
    speciality: "Bridal & HD Glam",
    rating: 4.9,
    bookings: 482,
    startingFrom: 18000,
    image: a1,
    bio: "Celebrity-trained bridal artist with 12+ years crafting timeless looks for the modern Indian bride.",
  },
  {
    id: "a2",
    name: "Neha Reddy",
    city: "Bengaluru",
    speciality: "Editorial & Fashion",
    rating: 4.8,
    bookings: 316,
    startingFrom: 15000,
    image: a2,
    bio: "Editorial specialist featured in Vogue India. Soft glam to dramatic couture finishes.",
  },
  {
    id: "a3",
    name: "Anitha Krishnan",
    city: "Chennai",
    speciality: "South Indian Bridal",
    rating: 4.9,
    bookings: 528,
    startingFrom: 22000,
    image: a3,
    bio: "Master of traditional South Indian bridal aesthetics with a contemporary refinement.",
  },
  {
    id: "a4",
    name: "Divya Patel",
    city: "Delhi NCR",
    speciality: "Engagement & Reception",
    rating: 4.9,
    bookings: 391,
    startingFrom: 20000,
    image: a4,
    bio: "Known for luminous, photo-perfect skin and structured eye artistry.",
  },
];

export const boutiques = ["House of Meera", "Aabhushan Atelier", "Tilak Studio", "Saanjh Couture"];

export const formatPrice = (n: number) => "₹" + n.toLocaleString("en-IN");
