"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Will my SEO rankings be preserved?",
    answer:
      "Absolutely! FlowCart.cloud automatically creates 301 redirects for all your URLs, preserving your SEO rankings. We also migrate all meta titles, descriptions, and schema markup to ensure no SEO value is lost during the transition.",
  },
  {
    question: "Is my customer data secure during migration?",
    answer:
      "Security is our top priority. All data transfers are encrypted with 256-bit SSL encryption, and we never store your customer passwords or payment information. Our system is GDPR and CCPA compliant, with regular security audits.",
  },
  {
    question: "How long does migration typically take?",
    answer:
      "Migration speed depends on your data volume, but most stores complete in under 2 hours. We've migrated stores with 50,000+ products in less than 4 hours. You'll see real-time progress updates throughout the process.",
  },
  {
    question: "Do you offer support if something goes wrong?",
    answer:
      "We offer a 100% satisfaction guarantee. If any data fails to migrate correctly, our support team will fix it at no additional cost. All paid plans include automatic backups and rollback capabilities just in case.",
  },
  {
    question: "Can I migrate custom fields and plugin data?",
    answer:
      "Yes! Our Enterprise plan includes custom field mapping for advanced data structures. We support most popular WooCommerce plugins out of the box, and our team can create custom solutions for unique requirements.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="bg-gray-800 py-20">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Asked
            </span>{" "}
            Questions
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to know about migrating with FlowCart.cloud
          </p>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-gray-900 rounded-lg border border-gray-700 px-6"
              >
                <AccordionTrigger className="text-lg font-bold hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 pb-4 text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
