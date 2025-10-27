"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Free Tier",
    description: "For small stores testing migration",
    price: "$0",
    period: "one-time",
    features: [
      { text: "Up to 1,000 customers", included: true },
      { text: "5,000 orders", included: true },
      { text: "10,000 product transfers", included: true },
      { text: "Coupon codes", included: false },
      { text: "Payment history", included: false },
    ],
    buttonText: "Choose Plan",
    popular: false,
  },
  {
    name: "Pro",
    description: "For growing stores",
    price: "$70",
    period: "month",
    features: [
      { text: "100,000 customers", included: true },
      { text: "500,000 orders", included: true },
      { text: "1,000,000 product transfers", included: true },
      { text: "Coupon codes", included: true },
      { text: "Payment history ", included: true },
    ],
    buttonText: "Choose Plan",
    popular: true,
  },
  // {
  //   name: "Premium",
  //   description: "For high-volume stores",
  //   price: "$70",
  //   period: "month",
  //   features: [
  //     { text: "Up to 25,000 products", included: true },
  //     { text: "Advanced customer fields", included: true },
  //     { text: "Complete order history", included: true },
  //     { text: "24/7 premium support", included: true },
  //   ],
  //   buttonText: "Choose Plan",
  //   popular: false,
  // },
  {
    name: "Enterprise",
    description: "For unlimited needs",
    price: "Custom",
    period: "",
    features: [
      { text: "Unlimited migrations", included: true },
      { text: "High-volume businesses", included: true },
      { text: "Dedicated support", included: true },
      { text: "Custom integrations", included: true },
      { text: "Priority migration", included: true },
    ],
    buttonText: "Contact Sales",
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Simple,{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Transparent
            </span>{" "}
            Pricing
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Pay once for your migration or get ongoing support with our monthly
            plans.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              className="w-full flex items-center justify-center"
              key={index}
            >
              <motion.div
                key={plan.name}
                className={`bg-gray-800 p-8 rounded-2xl border transition-all duration-300 relative max-w-sm w-full ease-linear ${
                  plan.popular
                    ? "border-blue-500 transform scale-105 shadow-lg shadow-blue-500/20"
                    : "border-gray-700 hover:shadow-lg hover:shadow-blue-500/20"
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                    POPULAR
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-6">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-gray-400">/ {plan.period}</span>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      {feature.included ? (
                        <Check className="text-blue-400 mr-2 w-4 h-4 flex-shrink-0" />
                      ) : (
                        <X className="text-gray-600 mr-2 w-4 h-4 flex-shrink-0" />
                      )}
                      <span className={feature.included ? "" : "text-gray-500"}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="w-full">
                  <a
                    href={plan.name === "Enterprise" ? "#contact" : ""}
                    className={`w-full block text-center px-6 py-3 rounded-lg ${
                      plan.popular
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 "
                        : "bg-gray-700 hover:bg-gray-600"
                    }`}
                  >
                    {plan.buttonText}
                  </a>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
