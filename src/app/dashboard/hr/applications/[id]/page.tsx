'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Check, ThumbsDown, ThumbsUp, X, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { CircularProgress } from '@/components/dashboard/circular-progress';
import { Badge } from '@/components/ui/badge';
import { useApplicationStore } from '@/stores/application-store';
import { useEffect, useState, useMemo } from 'react';

// Mock data, in a real app this would be fetched from Firestore
const mockApplicationDetail = {
    id: 'app1',
    candidateName: 'Alex Doe',
    candidateEmail: 'alex.doe@email.com',
    jobTitle: 'Senior Software Engineer',
    appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    atsScore: 92,
    authenticityScore: 85,
    resumeSummary: "Results-driven Full-Stack Developer with 5+ years of experience in designing, developing, and managing complex web applications. Proficient in JavaScript frameworks, cloud technologies, and agile methodologies.",
    skills: ["JavaScript (ES6+)", "TypeScript", "React", "Node.js", "GraphQL", "PostgreSQL", "Docker", "AWS", "CI/CD"],
    strengths: "Strong project leadership, excellent problem-solving skills, and a proven track record of delivering high-quality software.",
    weaknesses: "Could improve on formal documentation practices for non-technical stakeholders."
};

export default function ApplicationDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const { toast } = useToast();
    const { id } = params;
    const { applications, updateApplicationStatus, isLoading } = useApplicationStore();
    
    const application = useMemo(() => applications.find(app => app.id === id), [applications, id]);

    if (isLoading) {
         return (
             <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
                <Loader2 className="h-12 w-12 text-muted-foreground animate-spin mb-4" />
                <p className="text-lg font-semibold">Loading Application...</p>
            </div>
        )
    }

    if (!application) {
        return (
             <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
                <p className="text-lg font-semibold">Application not found</p>
                <p className="text-muted-foreground">It might have been removed or the link is incorrect.</p>
                <Button variant="outline" onClick={() => router.back()} className="mt-4">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
                </Button>
            </div>
        )
    }

    const handleApprove = async () => {
        await updateApplicationStatus(id, 'approved');
        toast({ title: "Application Approved", description: `${application.candidateName}'s application has been approved.` });
        router.push('/dashboard/hr/applications');
    };

    const handleReject = async () => {
        await updateApplicationStatus(id, 'rejected');
        toast({ title: "Application Rejected", variant: 'destructive', description: `${application.candidateName}'s application has been rejected.` });
        router.push('/dashboard/hr/applications');
    };

    return (
        <div>
            <Button variant="ghost" onClick={() => router.back()} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Applications
            </Button>
            <PageHeader
                title={application.candidateName}
                description={`Application for ${application.jobTitle}`}
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Resume Analysis</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center mb-6">
                               <div className="flex flex-col items-center gap-2">
                                   <CircularProgress value={mockApplicationDetail.atsScore} />
                                   <p className="text-center font-semibold text-sm">ATS Score</p>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                   <CircularProgress value={mockApplicationDetail.authenticityScore} />
                                   <p className="text-center font-semibold text-sm">Authenticity Score</p>
                                </div>
                            </div>
                            <Separator className="my-6" />
                            <div className="space-y-4 text-sm">
                                <div>
                                    <h4 className="font-semibold mb-1">Summary</h4>
                                    <p className="text-muted-foreground">{mockApplicationDetail.resumeSummary}</p>
                                </div>
                                 <div>
                                    <h4 className="font-semibold mb-1 flex items-center gap-2"><Check className="text-green-500" /> Strengths</h4>
                                    <p className="text-muted-foreground">{mockApplicationDetail.strengths}</p>
                                </div>
                                 <div>
                                    <h4 className="font-semibold mb-1 flex items-center gap-2"><X className="text-red-500" /> Weaknesses</h4>
                                    <p className="text-muted-foreground">{mockApplicationDetail.weaknesses}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle className="font-headline">Resume Preview</CardTitle></CardHeader>
                        <CardContent>
                            <div className="w-full h-96 bg-muted rounded-md flex items-center justify-center">
                                <p className="text-muted-foreground">Resume PDF preview would be here.</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Candidate Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* <div>
                                <h4 className="font-semibold">Email</h4>
                                <p className="text-muted-foreground">{application.candidateEmail}</p>
                            </div> */}
                             <div>
                                <h4 className="font-semibold">Applied</h4>
                                <p className="text-muted-foreground">{new Date(application.appliedAt).toLocaleDateString()}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold">Skills</h4>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {mockApplicationDetail.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex flex-col gap-2">
                             <Button className="w-full bg-green-600 hover:bg-green-700" onClick={handleApprove} disabled={application.status === 'approved' || application.status === 'rejected'}>
                                <ThumbsUp className="mr-2 h-4 w-4" /> Approve
                            </Button>
                            <Button className="w-full" variant="destructive" onClick={handleReject} disabled={application.status === 'approved' || application.status === 'rejected'}>
                                <ThumbsDown className="mr-2 h-4 w-4" /> Reject
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    )
}
