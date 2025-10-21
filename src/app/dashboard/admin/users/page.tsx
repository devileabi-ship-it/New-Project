'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users } from 'lucide-react';

export default function AdminUsersPage() {
  return (
    <div>
      <PageHeader
        title="Manage Users"
        description="Approve HR accounts, and manage user roles and permissions."
      />
       <Card>
        <CardHeader>
          <CardTitle className="font-headline">User Management</CardTitle>
           <CardDescription>This feature is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-secondary/50 rounded-lg border border-dashed">
                <Users className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-semibold">User management interface is coming soon</p>
                <p className="text-muted-foreground text-center">You'll be able to view, edit, and manage all users from this panel.</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
