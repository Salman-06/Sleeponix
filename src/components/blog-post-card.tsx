import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface BlogPostCardProps {
  post: BlogPost;
}

export function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-video overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              width={600}
              height={300}
              data-ai-hint={post.dataAiHint}
              className="object-cover w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
          </div>
        </CardHeader>
        <CardContent className="p-6 flex flex-col flex-grow">
            <CardTitle className="text-xl font-headline leading-tight">
                {post.title}
            </CardTitle>
            <CardDescription className="mt-2 text-sm text-muted-foreground flex-grow">
                {post.excerpt}
            </CardDescription>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex justify-between items-center">
            <div>
                <p className="text-xs font-semibold text-primary">{post.author}</p>
                <p className="text-xs text-muted-foreground">{post.date}</p>
            </div>
            <Button variant="ghost" size="sm" asChild>
                <span className="flex items-center">
                    Read More <ArrowRight className="ml-2 h-4 w-4"/>
                </span>
            </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
