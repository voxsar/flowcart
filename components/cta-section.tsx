"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-purple-900 opacity-90"></div>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to launch your Shopify store{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              with all your data intact?
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
            Join thousands of merchants who trusted FlowCart.cloud for their
            WooCommerce to Shopify migration.
          </p>
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 px-10 py-5 rounded-full font-medium text-lg hover:opacity-90 transition shadow-xl">
            Start Your Free Migration Today
          </button>
        </motion.div>
      </div>
    </section>
  );
}
