export type CountryCuisine = {
  id: string;
  slug: string;
  name: string;
  code: string;
  tagline: string;
  color: string;
  accent: string;
  heroImage: string;
  specialties: string[];
};

export type FoodDish = {
  id: string;
  name: string;
  restaurant: string;
  price: number;
  rating: string;
  eta: string;
  description: string;
  image: string;
  badge: string;
  countrySlug: string;
  category: string;
};

const nonVegDishIds = new Set([
  "dish-1",
  "dish-5",
  "dish-7",
  "dish-8",
  "dish-13",
  "dish-16",
]);

export type DiscoverySection = {
  id: string;
  title: string;
  subtitle: string;
  filter: (dish: FoodDish) => boolean;
};

export const countryCuisines: CountryCuisine[] = [
  {
    id: "country-1",
    slug: "india",
    name: "Indian",
    code: "IN",
    tagline: "Biryani, thali, chaat and comfort meals",
    color: "#FFF1E8",
    accent: "#FF5A1F",
    heroImage:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80",
    specialties: ["Biryani", "Thali", "South Indian", "Indian Snacks"],
  },
  {
    id: "country-2",
    slug: "china",
    name: "Chinese",
    code: "CN",
    tagline: "Noodles, dim sums and wok bowls",
    color: "#FEE2E2",
    accent: "#DC2626",
    heroImage:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80",
    specialties: ["Noodles", "Fried Rice", "Dim Sum", "Manchurian"],
  },
  {
    id: "country-3",
    slug: "korea",
    name: "Korean",
    code: "KR",
    tagline: "Korean bowls, ramen and crispy fried chicken",
    color: "#FFE4E6",
    accent: "#E11D48",
    heroImage:
      "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80",
    specialties: ["Bibimbap", "Ramen", "Korean Chicken", "Tteokbokki"],
  },
  {
    id: "country-4",
    slug: "japan",
    name: "Japanese",
    code: "JP",
    tagline: "Sushi rolls, ramen and bento boxes",
    color: "#FCE7F3",
    accent: "#BE185D",
    heroImage:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80",
    specialties: ["Sushi", "Ramen", "Katsu", "Bento"],
  },
  {
    id: "country-5",
    slug: "italy",
    name: "Italian",
    code: "IT",
    tagline: "Pizza, pasta and creamy cafe plates",
    color: "#DCFCE7",
    accent: "#15803D",
    heroImage:
      "https://images.unsplash.com/photo-1516100882582-96c3a05fe590?auto=format&fit=crop&w=900&q=80",
    specialties: ["Pizza", "Pasta", "Lasagna", "Tiramisu"],
  },
  {
    id: "country-6",
    slug: "mexico",
    name: "Mexican",
    code: "MX",
    tagline: "Tacos, burrito bowls and loaded nachos",
    color: "#FEF3C7",
    accent: "#D97706",
    heroImage:
      "https://images.unsplash.com/photo-1565299585323-38174c4a6471?auto=format&fit=crop&w=900&q=80",
    specialties: ["Tacos", "Burrito Bowl", "Quesadilla", "Nachos"],
  },
  {
    id: "country-7",
    slug: "thailand",
    name: "Thai",
    code: "TH",
    tagline: "Thai curries, pad thai and basil rice",
    color: "#E0F2FE",
    accent: "#0284C7",
    heroImage:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
    specialties: ["Pad Thai", "Green Curry", "Basil Rice", "Thai Tea"],
  },
  {
    id: "country-8",
    slug: "turkey",
    name: "Turkish",
    code: "TR",
    tagline: "Doner, kebabs and mezze platters",
    color: "#FEE2E2",
    accent: "#B91C1C",
    heroImage:
      "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=900&q=80",
    specialties: ["Doner", "Kebabs", "Pide", "Baklava"],
  },
];

export const foodCategories = [
  "Breakfast",
  "Desserts",
  "Indian Snacks",
  "Street Food",
  "Cafe",
  "Biryani",
  "Pizza",
  "Burgers",
  "Noodles",
  "Healthy",
  "Beverages",
  "Late Night",
];

