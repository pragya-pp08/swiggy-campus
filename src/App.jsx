import { Routes, Route, Navigate } from "react-router-dom";
import StudentLayout from "./layouts/StudentLayout.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import Welcome from "./pages/Welcome.jsx";
import Home from "./pages/Home.jsx";
import BudgetEats from "./pages/BudgetEats.jsx";
import NightOwl from "./pages/NightOwl.jsx";
import CampusEvents from "./pages/CampusEvents.jsx";
import CampusCircles from "./pages/CampusCircles.jsx";
import StudentPlus from "./pages/StudentPlus.jsx";
import Profile from "./pages/Profile.jsx";
import AIPage from "./pages/AIPage.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import DemandMap from "./pages/admin/DemandMap.jsx";
import StudentInsights from "./pages/admin/StudentInsights.jsx";
import RestaurantInsights from "./pages/admin/RestaurantInsights.jsx";
import EventAnalytics from "./pages/admin/EventAnalytics.jsx";
import ExpansionScore from "./pages/admin/ExpansionScore.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route element={<StudentLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/budget" element={<BudgetEats />} />
        <Route path="/night" element={<NightOwl />} />
        <Route path="/events" element={<CampusEvents />} />
        <Route path="/circles" element={<CampusCircles />} />
        <Route path="/plus" element={<StudentPlus />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/ai" element={<AIPage />} />
      </Route>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="map" element={<DemandMap />} />
        <Route path="insights" element={<StudentInsights />} />
        <Route path="restaurants" element={<RestaurantInsights />} />
        <Route path="events" element={<EventAnalytics />} />
        <Route path="expansion" element={<ExpansionScore />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
