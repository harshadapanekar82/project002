import { useState } from 'react';
import { motion } from 'framer-motion';

//  Import 20 images
import img1 from '../assets/industies.jpg';
import img2 from '../assets/biopharma.jpg';
import img3 from '../assets/manufac.jpg';
import img4 from '../assets/healthcare.jpg';
import img5 from '../assets/bank.jpg';
import img6 from '../assets/Insurance.jpg';
import img7 from '../assets/Logistics.jpg';
import img8 from '../assets/Agriculture.jpg';
import img9 from '../assets/Education.jpg';
import img10 from '../assets/Telecom.jpg';
import img11 from '../assets/Energy.jpg';
import img12 from '../assets/Real Estate.jpg';
import img13 from '../assets/Aerospace.jpg';
import img14 from '../assets/Automotive.jpg';
import img15 from '../assets/Hospitality.webp';
import img16 from '../assets/Legal.jpg';
import img17 from '../assets/Government.jpg';
import img18 from '../assets/Media.jpg';
import img19 from '../assets/E‑commerce.jpg';
import img20 from '../assets/Cybersecurity.jpg';

// Dummy PDF link
const dummyPDF = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

//  Case studies array
const caseStudies = [
  { id: 1, category: "Retail", title: "Unified Commerce Platform", description: "Integrated POS and eCommerce systems.", image: img1, pdf: dummyPDF },
  { id: 2, category: "Biopharma", title: "AI‑Powered Drug Discovery", description: "Accelerated molecule screening.", image: img2, pdf: dummyPDF },
  { id: 3, category: "Manufacturing", title: "Predictive Maintenance in Plants", description: "Reduced machine downtime.", image: img3, pdf: dummyPDF },
  { id: 4, category: "Healthcare", title: "AI Radiology Assistance", description: "ML for diagnostic support.", image: img4, pdf: dummyPDF },
  { id: 5, category: "Banking", title: "Next‑Gen Mobile Banking", description: "Launched a secure mobile app.", image: img5, pdf: dummyPDF },
  { id: 6, category: "Insurance", title: "Claims Automation", description: "Reduced claim approval time.", image: img6, pdf: dummyPDF },
  { id: 7, category: "Logistics", title: "Fleet Optimization with IoT", description: "Used GPS and analytics.", image: img7, pdf: dummyPDF },
  { id: 8, category: "Agriculture", title: "Smart Irrigation System", description: "Improved crop yield.", image: img8, pdf: dummyPDF },
  { id: 9, category: "Education", title: "Virtual Campus Platform", description: "100% remote learning.", image: img9, pdf: dummyPDF },
  { id: 10, category: "Telecom", title: "5G Infrastructure Rollout", description: "Deployed high-speed 5G.", image: img10, pdf: dummyPDF },
  { id: 11, category: "Energy", title: "Smart Grid Monitoring", description: "Real-time analytics for grids.", image: img11, pdf: dummyPDF },
  { id: 12, category: "Real Estate", title: "Digital Twin for Buildings", description: "3D planning tools.", image: img12, pdf: dummyPDF },
  { id: 13, category: "Aerospace", title: "Aircraft Simulation", description: "Virtual prototyping.", image: img13, pdf: dummyPDF },
  { id: 14, category: "Automotive", title: "Connected Car Platform", description: "OTA updates and sensors.", image: img14, pdf: dummyPDF },
  { id: 15, category: "Hospitality", title: "Guest Personalization", description: "Loyalty booking increased.", image: img15, pdf: dummyPDF },
  { id: 16, category: "Legal", title: "Contract AI Review", description: "Document automation.", image: img16, pdf: dummyPDF },
  { id: 17, category: "Government", title: "Citizen Portal", description: "Self-service tools for citizens.", image: img17, pdf: dummyPDF },
  { id: 18, category: "Media", title: "Content Recommendation", description: "Increased video engagement.", image: img18, pdf: dummyPDF },
  { id: 19, category: "E‑commerce", title: "Shopping Personalization", description: "AI-based suggestions.", image: img19, pdf: dummyPDF },
  { id: 20, category: "Cybersecurity", title: "AI Threat Detection", description: "Real-time zero-day defense.", image: img20, pdf: dummyPDF },
];

//  Card Component
const Card = ({ study }) => (
  <motion.div
    whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
    whileTap={{ scale: 0.98 }}
    className="bg-white rounded-lg overflow-hidden flex flex-col transition-transform duration-300"
  >
    <img src={study.image} alt={study.title} className="h-52 w-full object-cover" />
    <div className="p-5 flex flex-col flex-grow">
      <p className="text-sm text-indigo-600 font-semibold mb-1">{study.category}</p>
      <h3 className="text-lg font-bold mb-2">{study.title}</h3>
      <p className="text-gray-600 flex-grow">{study.description}</p>
      <a
        href={study.pdf}
        download
        className="mt-4 inline-block bg-indigo-600 text-white px-4 py-2 text-sm rounded hover:bg-indigo-700 transition"
      >
        Download PDF
      </a>
    </div>
  </motion.div>
);

//  Main Component
export default function CaseStudies() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudies = caseStudies.filter((study) =>
    `${study.category} ${study.title} ${study.description}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* 🧭 Title and Search in one row */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <h2 className="text-3xl font-bold text-gray-800 text-center md:text-left">
            Case Studies by Industry
          </h2>

          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-80 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* 📦 Cards Grid */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredStudies.length > 0 ? (
            filteredStudies.map((study) => (
              <Card key={study.id} study={study} />
            ))
          ) : (
            <p className="text-center col-span-full text-gray-500">
              No matching case studies found.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
