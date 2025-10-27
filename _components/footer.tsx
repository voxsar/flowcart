import React from "react";

function Footer() {
  const footerData = {
    brand: {
      name: "MigrateShop",
      description:
        "Professional WooCommerce to Shopify migration services backed by Artslab Creatives IT team.",
    },
    sections: [
      {
        title: "Services",
        links: [
          { label: "Store Migration", href: "#" },
          { label: "Data Transfer", href: "#" },
          { label: "Custom Solutions", href: "#" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Documentation", href: "#" },
          { label: "Help Center", href: "#" },
          { label: "Contact Support", href: "#" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy Policy", href: "#" },
          { label: "Terms of Service", href: "#" },
          { label: "Cookie Policy", href: "#" },
        ],
      },
    ],
    copyright:
      "© 2024 MigrateShop. All rights reserved. Powered by Artslab Creatives.",
  } as const;
  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="max-w-96">
            <div className="flex items-center space-x-2 mb-4 ">
              <div className="h-8 w-8 rounded bg-primary "></div>
              <span className="text-xl font-bold">{footerData.brand.name}</span>
            </div>
            <p className="text-muted-foreground text-sm">
              {footerData.brand.description}
            </p>
          </div>
          {footerData.sections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>{footerData.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