export const dishes: FoodDish[] = [
  {
    id: "dish-1",
    name: "Chicken Dum Biryani",
    restaurant: "Mehfil Biryani House",
    price: 229,
    rating: "4.6",
    eta: "18-24 mins",
    description: "Long-grain basmati, juicy chicken and rich masala.",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80",
    badge: "Most Loved",
    countrySlug: "india",
    category: "Biryani",
  },
  {
    id: "dish-2",
    name: "Masala Dosa Combo",
    restaurant: "Mylapore Tiffin",
    price: 149,
    rating: "4.5",
    eta: "15-20 mins",
    description: "Crisp dosa with chutneys, sambar and filter coffee.",
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    badge: "Breakfast",
    countrySlug: "india",
    category: "Breakfast",
  },
  {
    id: "dish-3",
    name: "Paneer Kathi Roll",
    restaurant: "Chaat Street",
    price: 129,
    rating: "4.4",
    eta: "14-18 mins",
    description: "Spiced paneer wrapped in soft roomali bread.",
    image:
      "https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?auto=format&fit=crop&w=900&q=80",
    badge: "Indian Snacks",
    countrySlug: "india",
    category: "Indian Snacks",
  },
  {
    id: "dish-4",
    name: "Veg Hakka Noodles",
    restaurant: "Wok Express",
    price: 179,
    rating: "4.2",
    eta: "20-24 mins",
    description: "Wok-tossed noodles with crunchy vegetables.",
    image:
      "https://images.unsplash.com/photo-1617622141573-4f53694f5b65?auto=format&fit=crop&w=900&q=80",
    badge: "Quick Wok",
    countrySlug: "china",
    category: "Noodles",
  },
  {
    id: "dish-5",
    name: "Chicken Fried Rice",
    restaurant: "Dragon Bowl",
    price: 199,
    rating: "4.3",
    eta: "18-22 mins",
    description: "Smoky wok-fried rice with eggs and chicken.",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    badge: "Classic",
    countrySlug: "china",
    category: "Street Food",
  },
  {
    id: "dish-6",
    name: "Bibimbap Bowl",
    restaurant: "Seoul Soul Kitchen",
    price: 249,
    rating: "4.6",
    eta: "22-26 mins",
    description: "Rice bowl with veggies, egg and spicy gochujang.",
    image:
      "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=900&q=80",
    badge: "Korean Pick",
    countrySlug: "korea",
    category: "Healthy",
  },
  {
    id: "dish-7",
    name: "Korean Fried Chicken",
    restaurant: "Gangnam Crunch",
    price: 289,
    rating: "4.7",
    eta: "20-26 mins",
    description: "Sticky, spicy Korean chicken with sesame glaze.",
    image:
      "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=900&q=80",
    badge: "Trending",
    countrySlug: "korea",
    category: "Late Night",
  },
  {
    id: "dish-8",
    name: "Tonkotsu Ramen",
    restaurant: "Tokyo Noodle Bar",
    price: 319,
    rating: "4.5",
    eta: "24-28 mins",
    description: "Rich broth ramen with egg and chashu slices.",
    image:
      "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=900&q=80",
    badge: "Japanese Bowl",
    countrySlug: "japan",
    category: "Noodles",
  },
  {
    id: "dish-9",
    name: "Crunchy Sushi Roll",
    restaurant: "Sakura Bento",
    price: 339,
    rating: "4.4",
    eta: "22-30 mins",
    description: "Tempura crunch roll with creamy spicy mayo.",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80",
    badge: "Chef Special",
    countrySlug: "japan",
    category: "Street Food",
  },
  {
    id: "dish-10",
    name: "Cheese Burst Pizza",
    restaurant: "Crust & Melt Pizza",
    price: 319,
    rating: "4.4",
    eta: "20-25 mins",
    description: "Loaded mozzarella, roasted veggies and spicy drizzle.",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    badge: "New Launch",
    countrySlug: "italy",
    category: "Pizza",
  },
  {
    id: "dish-11",
    name: "Creamy Alfredo Pasta",
    restaurant: "Pasta Atelier",
    price: 269,
    rating: "4.5",
    eta: "20-24 mins",
    description: "Silky white sauce pasta with garlic bread.",
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=900&q=80",
    badge: "Comfort Food",
    countrySlug: "italy",
    category: "Cafe",
  },
  {
    id: "dish-12",
    name: "Loaded Nachos",
    restaurant: "Mexico City Grill",
    price: 179,
    rating: "4.3",
    eta: "16-20 mins",
    description: "Cheesy nachos with beans, salsa and jalapenos.",
    image:
      "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=900&q=80",
    badge: "Party Snack",
    countrySlug: "mexico",
    category: "Indian Snacks",
  },
  {
    id: "dish-13",
    name: "Smoky Burrito Bowl",
    restaurant: "Burrito Bros",
    price: 239,
    rating: "4.5",
    eta: "18-22 mins",
    description: "Rice, beans, corn and smoky grilled chicken.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    badge: "Mexican Bowl",
    countrySlug: "mexico",
    category: "Healthy",
  },
  {
    id: "dish-14",
    name: "Pad Thai Noodles",
    restaurant: "Bangkok Bowl",
    price: 259,
    rating: "4.4",
    eta: "20-25 mins",
    description: "Tangy Thai noodles with peanuts and vegetables.",
    image:
      "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=900&q=80",
    badge: "Thai Favourite",
    countrySlug: "thailand",
    category: "Noodles",
  },
  {
    id: "dish-15",
    name: "Thai Basil Rice",
    restaurant: "Lemongrass Kitchen",
    price: 229,
    rating: "4.4",
    eta: "18-23 mins",
    description: "Fragrant basil rice with wok vegetables and herbs.",
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80",
    badge: "Fresh Bowl",
    countrySlug: "thailand",
    category: "Healthy",
  },
  {
    id: "dish-16",
    name: "Chicken Doner Wrap",
    restaurant: "Istanbul Street Grill",
    price: 219,
    rating: "4.5",
    eta: "16-21 mins",
    description: "Juicy doner chicken with garlic sauce and fries.",
    image:
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=80",
    badge: "Turkish Wrap",
    countrySlug: "turkey",
    category: "Street Food",
  },
  {
    id: "dish-17",
    name: "Hazelnut Cold Coffee",
    restaurant: "Cafe Cocoa Corner",
    price: 149,
    rating: "4.7",
    eta: "10-15 mins",
    description: "Creamy iced coffee finished with hazelnut foam.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
    badge: "Cafe Bestseller",
    countrySlug: "italy",
    category: "Cafe",
  },
  {
    id: "dish-18",
    name: "Chocolate Lava Dessert Box",
    restaurant: "Sugar Studio",
    price: 169,
    rating: "4.8",
    eta: "14-18 mins",
    description: "Warm lava cake, brownie bites and mousse layers.",
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80",
    badge: "Dessert Crush",
    countrySlug: "italy",
    category: "Desserts",
  },
];

