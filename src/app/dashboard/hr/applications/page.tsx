'use client';
import { useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Application, ApplicationStatus } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ListFilter } from 'lucide-react';

const mockApplications: Application[] = [
    { id: 'app1', candidateId: 'user1', candidateName: 'Alex Doe', jobId: 'job1', jobTitle: 'Senior Software Engineer', status: 'pending', appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 'app2', candidateId: 'user2', candidateName: 'Jane Smith', jobId: 'job2', jobTitle: 'Product Manager', status: 'reviewed', appliedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 'app3', candidateId: 'user3', candidateName: 'Michael Johnson', jobId: 'job1', jobTitle: 'Senior Software Engineer', status: 'approved', appliedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 'app4', candidateId: 'user4', candidateName: 'Emily White', jobId: 'job3', jobTitle: 'UX Designer', status: 'pending', appliedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 'app5', candidateId: 'user5', candidateName: 'Chris Brown', jobId: 'job4', jobTitle: 'Data Scientist', status: 'rejected', appliedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString() },
];


const statusStyles: Record<ApplicationStatus, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    reviewed: 'bg-blue-100 text-blue-800 border-blue-300',
    approved: 'bg-green-100 text-green-800 border-green-300',
    rejected: 'bg-red-100 text-red-800 border-red-300',
};

export default function HRApplicationsPage() {
    const [statusFilters, setStatusFilters] = useState<ApplicationStatus[]>([]);

    const toggleFilter = (status: ApplicationStatus) => {
        setStatusFilters(prev => 
            prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
        );
    };

    const filteredApplications = statusFilters.length > 0 
        ? mockApplications.filter(app => statusFilters.includes(app.status))
        : mockApplications;

    return (
        <div>
            <PageHeader
                title="Candidate Applications"
                description="Review and manage all incoming job applications."
            />
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="font-headline">All Applications</CardTitle>
                        <CardDescription>Showing {filteredApplications.length} of {mockApplications.length} applications.</CardDescription>
                    </div>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="ml-auto h-8">
                                <ListFilter className="mr-2 h-4 w-4" />
                                Filter
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {(['pending', 'reviewed', 'approved', 'rejected'] as ApplicationStatus[]).map(status => (
                                <DropdownMenuCheckboxItem
                                    key={status}
                                    checked={statusFilters.includes(status)}
                                    onCheckedChange={() => toggleFilter(status)}
                                    className="capitalize"
                                >
                                    {status}
                                </DropdownMenuCheckboxItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Candidate</TableHead>
                                <TableHead>Job Title</TableHead>
                                <TableHead>Applied</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredApplications.map(app => (
                                <TableRow key={app.id}>
                                    <TableCell className="font-medium">{app.candidateName}</TableCell>
                                    <TableCell>{app.jobTitle}</TableCell>
                                    <TableCell>{formatDistanceToNow(new Date(app.appliedAt), { addSuffix: true })}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={`capitalize ${statusStyles[app.status]}`}>{app.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button asChild variant="ghost" size="sm">
                                            <Link href={`/dashboard/hr/applications/${app.id}`}>View</Link>
                                        </Button>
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
