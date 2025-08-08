import { PersonalizedSolutionsForm } from "@/components/personalized-solutions-form";
import { Lightbulb, TestTube2, Star } from "lucide-react";

export default function PersonalizedSolutionsPage() {
  return (
    <div className="bg-secondary">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Your Personal Sleep Architect</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Tired of guessing what you need for a good night's sleep? Describe your sleep challenges, and our AI-powered expert will analyze your needs and recommend the perfect products just for you.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <PersonalizedSolutionsForm />
            <div className="space-y-8">
                <h2 className="text-3xl font-headline font-semibold text-center">How It Works</h2>
                <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 bg-primary/10 p-3 rounded-full">
                        <Lightbulb className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">1. Describe Your Sleep</h3>
                        <p className="text-muted-foreground">Tell us about your sleep patterns, what keeps you up at night, or any discomfort you experience.</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 bg-primary/10 p-3 rounded-full">
                        <TestTube2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">2. AI-Powered Analysis</h3>
                        <p className="text-muted-foreground">Our advanced AI, trained on sleep science, analyzes your description to identify key issues.</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 bg-primary/10 p-3 rounded-full">
                        <Star className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">3. Get a Custom Solution</h3>
                        <p className="text-muted-foreground">Receive a personalized list of product recommendations from our catalog, tailored to solve your specific sleep problems.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
