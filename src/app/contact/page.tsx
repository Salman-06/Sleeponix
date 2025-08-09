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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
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
      <div className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-2xl font-headline font-semibold text-center mb-8">Our Location</h2>
        <div className="aspect-video w-full overflow-hidden rounded-lg shadow-lg">
           <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.996180374154!2d77.2273218150826!3d28.63000598241856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b72e71869%3A0x476371543441589a!2sIndia%20Gate!5e0!3m2!1sen!2sin!4v1678886355866!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vigneshwaran Location"
            ></iframe>
        </div>
      </div>
    </div>
  );
}
