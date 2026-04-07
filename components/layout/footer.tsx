import Link from "next/link";
import { Phone, MapPin, Clock, Heart, Share2, MessageCircle } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about/" },
  { name: "Programs", href: "/programs/" },
  { name: "Staff", href: "/staff/" },
  { name: "Facilities", href: "/facilities/" },
  { name: "Contact", href: "/contact/" },
];

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-4">Riley Day Care</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Providing nurturing, educational childcare in Dallas, Texas. 
              Your child&apos;s home away from home.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com/rileydaycare"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
                aria-label="Facebook"
              >
                <Share2 className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/rileydaycare"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
                aria-label="Instagram"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="mr-2 h-5 w-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">
                  1509 Haymarket Rd<br />
                  Dallas, TX 75253
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-2 h-5 w-5 text-primary shrink-0" />
                <a
                  href="tel:+19722860357"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  (972) 286-0357
                </a>
              </li>
              <li className="flex items-start">
                <Clock className="mr-2 h-5 w-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Mon-Fri: 6:30 AM - 6:30 PM
                </span>
              </li>
            </ul>
          </div>

          {/* License & Trust */}
          <div>
            <h4 className="font-semibold mb-4">Licensed & Certified</h4>
            <p className="text-sm text-muted-foreground mb-2">
              Texas Department of Family and Protective Services Licensed
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              CPR & First Aid Certified Staff
            </p>
            <div className="flex items-center text-sm text-muted-foreground">
              <Heart className="mr-2 h-4 w-4 text-red-500" />
              Made with love for your little ones
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Riley Day Care. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link
                href="/privacy/"
                className="text-sm text-muted-foreground hover:text-primary"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms/"
                className="text-sm text-muted-foreground hover:text-primary"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
