import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { legalInfo } from '@/lib/placeholder-data';

export default function LegalRightsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Know Your Rights</h2>
        <p className="text-muted-foreground">
          Clear, accessible information on legal rights and options for survivors.
        </p>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {legalInfo.map((item, index) => (
          <AccordionItem value={`item-${index}`} key={item.id}>
            <AccordionTrigger className="text-lg font-medium">
              {item.title}
            </AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground leading-relaxed">
              {item.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
