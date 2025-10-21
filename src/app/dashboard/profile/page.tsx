'use client';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, FileText, Briefcase } from 'lucide-react';
import { useResumeStore } from '@/stores/resume-store';
import { useApplicationStore } from '@/stores/application-store';
import { CircularProgress } from '@/components/dashboard/circular-progress';
import { useUser } from '@/firebase';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import type { ApplicationStatus } from '@/types';

const statusStyles: Record<ApplicationStatus, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    reviewed: 'bg-blue-100 text-blue-800 border-blue-300',
    approved: 'bg-green-100 text-green-800 border-green-300',
    rejected: 'bg-red-100 text-red-800 border-red-300',
};


export default function ProfilePage() {
  const { analysisResult } = useResumeStore();
  const { applications } = useApplicationStore();
  const { user } = useUser();
  const recentApplications = applications.slice(-3).reverse();

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user?.displayName?.split(' ')[0] || 'Candidate'}!`}
        description="This is your personal profile page, summarizing your career journey."
      />
      
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Resume Section */}
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <div className="bg-secondary p-3 rounded-full">
                        <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="font-headline">My Resume</CardTitle>
                        <CardDescription>A summary of your latest resume analysis.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {analysisResult ? (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div>
                                <CircularProgress value={analysisResult.atsScore} size={100} />
                                <p className="mt-2 font-semibold text-sm">ATS Score</p>
                            </div>
                             <div>
                                <CircularProgress value={analysisResult.authenticityScore} size={100} />
                                <p className="mt-2 font-semibold text-sm">Authenticity Score</p>
                            </div>
                        </div>
                        <p className="text-muted-foreground text-sm pt-4">{analysisResult.summary}</p>
                        <Button asChild className="w-full">
                            <Link href="/dashboard/resume">View Full Analysis <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </div>
                ) : (
                     <div className="flex flex-col items-center justify-center text-center py-10">
                        <p className="font-semibold mb-2">No resume analyzed yet.</p>
                        <p className="text-muted-foreground mb-4">Upload your resume to get started.</p>
                        <Button asChild>
                            <Link href="/dashboard/resume">Analyze Resume</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>

        {/* Application Section */}
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <div className="bg-secondary p-3 rounded-full">
                        <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="font-headline">My Applications</CardTitle>
                        <CardDescription>Your most recent job applications.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {applications.length > 0 ? (
                    <div className="space-y-4">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Job</TableHead>
                                    <TableHead className="text-right">Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentApplications.map(app => (
                                    <TableRow key={app.id}>
                                        <TableCell>
                                            <div className="font-medium">{app.jobTitle}</div>
                                            <div className="text-sm text-muted-foreground">{app.company}</div>
                                        </TableCell>
                                        <TableCell className="text-right">
                                             <Badge variant="outline" className={`capitalize ${statusStyles[app.status]}`}>{app.status}</Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                         <Button asChild className="w-full">
                            <Link href="/dashboard/applications">View All Applications <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center py-10">
                        <p className="font-semibold mb-2">You haven't applied to any jobs yet.</p>
                        <p className="text-muted-foreground mb-4">Recommended jobs will appear once you analyze your resume.</p>
                        <Button asChild>
                            <Link href="/dashboard/jobs">Find Jobs</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
