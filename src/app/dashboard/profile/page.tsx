'use client';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, FileText, Loader2 } from 'lucide-react';
import { useResumeStore } from '@/stores/resume-store';
import { CircularProgress } from '@/components/dashboard/circular-progress';
import { useUser } from '@/firebase';

export default function ProfilePage() {
  const { analysisResult, isLoading } = useResumeStore();
  const { user } = useUser();

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user?.displayName?.split(' ')[0] || 'Candidate'}!`}
        description="This is your personal profile page, summarizing your career journey."
      />
      
      <div className="grid gap-8 lg:grid-cols-1">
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
                {isLoading && (
                     <div className="flex flex-col items-center justify-center text-center py-10">
                        <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                        <p className="font-semibold">Loading resume analysis...</p>
                    </div>
                )}
                {analysisResult && !isLoading && (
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
                )}
                {!analysisResult && !isLoading && (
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
      </div>
    </div>
  );
}
