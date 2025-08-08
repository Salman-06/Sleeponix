import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bed, ShieldCheck, Sparkles, Star } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { BlogPostCard } from "@/components/blog-post-card";
import { products, blogPosts } from "@/lib/data";

export default function Home() {
  const featuredProducts = products.slice(0, 3);
  const featuredBlogPosts = blogPosts.slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-primary/10">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-primary-foreground-dark">
                    Rediscover Restful Nights
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    At Vigneshwaran Sleep Solutions, we blend sleep science with premium comfort to bring you products that promise a better, deeper sleep.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Link href="/personalized-solutions">Find Your Sleep Solution</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 hover:text-primary">
                    <Link href="/products">Explore Products</Link>
                  </Button>
                </div>
              </div>
              <img
                src="https://placehold.co/600x400.png"
                width="600"
                height="400"
                alt="Hero"
                data-ai-hint="bedroom sleep"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Why Choose Us?</div>
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">A Foundation of Trust and Quality</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We are committed to enhancing your sleep quality through scientifically-backed products and a passion for well-being.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
              <div className="grid gap-1 text-center">
                 <div className="flex justify-center items-center mb-4">
                  <ShieldCheck className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-lg font-bold font-headline">Quality Assured</h3>
                <p className="text-sm text-muted-foreground">Every product is crafted with the highest quality materials, ensuring durability and comfort.</p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="flex justify-center items-center mb-4">
                  <Bed className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-lg font-bold font-headline">Ultimate Comfort</h3>
                <p className="text-sm text-muted-foreground">Designed for serenity, our products provide the ultimate comfort for a restorative sleep.</p>
              </div>
              <div className="grid gap-1 text-center">
                 <div className="flex justify-center items-center mb-4">
                  <Sparkles className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-lg font-bold font-headline">Innovative Solutions</h3>
                <p className="text-sm text-muted-foreground">Leveraging the latest in sleep technology to bring you innovative and effective solutions.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Featured Products</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Explore our curated selection of products designed to improve your sleep experience.
                </p>
              </div>
            </div>
            <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Button asChild>
                <Link href="/products">View All Products</Link>
              </Button>
            </div>
          </div>
        </section>
        
        <section id="blog" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">From Our Sleep Journal</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Gain insights and tips from our experts on how to achieve the perfect night's sleep.
                </p>
              </div>
            </div>
            <div className="mx-auto grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-8 mt-12 max-w-5xl">
              {featuredBlogPosts.map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Button asChild>
                <Link href="/blog">Read More Articles</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/10">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold font-headline tracking-tighter md:text-4xl/tight">
                Ready to Transform Your Sleep?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Let our AI-powered assistant find the perfect products for your unique sleep needs.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <Button asChild size="lg" className="w-full">
                <Link href="/personalized-solutions">Get Your Personal Recommendations</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
