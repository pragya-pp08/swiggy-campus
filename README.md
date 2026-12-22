# Swiggy Campus

### Your campus. Your cravings. Your budget.

**A student-focused food platform designed to make campus food ordering easier, more affordable, and more convenient.**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

**Swiggy Campus** is a campus food platform concept created to solve everyday food-related problems faced by college students.

From finding affordable meals to ordering food late at night, splitting bills with friends, and arranging food for college events, the platform brings different student food needs together in one place.

The project starts with **VIT Bhopal University as its pilot campus** and also includes a separate business dashboard that helps Swiggy understand student food preferences and explore opportunities at different campuses.

> Developed as a competition prototype for Food for Thought 2.0. This is an independent concept and is not an official Swiggy product.

---

## Why Swiggy Campus?

College students have different food habits and budgets compared to other customers.

Some common problems include:

- Finding good food within a limited daily budget.
- Getting food during late-night study sessions.
- Placing orders together with friends.
- Splitting group bills without confusion.
- Arranging affordable food for college events.
- Finding food options that match personal preferences.

Swiggy Campus brings these needs together through features designed especially for college life.

---

## How It Works

The platform has two main parts:

### 1. Student Platform

Students can:

1. Select their college and enter basic details.
2. Explore food options based on their budget.
3. Find food options for late-night cravings.
4. Create groups and order food with friends.
5. Plan food for college events.
6. Earn points and explore student rewards.
7. Get food suggestions through the Campus Food AI assistant.

### 2. Business Dashboard

A separate dashboard helps Swiggy explore campus food demand.

It provides information about:

- Student registrations and food preferences.
- Average student food budgets.
- Popular food categories and peak ordering hours.
- Food demand across different campus areas.
- Opportunities to partner with restaurants.
- Potential campuses for future expansion.

---

## Features

### 1. Campus Launchpad

A simple starting point for students to join the platform.

- Select a college or campus.
- Enter student details.
- Select hostel or block information.
- Check the campus serviceability experience.
- Register interest in other campuses.

### 2. Smart Budget Eats

Helps students find food that fits their budget.

- Set a food budget using a slider.
- Search for food items.
- Filter by cravings and vegetarian preferences.
- Sort food by price and value.
- Add food to the cart and check the remaining budget.

The platform uses a basic recommendation system to show suitable food options based on price and other food details.

### 3. Night Owl

A dedicated section for late-night food cravings.

- Explore late-night food categories.
- Find exam-time food combinations.
- Discover snack boxes for study groups.
- Select a preferred time slot.
- Simulate scheduled food orders.

### 4. Campus Events

Makes food planning easier for college events, club activities, and gatherings.

- Create an event with its name, date, and category.
- Enter the expected number of attendees.
- Set a food budget.
- Select vegetarian preferences.
- Generate food quantities and meal suggestions.
- Compare Lean, Standard, and Premium food plans.
- Calculate estimated costs and bulk discounts.
- Save event plans.

### 5. Campus Circles

Makes ordering food with friends easier.

- Create a group and add members.
- Select a restaurant and food items.
- Maintain a shared group cart.
- Split bills equally or according to individual orders.
- Divide delivery charges, taxes, and discounts.
- Track who has paid and who hasn't.

### 6. Student Plus

A rewards experience designed for college students.

- Explore student membership options.
- Earn and redeem reward points.
- View food and dining offers.
- Explore membership benefits.
- Check reward and membership history.

### 7. Campus Food AI

A food assistant that helps students with common food-related questions.

- Suggests affordable food options.
- Provides exam-time snack suggestions.
- Helps with group-order ideas.
- Gives food-planning suggestions for events.
- Offers ready-made prompts for common questions.

The current version uses predefined, rule-based responses. It is not connected to a live AI model yet.

---

## Business Dashboard: Campus Food Intelligence

Along with the student platform, Swiggy Campus includes a separate dashboard designed to help understand food demand across college campuses.

### Dashboard Modules

