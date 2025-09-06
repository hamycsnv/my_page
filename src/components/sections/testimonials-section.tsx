import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CircuitLogo, CubeLogo, DiamondLogo, HexagonLogo } from '@/components/icons';

const testimonials = [
  {
    name: 'Sarah Johnson',
    company: 'Innovate Inc.',
    image: 'https://picsum.photos/100/100?random=1',
    logo: CubeLogo,
    quote: "Enterprise Cloudfront has been a game-changer for our infrastructure. The scalability is unmatched, and their support team is always responsive and knowledgeable. We've seen a 30% reduction in our operational costs.",
  },
  {
    name: 'Michael Chen',
    company: 'QuantumLeap',
    image: 'https://picsum.photos/100/100?random=2',
    logo: HexagonLogo,
    quote: "The security features provided by Enterprise Cloudfront give us peace of mind. Their platform's reliability has allowed us to focus on product development without worrying about downtime. Highly recommended for any serious business.",
  },
  {
    name: 'Emily Rodriguez',
    company: 'Stellar Solutions',
    image: 'https://picsum.photos/100/100?random=3',
    logo: DiamondLogo,
    quote: "We migrated our entire workload to Enterprise Cloudfront, and the process was seamless. The performance improvements were immediate, and the intuitive dashboard makes managing our services a breeze.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-background animate-in fade-in-0 slide-in-from-bottom-10 duration-1000 delay-500 fill-mode-both">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Trusted by Industry Leaders</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
            See what our customers are saying about our cloud platform.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="flex flex-col">
              <CardHeader className="flex-1">
                <div className="flex items-center justify-between">
                    <testimonial.logo className="h-8 w-8 text-muted-foreground" />
                </div>
                <blockquote className="mt-4 border-l-2 border-accent pl-4 text-lg italic text-foreground">
                  {testimonial.quote}
                </blockquote>
              </CardHeader>
              <CardContent>
                <div className="flex items-center">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="person portrait" />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
