import { ContactForm } from "@/components/contact-form";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Get in Touch</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          We're here to help. Whether you have a question about our products or need sleep advice, reach out to us.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-headline font-semibold">Contact Information</h2>
              <p className="mt-2 text-muted-foreground">Fill up the form and our Team will get back to you within 24 hours.</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-secondary p-3 rounded-full">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <span className="text-muted-foreground">+91 12345 67890</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-secondary p-3 rounded-full">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <span className="text-muted-foreground">help@vigneshwaran.com</span>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-secondary p-3 rounded-full">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <span className="text-muted-foreground">123 Sleepy Hollow Lane, <br />Dreamville, DV 45678, India</span>
            </div>
        </div>
        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
