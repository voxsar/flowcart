import { Clock, Headphones, Package, Shield } from "lucide-react";
import React from "react";
import Title from "./title";

function WhyChooseUs() {
  return (
    <section className="py-20 px-4 bg-card">
      <div className="container mx-auto max-w-4xl">
        <Title title="Why Choose Us?" />
        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex items-start gap-4">
            <Shield className="h-8 w-8 text-primary mt-1" />
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Official Shopify App Store Plugin
              </h3>
              <p className="text-muted-foreground">
                Verified and trusted by Shopify with official app store approval
                and security certifications.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Clock className="h-8 w-8 text-primary mt-1" />
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Fast Approval & Secure Transfers
              </h3>
              <p className="text-muted-foreground">
                Quick setup process with enterprise-grade security for all your
                sensitive business data.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Package className="h-8 w-8 text-primary mt-1" />
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Handles Large-Scale Migrations
              </h3>
              <p className="text-muted-foreground">
                Effortlessly manage migrations of any size, from small stores to
                enterprise-level operations.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Headphones className="h-8 w-8 text-primary mt-1" />
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Backed by Artslab Creatives IT Team
              </h3>
              <p className="text-muted-foreground">
                Professional support from experienced developers with years of
                e-commerce expertise.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
