import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { messages } from '@/lib/placeholder-data';
import { cn } from '@/lib/utils';

export default function MessagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Secure Messages</h2>
        <p className="text-muted-foreground">
          Notifications and messages from your support team.
        </p>
      </div>
      <Card>
        <CardContent className="p-0">
          <ul className="divide-y">
            {messages.map((message) => (
              <li
                key={message.id}
                className={cn(
                  'flex items-start gap-4 p-4 transition-colors hover:bg-accent',
                  !message.read && 'bg-accent'
                )}
              >
                <Avatar className="h-10 w-10 border">
                  <AvatarFallback>{message.sender.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{message.sender}</p>
                    <time className="text-xs text-muted-foreground">
                      {message.timestamp}
                    </time>
                  </div>
                  <p className={cn('font-medium', !message.read && 'font-bold')}>
                    {message.subject}
                  </p>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {message.body}
                  </p>
                </div>
                {!message.read && (
                  <Badge variant="default" className="h-6 shrink-0">New</Badge>
                )}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
