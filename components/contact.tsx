"use client";
import ContactForm from "./forms/contact-form";
import { Card, CardContent } from "./ui/card";
import { motion } from "framer-motion";
export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto max-w-3xl ">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Contact Us
            </span>{" "}
            Now
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Have questions about your migration? Need a custom plan? Fill in the
            form below and we'll get back to you within 24 hours.
          </p>
        </motion.div>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-6">
              <ContactForm />
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
