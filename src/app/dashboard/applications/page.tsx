'use client';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { ApplicationStatus } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { useApplicationStore } from '@/stores/application-store';
import { FileText, Loader2 } from 'lucide-react';
import { useMemo } from 'react';
import { useProfileStore } from '@/stores/profile-store';

const statusStyles: Record<ApplicationStatus, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/50 dark:text-yellow-200 dark:border-yellow-700/50',
    reviewed: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/50 dark:text-blue-200 dark:border-blue-700/50',
    approved: 'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/50 dark:text-green-200 dark:border-green-700/50',
    rejected: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-900/50 dark:text-red-200 dark:border-red-700/50',
};

export default function ApplicationsPage() {
    const { applications } = useApplicationStore();
    const { profile } = useProfileStore();

    const userApplications = useMemo(() => {
        if (!profile) return [];
        return applications.filter(app => app.candidateId === profile.uid);
    }, [applications, profile]);

    const renderContent = () => {
        if (!profile) {
             return (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
                    <Loader2 className="h-12 w-12 text-muted-foreground animate-spin mb-4" />
                    <p className="text-lg font-semibold">Loading your applications...</p>
                </div>
            )
        }

        if (userApplications.length > 0) {
            return (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Job Title</TableHead>
                            <TableHead>Company</TableHead>
                            <TableHead>Applied</TableHead>
                            <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {userApplications.map(app => (
                            <TableRow key={app.id}>
                                <TableCell className="font-medium">{app.jobTitle}</TableCell>
                                <TableCell>{app.company}</TableCell>
                                <TableCell>{formatDistanceToNow(new Date(app.appliedAt), { addSuffix: true })}</TableCell>
                                <TableCell className="text-right">
                                    <Badge variant="outline" className={`capitalize ${statusStyles[app.status]}`}>{app.status}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            );
        }

        return (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-card rounded-lg border border-dashed">
                <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-semibold">No applications yet</p>
                <p className="text-muted-foreground">Your applied jobs will appear here.</p>
            </div>
        );
    }

    return (
        <div>
            <PageHeader
                title="My Applications"
                description="Keep track of all your job applications in one place."
            />
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Application History</CardTitle>
                    <CardDescription>Here's a list of jobs you've applied for and their current status.</CardDescription>
                </CardHeader>
                <CardContent>
                    {renderContent()}
                </CardContent>
            </Card>
        </div>
    )
}
