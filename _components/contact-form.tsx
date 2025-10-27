import React from "react";
import { Card, CardContent } from "./ui/card";

import Title from "./title";
import ContactForm from "./forms/contact-form";

function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto max-w-2xl">
        <Title
          title="Contact Us"
          description="Have questions about your migration? Need a custom plan? Fill in the
            form below and we'll get back to you within 24 hours."
        />
        <Card>
          <CardContent className="p-6">
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default ContactSection;
