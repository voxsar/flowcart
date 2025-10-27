"use client";

import { motion } from "framer-motion";
import { Shield, Award, Users, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="container mx-auto px-6 py-20 lg:py-32">
      <div className="flex flex-col lg:flex-row items-center">
        <motion.div
          className="lg:w-1/2 mb-12 lg:mb-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl lg:text-6xl font-bold leading-[1] mb-6">
            Migrate Your WooCommerce Store to Shopify{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              in Minutes
            </span>{" "}
            — No Data Lost
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Harness the power of automation to seamlessly move products,
            customers, and order history from WordPress to Shopify with zero
            downtime.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="#pricing"
              className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-full font-medium text-lg hover:opacity-90 transition"
            >
              Start Free Migration
            </a>

            <button className="border border-gray-700 px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-800 transition">
              See Demo <Play className="inline ml-2 w-6 h-6" />
            </button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <div className="flex items-center space-x-2">
              <Shield className="text-green-400 w-6 h-6" />
              <span className="text-sm">End-to-End Encryption</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="text-yellow-400 w-6 h-6" />
              <span className="text-sm">Shopify Verified</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="text-purple-400 w-6 h-6" />
              <span className="text-sm">50,000+ Products Migrated</span>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="lg:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl opacity-20 blur-3xl"></div>
            <Image
              src="/hero.webp"
              alt="Data Migration Visualization"
              width={1024}
              height={576}
              className="relative rounded-3xl border border-gray-800 shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
