import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, Mail } from "lucide-react";

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...props}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.207 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.016-2.04-3.338.725-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.775.42-1.305.762-1.605-2.665-.303-5.467-1.334-5.467-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.652.242 2.873.118 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.625-5.48 5.92.432.372.816 1.103.816 2.222 0 1.606-.014 2.896-.014 3.293 0 .322.216.696.826.577C20.565 21.796 24 17.298 24 12c0-6.63-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 11.001-4.124 2.062 2.062 0 010 4.124zM7.114 20.452H3.558V9h3.556v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" {...props}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const socials = [
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/damarrsyahptra" },
  { icon: GithubIcon, label: "Github", href: "https://github.com/damarrsyahputra" },
  { icon: InstagramIcon, label: "Instagram", href: "https://www.instagram.com/damarrsyahptra" },
  { icon: Mail, label: "Gmail", href: "mailto:damarrsyahptra16@gmail.com" },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const SERVICE_ID = "service_yps7oob";
const TEMPLATE_ID = "template_3xchjmo";
const PUBLIC_KEY = "TS9jZg3rXLEFtfQwz";

export default function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(""); // "sending" | "success" | "error"

  const handleSend = () => {
    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, { name, email, message }, PUBLIC_KEY)
      .then(() => {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      })
      .catch(() => setStatus("error"));
  };

  return (
    <footer id="contact" className="bg-black text-white px-6 md:px-16 pt-20 pb-8">
      <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
        {/* Kiri */}
        <div className="flex flex-col gap-16">
          <h2 className="text-4xl md:text-6xl font-black leading-tight max-w-md">
            Ready To Get Started?
          </h2>

          <div>
            <p className="text-xl md:text-2xl font-bold text-neutral-400 mb-4">
              Stay Connected
            </p>
            <div className="border-t border-white/10 mb-6" />

            <div className="flex flex-col gap-3 w-30">
              {socials.map(({ icon: Icon, label, href }) => {
                const isMail = href.startsWith("mailto:");
                return (
                  <a
                    key={label}
                    href={href}
                    {...(!isMail && { target: "_blank", rel: "noopener noreferrer" })}
                    className="flex items-center gap-2 text-sm text-white/70 border border-white/20 rounded-full px-4 py-2 hover:text-yellow-400 hover:border-yellow-400 transition-colors w-full"
                  >
                    <Icon size={16} />
                    {label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Kanan */}
        <div className="w-full md:w-[500px]">
          <p className="text-xl md:text-2xl font-bold text-white mb-6">
            You Know About Me, Let's Talk About You.
          </p>

          <div className="flex flex-col gap-5">
            <div>
              <label className="block text-sm text-white/80 mb-2">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                className="w-full bg-white/5 border border-white/15 rounded-2xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-white/80 mb-2">Your Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                className="w-full bg-white/5 border border-white/15 rounded-2xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-white/80 mb-2">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Type your message here..."
                className="w-full bg-white/5 border border-white/15 rounded-2xl px-4 py-3 text-sm text-white placeholder-white/40 resize-none focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </div>

            <button
              onClick={handleSend}
              disabled={status === "sending"}
              className="flex items-center justify-center gap-2 bg-yellow-400 text-black text-sm font-semibold px-6 py-3 rounded-2xl hover:bg-yellow-300 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Send size={16} />
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="text-xs text-green-400">
                Message sent successfully! I'll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-xs text-red-400">
                Please fill in all fields, or something went wrong. Try again.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bawah */}
      <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-white hover:text-yellow-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-xs text-white">
          Copyright © DAMAR 2026. All rights reserved.
        </p>
      </div>
    </footer>
  );
}