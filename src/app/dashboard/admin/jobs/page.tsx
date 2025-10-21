'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';

export default function AdminJobsPage() {
  return (
    <div>
      <PageHeader
        title="Manage Jobs"
        description="Create, edit, and remove job postings from the platform."
      />
       <Card>
        <CardHeader>
          <CardTitle className="font-headline">Job Postings</CardTitle>
          <CardDescription>This feature is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-secondary/50 rounded-lg border border-dashed">
                <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-semibold">Job management interface is coming soon</p>
                <p className="text-muted-foreground text-center">You'll be able to create, edit, and manage all job postings here.</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
