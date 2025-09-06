import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

type HeroSectionProps = {
  headline: string;
  subheadline: string;
};

export default function HeroSection({ headline, subheadline }: HeroSectionProps) {
  return (
    <section className="bg-background animate-in fade-in duration-1000">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            {headline}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            {subheadline}
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" className="group">
              <Link href="#contact">
                Request a Consultation
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
