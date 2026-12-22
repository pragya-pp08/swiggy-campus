// ILLUSTRATIVE PROTOTYPE DATA — not real Swiggy or campus figures.
export const campuses = {
  "VIT Bhopal": {
    demand: 82, avgBudget: 110, late: 46, events: 38, group: 54, plus: 61, regs: 1284,
    budgets: [["Under ₹60", 14], ["₹60-100", 38], ["₹100-150", 31], ["₹150+", 17]],
    hours: [["12 PM", 40], ["3 PM", 22], ["7 PM", 58], ["9 PM", 70], ["12 AM", 88], ["2 AM", 54]],
    cats: [["Rolls", 34], ["Meals", 28], ["Snacks", 22], ["Pizza", 16]],
    cuisines: [["North Indian", 38], ["Rolls & Snacks", 27], ["Italian", 19], ["Beverages", 16]],
    zones: [
      { name: "Hostel Block A", density: 90, top: "Rolls", peak: "12 AM", students: 410 },
      { name: "Hostel Block B", density: 76, top: "Meals", peak: "9 PM", students: 340 },
      { name: "Girls Hostel", density: 68, top: "Snacks", peak: "10 PM", students: 280 },
      { name: "Academic Block", density: 45, top: "Beverages", peak: "3 PM", students: 150 },
      { name: "Main Gate", density: 30, top: "Pizza", peak: "8 PM", students: 104 },
      { name: "Sports Complex", density: 22, top: "Beverages", peak: "6 PM", students: 60 },
    ],
    partners: [
      { type: "Local North Indian kitchen", demand: 92, window: "8-10 PM" },
      { type: "Roll and wrap outlet", demand: 88, window: "11 PM-2 AM" },
      { type: "Pizza and Italian outlet", demand: 71, window: "7-10 PM" },
      { type: "Chai and snack kiosk", demand: 84, window: "11 PM-3 AM" },
    ],
  },
  "Sample Campus B": {
    demand: 61, avgBudget: 95, late: 33, events: 24, group: 41, plus: 48, regs: 642,
    budgets: [["Under ₹60", 22], ["₹60-100", 41], ["₹100-150", 25], ["₹150+", 12]],
    hours: [["12 PM", 35], ["3 PM", 18], ["7 PM", 49], ["9 PM", 55], ["12 AM", 60], ["2 AM", 28]],
    cats: [["Meals", 36], ["Rolls", 27], ["Snacks", 21], ["Pizza", 16]],
    cuisines: [["North Indian", 44], ["Rolls & Snacks", 25], ["Italian", 14], ["Beverages", 17]],
    zones: [
      { name: "Hostel Block A", density: 70, top: "Meals", peak: "9 PM", students: 220 },
      { name: "Hostel Block B", density: 55, top: "Rolls", peak: "11 PM", students: 180 },
      { name: "Girls Hostel", density: 48, top: "Snacks", peak: "10 PM", students: 140 },
      { name: "Academic Block", density: 35, top: "Beverages", peak: "3 PM", students: 60 },
      { name: "Main Gate", density: 25, top: "Pizza", peak: "8 PM", students: 30 },
      { name: "Sports Complex", density: 15, top: "Beverages", peak: "6 PM", students: 12 },
    ],
    partners: [
      { type: "Local North Indian kitchen", demand: 80, window: "8-10 PM" },
      { type: "Roll and wrap outlet", demand: 70, window: "10 PM-1 AM" },
      { type: "Pizza and Italian outlet", demand: 55, window: "7-10 PM" },
      { type: "Chai and snack kiosk", demand: 66, window: "10 PM-2 AM" },
    ],
  },
};
