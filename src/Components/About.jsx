import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 text-gray-800">

      {/* SEO-Friendly Heading */}
      <motion.h1
        className="text-3xl font-bold mb-6 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Green Nest
      </motion.h1>

      {/* Paragraph 1 */}
      <motion.p
        className="text-lg leading-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <strong>Green Nest</strong> is a full-stack eco-commerce platform
        dedicated to making sustainable shopping simple, affordable, and
        accessible. The platform features a carefully curated selection of
        environmentally friendly household products that promote a greener,
        healthier lifestyle.
      </motion.p>

      {/* Paragraph 2 */}
      <motion.p
        className="text-lg leading-8 mt-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        Users can effortlessly browse categories, explore detailed product
        information, add items to their carts, and experience a clean and smooth
        checkout flow. With its modern UI and responsive design, Green Nest
        ensures a seamless shopping experience across all devices.
      </motion.p>

      {/* Paragraph 3 (Tech + SEO) */}
      <motion.p
        className="text-lg leading-8 mt-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        Built using modern web technologies, the project demonstrates strong
        skills in frontend development, API integration, component-based
        architecture, and real-world e-commerce features. Green Nest reflects a
        commitment to performance, accessibility, and a user-focused
        development approach.
      </motion.p>
    </div>
  );
};

export default About;
