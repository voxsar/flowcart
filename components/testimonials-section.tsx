"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Jane R.",
    role: "eCommerce Owner",
    content:
      "FlowCart moved 3 years of order history in under an hour — flawless migration with zero data loss. My customers didn't even notice the switch!",
    avatar: "/person1.webp",
  },
  {
    name: "Michael T.",
    role: "Shopify Merchant",
    content:
      "After struggling with CSV imports for weeks, FlowCart migrated our 5,000+ products perfectly in one afternoon. The SEO redirects alone were worth it.",
    avatar: "/person2.webp",
  },
  {
    name: "Sarah K.",
    role: "Boutique Owner",
    content:
      "The customer migration was perfect — all accounts, passwords, and order history transferred seamlessly. Our loyalty program data came through exactly as it was.",
    avatar: "/person3.webp",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-gray-800 py-20">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Thousands
            </span>{" "}
            of Store Owners
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Hear from merchants who successfully migrated with FlowCart.cloud
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="bg-gray-900 p-8 rounded-2xl border border-gray-700 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 ease-linear"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Image
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-gray-800"
                />
                <div className="ml-4">
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-300 mb-4">"{testimonial.content}"</p>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="text-yellow-400 w-4 h-4 fill-current "
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
