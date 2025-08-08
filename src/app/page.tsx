import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Armchair, Bed, Check, Heart, Package, Star, ThumbsUp, Truck } from "lucide-react";

const categories = [
    { name: "Mattresses", icon: Bed, href: "/products" },
    { name: "Pillows", icon: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 16s-1.33-2-4-2-4 2-4 2S6.67 14 4 14s-4 2-4 2v2h24v-2s-1.33-2-4-2-4 2-4 2-1.33-2-4-2-4 2-4 2zM12 2a4 4 0 0 0-4 4v6h8V6a4 4 0 0 0-4-4z"/></svg>, href: "/products" },
    { name: "Bedding", icon: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4v16h20V4H2zm2 2h16v4H4V6zm0 6h16v6H4v-6z"/></svg>, href: "/products" },
    { name: "Furniture", icon: Armchair, href: "/products" },
];

const featuredProducts = [
  {
    name: "Pro Nexa® Mattress",
    description: "Experience enhanced comfort with our advanced SmartGRID technology for a restful sleep.",
    image: "https://images.unsplash.com/photo-1583535045024-e2479a694777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxNYXR0cmVzc3xlbnwwfHx8fDE3NTQ2NTA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "mattress bedroom",
    slug: "ortho-support-mattress"
  },
  {
    name: "Pro Fitrest Mattress",
    description: "Designed for optimal support and durability, ensuring a good night's sleep every time.",
    image: "https://images.unsplash.com/photo-1631650120985-20791383127e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNnx8TWF0dHJlc3N8ZW58MHx8fHwxNzU0NjUwNTcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    dataAiHint: "mattress bed",
    slug: "ortho-support-mattress"
  }
];

const whySleepwell = [
  { title: "30 Nights Trial", icon: ThumbsUp },
  { title: "Free Shipping", icon: Truck },
  { title: "5 Yrs Warranty", icon: Star },
  { title: "100% Genuine", icon: Check }
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full">
            <Carousel opts={{ loop: true }}>
                <CarouselContent>
                    <CarouselItem>
                        <div className="relative w-full h-[500px]">
                            <Image src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxtYXR0cmVzc3xlbnwwfHx8fDE3NTQ2NTEwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Promotional Banner 1" layout="fill" objectFit="cover" data-ai-hint="bedroom furniture" />
                            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center text-white p-4">
                                <h1 className="text-4xl md:text-6xl font-bold font-headline">Unmatched Comfort</h1>
                                <p className="mt-4 text-lg md:text-xl max-w-2xl">Pillows & bedding designed for your ultimate comfort and luxury.</p>
                                <Button className="mt-6" asChild>
                                    <Link href="/products">Explore Collection</Link>
                                </Button>
                            </div>
                        </div>
                    </CarouselItem>
                    <CarouselItem>
                        <div className="relative w-full h-[500px]">
                            <Image src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtYXR0cmVzcyUyMGJlZHJvb218ZW58MHx8fHwxNzU0NjUxMDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Promotional Banner 2" layout="fill" objectFit="cover" data-ai-hint="mattress bed" />
                            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center text-white p-4">
                                <h1 className="text-4xl md:text-6xl font-bold font-headline">The Perfect Mattress</h1>
                                <p className="mt-4 text-lg md:text-xl max-w-2xl">Engineered for your comfort and support. Find your perfect match.</p>
                                <Button className="mt-6" asChild>
                                    <Link href="/products">Explore Mattresses</Link>
                                </Button>
                            </div>
                        </div>
                    </CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
            </Carousel>
        </section>

        <section id="categories" className="w-full py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {categories.map((category) => (
                <Link href={category.href} key={category.name} className="flex flex-col items-center gap-3 text-center group">
                    <div className="bg-secondary rounded-full p-4 group-hover:bg-primary transition-colors">
                        <category.icon className="h-10 w-10 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <span className="font-semibold text-lg">{category.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="featured" className="w-full py-12 md:py-16 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-8 font-headline">Discover Our Range</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredProducts.map((product) => (
                <Card key={product.name} className="overflow-hidden group">
                  <CardContent className="p-0">
                    <div className="relative aspect-video">
                        <Image src={product.image} alt={product.name} layout="fill" objectFit="cover" data-ai-hint={product.dataAiHint} className="group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-bold font-headline">{product.name}</h3>
                      <p className="text-muted-foreground mt-2">{product.description}</p>
                      <Button variant="link" className="p-0 h-auto mt-4 text-primary" asChild>
                        <Link href={`/products/${product.slug}`}>Shop Now &rarr;</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section id="why-sleepwell" className="w-full py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-6">
                <div className="bg-white rounded-lg shadow-lg p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {whySleepwell.map((item) => (
                        <div key={item.title} className="flex flex-col items-center gap-3">
                            <item.icon className="h-10 w-10 text-primary" />
                            <p className="font-semibold text-base">{item.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        <section id="technology" className="w-full py-12 md:py-24 bg-secondary">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold font-headline">SmartGRID Technology</h2>
                <p className="text-muted-foreground mt-4 text-lg">
                  The only mattress that intelligently adapts to your body shape. The SmartGRID with 2500+ air channels has a soft and cushioning feel. It provides comfort to your body parts like hips, shoulders, and maintains a firm posture for your back.
                </p>
                <Button className="mt-6" asChild>
                  <Link href="/products">Learn More</Link>
                </Button>
              </div>
              <div>
                <Image src="https://images.unsplash.com/photo-1583535045024-e2479a694777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxNYXR0cmVzc3xlbnwwfHx8fDE3NTQ2NTA1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="SmartGRID Technology" width={600} height={400} className="rounded-lg shadow-lg" data-ai-hint="mattress technology" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
