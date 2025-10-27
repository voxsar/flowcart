import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { CheckCircle, XCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

function Pricing() {
  const pricingPlans = [
    {
      id: "free",
      name: "Free Plan",
      description: "Perfect for small stores",
      price: null,
      priceValue: 0,
      features: [
        { text: "Up to 1,000 customers", included: true },
        { text: "5,000 orders", included: true },
        { text: "10,000 product transfers", included: true },
        { text: "Coupon codes", included: false },
        { text: "Payment history", included: false },
      ],
      buttonText: "Get Started Free",
    },
    {
      id: "pro",
      name: "Pro",
      description: "For growing businesses",
      price: "$70",
      priceValue: 70,
      isPopular: true,
      features: [
        { text: "100,000 customers", included: true },
        { text: "500,000 orders", included: true },
        { text: "1,000,000 product transfers", included: true },
        { text: "Coupon codes ✅", included: true },
        { text: "Payment history ✅", included: true },
      ],
      buttonText: "Start Pro Plan",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description: "Custom solutions",
      price: "Custom",
      priceValue: null,
      features: [
        { text: "Unlimited migrations", included: true },
        { text: "High-volume businesses", included: true },
        { text: "Dedicated support", included: true },
        { text: "Custom integrations", included: true },
        { text: "Priority migration", included: true },
      ],
      buttonText: "Contact Us for Quote",
      buttonVariant: "outline" as any,
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Pricing & Plans
          </h2>
          <p className="text-xl text-gray-300">
            Choose the perfect plan for your store size
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative glass-effects border-2 hover-lift ${
                plan.isPopular ? "border-primary" : ""
              }`}
            >
              {plan.isPopular && (
                <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 text-sm font-semibold rounded-full">
                  Most Popular
                </Badge>
              )}
              <CardHeader className="justify-center items-center text-center space-y-2">
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="text-3xl font-bold">
                  <span className="text-primary text-4xl font-bold ">
                    {plan.price}
                  </span>
                  {plan.priceValue && plan.priceValue != 0 && (
                    <span className="text-lg  font-normal">/month</span>
                  )}
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      {feature.included ? (
                        <CheckCircle className="h-4 w-4 text-primary" />
                      ) : (
                        <XCircle className="h-4 w-4 text-gray-500" />
                      )}
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>
                <Button
                  className="w-full mt-8"
                  variant={plan.buttonVariant || "default"}
                  {...(plan.buttonVariant === "outline" && {
                    className: "w-full bg-transparent hover:text-white mt-8",
                  })}
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