| Module | Purpose |
|---|---|
| **Campus Overview** | Shows registrations, average budgets, peak hours, and student interest. |
| **Demand Map** | Displays sample food demand across different campus areas. |
| **Student Insights** | Shows student budgets, food preferences, and popular categories. |
| **Restaurant Opportunities** | Highlights food categories and restaurant types that may be useful for a campus. |
| **Event Demand** | Shows food requirements and budgets for college events. |
| **Expansion Score** | Estimates how suitable a campus could be for expansion using different factors. |

### Campus Expansion Score

The project includes a simple scoring model to demonstrate how Swiggy could compare different campuses before expanding.

**Expansion Score =**

`0.30D + 0.20A + 0.20F + 0.15R + 0.15O`

Where:

- **D** = Student demand
- **A** = Affordability
- **F** = Food ordering frequency
- **R** = Availability of restaurants
- **O** = Operational feasibility

This is an example scoring model created for the prototype, not Swiggy's actual expansion formula.

---

## Technology Stack

| Technology | Usage |
|---|---|
| React | Building the user interface |
| JavaScript | Application logic and functionality |
| Vite | Development and build tool |
| Tailwind CSS | Styling and responsive layouts |
| React Router | Navigation between pages |
| Lucide React | Icons |
| Recharts | Dashboard charts and graphs |
| React Context API | Managing application state |
| Local Storage | Saving demo data in the browser |

---

## Application Structure

The project contains two main interfaces:

**Student Application**
- Campus onboarding
- Home page
- Smart Budget Eats
- Night Owl
- Campus Events
- Campus Circles
- Student Plus
- Campus Food AI
- Student Profile

**Business Dashboard**
- Campus Overview
- Demand Map
- Student Insights
- Restaurant Opportunities
- Event Analytics
- Expansion Score

---

## Project Structure

```text
swiggy-campus/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
│
└── src/
    ├── components/
    │
    ├── context/
    │   └── AppContext.jsx
    │
    ├── data/
    │   ├── campusData.js
    │   ├── events.js
    │   └── foodItems.js
    │
    ├── layouts/
    │   ├── StudentLayout.jsx
    │   └── AdminLayout.jsx
    │
    ├── pages/
    │   ├── student/
    │   └── admin/
    │
    ├── utils/
    │   ├── budgetMatcher.js
    │   ├── eventPlanner.js
    │   └── splitCalculator.js
    │
    ├── App.jsx
    └── main.jsx
```

---

## Run Locally

### Requirements

- Node.js 18 or newer
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/pragya-pp08/swiggy-campus.git
cd swiggy-campus
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the application

```bash
npm run dev
```

Open the local URL shown in your terminal. Usually:

`http://localhost:5173`

### 4. Build the project

```bash
npm run build
```

---

## Current Project Status

Swiggy Campus is a working frontend prototype that demonstrates its main student features and business dashboard.

**Currently implemented:**

- Student and business dashboard interfaces.
- Campus selection and onboarding.
- Budget-based food discovery.
- Late-night food experience.
- Group ordering and bill splitting.
- College event food planning.
- Student rewards experience.
- Rule-based food assistant.
- Interactive dashboard charts and campus expansion scoring.

**Currently simulated:**

- Restaurant listings and food availability.
- Student verification.
- Actual order placement and delivery.
- Online payments and delivery tracking.
- AI-generated responses.
- Campus demand and business analytics.

The current prototype uses sample data and browser local storage. It is not connected to Swiggy's live systems, restaurant inventory, payment services, or a production AI model.

---

## Future Scope

Some improvements planned for future versions include:

- Real college email and student verification.
- Live restaurant listings and availability.
- Actual food ordering and payment integration.
- Live order tracking.
- AI-based personalized food recommendations.
- Real-time campus demand analysis.
- Restaurant partner onboarding.
- Improved campus expansion predictions.

---

## Our Vision

Swiggy Campus aims to make food ordering more suitable for college life.

Whether a student wants an affordable everyday meal, a late-night snack, food for a group of friends, or catering for a college event, the platform brings these experiences together.

At the same time, it provides a way to understand campus food demand and explore new opportunities for Swiggy.

**Better food experiences for students. Smarter campus opportunities for Swiggy.**

---

## Creator

**Pragya Richa Pandey**

B.Tech Computer Science and Engineering  
VIT Bhopal University

Built for Food for Thought 2.0.
