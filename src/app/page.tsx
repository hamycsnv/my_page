'use client';

import { useState } from 'react';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import HeroSection from '@/components/sections/hero-section';
import ProductsSection from '@/components/sections/products-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import ContactSection from '@/components/sections/contact-section';

export default function Home() {
  const [headline, setHeadline] = useState('Powerful Cloud Solutions for the Modern Enterprise');
  const [subheadline, setSubheadline] = useState(
    'Drive growth, innovation, and efficiency with our secure, scalable, and cost-effective cloud infrastructure.'
  );

  const handleHeadlineSelect = ({ headline, subheadline }: { headline: string; subheadline: string }) => {
    setHeadline(headline);
    setSubheadline(subheadline);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteHeader onHeadlineSelect={handleHeadlineSelect} />
      <main className="flex-1">
        <HeroSection headline={headline} subheadline={subheadline} />
        <ProductsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
