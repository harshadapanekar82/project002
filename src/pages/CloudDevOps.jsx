import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaAws,
  FaMicrosoft,
  FaPython,
  FaNodeJs,
} from "react-icons/fa";

// Assets
import cloudVideo from "../assets/cloud1.mp4";
import cloudImg from "../assets/cloud.jpg";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const features = [
  {
    title: "Infrastructure Automation",
    desc: "Automate your infrastructure to save time and reduce errors.",
  },
  {
    title: "Continuous Integration & Deployment",
    desc: "Deploy software efficiently with CI/CD pipelines.",
  },
  {
    title: "Cloud Migration",
    desc: "Seamlessly move your services to cloud platforms like AWS and Azure.",
  },
  {
    title: "Monitoring & Security",
    desc: "Implement robust monitoring and security practices across systems.",
  },
];

export default function CloudDevOps() {
  const [showContact, setShowContact] = useState(false);

  return (
    <div className=" text-black">
      {/* HERO SECTION */}
      <section className="h-[92vh] flex items-center overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover brightness-90"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={cloudVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-400/40 via-transparent to-blue-500/30" />
        <motion.div
          className="relative z-10 px-4 sm:px-6 md:px-20 max-w-3xl"
          initial={{ x: -200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-white drop-shadow-lg">
            Cloud & DevOps Solutions
          </h1>
          <p className="text-md sm:text-lg md:text-xl mb-6 max-w-xl text-white drop-shadow-md">
            Accelerate your business with scalable cloud infrastructure and DevOps best practices.
          </p>
          <button
            onClick={() => setShowContact(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Get in Touch
          </button>
        </motion.div>
      </section>

      {/* OVERVIEW SECTION */}
      <section className="max-w-6xl mx-auto py-16 md:py-20 px-4 sm:px-6 flex flex-col md:flex-row items-center gap-10">
        <motion.div
          className="md:w-1/2 space-y-4"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Overview</h2>
          <p className="text-gray-700 leading-relaxed">
            Our Cloud & DevOps solutions help businesses streamline their operations, improve deployment speed, and enhance system reliability. We focus on automating infrastructure, implementing CI/CD pipelines, and providing scalable cloud solutions.
          </p>
          <p className="text-gray-700 leading-relaxed">
            From cloud migrations to containerized deployments, our team ensures your systems are secure, efficient, and future-ready. We help organizations adopt modern practices while reducing costs and improving performance.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Leveraging industry-leading cloud platforms, we design infrastructure that scales dynamically with your business needs. Our experts specialize in creating fault-tolerant, highly available systems to minimize downtime and ensure continuous service delivery.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Security is at the forefront of our approach — implementing best practices from network policies to automated security audits. This holistic method guarantees your data and services remain protected in an ever-evolving threat landscape.
          </p>
          <p className="text-gray-700 leading-relaxed">
            By partnering with us, you gain access to cutting-edge tools and a dedicated team committed to accelerating your digital transformation journey.
          </p>
        </motion.div>
        <motion.div
          className="md:w-1/2 w-full"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0, transition: { duration: 0.8 } }}
          viewport={{ once: true }}
        >
          <img
            src={cloudImg}
            alt="Cloud & DevOps Overview"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </motion.div>
      </section>

      {/* KEY FEATURES */}
      <section className="bg-gray-100 py-16 px-4 sm:px-6">
              <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-center mb-12">Key Features</h2>
              <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
                {features.map((feature, i) => (
                  <motion.div
                    key={i}
                    className={`p-6 rounded-xl shadow-md hover:shadow-xl transition ${
                      i % 2 === 0 ? "bg-pink-300" : "bg-blue-300"
                    }`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                  >
                    <h3 className="text-xl font-semibold mb-2">• {feature.title}</h3>
                    <p className="text-gray-700">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </section>

      {/* TECHNOLOGIES */}
      <section className="py-16 px-4 sm:px-6 text-center bg-gray-50">
        <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-6">Technologies We Use</h2>
        <motion.div
          className="flex flex-wrap justify-center gap-10 text-4xl sm:text-5xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { icon: <FaAws className="text-orange-500" />, name: "AWS" },
            { icon: <FaMicrosoft className="text-blue-600" />, name: "Azure" },
            { icon: <FaPython className="text-yellow-400" />, name: "Python" },
            { icon: <FaNodeJs className="text-green-600" />, name: "Node.js" },
          ].map((tech, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.2, duration: 0.6, type: "spring", stiffness: 100 }}
            >
              {tech.icon}
              <span className="text-sm mt-2">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12">
          <button
            onClick={() => setShowContact(true)}
            className="bg-blue-600 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Contact Us
          </button>
        </div>
      </section>

      {/* CONTACT FORM */}
      <AnimatePresence>
        {showContact && (
          <motion.section
            className="bg-black text-white py-12 md:py-20 px-4 sm:px-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.6 }}
          >
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 md:gap-12">
              <div className="md:w-1/2 space-y-6">
                <h2 className="text-3xl sm:text-4xl font-bold">Get in touch.</h2>
                <p>Tell us about your business and we'll get back to you soon.</p>
              </div>
              <form className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="col-span-1 sm:col-span-2 bg-gray-900 border border-gray-700 rounded px-3 py-2 focus:outline-none text-white placeholder-gray-400"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="col-span-1 sm:col-span-2 bg-gray-900 border border-gray-700 rounded px-3 py-2 focus:outline-none text-white placeholder-gray-400"
                />
                <input
                  type="tel"
                  placeholder="Phone (with country code)"
                  className="col-span-1 sm:col-span-2 bg-gray-900 border border-gray-700 rounded px-3 py-2 focus:outline-none text-white placeholder-gray-400"
                />
                <textarea
                  rows="4"
                  placeholder="Tell us about your Business"
                  className="col-span-1 sm:col-span-2 bg-gray-900 border border-gray-700 rounded px-3 py-2 focus:outline-none text-white placeholder-gray-400"
                />
                <div className="col-span-1 sm:col-span-2 flex flex-col sm:flex-row gap-2 sm:gap-4">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="accent-blue-600" />
                    I agree to receive call
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="accent-blue-600" />
                    Connect on WhatsApp
                  </label>
                </div>
                <button
                  type="submit"
                  className="col-span-1 sm:col-span-2 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Send
                </button>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
