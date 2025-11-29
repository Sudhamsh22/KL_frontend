import { resources } from '@/lib/placeholder-data';
import type { Resource } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories: Resource['category'][] = [
  'Shelters',
  'Legal Aid',
  'Counseling',
  'Healthcare',
];

function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-xl">
      <div className="relative h-48 w-full">
        <Image
          src={resource.imageUrl}
          alt={resource.title}
          fill
          className="object-cover"
          data-ai-hint={resource.imageHint}
        />
      </div>
      <CardHeader>
        <CardTitle>{resource.title}</CardTitle>
        <CardDescription>{resource.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow" />
      <CardFooter>
        <Button variant="outline" className="w-full">
          <Phone className="mr-2 h-4 w-4" />
          {resource.contact}
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Resource Directory</h2>
        <p className="text-muted-foreground">
          Find confidential support, services, and information.
        </p>
      </div>
      <Tabs defaultValue="Shelters" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
        {categories.map((category) => (
          <TabsContent key={category} value={category}>
            <div className="grid gap-6 pt-4 md:grid-cols-2 lg:grid-cols-3">
              {resources
                .filter((r) => r.category === category)
                .map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
