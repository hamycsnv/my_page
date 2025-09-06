'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Server, Database, BrainCircuit, ShieldCheck } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const products = [
  {
    category: 'Compute',
    name: 'Elastic Compute',
    icon: Server,
    description: 'Scalable virtual servers for any workload.',
    price: 49,
    benefits: ['On-demand scaling', '99.99% uptime SLA', 'Global availability'],
  },
  {
    category: 'Storage',
    name: 'Object Storage',
    icon: Database,
    description: 'Durable and highly available object storage.',
    price: 29,
    benefits: ['Pay-as-you-go', 'Versioning & lifecycle', 'CDN integration'],
  },
  {
    category: 'AI',
    name: 'AI Platform',
    icon: BrainCircuit,
    description: 'Build, deploy, and scale machine learning models.',
    price: 199,
    benefits: ['Pre-trained models', 'AutoML capabilities', 'Jupyter notebooks'],
  },
  {
    category: 'Security',
    name: 'Enterprise Firewall',
    icon: ShieldCheck,
    description: 'Advanced threat protection for your network.',
    price: 249,
    benefits: ['DDoS mitigation', 'Intrusion detection', 'Centralized policies'],
  },
  {
    category: 'Compute',
    name: 'Serverless Functions',
    icon: Server,
    description: 'Run code without provisioning or managing servers.',
    price: 39,
    benefits: ['Event-driven', 'Auto-scaling', 'Sub-second billing'],
  },
  {
    category: 'Storage',
    name: 'Block Storage',
    icon: Database,
    description: 'High-performance block storage for your VMs.',
    price: 79,
    benefits: ['SSD performance', 'Live resizing', 'Encrypted volumes'],
  },
];

const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

export default function ProductsSection() {
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('name-asc');

  const filteredAndSortedProducts = useMemo(() => {
    let result = products.filter((p) => filter === 'All' || p.category === filter);

    result.sort((a, b) => {
      switch (sort) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'name-asc':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [filter, sort]);

  return (
    <section id="products" className="bg-muted/30 animate-in fade-in-0 slide-in-from-bottom-10 duration-1000 delay-300 fill-mode-both">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Our Top Products</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            Discover a suite of solutions designed for performance, security, and scale.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? 'default' : 'outline'}
                onClick={() => setFilter(category)}
                className="shrink-0"
              >
                {category}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Sort by:</span>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                <SelectItem value="price-asc">Price (Low-High)</SelectItem>
                <SelectItem value="price-desc">Price (High-Low)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAndSortedProducts.map((product) => (
            <Card key={product.name} className="flex flex-col transition-all hover:shadow-lg hover:-translate-y-1">
              <CardHeader>
                <div className="mb-4 flex items-center gap-4">
                  <product.icon className="h-10 w-10 text-accent" />
                  <CardTitle className="text-xl">{product.name}</CardTitle>
                </div>
                <CardDescription>{product.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {product.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center">
                      <ShieldCheck className="mr-2 h-4 w-4 text-green-500" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold">${product.price}</p>
                  <p className="text-sm text-muted-foreground">/month</p>
                </div>
                <Badge variant="secondary">{product.category}</Badge>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
