import { BrowserRouter, Navigate, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import DrivewayPage from "@/react-app/pages/Driveway";
import HouseWashingPage from "@/react-app/pages/HouseWashing";
import FenceCleaningPage from "@/react-app/pages/FenceCleaning";
import EstimatePage from "@/react-app/pages/Estimate";
import { Privacy, Terms } from "@/react-app/pages/Legal";
import Unavailable from "@/react-app/pages/Unavailable";
import ScrollToTop from "@/react-app/components/ScrollToTop";
import ServicePage from "@/react-app/pages/ServicePage";
import { SERVICES } from "@/react-app/lib/business";
const sealing = SERVICES.find(s => s.id === "sealing")!;
// The routes on their own, so the build can also render each page to HTML (entry-server.tsx).
export function AppRoutes() {
 return <><ScrollToTop /><Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/es" element={<HomePage lang="es" />} />
  <Route path="/services/driveway-sidewalk" element={<DrivewayPage />} />
  <Route path="/services/driveway-cleaning" element={<DrivewayPage />} />
  <Route path="/services/sidewalk-cleaning" element={<DrivewayPage />} />
  <Route path="/services/house-washing" element={<HouseWashingPage />} />
  <Route path="/services/siding-cleaning" element={<Navigate to="/services/house-washing" replace />} />
  <Route path="/services/fence-cleaning" element={<FenceCleaningPage />} />
  <Route path="/services/concrete-sealing" element={<ServicePage service={sealing} />} />
  <Route path="/estimate" element={<EstimatePage />} />
  <Route path="/privacy" element={<Privacy />} />
  <Route path="/terms" element={<Terms />} />
  <Route path="/es/privacidad" element={<Privacy lang="es" />} />
  <Route path="/es/terminos" element={<Terms lang="es" />} />
  <Route path="*" element={<Unavailable />} />
 </Routes></>;
}

export default function App() {
 return <BrowserRouter><AppRoutes /></BrowserRouter>;
}
