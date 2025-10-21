'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useUser } from '@/firebase';
import { useProfileStore } from '@/stores/profile-store';


export default function AdminDashboardPage() {
    const { user } = useUser();
    const { profile } = useProfileStore();
  
    if (profile?.role !== 'admin') {
      return (
          <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">You do not have permission to view this page.</p>
          </div>
      )
    }

  return (
    <div>
      <PageHeader
        title="Admin Dashboard"
        description="Manage users, jobs, and monitor system analytics."
      />
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">System Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            User management, job posting editor, and system analytics will be displayed here. This section is under construction.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
