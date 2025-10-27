"use client";

import { motion } from "framer-motion";
import {
  User,
  Zap,
  Clock,
  DollarSign,
  BarChart2,
  Code,
  Check,
  TriangleAlert,
} from "lucide-react";

const comparisonData = [
  {
    category: "Speed",
    manual: "Days to weeks of manual work",
    icon: Clock,
  },
  {
    category: "Accuracy",
    manual: "High risk of errors and data loss",
    icon: TriangleAlert,
  },
  {
    category: "Cost",
    manual: "Expensive developer hours",
    icon: DollarSign,
  },
  {
    category: "SEO Preservation",
    manual: "Manual redirects often missed",
    icon: BarChart2,
  },
  {
    category: "Skills Needed",
    manual: "Technical expertise required",
    icon: Code,
  },
];

const comparisonData2 = [
  {
    category: "Speed",
    flowcart: "Minutes to hours automated",
    icon: Clock,
  },
  {
    category: "Accuracy",
    flowcart: "Perfect data transfer guaranteed",
    icon: Check,
  },
  {
    category: "Cost",
    flowcart: "Affordable flat-rate pricing",
    icon: DollarSign,
  },
  {
    category: "SEO Preservation",
    flowcart: "Automatic URL redirects",
    icon: BarChart2,
  },
  {
    category: "Skills Needed",
    flowcart: "No technical skills required",
    icon: Code,
  },
];

export function ComparisonSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Manual vs{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              FlowCart.cloud
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Why waste time with error-prone manual methods when automation
            delivers perfect results?
          </p>
        </motion.div>

        <motion.div
          className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-700">
            {/* Manual Column */}
            <div className="p-8">
              <div className="flex items-center justify-center mb-8">
                <div className="bg-red-500/20 p-3 rounded-full mr-4">
                  <User className="text-red-400 w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">Manual Migration</h3>
              </div>

              <div className="space-y-6">
                {comparisonData.map((item, index) => (
                  <motion.div
                    key={`manual-${index}`}
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <item.icon className="text-red-400 mr-4 mt-1 w-6 h-6 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold mb-1">{item.category}</h4>
                      <p className="text-gray-300">{item.manual}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* FlowCart Column */}
            <div className="p-8 bg-gray-900/50">
              <div className="flex items-center justify-center mb-8">
                <div className="bg-green-500/20 p-3 rounded-full mr-4">
                  <Zap className="text-green-400 w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">FlowCart.cloud</h3>
              </div>

              <div className="space-y-6">
                {comparisonData2.map((item, index) => (
                  <motion.div
                    key={`flowcart-${index}`}
                    className="flex items-start"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <item.icon className="text-green-400 mr-4 mt-1 w-6 h-6 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold mb-1">{item.category}</h4>
                      <p className="text-gray-300">{item.flowcart}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
