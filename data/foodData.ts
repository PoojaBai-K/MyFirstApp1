export type CountryCuisine = {
  id: string;
  slug: string;
  country: string;
  headline: string;
  accent: string;
  dishes: string[];
  image: string;
};

export type FoodCategory = {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
};

export type RestaurantCard = {
  id: string;
  name: string;
  cuisine: string;
  rating: string;
  time: string;
  offer: string;
  image: string;
};

export type DishCard = {
  id: string;
  name: string;
  restaurant: string;
  price: number;
  rating: string;
  description: string;
  image: string;
  badge: string;
};

export const countryCuisines: CountryCuisine[] = [
  {
    id: "country-1",
    slug: "india",
    country: "Indian",
    headline: "Spicy biryanis, dosas and rich curries",
    accent: "#FF6B35",
    dishes: ["Biryani", "Dosa", "Butter Chicken", "Chaat"],
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "country-2",
    slug: "china",
    country: "Chinese",
    headline: "Noodles, dim sums and sizzling wok bowls",
    accent: "#EF4444",
    dishes: ["Hakka Noodles", "Dumplings", "Fried Rice", "Manchurian"],
    image:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "country-3",
    slug: "korea",
    country: "Korean",
    headline: "Kimbap, ramen and fiery street bites",
    accent: "#EC4899",
    dishes: ["Bibimbap", "Kimchi Fried Rice", "Korean Corn Dog", "Ramen"],
    image:
      "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "country-4",
    slug: "italy",
    country: "Italian",
    headline: "Fresh pasta, pizzas and creamy desserts",
    accent: "#22C55E",
    dishes: ["Pizza", "Pasta", "Risotto", "Tiramisu"],
    image:
      "https://images.unsplash.com/photo-1516100882582-96c3a05fe590?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "country-5",
    slug: "japan",
    country: "Japanese",
    headline: "Sushi platters, ramen bowls and katsu",
    accent: "#F59E0B",
    dishes: ["Sushi", "Ramen", "Katsu Curry", "Tempura"],
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "country-6",
    slug: "mexico",
    country: "Mexican",
    headline: "Loaded tacos, burritos and nacho meals",
    accent: "#14B8A6",
    dishes: ["Tacos", "Quesadilla", "Burrito Bowl", "Nachos"],
    image:
      "https://images.unsplash.com/photo-1565299585323-38174c4a6471?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "country-7",
    slug: "thailand",
    country: "Thai",
    headline: "Curries, basil rice and tangy noodles",
    accent: "#8B5CF6",
    dishes: ["Pad Thai", "Green Curry", "Basil Rice", "Satay"],
    image:
      "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "country-8",
    slug: "usa",
    country: "American",
    headline: "Burgers, fries, wings and shakes",
    accent: "#2563EB",
    dishes: ["Burgers", "Hot Dogs", "Chicken Wings", "Milkshakes"],
    image:
      "https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=900&q=80",
  },
];

export const foodCategories: FoodCategory[] = [
  { id: "fc-1", title: "Breakfast", subtitle: "Dosa, idli, pancakes", accent: "#FFE4B5" },
  { id: "fc-2", title: "Desserts", subtitle: "Cakes, ice cream, waffles", accent: "#FCE7F3" },
  { id: "fc-3", title: "Indian Snacks", subtitle: "Samosa, chaat, rolls", accent: "#FFE7D9" },
  { id: "fc-4", title: "Healthy", subtitle: "Salads and bowls", accent: "#DCFCE7" },
  { id: "fc-5", title: "Cafe Bites", subtitle: "Coffee and quick eats", accent: "#EDE9FE" },
  { id: "fc-6", title: "Street Food", subtitle: "Fast, spicy and local", accent: "#FDE68A" },
  { id: "fc-7", title: "Family Meals", subtitle: "Large combos to share", accent: "#DBEAFE" },
  { id: "fc-8", title: "Late Night", subtitle: "Open now near you", accent: "#E5E7EB" },
];

