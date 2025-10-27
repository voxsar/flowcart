"use client";

import { motion } from "framer-motion";
import {
  Box,
  Users,
  ShoppingCart,
  Search,
  Lock,
  Repeat,
  Check,
} from "lucide-react";

const features = [
  {
    icon: Box,
    title: "Product Migration",
    description:
      "Transfer all products with titles, descriptions, images, variants, tags, and categories intact.",
    color: "blue",
    items: [
      "Simple & variable products",
      "Product attributes & variations",
      "High-res images with alt text",
    ],
  },
  {
    icon: Users,
    title: "Customer Migration",
    description:
      "Move all customer accounts with their complete purchase history and loyalty data.",
    color: "purple",
    items: [
      "Customer accounts & passwords",
      "Billing & shipping addresses",
      "Loyalty points & membership",
    ],
  },
  {
    icon: ShoppingCart,
    title: "Order History",
    description:
      "Preserve complete order history with invoices, receipts, and fulfillment details.",
    color: "green",
    items: [
      "Complete order records",
      "Payment & fulfillment status",
      "Refund & return history",
    ],
  },
  {
    icon: Search,
    title: "SEO & Metadata",
    description:
      "Maintain your hard-earned SEO rankings with perfect URL redirects and metadata.",
    color: "yellow",
    items: [
      "301 redirects for all URLs",
      "Meta titles & descriptions",
      "Structured data & schema",
    ],
  },
  {
    icon: Lock,
    title: "Secure & Reliable",
    description:
      "Enterprise-grade security with end-to-end encryption and rollback capabilities.",
    color: "red",
    items: [
      "256-bit SSL encryption",
      "Automatic backup & rollback",
      "GDPR & CCPA compliant",
    ],
  },
  {
    icon: Repeat,
    title: "Zero Downtime",
    description:
      "Migrate without interrupting your store operations or customer experience.",
    color: "pink",
    items: [
      "Sync changes incrementally",
      "No store maintenance needed",
      "Real-time progress tracking",
    ],
  },
];

const colorClasses = {
  blue: "bg-blue-500/10 text-blue-400",
  purple: "bg-purple-500/10 text-purple-400",
  green: "bg-green-500/10 text-green-400",
  yellow: "bg-yellow-500/10 text-yellow-400",
  red: "bg-red-500/10 text-red-400",
  pink: "bg-pink-500/10 text-pink-400",
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need for a{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Perfect Migration
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            FlowCart.cloud handles all aspects of your store migration with
            precision automation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 ease-linear"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div
                className={`${colorClasses[feature.color as keyof typeof colorClasses]} p-4 rounded-xl inline-block mb-6`}
              >
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-300 mb-4">{feature.description}</p>
              <ul className="space-y-2 text-sm text-gray-400">
                {feature.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-center">
                    <Check
                      className={`${
                        feature.color === "blue"
                          ? "text-blue-400"
                          : feature.color === "purple"
                            ? "text-purple-400"
                            : feature.color === "green"
                              ? "text-green-400"
                              : feature.color === "yellow"
                                ? "text-yellow-400"
                                : feature.color === "red"
                                  ? "text-red-400"
                                  : "text-pink-400"
                      } mr-2 w-4 h-4 flex-shrink-0`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
