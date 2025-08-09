import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">About Vigneshwaran Sleep Solutions</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Your trusted partner in achieving the perfect night's sleep.
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="relative w-full h-96 rounded-lg overflow-hidden mb-12 shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxzbGVlcCUyMHByb2R1Y3RzfGVufDB8fHx8MTc1NTQwODAwNnww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Our Workshop"
            layout="fill"
            objectFit="cover"
            data-ai-hint="workshop interior"
          />
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none mx-auto text-foreground">
          <h2 className="text-3xl font-headline">Our Story</h2>
          <p>
            Established on October 16, 2020, Vigneshwaran Sleep Solutions has proudly grown into a trusted name in sleep wellness. For nearly five years, our proprietorship firm has been dedicated to the art and science of manufacturing superior quality mattresses and pillows. Our journey began with a simple mission: to provide everyone with access to a healthier, more comfortable sleep experience.
          </p>
          
          <h2 className="text-3xl font-headline">Our Craft</h2>
          <p>
            Our core business is the manufacture of furniture, with a specialized focus on creating the perfect mattresses and pillows to form the foundation of a restful night. As a Micro enterprise, we pour meticulous care and attention to detail into every product that leaves our unit. Our workshop, located in the heart of Coimbatore, Tamil Nadu, is where innovation meets craftsmanship. We combine modern technology with timeless techniques to produce sleep solutions that are not only comfortable but also durable and supportive.
          </p>

          <h2 className="text-3xl font-headline">Our Commitment</h2>
          <p>
            We are committed to helping you find the perfect sleep solution tailored to your needs. Our registered office is at 106 B, R S Puram, Sivasubramaniam Road, Coimbatore, Tamil Nadu, and we are proud to be a part of this vibrant community. At Vigneshwaran Sleep Solutions, we believe that a good day starts with a good night's sleep, and we are here to make that a reality for you.
          </p>
        </div>
      </div>
    </div>
  );
}
