import React from "react";
import { Button } from "./ui/button";
import Title from "./title";

function Cta() {
  return (
    <section className="py-20 px-4 bg-card text-center">
      <div className="container mx-auto max-w-2xl">
        <Title
          title="Ready to Make the Switch?"
          description="Start your free migration today and upgrade when you need more power."
        />

        <Button size="lg" className="text-lg px-8 py-6">
          Get Started Free
        </Button>
      </div>
    </section>
  );
}

export default Cta;
