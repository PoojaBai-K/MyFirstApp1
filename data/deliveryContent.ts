import { countryCuisines, dishes, nearbyRestaurants } from "./foodExperience";

export const splashHighlights = [
  {
    id: "s1",
    title: "Food in minutes",
    caption: "Live offers, top kitchens and pastel food stories.",
  },
  {
    id: "s2",
    title: "Curated for every craving",
    caption: "Breakfast, desserts, cafe, biryani and late-night drops.",
  },
  {
    id: "s3",
    title: "Swiggy-inspired flow",
    caption: "Bold cards, rich imagery and smooth app transitions.",
  },
];

export const authStats = [
  { id: "a1", label: "Avg. delivery", value: "18 min" },
  { id: "a2", label: "Top kitchens", value: "140+" },
  { id: "a3", label: "Offers today", value: "60%" },
];

export const loginBenefits = [
  "Track live orders and saved addresses",
  "Unlock handpicked offers across cuisines",
  "Switch between cafe, trending and category pages fast",
];

export const locationMoments = [
  "Precise delivery ETAs",
  "Nearby stores and bestsellers",
  "Location-first offers and combos",
];

export const heroBanners = [
  {
    id: "hb1",
    title: "Flat 60% OFF",
    subtitle: "On biryani, bowls and burger combos",
    kicker: "USE SWIRL60",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    tint: "#F7632A",
  },
  {
    id: "hb2",
    title: "Cafe hour",
    subtitle: "Coffee, tiramisu and cold brews till midnight",
    kicker: "BUY 1 GET 1",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80",
    tint: "#D95E7E",
  },
  {
    id: "hb3",
    title: "Breakfast rush",
    subtitle: "Dosa, poha, chai and eggs in under 20 min",
    kicker: "EARLY BIRD",
    image:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80",
    tint: "#F49B2A",
  },
];

export const quickFilters = [
  { id: "q1", label: "Fast Delivery", icon: "flash-outline" },
  { id: "q2", label: "Pure Veg", icon: "leaf-outline" },
  { id: "q3", label: "Top Rated", icon: "star-outline" },
  { id: "q4", label: "Pocket Meals", icon: "wallet-outline" },
];

export const categoryThemes: Record<
  string,
  {
    slug: string;
    title: string;
    subtitle: string;
    image: string;
    palette: string;
  }
> = {
  Breakfast: {
    slug: "breakfast",
    title: "Morning comfort",
    subtitle: "Soft idlis, crisp dosas and fuel for the day.",
    image:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80",
    palette: "#FFF1D8",
  },
  Desserts: {
    slug: "desserts",
    title: "Dessert room",
    subtitle: "Creamy, chilled and gooey favourites.",
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1200&q=80",
    palette: "#FFE7EE",
  },
  "Indian Snacks": {
    slug: "indian-snacks",
    title: "Street-side snacks",
    subtitle: "Crunchy rolls, chaat and spicy evening bites.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80",
    palette: "#FFECDD",
  },
  "Street Food": {
    slug: "street-food",
    title: "Fast street picks",
    subtitle: "Loaded wraps, fries and saucy comfort food.",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    palette: "#FFE8DD",
  },
  Cafe: {
    slug: "cafe",
    title: "Cafe studio",
    subtitle: "Coffee-led treats and lounge-worthy sweets.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    palette: "#F6EEFF",
  },
  Biryani: {
    slug: "biryani",
    title: "Royal biryani",
    subtitle: "Layered rice bowls and rich spice hits.",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1200&q=80",
    palette: "#FFF0E1",
  },
  Pizza: {
    slug: "pizza",
    title: "Cheese stretch",
    subtitle: "Oven-fresh slices and party pies.",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    palette: "#FFE5D9",
  },
  Burgers: {
    slug: "burgers",
    title: "Burger deck",
    subtitle: "Stacks, fries and juicy combos.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    palette: "#FFF0E7",
  },
  Noodles: {
    slug: "noodles",
    title: "Wok cravings",
    subtitle: "Saucy noodles and wok-fired comfort bowls.",
    image:
      "https://images.unsplash.com/photo-1617622141573-4f53694f5b65?auto=format&fit=crop&w=1200&q=80",
    palette: "#EAF6FF",
  },
  Healthy: {
    slug: "healthy",
    title: "Balanced bowls",
    subtitle: "Greens, grains and protein-rich fixes.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    palette: "#E8FAF0",
  },
  Beverages: {
    slug: "beverages",
    title: "Sip station",
    subtitle: "Coolers, teas and dessert drinks.",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80",
    palette: "#E9F8FF",
  },
  "Late Night": {
    slug: "late-night",
    title: "After-hours hunger",
    subtitle: "Open late and still serving the best hits.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    palette: "#FFEAE2",
  },
};

export const categoryLandingCards = Object.entries(categoryThemes).map(
  ([category, theme], index) => ({
    id: theme.slug,
    category,
    title: theme.title,
    subtitle: theme.subtitle,
    image: theme.image,
    palette: theme.palette,
    count: dishes.filter((dish) => dish.category === category).length,
    country:
      countryCuisines[index % countryCuisines.length]?.name ?? "Global picks",
  })
);

export const curatedRows = [
  {
    id: "cr1",
    title: "Top brands for you",
    subtitle: "Chains and cult favourites around your address",
    restaurants: nearbyRestaurants,
  },
  {
    id: "cr2",
    title: "Chef picks this evening",
    subtitle: "High-rated dishes moving quickly right now",
    dishes: dishes.slice(0, 6),
  },
];

export function getCategoryBySlug(slug?: string | string[]) {
  const normalizedSlug = Array.isArray(slug) ? slug[0] : slug;
  return Object.entries(categoryThemes).find(([, theme]) => theme.slug === normalizedSlug);
}
