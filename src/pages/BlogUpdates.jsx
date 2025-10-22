import React from "react";
import { motion } from "framer-motion";
import careerImg from "../assets/img1.jpg";
import caseStudyImg from "../assets/img3.jpg";
import videoInterviewImg from "../assets/img2.jpg";
import futureImg from "../assets/img4.jpg";

const blogs = [
  {
    id: 1,
    title: "Key tips to set yourself up for career success",
    image: careerImg,
    link: "/blog/key-tips-career-success",
  },
  {
    id: 2,
    title: "4 ways to help your resume stand out",
    image: futureImg,
    link: "/blog/resume-stand-out",
  },
  {
    id: 3,
    title: "Secrets to a successful case-study interview",
    image: caseStudyImg,
    link: "/blog/case-study-interview",
  },
  {
    id: 4,
    title: "9 ways to perfect your video interview",
    image: videoInterviewImg,
    link: "/blog/video-interview-tips",
  },
];

// Framer Motion Variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const BlogUpdatePage = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Hero Section */}
      <section className="bg-white py-15 px-6 md:px-12 text-center">
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gray-900"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Latest Blog Updates
        </motion.h1>
      </section>

      {/* Blog Cards */}
      <motion.section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {blogs.map((blog) => (
            <motion.div
              key={blog.id}
              className="group relative bg-white text-gray-900 rounded-md overflow-hidden h-[420px] shadow-lg flex flex-col"
              variants={cardVariants}
            >
              {/* Image */}
              <div className="relative h-full overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transform transition-all duration-700 group-hover:-translate-y-full group-hover:opacity-0"
                />

                {/* Overlay Text */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-white opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 px-4">
                  <motion.p
                    className="text-xs font-bold uppercase text-pink-500 mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    Latest Blog
                  </motion.p>
                  <motion.h3
                    className="text-lg sm:text-xl font-semibold mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    {blog.title}
                  </motion.h3>
                  <motion.a
                    href={blog.link}
                    className="mt-2 text-sm sm:text-base font-semibold text-pink-600 hover:text-pink-800 flex items-center gap-1"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    Read more <span>→</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default BlogUpdatePage;
