import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // import your Footer component

// Services Pages
import ERPCRM from "./pages/ERPCRM.jsx";
import CloudDevOps from "./pages/CloudDevOps.jsx";
import MobileApps from "./pages/mobile-apps.jsx";
import DataAI from "./pages/data-ai.jsx";
import DigitalTransformation from "./pages/DigitalTransformation.jsx";
import CustomSoftware from "./pages/CustomSoftware.jsx";

// Resources Pages
import CaseStudies from "./pages/CaseStudies.jsx";
import BlogUpdates from "./pages/BlogUpdates.jsx";

function App() {
  const location = useLocation();

  // Routes where footer should be hidden
  const hideFooterRoutes = [
    "/resources/case-studies",
    "/resources/blog-updates",
  ];

  const showFooter = !hideFooterRoutes.includes(location.pathname);

  return (
    <>
      <Navbar />
      <div className="pt-14"> 

        <Routes>
          {/* Home */}
          {/* <Route path="/" element={<Home />} /> */}

          {/* Services */}
          <Route path="/services/erp-crm" element={<ERPCRM />} />
          <Route path="/services/cloud-devops" element={<CloudDevOps />} />
          <Route path="/services/mobile-apps" element={<MobileApps />} />
          <Route path="/services/data-ai" element={<DataAI />} />
          <Route path="/services/digital-transformation" element={<DigitalTransformation />} />
          <Route path="/services/custom-software" element={<CustomSoftware />} />

          {/* Resources */}
          <Route path="/resources/case-studies" element={<CaseStudies />} />
          <Route path="/resources/blog-updates" element={<BlogUpdates />} />

          {/* Fallback */}
          <Route path="*" element={<div className="text-center py-20 text-gray-700">Page Not Found</div>} />
        </Routes>
      </div>

      {/* Conditionally render Footer */}
      {showFooter && <Footer />}
    </>
  );
}

export default App;
