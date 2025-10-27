"use client";

import { motion } from "framer-motion";
import {
  X,
  Check,
  Clock,
  AlertTriangle,
  Frown,
  TrendingDown,
  Zap,
  Shield,
  Layers,
  BarChart2,
} from "lucide-react";

export function ProblemSolutionSection() {
  return (
    <section className="bg-gray-800 py-20">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Pain of Manual Migration{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Solved
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Traditional methods waste time and risk data loss. FlowCart.cloud
            automates everything.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            className="bg-gray-900 p-8 rounded-2xl border border-gray-700 hover:shadow-lg hover:shadow-blue-500/20 transition-all  duration-300 ease-linear"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "linear" }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-6">
              <div className="bg-red-500/20 p-3 rounded-full mr-4">
                <X className="text-red-400 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Manual Migration Problems</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-center">
                <Clock className="text-red-400 mr-3 mt-1 w-6 h-6 flex-shrink-0" />
                <span>Wastes days of your time with CSV exports/imports</span>
              </li>
              <li className="flex items-center">
                <AlertTriangle className="text-red-400 mr-3 mt-1 w-6 h-6 flex-shrink-0" />
                <span>High risk of data loss breaking customer trust</span>
              </li>
              <li className="flex items-center">
                <Frown className="text-red-400 mr-3 mt-1 w-6 h-6 flex-shrink-0" />
                <span>Broken product variants and missing images</span>
              </li>
              <li className="flex items-center">
                <TrendingDown className="text-red-400 mr-3 mt-1 w-6 h-6 flex-shrink-0" />
                <span>SEO rankings drop from broken URLs</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="bg-gray-900 p-8 rounded-2xl border border-gray-700 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 ease-linear"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "linear" }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-6">
              <div className="bg-green-500/20 p-3 rounded-full mr-4">
                <Check className="text-green-400 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">FlowCart Solutions</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-center">
                <Zap className="text-green-400 mr-3 mt-1 w-6 h-6 flex-shrink-0" />
                <span>One-click migration completes in minutes, not days</span>
              </li>
              <li className="flex items-center">
                <Shield className="text-green-400 mr-3 mt-1 w-6 h-6 flex-shrink-0" />
                <span>
                  Complete transfer of products, customers & order history
                </span>
              </li>
              <li className="flex items-center">
                <Layers className="text-green-400 mr-3 mt-1 w-6 h-6 flex-shrink-0" />
                <span>Perfect product variants with all images preserved</span>
              </li>
              <li className="flex items-center">
                <BarChart2 className="text-green-400 mr-3 mt-1 w-6 h-6 flex-shrink-0" />
                <span>SEO metadata and URLs maintained automatically</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
