"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: 1,
    title: "Connect WooCommerce Store",
    description:
      "Securely authenticate with your WooCommerce store using API keys or WordPress admin access.",
    color: "blue",
    side: "right",
  },
  {
    number: 2,
    title: "Select What to Migrate",
    description:
      "Choose exactly what data to transfer - products, customers, orders, or everything at once.",
    color: "purple",
    side: "left",
  },
  {
    number: 3,
    title: "Click Start Migration",
    description:
      "Our automation handles everything in the background while you monitor real-time progress.",
    color: "pink",
    side: "right",
  },
  {
    number: 4,
    title: "Launch Shopify Store",
    description:
      "Review the migrated data, make any final tweaks, and go live with your new Shopify store!",
    color: "green",
    side: "left",
  },
];

const colorClasses = {
  blue: "bg-blue-500/10 text-blue-400",
  purple: "bg-purple-500/10 text-purple-400",
  pink: "bg-pink-500/10 text-pink-400",
  green: "bg-green-500/10 text-green-400",
};

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-gray-800 py-20">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Migration Made{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Effortless
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get your Shopify store up and running in just four simple steps.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-600 transform -translate-x-1/2"></div>

          {/* Timeline Items */}
          <div className="space-y-6 md:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className={`relative md:flex items-center ${step.side === "right" ? "justify-between" : "justify-between flex-row-reverse"}`}
                initial={{ opacity: 0, x: step.side === "right" ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div
                  className={`md:w-5/12 mb-8 md:mb-0 ${step.side === "right" ? "text-right" : "text-left"}`}
                >
                  <div className="inline-block bg-gray-900 p-6 rounded-2xl border border-gray-700 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
                    <div className="flex items-center mb-3">
                      <div
                        className={`${colorClasses[step.color as keyof typeof colorClasses]} p-2 rounded-lg mr-3`}
                      >
                        <span className="font-bold ">{step.number}</span>
                      </div>
                      <h3 className="text-xl font-bold text-start">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-gray-300 text-start">
                      {step.description}
                    </p>
                  </div>
                </div>
                {/* <div className="hidden md:flex items-center justify-center w-12 h-12 mx-auto bg-gray-800 rounded-full z-10">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full border-4 border-gray-800"></div>
                </div> */}
                <div className="hidden md:flex items-center justify-center w-12 h-12 mx-auto bg-gray-800 rounded-full z-10">
                  <div className="timeline-dot rounded-full"></div>
                </div>

                <div className="md:w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mt-16" data-aos="fade-up">
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-full font-medium text-lg hover:opacity-90 transition">
              See Migration in Action
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
