'use client';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Application, ApplicationStatus } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { useApplicationStore } from '@/stores/application-store';
import { FileText } from 'lucide-react';
import { useUser } from '@/firebase';
import { useMemo } from 'react';

const statusStyles: Record<ApplicationStatus, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    reviewed: 'bg-blue-100 text-blue-800 border-blue-300',
    approved: 'bg-green-100 text-green-800 border-green-300',
    rejected: 'bg-red-100 text-red-800 border-red-300',
};

export default function ApplicationsPage() {
    const { applications } = useApplicationStore();
    const { user } = useUser();

    const userApplications = useMemo(() => {
        if (!user) return [];
        return applications.filter(app => app.candidateId === user.uid);
    }, [applications, user]);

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
                    {userApplications.length > 0 ? (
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
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-card rounded-lg border border-dashed">
                            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                            <p className="text-lg font-semibold">No applications yet</p>
                            <p className="text-muted-foreground">Your applied jobs will appear here.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
