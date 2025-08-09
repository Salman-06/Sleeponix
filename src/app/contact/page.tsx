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
              <span className="text-muted-foreground">+91 91717 33333</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-secondary p-3 rounded-full">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <span className="text-muted-foreground">help@sleeponix.com</span>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-secondary p-3 rounded-full">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <span className="text-muted-foreground">106 B, R S Puram, <br/>Sivasubramaniam Road, <br/>Coimbatore, Tamil Nadu</span>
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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.48171178224!2d76.95311001479596!3d11.0028249921677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859b85c5a2c2b%3A0x6e6c1e6c4e7239a!2sR.S.Puram%2C%20Coimbatore%2C%20Tamil%20Nadu%20641002!5e0!3m2!1sen!2sin!4v1689862828453!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sleeponix Industries Location"
            ></iframe>
        </div>
      </div>
    </div>
  );
}