export const nearbyRestaurants: RestaurantCard[] = [
  {
    id: "rest-1",
    name: "Mehfil Biryani House",
    cuisine: "Indian, Biryani, Kebabs",
    rating: "4.5",
    time: "18-23 mins",
    offer: "50% OFF up to Rs 120",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "rest-2",
    name: "Seoul Bowl Kitchen",
    cuisine: "Korean, Rice Bowls, Ramen",
    rating: "4.4",
    time: "20-25 mins",
    offer: "Free kimchi on combos",
    image:
      "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "rest-3",
    name: "Dragon Wok Express",
    cuisine: "Chinese, Noodles, Fried Rice",
    rating: "4.3",
    time: "16-22 mins",
    offer: "Flat Rs 100 OFF",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "rest-4",
    name: "Roma Slice Studio",
    cuisine: "Italian, Pizza, Pasta",
    rating: "4.6",
    time: "22-28 mins",
    offer: "Buy 1 get 1 medium pizza",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
  },
];

export const featuredDishes: DishCard[] = [
  {
    id: "dish-1",
    name: "Chicken Dum Biryani",
    restaurant: "Mehfil Biryani House",
    price: 229,
    rating: "4.6",
    description: "Aromatic basmati rice with juicy chicken and salan",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80",
    badge: "Most Loved",
  },
  {
    id: "dish-2",
    name: "Bibimbap Bowl",
    restaurant: "Seoul Bowl Kitchen",
    price: 269,
    rating: "4.4",
    description: "Rice bowl with veggies, gochujang and fried egg",
    image:
      "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=900&q=80",
    badge: "Korean Hit",
  },
  {
    id: "dish-3",
    name: "Veg Hakka Noodles",
    restaurant: "Dragon Wok Express",
    price: 179,
    rating: "4.2",
    description: "Wok tossed noodles with vegetables and sauces",
    image:
      "https://images.unsplash.com/photo-1617622141573-4f53694f5b65?auto=format&fit=crop&w=900&q=80",
    badge: "Fast Delivery",
  },
  {
    id: "dish-4",
    name: "Tiramisu Jar",
    restaurant: "Cafe Cocoa Corner",
    price: 159,
    rating: "4.7",
    description: "Coffee soaked layers finished with cocoa dust",
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80",
    badge: "Dessert",
  },
  {
    id: "dish-5",
    name: "Masala Dosa Combo",
    restaurant: "Breakfast Club",
    price: 149,
    rating: "4.5",
    description: "Crisp dosa with sambar, chutneys and coffee",
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    badge: "Breakfast",
  },
  {
    id: "dish-6",
    name: "Loaded Burrito Bowl",
    restaurant: "Taco Junction",
    price: 249,
    rating: "4.3",
    description: "Mexican rice, beans, veggies and chipotle sauce",
    image:
      "https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=900&q=80",
    badge: "International",
  },
];

export const cafeSpecials: DishCard[] = [
  {
    id: "cafe-1",
    name: "Hazelnut Cold Coffee",
    restaurant: "Brew District",
    price: 189,
    rating: "4.8",
    description: "Creamy cold coffee finished with hazelnut foam",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80",
    badge: "Cafe",
  },
  {
    id: "cafe-2",
    name: "Blueberry Cheesecake",
    restaurant: "Whisk & Crumb",
    price: 209,
    rating: "4.7",
    description: "Silky cheesecake topped with blueberry compote",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80",
    badge: "Dessert",
  },
  {
    id: "cafe-3",
    name: "Pesto Grilled Sandwich",
    restaurant: "Brew District",
    price: 179,
    rating: "4.5",
    description: "Toasted sandwich with pesto, cheese and veggies",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80",
    badge: "Snack",
  },
];

export const trendingCollections = [
  {
    id: "trend-1",
    title: "Top rated in Velachery",
    subtitle: "Highly reviewed kitchens around your current location",
    accent: "#111827",
  },
  {
    id: "trend-2",
    title: "Budget meals under Rs 199",
    subtitle: "Affordable picks for lunch, dinner and snack cravings",
    accent: "#7C2D12",
  },
  {
    id: "trend-3",
    title: "Midnight hunger fixes",
    subtitle: "Open late and delivering while the city slows down",
    accent: "#1D4ED8",
  },
];
