import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  CreditCard,
  Package,
  Shield,
  ShoppingCart,
  Ticket,
  Users,
} from "lucide-react";

function Features() {
  const features = [
    {
      id: "customer-data",
      title: "Customer Data Migration",
      description:
        "Transfer up to 100,000+ customer records with complete profile data and purchase history.",
      icon: Users,
    },
    {
      id: "order-history",
      title: "Order History",
      description:
        "Bring over 5,000 to 1,000,000+ past orders with full details and transaction records.",
      icon: ShoppingCart,
    },
    {
      id: "coupon-codes",
      title: "Coupon Codes",
      description:
        "Retain and move all your discount codes to maintain customer loyalty programs.",
      icon: Ticket,
    },
    {
      id: "product-metadata",
      title: "Product Metadata",
      description:
        "Preserve SEO data, descriptions, and product details for seamless continuity.",
      icon: Package,
    },
    {
      id: "payment-history",
      title: "Payment History",
      description:
        "Ensure accounting and financial continuity with complete transaction logs.",
      icon: CreditCard,
    },
    {
      id: "secure-transfer",
      title: "Secure Transfer",
      description:
        "Bank-level security ensures your data is protected throughout the migration process.",
      icon: Shield,
    },
  ];
  return (
    <section id="features" className="py-20 px-4 bg-card">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-12">
          Key Migration Features
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <Card key={feature.id} className="glass-effect hover-lift">
                <CardHeader>
                  <div className="w-16 rounded-md brand-gradient aspect-square flex justify-center items-center">
                    <IconComponent className="h-8 w-8 text-white mb-2" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardContent>
                <CardFooter>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;
