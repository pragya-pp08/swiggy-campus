// All restaurants and dishes are fictional demo data.
export const restaurants = [
  { id: 1, name: "Campus Bites", cuisine: "North Indian", rating: 4.2, priceForTwo: 180, deliveryTime: "25-30 min" },
  { id: 2, name: "Pizza Corner", cuisine: "Italian", rating: 4.4, priceForTwo: 250, deliveryTime: "30-35 min" },
  { id: 3, name: "Roll Junction", cuisine: "Rolls & Snacks", rating: 4.1, priceForTwo: 150, deliveryTime: "20-25 min" },
  { id: 4, name: "Midnight Chai Co.", cuisine: "Beverages & Snacks", rating: 4.5, priceForTwo: 120, deliveryTime: "15-20 min" },
];

// fill: 1-5 how filling; tags drive cravings
export const foodItems = [
  { id: 1, name: "Veg Thali", restaurantId: 1, category: "Meals", price: 120, veg: true, popularity: 88, fill: 5, tags: ["filling"] },
  { id: 2, name: "Paneer Butter Masala + 2 Roti", restaurantId: 1, category: "Meals", price: 160, veg: true, popularity: 82, fill: 4, tags: ["filling"] },
  { id: 3, name: "Rajma Chawal", restaurantId: 1, category: "Meals", price: 90, veg: true, popularity: 79, fill: 5, tags: ["filling"] },
  { id: 4, name: "Margherita Pizza (S)", restaurantId: 2, category: "Pizza", price: 149, veg: true, popularity: 90, fill: 3, tags: ["filling"] },
  { id: 5, name: "Chicken Pizza (S)", restaurantId: 2, category: "Pizza", price: 199, veg: false, popularity: 85, fill: 4, tags: ["filling"] },
  { id: 6, name: "Garlic Bread", restaurantId: 2, category: "Snacks", price: 79, veg: true, popularity: 70, fill: 2, tags: ["snack", "light"] },
  { id: 7, name: "Paneer Kathi Roll", restaurantId: 3, category: "Rolls", price: 80, veg: true, popularity: 92, fill: 3, tags: ["filling", "snack"] },
  { id: 8, name: "Egg Roll", restaurantId: 3, category: "Rolls", price: 70, veg: false, popularity: 86, fill: 3, tags: ["filling", "snack"] },
  { id: 9, name: "Veg Burger", restaurantId: 3, category: "Burgers", price: 60, veg: true, popularity: 75, fill: 3, tags: ["snack"] },
  { id: 10, name: "Masala Maggi", restaurantId: 4, category: "Late Night", price: 50, veg: true, popularity: 95, fill: 2, tags: ["snack", "light"] },
  { id: 11, name: "Cutting Chai + Bun Maska", restaurantId: 4, category: "Late Night", price: 40, veg: true, popularity: 89, fill: 2, tags: ["snack", "light"] },
  { id: 12, name: "Chocolate Brownie", restaurantId: 4, category: "Desserts", price: 65, veg: true, popularity: 80, fill: 1, tags: ["sweet"] },
  { id: 13, name: "French Fries", restaurantId: 3, category: "Snacks", price: 55, veg: true, popularity: 84, fill: 2, tags: ["snack"] },
  { id: 14, name: "Cold Coffee", restaurantId: 4, category: "Beverages", price: 70, veg: true, popularity: 87, fill: 1, tags: ["sweet", "light"] },
];

export const getRestaurant = (id) => restaurants.find((r) => r.id === id);
export const cravings = [
  { key: "filling", label: "Something filling" },
  { key: "snack", label: "Quick snack" },
  { key: "sweet", label: "Something sweet" },
  { key: "light", label: "Light bite" },
];
