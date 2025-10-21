'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users } from 'lucide-react';

export default function HRCandidatesPage() {

  return (
    <div>
      <PageHeader
        title="Candidates"
        description="Search and manage your talent pool."
      />
       <Card>
        <CardHeader>
          <CardTitle className="font-headline">Candidate Database</CardTitle>
          <CardDescription>This feature is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-secondary/50 rounded-lg border border-dashed">
                <Users className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-semibold">Candidate management is coming soon</p>
                <p className="text-muted-foreground text-center">You'll be able to search, filter, and manage your talent pool from here.</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
