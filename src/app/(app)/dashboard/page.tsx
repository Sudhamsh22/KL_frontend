import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Gavel, Library, MessageSquare, Shield } from 'lucide-react';
import Image from 'next/image';

const featureCards = [
  {
    title: 'Resource Directory',
    description: 'Find shelters, legal aid, and counseling services near you.',
    href: '/resources',
    icon: <Library className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Legal Rights',
    description: 'Understand your legal options and rights.',
    href: '/legal-rights',
    icon: <Gavel className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Safety Plan',
    description: 'Create a personalized safety plan with our AI assistant.',
    href: '/safety-plan',
    icon: <Shield className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Secure Messages',
    description: 'View messages from your counselors and advisors.',
    href: '/messages',
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <Card className="overflow-hidden">
        <div className="relative h-48 w-full md:h-64">
          <Image
            src="https://picsum.photos/seed/dashhero/1200/400"
            alt="Hopeful sunrise"
            fill
            className="object-cover"
            data-ai-hint="hope sunrise"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 md:p-8">
            <h1 className="font-headline text-3xl font-bold text-white md:text-4xl">
              Welcome to EmpowerPath
            </h1>
            <p className="mt-2 max-w-lg text-lg text-primary-foreground/90">
              Your confidential space for safety, support, and strength.
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {featureCards.map((feature) => (
          <Card key={feature.title} className="flex flex-col transition-all hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium">
                {feature.title}
              </CardTitle>
              {feature.icon}
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </CardContent>
            <div className="p-6 pt-0">
              <Button asChild className="w-full">
                <Link href={feature.href}>
                  Go to {feature.title} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
