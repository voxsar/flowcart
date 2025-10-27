"use client";

import { useState } from "react";
import { Cloud, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "./logo";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="container mx-auto px-6 py-4 flex justify-between items-center relative z-50">
      <div className="flex items-center gap-[6px]">
        <Logo className="h-20" />
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex space-x-8">
        <a href="#features" className="hover:text-blue-400 transition-colors">
          Features
        </a>
        <a
          href="#how-it-works"
          className="hover:text-blue-400 transition-colors"
        >
          How It Works
        </a>
        <a href="#pricing" className="hover:text-blue-400 transition-colors">
          Pricing
        </a>
        <a href="#faq" className="hover:text-blue-400 transition-colors">
          FAQ
        </a>
      </div>

      <div className=" flex items-center gap-2 ">
        <a
          href="#pricing"
          className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-2 rounded-full font-medium hover:opacity-90 transition"
        >
          Start Free Migration
        </a>
        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-gray-900 border-t border-gray-700 md:hidden">
          <div className="flex flex-col space-y-4 p-6">
            <a
              href="#features"
              className="hover:text-blue-400 transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="hover:text-blue-400 transition-colors"
            >
              How It Works
            </a>
            <a
              href="#pricing"
              className="hover:text-blue-400 transition-colors"
            >
              Pricing
            </a>
            <a href="#faq" className="hover:text-blue-400 transition-colors">
              FAQ
            </a>
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90">
              Start Free Migration
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