export const nearbyRestaurants = [
  {
    id: "rest-1",
    name: "Mehfil Biryani House",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
    rating: "4.5",
    time: "18-23 mins",
    cuisine: "Indian, Biryani, Kebabs",
    offer: "50% OFF up to Rs 120",
  },
  {
    id: "rest-2",
    name: "Seoul Soul Kitchen",
    image:
      "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=900&q=80",
    rating: "4.6",
    time: "22-26 mins",
    cuisine: "Korean, Bowls, Fried Chicken",
    offer: "Flat Rs 100 OFF",
  },
  {
    id: "rest-3",
    name: "Dragon Bowl",
    image:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80",
    rating: "4.4",
    time: "20-24 mins",
    cuisine: "Chinese, Wok, Rice",
    offer: "Free starter",
  },
  {
    id: "rest-4",
    name: "Cafe Cocoa Corner",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80",
    rating: "4.7",
    time: "12-18 mins",
    cuisine: "Cafe, Coffee, Desserts",
    offer: "Buy 1 Get 1 Drinks",
  },
];

export const discoverySections: DiscoverySection[] = [
  {
    id: "section-1",
    title: "Breakfast before work",
    subtitle: "Fast and filling breakfast picks",
    filter: (dish) => dish.category === "Breakfast",
  },
  {
    id: "section-2",
    title: "Desserts for tonight",
    subtitle: "Sweet boxes, shakes and cakes",
    filter: (dish) => dish.category === "Desserts" || dish.category === "Cafe",
  },
  {
    id: "section-3",
    title: "Indian snacks and street food",
    subtitle: "Rolls, nachos, wraps and quick bites",
    filter: (dish) =>
      dish.category === "Indian Snacks" || dish.category === "Street Food",
  },
];

export function getCountryBySlug(slug?: string | string[]) {
  const normalizedSlug = Array.isArray(slug) ? slug[0] : slug;
  return countryCuisines.find((country) => country.slug === normalizedSlug);
}

export function getDishesByCountry(slug: string) {
  return dishes.filter((dish) => dish.countrySlug === slug);
}

export function getDietType(dish: FoodDish) {
  return nonVegDishIds.has(dish.id) ? "Non-Veg" : "Veg";
}

export function getRestaurantById(id?: string | string[]) {
  const normalizedId = Array.isArray(id) ? id[0] : id;
  return nearbyRestaurants.find((restaurant) => restaurant.id === normalizedId);
}

export function getDishesByRestaurant(name: string) {
  return dishes.filter((dish) => dish.restaurant === name);
}
