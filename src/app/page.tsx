import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Bot, FileText, Briefcase } from 'lucide-react';
import { MainNav } from '@/components/main-nav';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { CheckCircle } from '@/components/icons';

const heroImage = placeholderImages.placeholderImages.find(p => p.id === "hero-1");

const features = [
  {
    icon: <FileText className="w-8 h-8 text-primary" />,
    title: 'AI Resume Analysis',
    description: 'Get an instant ATS & authenticity score. Understand your resume\'s strengths and weaknesses.',
  },
  {
    icon: <Bot className="w-8 h-8 text-primary" />,
    title: 'Smart Resume Editor',
    description: 'Choose from professional templates and let our AI enhance your resume content for you.',
  },
  {
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    title: 'Personalized Job Matching',
    description: 'Discover job opportunities that perfectly match your skills, experience, and preferences.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <MainNav />
      <main className="flex-1">
        <section className="relative py-20 md:py-32 bg-card/50">
           <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-foreground">
              Unlock Your Dream Career with AI
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground mb-8">
              Build a winning resume, get AI-powered job recommendations, and ace your interviews. Your next career move starts here.
            </p>
            <Button asChild size="lg" className="font-semibold text-lg">
              <Link href="/signup">
                Get Started for Free <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">
              Why CareerCraft AI?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-card p-8 rounded-lg shadow-sm border transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="flex items-center justify-center h-16 w-16 bg-secondary rounded-full mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="font-headline text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-card/50">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">From Analysis to Application</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our seamless workflow takes you from a simple resume upload to applying for AI-curated job opportunities in minutes. We handle the heavy lifting so you can focus on what matters: preparing for your next big role.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 mr-3 shrink-0"/>
                  <span><span className="font-semibold">Upload & Analyze:</span> Instantly see how your resume stacks up.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 mr-3 shrink-0"/>
                  <span><span className="font-semibold">Enhance with AI:</span> Improve your resume with one click.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-primary mt-1 mr-3 shrink-0"/>
                  <span><span className="font-semibold">Discover & Apply:</span> Get matched with jobs you'll love.</span>
                </li>
              </ul>
            </div>
            <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-2xl group">
              {heroImage && (
                 <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
              )}
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </section>

      </main>
      <footer className="bg-card/50 border-t">
        <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CareerCraft AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
