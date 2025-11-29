import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Gavel, HeartHandshake, User, UserCog } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const roles = [
  {
    icon: <UserCog className="h-8 w-8 text-primary" />,
    title: 'Admin',
    description: 'Ensures the platform is safe, secure, and running smoothly for all users.',
  },
  {
    icon: <User className="h-8 w-8 text-primary" />,
    title: 'Victim/Survivor',
    description: 'A secure space to find resources, connect with professionals, and begin your healing journey.',
  },
  {
    icon: <Heart className="h-8 w-8 text-primary" />,
    title: 'Counsellor',
    description: 'Provides professional, confidential guidance and emotional support to help you navigate your path.',
  },
  {
    icon: <Gavel className="h-8 w-8 text-primary" />,
    title: 'Legal Advisor',
    description: 'Offers expert legal advice to help you understand your rights and explore your options.',
  },
];


export default function HomePage() {
  return (
    <div className="flex flex-col min-h-dvh">
      <header className="px-4 lg:px-6 h-14 flex items-center bg-background border-b">
        <Link href="#" className="flex items-center justify-center gap-2" prefetch={false}>
          <HeartHandshake className="h-6 w-6 text-primary" />
          <span className="font-semibold text-lg">EmpowerPath</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Button variant="outline" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    A Confidential Path to Safety and Support
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    EmpowerPath provides a secure and anonymous web application connecting survivors of domestic violence with essential resources, professional counseling, and legal advice.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/signup">Get Started</Link>
                  </Button>
                </div>
                <Image
                  src="https://picsum.photos/seed/helping/600/400"
                  alt="Support illustration"
                  width={600}
                  height={400}
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-contain sm:w-full"
                  data-ai-hint="helping hand"
                />
              </div>
              <div className="flex flex-col justify-center space-y-4">
                {roles.map((role) => (
                  <Card key={role.title} className="w-full">
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                      <div className="bg-muted p-3 rounded-md">
                        {role.icon}
                      </div>
                      <div>
                        <CardTitle>{role.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {role.description}
                        </p>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 EmpowerPath. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
