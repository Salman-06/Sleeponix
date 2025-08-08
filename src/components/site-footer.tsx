import Link from "next/link";
import { BedDouble, Twitter, Facebook, Instagram } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="w-full border-t">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <BedDouble className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Vigneshwaran</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your partner for a better night's sleep.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">Products</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/products" className="text-base text-muted-foreground hover:text-primary">All Products</Link></li>
              <li><Link href="/products/serenity-gel-pillow" className="text-base text-muted-foreground hover:text-primary">Pillows</Link></li>
              <li><Link href="/products/ortho-support-mattress" className="text-base text-muted-foreground hover:text-primary">Mattresses</Link></li>
              <li><Link href="/products/luxury-bamboo-sheets" className="text-base text-muted-foreground hover:text-primary">Bedding</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">Resources</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/blog" className="text-base text-muted-foreground hover:text-primary">Blog</Link></li>
              <li><Link href="/personalized-solutions" className="text-base text-muted-foreground hover:text-primary">Sleep Quiz</Link></li>
              <li><Link href="/contact" className="text-base text-muted-foreground hover:text-primary">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="#" className="text-base text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="#" className="text-base text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="text-base text-muted-foreground hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Vigneshwaran Sleep Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
