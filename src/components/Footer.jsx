import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook, Youtube, MapPin, Phone, Mail } from "lucide-react";

const footerLinks = [
  {
    title: "Shop",
    links: [
      { text: "Chairs", url: "/products/Chairs" },
      { text: "Tables", url: "/products/Tables" },
      { text: "Sofas", url: "/products/Sofas" },
      { text: "Beds", url: "/products/Beds" },
      { text: "Decor", url: "/products/Decor" },
    ],
  },
  {
    title: "Company",
    links: [
      { text: "About Us", url: "/" },
      { text: "Our Story", url: "/" },
      { text: "Careers", url: "/" },
      { text: "Sustainability", url: "/" },
    ],
  },
  {
    title: "Support",
    links: [
      { text: "Shipping Info", url: "/" },
      { text: "Returns & Exchanges", url: "/" },
      { text: "Care Guide", url: "/" },
      { text: "FAQ", url: "/" },
    ],
  },
];

const socialLinks = [
  { icon: Instagram, url: "#", label: "Instagram" },
  { icon: Twitter, url: "#", label: "Twitter" },
  { icon: Facebook, url: "#", label: "Facebook" },
  { icon: Youtube, url: "#", label: "YouTube" },
];

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-9 h-9 bg-accent rounded-sm flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">A</span>
              </div>
              <span className="font-heading text-2xl font-bold tracking-wide">
                ARTISAN
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-8">
              Curated furniture for modern living. Every piece is designed with
              intention, crafted with care, and built to last a lifetime.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <MapPin size={16} className="text-accent flex-shrink-0" />
                <span>123 Design District, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <Mail size={16} className="text-accent flex-shrink-0" />
                <span>hello@artisan.co</span>
              </div>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-heading text-lg font-semibold mb-6">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.text}>
                    <Link
                      to={link.url}
                      className="text-white/50 hover:text-accent text-sm transition-colors duration-300"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/30 text-sm">
            © 2025 ARTISAN. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                aria-label={social.label}
                className="w-10 h-10 border border-white/10 hover:border-accent hover:bg-accent/10 rounded-full flex items-center justify-center transition-all duration-300"
              >
                <social.icon size={16} className="text-white/50 hover:text-accent" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;