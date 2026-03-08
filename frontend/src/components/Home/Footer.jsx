import React from "react";
import { Linkedin, Twitter, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black px-6 pt-20 pb-10 border-t border-zinc-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Section */}
        <div>
          <h3 className="text-xl font-bold text-white">CareerAI</h3>
          <p className="mt-4 text-zinc-400 text-sm leading-relaxed">
            AI-powered tools to analyze resumes, detect skill gaps, and match
            you with the right job opportunities.
          </p>
        </div>

        {/* Product Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Product</h4>
          <ul className="space-y-3 text-sm text-zinc-400">
            <li className="hover:text-emerald-400 transition">
              Resume Analysis
            </li>
            <li className="hover:text-emerald-400 transition">
              Skill Gap Detection
            </li>
            <li className="hover:text-emerald-400 transition">Job Matching</li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-3 text-sm text-zinc-400">
            <li className="hover:text-emerald-400 transition">About Us</li>
            <li className="hover:text-emerald-400 transition">Careers</li>
            <li className="hover:text-emerald-400 transition">Contact</li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Connect</h4>
          <div className="flex gap-4">
            <a
              href="#"
              className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-emerald-500 hover:text-black transition"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-emerald-500 hover:text-black transition"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-emerald-500 hover:text-black transition"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-16 border-t border-zinc-800 pt-6 text-center text-zinc-500 text-sm">
        © {new Date().getFullYear()} CareerAI. All rights reserved.
      </div>
    </footer>
  );
}
