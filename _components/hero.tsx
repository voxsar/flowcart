import React from "react";
import { Button } from "./ui/button";

function Hero() {
  return (
    <section className="h-screen md:h-auto flex justify-center items-center md:py-44 px-4 bg-gradient-to-br from-[#0f0e0e] via-black to-[#0e0d0d]">
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
          Seamlessly Migrate from{" "}
          <span className="text-primary">WooCommerce</span> to{" "}
          <span className="text-primary">Shopify</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
          Move your entire store — customers, orders, products, coupons, and
          payment history — to Shopify in just a few clicks. No coding, no
          headaches.
        </p>
        <Button size="lg" className="text-lg px-8 py-6 hover-lift">
          👉 Get Started
        </Button>
      </div>
    </section>
  );
}

export default Hero;
