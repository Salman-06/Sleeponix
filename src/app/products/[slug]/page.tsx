import Image from "next/image";
import { notFound } from "next/navigation";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, ShoppingCart } from "lucide-react";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <Image
                src={product.image}
                alt={product.name}
                width={800}
                height={600}
                data-ai-hint={product.dataAiHint}
                className="w-full h-auto object-cover"
              />
            </CardContent>
          </Card>
          <div className="mt-4 grid grid-cols-3 gap-4">
            {product.gallery.map((img, index) => (
                <Card key={index} className="overflow-hidden">
                    <CardContent className="p-0">
                        <Image
                            src={img.url}
                            alt={`${product.name} gallery image ${index + 1}`}
                            width={200}
                            height={150}
                            data-ai-hint={img.hint}
                            className="w-full h-auto object-cover aspect-video"
                        />
                    </CardContent>
                </Card>
            ))}
          </div>
        </div>
        
        <div className="py-4">
          <h1 className="text-4xl lg:text-5xl font-bold font-headline mb-4">{product.name}</h1>
          <p className="text-3xl text-primary font-semibold mb-6">{product.price}</p>
          <p className="text-lg text-muted-foreground mb-6">{product.description}</p>
          
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-3 font-headline">Features</h3>
            <ul className="space-y-2">
              {product.details.map((detail, index) => (
                <li key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-muted-foreground">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <Button size="lg" className="w-full md:w-auto">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
