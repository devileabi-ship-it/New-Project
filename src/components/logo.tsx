import Link from 'next/link';
import { Bot } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <Bot className="h-7 w-7 text-primary" />
      <span className="text-xl font-headline font-semibold tracking-tighter">
        CareerCraft AI
      </span>
    </Link>
  );
}
