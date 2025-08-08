import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article>
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-8">
                    <p className="text-base font-semibold text-primary">{post.author} &middot; {post.date}</p>
                    <h1 className="mt-2 block text-3xl text-center leading-8 font-bold font-headline tracking-tight sm:text-4xl">
                        {post.title}
                    </h1>
                </div>

                <div className="w-full aspect-video overflow-hidden rounded-lg mb-8">
                    <Image
                        src={post.image}
                        alt={post.title}
                        width={1200}
                        height={600}
                        data-ai-hint={post.dataAiHint}
                        className="w-full h-full object-cover"
                        priority
                    />
                </div>
            
                <div className="prose prose-lg dark:prose-invert max-w-none mx-auto text-foreground">
                    <p className="lead text-xl text-muted-foreground">{post.excerpt}</p>
                    <p>{post.content}</p>
                </div>
            </div>
        </div>
    </article>
  );
}
