export type Artwork = {
  slug: string;
  title: string;
  category: "Calligraphy" | "Paintings" | "Sketches";
  medium: string;
  size: string;
  description: string;
  gradient: string;
  images?: string[];
  video?: string;
  featured?: boolean;
};

export const artworks: Artwork[] = [
  {
    slug: "bismillah",
    title: "Bismillah",
    category: "Calligraphy",
    medium: "Acrylic and gold on canvas",
    size: "40 x 70 cm",
    description:
      '"In the Name of Allah, the Most Gracious, the Most Merciful" Thuluth script in gold over a layered green background.',
    gradient: "from-[#2f3a2c] via-[#4a5642] to-[#c9a24b]",
    images: ["bismillah-2.jpeg", "bismillah-1.jpeg"],
    featured: true,
  },
  {
    slug: "alhamdulillah",
    title: "Alhamdulillah",
    category: "Calligraphy",
    medium: "Acrylic and gold on canvas",
    size: "15 x 20 cm",
    description:
      '"All praise is due to Allah." Gold script on a deep indigo ground, framed by a hand-painted ornamental border.',
    gradient: "from-[#1c2333] via-[#2c3454] to-[#d4af37]",
    images: ["alhamdulillah-2.jpeg", "alhamdulillah-1.jpeg"],
    featured: true,
  },
  {
    slug: "never-forgetful",
    title: "Surah Maryam",
    category: "Calligraphy",
    medium: "Acrylic and antique gold on canvas",
    size: "25 x 35.5 cm",
    description:
      '"And your Lord is never forgetful." Surah Maryam (19:64) in antique gold within a fine hand-painted border on a deep burgundy ground.',
    gradient: "from-[#3d1220] via-[#6b1f30] to-[#c9a24b]",
    images: ["burgundy-1.jpeg", "burgundy-2.jpeg"],
    featured: true,
  },
  {
    slug: "ayat-al-kursi",
    title: "Ayat Al-Kursi",
    category: "Calligraphy",
    medium: "Acrylic and gold on canvas",
    size: "40 x 40 cm",
    description:
      "The Throne Verse (Qur'an 2:255), formed entirely from flowing gold script into a crescent moon, set against a starlit midnight-blue ground.",
    gradient: "from-[#141b2e] via-[#26325c] to-[#e0c46b]",
    images: ["crescent-moon-1.jpeg", "crescent-moon-2.jpeg"],
    video: "crescent-moon.mp4",
    featured: true,
  },
  {
    slug: "country-road",
    title: "Country Road",
    category: "Sketches",
    medium: "Graphite pencil on paper",
    size: "Size TBD",
    description:
      "A quiet countryside path winds past scattered cottages, power lines, and a flock of birds overhead.",
    gradient: "from-[#3a3a38] via-[#7a7a72] to-[#d8d4c8]",
    images: ["sketch-country-road.jpeg"],
  },
  {
    slug: "lost-in-music",
    title: "Lost in Music",
    category: "Sketches",
    medium: "Graphite pencil on paper",
    size: "Size TBD",
    description:
      "A hooded figure sits with a guitar at their back, music notes drifting up into the quiet.",
    gradient: "from-[#3a3a38] via-[#7a7a72] to-[#d8d4c8]",
    images: ["sketch-guitar.jpeg"],
  },
  {
    slug: "quiet-grace",
    title: "Quiet Grace",
    category: "Sketches",
    medium: "Graphite pencil on paper",
    size: "Size TBD",
    description:
      "A faceless portrait study in flowing hair and an intricately patterned, embroidered dress.",
    gradient: "from-[#3a3a38] via-[#7a7a72] to-[#d8d4c8]",
    images: ["sketch-portrait.jpeg"],
  },
  {
    slug: "still-life-in-a-jar",
    title: "Still Life in a Jar",
    category: "Sketches",
    medium: "Graphite pencil on paper",
    size: "Size TBD",
    description:
      "Two blossoms and their leaves rest in a glass jar of water, rendered in fine graphite detail.",
    gradient: "from-[#3a3a38] via-[#7a7a72] to-[#d8d4c8]",
    images: ["sketch-flowers-jar.jpeg"],
  },
  {
    slug: "within-a-leaf",
    title: "Within a Leaf",
    category: "Sketches",
    medium: "Graphite pencil on paper",
    size: "Size TBD",
    description:
      "A mountain, forest, and river scene enclosed within the silhouette of a single leaf.",
    gradient: "from-[#3a3a38] via-[#7a7a72] to-[#d8d4c8]",
    images: ["sketch-leaf-landscape.jpeg"],
  },
  {
    slug: "the-lantern",
    title: "The Lantern",
    category: "Sketches",
    medium: "Graphite pencil on paper",
    size: "Size TBD",
    description:
      "An old lantern hangs from a leafy branch, rendered in careful graphite shading.",
    gradient: "from-[#3a3a38] via-[#7a7a72] to-[#d8d4c8]",
    images: ["sketch-lantern.jpeg"],
  },
  {
    slug: "maple-leaf-study",
    title: "Maple Leaf Study",
    category: "Sketches",
    medium: "Graphite pencil on paper",
    size: "Size TBD",
    description: "A detailed botanical study of a single maple leaf and its veins.",
    gradient: "from-[#3a3a38] via-[#7a7a72] to-[#d8d4c8]",
    images: ["sketch-maple-leaf.jpeg"],
  },
  {
    slug: "sketch-reel",
    title: "Sketch Reel",
    category: "Sketches",
    medium: "Graphite pencil on paper",
    size: "—",
    description: "A closer look at the details.",
    gradient: "from-[#3a3a38] via-[#7a7a72] to-[#d8d4c8]",
    video: "sketch-reel.mp4",
  },
  {
    slug: "paintings",
    title: "Moon and Forest Painting",
    category: "Paintings",
    medium: "Acrylic and mixed media on canvas",
    size: "Various sizes available",
    description: "Original acrylic and mixed-media paintings on canvas.",
    gradient: "from-[#3d1220] via-[#6b1f30] to-[#c9a24b]",
    images: ["paintings.jpeg"],
    featured: true,
  },
];