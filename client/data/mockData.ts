export interface Restaurant {
  id: string;
  name: string;
  image: any;
  rating: number;
  deliveryTime: string;
  category: string;
  priceRange: string;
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
  { id: "1", name: "Burgers", icon: "disc" },
  { id: "2", name: "Healthy", icon: "heart" },
  { id: "3", name: "Fast Food", icon: "zap" },
  { id: "4", name: "Indian", icon: "sun" },
  { id: "5", name: "Pizza", icon: "circle" },
  { id: "6", name: "Sushi", icon: "droplet" },
  { id: "7", name: "Desserts", icon: "star" },
];

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Burger Palace",
    image: require("../../assets/images/restaurant-1.png"),
    rating: 4.8,
    deliveryTime: "15-25 min",
    category: "Burgers",
    priceRange: "$$",
  },
  {
    id: "2",
    name: "Green Kitchen",
    image: require("../../assets/images/salad-recommendation.png"),
    rating: 4.6,
    deliveryTime: "20-30 min",
    category: "Healthy",
    priceRange: "$",
  },
  {
    id: "3",
    name: "Pizza House",
    image: require("../../assets/images/pizza-hero.png"),
    rating: 4.7,
    deliveryTime: "25-35 min",
    category: "Pizza",
    priceRange: "$$",
  },
  {
    id: "4",
    name: "Quick Bites",
    image: require("../../assets/images/fries-recommendation.png"),
    rating: 4.4,
    deliveryTime: "10-20 min",
    category: "Fast Food",
    priceRange: "$",
  },
];

export const foodItems: FoodItem[] = [
  {
    id: "1",
    restaurantId: "1",
    name: "Classic Beef Burger",
    description: "Free-range grass fed beef, cheese, pickles, cos lettuce and mustard.",
    image: require("../../assets/images/burger-hero.png"),
    basePrice: 12.99,
    options: {
      title: "Choice of bun",
      required: true,
      items: [
        { id: "opt1", name: "Brioche", price: 2.0 },
        { id: "opt2", name: "Gluten free", price: 1.5 },
        { id: "opt3", name: "Wholemeal", price: 0 },
        { id: "opt4", name: "White sesame", price: 0 },
      ],
    },
    addons: [
      { id: "add1", name: "Extra cheese", price: 1.5 },
      { id: "add2", name: "Bacon", price: 2.5 },
      { id: "add3", name: "Avocado", price: 2.0 },
      { id: "add4", name: "Fried egg", price: 1.5 },
    ],
  },
  {
    id: "2",
    restaurantId: "1",
    name: "Chicken Burger",
    description: "Crispy chicken fillet with lettuce, mayo and special sauce.",
    image: require("../../assets/images/burger-hero.png"),
    basePrice: 11.99,
    options: {
      title: "Choice of bun",
      required: true,
      items: [
        { id: "opt1", name: "Brioche", price: 2.0 },
        { id: "opt2", name: "Gluten free", price: 1.5 },
        { id: "opt3", name: "Wholemeal", price: 0 },
      ],
    },
    addons: [
      { id: "add1", name: "Extra cheese", price: 1.5 },
      { id: "add2", name: "Bacon", price: 2.5 },
    ],
  },
  {
    id: "3",
    restaurantId: "2",
    name: "Garden Salad",
    description: "Fresh mixed greens with avocado, cherry tomatoes, and light vinaigrette.",
    image: require("../../assets/images/salad-recommendation.png"),
    basePrice: 9.99,
    addons: [
      { id: "add1", name: "Grilled chicken", price: 4.0 },
      { id: "add2", name: "Extra avocado", price: 2.0 },
      { id: "add3", name: "Feta cheese", price: 1.5 },
    ],
  },
  {
    id: "4",
    restaurantId: "3",
    name: "Pepperoni Pizza",
    description: "Classic pepperoni with mozzarella and our signature tomato sauce.",
    image: require("../../assets/images/pizza-hero.png"),
    basePrice: 14.99,
    options: {
      title: "Choose size",
      required: true,
      items: [
        { id: "opt1", name: "Small (10\")", price: 0 },
        { id: "opt2", name: "Medium (12\")", price: 3.0 },
        { id: "opt3", name: "Large (14\")", price: 5.0 },
      ],
    },
    addons: [
      { id: "add1", name: "Extra cheese", price: 2.0 },
      { id: "add2", name: "Mushrooms", price: 1.5 },
      { id: "add3", name: "Olives", price: 1.0 },
    ],
  },
  {
    id: "5",
    restaurantId: "4",
    name: "Loaded Fries",
    description: "Crispy golden fries topped with cheese sauce and crispy bacon bits.",
    image: require("../../assets/images/fries-recommendation.png"),
    basePrice: 7.99,
    addons: [
      { id: "add1", name: "Extra cheese sauce", price: 1.5 },
      { id: "add2", name: "Jalapenos", price: 1.0 },
      { id: "add3", name: "Sour cream", price: 0.5 },
    ],
  },
];

export const recommendedItems: FoodItem[] = [
  foodItems[4], // Fries
  foodItems[2], // Salad
];
