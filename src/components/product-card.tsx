import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-video overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              width={600}
              height={400}
              data-ai-hint={product.dataAiHint}
              className="object-cover w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <CardTitle className="text-xl font-headline leading-tight">
            {product.name}
          </CardTitle>
          <CardDescription className="mt-2 text-sm text-muted-foreground h-10">
            {product.description}
          </CardDescription>
          <div className="mt-4 flex justify-between items-center">
            <p className="text-lg font-semibold text-primary">{product.price}</p>
            <Button variant="outline" size="sm" asChild>
              <span className="flex items-center">
                View Details
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
