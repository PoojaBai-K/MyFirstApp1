export type PromoBanner = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  icon: string;
  color: string;
  hero: string;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  veg: boolean;
  section: string;
  spice: string;
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  distance: string;
  priceForTwo: string;
  offer: string;
  image: string;
  accent: string;
  tags: string[];
  categories: string[];
  reviews: {
    user: string;
    rating: number;
    comment: string;
  }[];
  menu: MenuItem[];
};

export const animatedSearchPhrases = [
  "Search pizza...",
  "Search biryani...",
  "Search shawarma...",
  "Search healthy bowls...",
];

export const promoBanners: PromoBanner[] = [
  {
    id: "promo-1",
    title: "Late night cravings",
    subtitle: "Free delivery on orders above Rs 299",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "promo-2",
    title: "Best biryani drops",
    subtitle: "Extra 20% off on top rated kitchens",
    image:
      "https://images.unsplash.com/photo-1633945274417-ab205e4b5924?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "promo-3",
    title: "Healthy but tasty",
    subtitle: "Fresh salads, bowls and smoothies near you",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
  },
];

export const categories: Category[] = [
  {
    id: "cat-1",
    slug: "pizza",
    name: "Pizza",
    icon: "pizza-outline",
    color: "#FEE2E2",
    hero:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "cat-2",
    slug: "burger",
    name: "Burger",
    icon: "fast-food-outline",
    color: "#FEF3C7",
    hero:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "cat-3",
    slug: "biryani",
    name: "Biryani",
    icon: "restaurant-outline",
    color: "#FFE4D6",
    hero:
      "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "cat-4",
    slug: "healthy",
    name: "Healthy",
    icon: "leaf-outline",
    color: "#DCFCE7",
    hero:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80",
  },
];

export const restaurants: Restaurant[] = [
  {
    id: "rest-1",
    name: "Spice Route Kitchen",
    cuisine: "North Indian, Biryani, Kebabs",
    rating: 4.6,
    deliveryTime: "18-25 min",
    distance: "1.2 km",
    priceForTwo: "Rs 350 for two",
    offer: "50% OFF up to Rs 120",
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
    accent: "#FFF1E8",
    tags: ["Top Rated", "Free Delivery", "Pure Taste"],
    categories: ["biryani"],
    reviews: [
      { user: "Nisha", rating: 4.8, comment: "Rich flavor and still arrived hot." },
      { user: "Rahul", rating: 4.6, comment: "Fast delivery and generous portions." },
    ],
    menu: [
      {
        id: "m-1",
        name: "Chicken Dum Biryani",
        description: "Long grain basmati, juicy chicken and house salan.",
        price: 249,
        rating: 4.7,
        image:
          "https://images.unsplash.com/photo-1633945274417-ab205e4b5924?auto=format&fit=crop&w=1200&q=80",
        veg: false,
        section: "Main Course",
        spice: "Medium",
      },
      {
        id: "m-2",
        name: "Paneer Tikka",
        description: "Tandoor roasted paneer cubes with mint dip.",
        price: 189,
        rating: 4.5,
        image:
          "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1200&q=80",
        veg: true,
        section: "Starters",
        spice: "Medium",
      },
      {
        id: "m-3",
        name: "Matka Firni",
        description: "Creamy saffron firni with pistachio crunch.",
        price: 109,
        rating: 4.4,
        image:
          "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80",
        veg: true,
        section: "Drinks",
        spice: "Mild",
      },
    ],
  },
  {
    id: "rest-2",
    name: "Mozza Street",
    cuisine: "Italian, Pizza, Fast Food",
    rating: 4.4,
    deliveryTime: "20-28 min",
    distance: "2.1 km",
    priceForTwo: "Rs 450 for two",
    offer: "Buy 1 Get 1 on medium pizzas",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    accent: "#FFF7ED",
    tags: ["Cheesy", "Trending", "Late Night"],
    categories: ["pizza", "burger"],
    reviews: [
      { user: "Aditi", rating: 4.7, comment: "The crust and cheese pull are both great." },
      { user: "Vikram", rating: 4.4, comment: "Solid value with the combo offers." },
    ],
    menu: [
      {
        id: "m-4",
        name: "Farmhouse Burst Pizza",
        description: "Loaded with onion, capsicum, mushroom and olives.",
        price: 299,
        rating: 4.6,
        image:
          "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
        veg: true,
        section: "Main Course",
        spice: "Mild",
      },
      {
        id: "m-5",
        name: "Smoky Chicken Burger",
        description: "Char grilled patty, chipotle mayo and fries.",
        price: 229,
        rating: 4.3,
        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
        veg: false,
        section: "Starters",
        spice: "Hot",
      },
      {
        id: "m-6",
        name: "Cold Coffee Float",
        description: "Chilled coffee topped with vanilla foam.",
        price: 139,
        rating: 4.2,
        image:
          "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1200&q=80",
        veg: true,
        section: "Drinks",
        spice: "Mild",
      },
    ],
  },
  {
    id: "rest-3",
    name: "Green Bowl Lab",
    cuisine: "Healthy, Salads, Smoothies",
    rating: 4.5,
    deliveryTime: "16-22 min",
    distance: "900 m",
    priceForTwo: "Rs 320 for two",
    offer: "Free smoothie on combos",
    image:
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=80",
    accent: "#ECFDF3",
    tags: ["Healthy", "Protein Rich", "Fresh"],
    categories: ["healthy"],
    reviews: [
      { user: "Sneha", rating: 4.5, comment: "Clean ingredients and really fresh bowls." },
      { user: "Arjun", rating: 4.3, comment: "Good portions for a healthy meal place." },
    ],
    menu: [
      {
        id: "m-7",
        name: "Mediterranean Bowl",
        description: "Falafel, hummus, grains and crisp greens.",
        price: 259,
        rating: 4.5,
        image:
          "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
        veg: true,
        section: "Main Course",
        spice: "Mild",
      },
      {
        id: "m-8",
        name: "Avocado Toast Bites",
        description: "Sourdough toasties with avocado and chili flakes.",
        price: 179,
        rating: 4.3,
        image:
          "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80",
        veg: true,
        section: "Starters",
        spice: "Medium",
      },
      {
        id: "m-9",
        name: "Mango Protein Shake",
        description: "Cold mango blend with whey and almond milk.",
        price: 159,
        rating: 4.4,
        image:
          "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=1200&q=80",
        veg: true,
        section: "Drinks",
        spice: "Mild",
      },
    ],
  },
];

export const allMenuItems = restaurants.flatMap((restaurant) =>
  restaurant.menu.map((item) => ({
    ...item,
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    restaurantCuisine: restaurant.cuisine,
  }))
);

export const collections = [
  {
    id: "col-1",
    title: "Nearby restaurants",
    subtitle: "Popular kitchens delivering in under 30 minutes",
  },
  {
    id: "col-2",
    title: "All products",
    subtitle: "Craving-led picks across pizza, biryani and healthy meals",
  },
];

export const profileSections = [
  "Orders",
  "Saved addresses",
  "Favorites",
  "Payments",
  "Help center",
];

export const searchSuggestions = [
  "Butter chicken",
  "Loaded fries",
  "Paneer pizza",
  "Protein bowl",
  "Double patty burger",
];

export const orderTimeline = [
  "Order confirmed",
  "Restaurant is preparing",
  "Delivery partner picked up order",
  "Almost there",
  "Delivered",
];

export function getRestaurantById(id?: string | string[]) {
  return restaurants.find((restaurant) => restaurant.id === id);
}

export function getMenuItemById(id?: string | string[]) {
  return allMenuItems.find((item) => item.id === id);
}
