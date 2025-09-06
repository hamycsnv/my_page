'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Cloud, Wand2 } from 'lucide-react';
import AIHeadlineGenerator from './ai-headline-generator';

type SiteHeaderProps = {
  onHeadlineSelect: (selection: { headline: string; subheadline: string }) => void;
};

export default function SiteHeader({ onHeadlineSelect }: SiteHeaderProps) {
  const [isSheetOpen, setSheetOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Cloud className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Enterprise Cloudfront</span>
        </Link>
        <div className="flex items-center gap-4">
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="group">
                <Wand2 className="h-4 w-4 mr-2 transition-transform group-hover:rotate-12" />
                Generate Content
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md">
              <AIHeadlineGenerator onHeadlineSelect={onHeadlineSelect} closeSheet={() => setSheetOpen(false)} />
            </SheetContent>
          </Sheet>

          <Button asChild>
            <Link href="#contact">Request a Consultation</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
