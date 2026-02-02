// Assets
const restaurantImg = require("../../assets/images/restaurant-1.png");
const burgerImg = require("../../assets/images/burger-hero.png");
const saladImg = require("../../assets/images/salad-recommendation.png");
const pizzaImg = require("../../assets/images/pizza-hero.png");
const friesImg = require("../../assets/images/fries-recommendation.png");

export interface Restaurant {
  id: string;
  name: string;
  image: any;
  rating: number;
  deliveryTime: string;
  category: string;
  priceRange: string;
  isPro?: boolean;
}

export interface FoodOption {
  id: string;
  name: string;
  price: number;
}

export interface FoodAddon {
  id: string;
  name: string;
  price: number;
}

export interface FoodItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  image: any;
  basePrice: number;
  options?: {
    title: string;
    required: boolean;
    items: FoodOption[];
  };
  addons?: FoodAddon[];
}

export interface CartItem {
  id: string;
  foodItem: FoodItem;
  quantity: number;
  selectedOption?: FoodOption;
  selectedAddons: FoodAddon[];
  totalPrice: number;
}

export interface Order {
  id: string;
  restaurantName: string;
  items: CartItem[];
  totalPrice: number;
  status: "delivered" | "in_progress" | "cancelled";
  date: string;
  orderNumber: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const categories: Category[] = [
  { id: "1", name: "Biryani", icon: "disc" },
  { id: "2", name: "Desi", icon: "heart" },
  { id: "3", name: "Roll Paratha", icon: "zap" },
  { id: "4", name: "Karahi", icon: "sun" },
  { id: "5", name: "Pizza", icon: "circle" },
  { id: "6", name: "Burgers", icon: "droplet" },
  { id: "7", name: "Desserts", icon: "star" },
];

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Savour Foods",
    image: restaurantImg,
    rating: 4.9,
    deliveryTime: "20-30 min",
    category: "Desi",
    priceRange: "Rs.",
    isPro: true,
  },
  {
    id: "2",
    name: "Hot N Spicy",
    image: burgerImg,
    rating: 4.5,
    deliveryTime: "15-25 min",
    category: "Roll Paratha",
    priceRange: "Rs.",
  },
  {
    id: "3",
    name: "Bundu Khan",
    image: pizzaImg,
    rating: 4.7,
    deliveryTime: "30-40 min",
    category: "Karahi",
    priceRange: "Rs.Rs.",
    isPro: true,
  },
  {
    id: "4",
    name: "Student Biryani",
    image: saladImg,
    rating: 4.6,
    deliveryTime: "10-20 min",
    category: "Biryani",
    priceRange: "Rs.",
  },
];

export const foodItems: FoodItem[] = [
  {
    id: "1",
    restaurantId: "1",
    name: "Pulao Kabab Single",
    description: "The legendary Savour Pulao served with one shami kabab and fresh salad.",
    image: restaurantImg,
    basePrice: 450,
    addons: [
      { id: "add1", name: "Extra Kabab", price: 120 },
      { id: "add2", name: "Extra Rice", price: 150 },
      { id: "add3", name: "Cold Drink (250ml)", price: 80 },
    ],
  },
  {
    id: "2",
    restaurantId: "2",
    name: "Chicken Garlic Mayo Roll",
    description: "Grilled chicken chunks with garlic mayo sauce wrapped in a crispy paratha.",
    image: burgerImg,
    basePrice: 320,
    options: {
      title: "Choose Paratha",
      required: true,
      items: [
        { id: "opt1", name: "Regular", price: 0 },
        { id: "opt2", name: "Whole Wheat", price: 30 },
      ],
    },
    addons: [
      { id: "add1", name: "Extra Cheese", price: 60 },
      { id: "add2", name: "Extra Sauce", price: 20 },
    ],
  },
  {
    id: "3",
    restaurantId: "4",
    name: "Chicken Biryani (Full)",
    description: "Spicy and aromatic chicken biryani served with raita.",
    image: saladImg,
    basePrice: 550,
    addons: [
      { id: "add1", name: "Extra Chicken Piece", price: 180 },
      { id: "add2", name: "Raita", price: 40 },
    ],
  },
  {
    id: "4",
    restaurantId: "3",
    name: "Mutton Karahi",
    description: "Authentic Mutton Karahi cooked with fresh tomatoes and ginger.",
    image: pizzaImg,
    basePrice: 1800,
    addons: [
      { id: "add1", name: "Butter", price: 150 },
      { id: "add2", name: "Garlic Naan", price: 80 },
    ],
  },
  {
    id: "5",
    restaurantId: "4",
    name: "French Fries",
    description: "Crispy salted fries.",
    image: friesImg,
    basePrice: 200,
  },
];

export const recommendedItems: FoodItem[] = [
  foodItems[0],
  foodItems[1],
  foodItems[4],
];
