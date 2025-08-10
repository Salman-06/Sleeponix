import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="w-full border-t bg-secondary text-secondary-foreground">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
                <Image src="https://placehold.co/120x40.png" width={120} height={40} alt="Sleeponix Industries Logo" data-ai-hint="logo" />
            </Link>
            <p className="text-sm">
              India's leading manufacturer of mattresses, pillows, and comfort products.
            </p>
             <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>+91 91717 33333</span>
                </div>
                <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-primary mt-1" />
                    <span>106 B, R S Puram, Sivasubramaniam Road, Coimbatore, Tamil Nadu</span>
                </div>
             </div>
            <div className="flex space-x-4 pt-2">
              <Link href="#" className="hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-primary">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-primary">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">Shop</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/products" className="text-base hover:text-primary">Mattresses</Link></li>
              <li><Link href="/products" className="text-base hover:text-primary">Pillows</Link></li>
              <li><Link href="/products" className="text-base hover:text-primary">Bedding</Link></li>
              <li><Link href="/products" className="text-base hover:text-primary">Furniture</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">Help</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/contact" className="text-base hover:text-primary">Contact Us</Link></li>
              <li><Link href="#" className="text-base hover:text-primary">Track Order</Link></li>
              <li><Link href="#" className="text-base hover:text-primary">FAQs</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">About Sleeponix</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="text-base hover:text-primary">About Us</Link></li>
              <li><Link href="/blog" className="text-base hover:text-primary">Blog</Link></li>
              <li><Link href="#" className="text-base hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="text-base hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Sleeponix Industries. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}