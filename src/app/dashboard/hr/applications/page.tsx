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
import { ListFilter, Loader2 } from 'lucide-react';
import { useApplicationStore } from '@/stores/application-store';

const statusStyles: Record<ApplicationStatus, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/50 dark:text-yellow-200 dark:border-yellow-700/50',
    reviewed: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/50 dark:text-blue-200 dark:border-blue-700/50',
    approved: 'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/50 dark:text-green-200 dark:border-green-700/50',
    rejected: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-900/50 dark:text-red-200 dark:border-red-700/50',
};

export default function HRApplicationsPage() {
    const { applications, isLoading } = useApplicationStore();
    const [statusFilters, setStatusFilters] = useState<ApplicationStatus[]>([]);

    const toggleFilter = (status: ApplicationStatus) => {
        setStatusFilters(prev => 
            prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
        );
    };

    const filteredApplications = statusFilters.length > 0 
        ? applications.filter(app => statusFilters.includes(app.status))
        : applications;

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
                        <CardDescription>Showing {filteredApplications.length} of {applications.length} applications.</CardDescription>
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
                    {isLoading ? (
                         <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
                            <Loader2 className="h-12 w-12 text-muted-foreground animate-spin mb-4" />
                            <p className="text-lg font-semibold">Loading applications...</p>
                        </div>
                    ) : (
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
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
