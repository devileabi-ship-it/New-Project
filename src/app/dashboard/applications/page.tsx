'use client';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Application, ApplicationStatus } from '@/types';
import { formatDistanceToNow } from 'date-fns';

const mockApplications: Application[] = [
    { id: 'app1', candidateId: 'user1', candidateName: 'Test Candidate', jobId: 'job1', jobTitle: 'Senior Software Engineer', company: 'Tech Solutions Inc.', status: 'pending', appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 'app2', candidateId: 'user1', candidateName: 'Test Candidate', jobId: 'job2', jobTitle: 'Product Manager', company: 'Innovatech', status: 'reviewed', appliedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 'app3', candidateId: 'user1', candidateName: 'Test Candidate', jobId: 'job3', jobTitle: 'UX Designer', company: 'Creative Minds', status: 'approved', appliedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 'app4', candidateId: 'user1', candidateName: 'Test Candidate', jobId: 'job4', jobTitle: 'Data Scientist', company: 'DataDriven Co.', status: 'rejected', appliedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString() },
];


const statusStyles: Record<ApplicationStatus, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    reviewed: 'bg-blue-100 text-blue-800 border-blue-300',
    approved: 'bg-green-100 text-green-800 border-green-300',
    rejected: 'bg-red-100 text-red-800 border-red-300',
};

export default function ApplicationsPage() {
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
                            {mockApplications.map(app => (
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
                </CardContent>
            </Card>
        </div>
    )
}
