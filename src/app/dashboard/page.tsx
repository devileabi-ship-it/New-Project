'use client';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, FileText, Briefcase, BarChart, PencilRuler, Loader2 } from 'lucide-react';
import { useResumeStore } from '@/stores/resume-store';
import { CircularProgress } from '@/components/dashboard/circular-progress';
import { useUser } from '@/firebase';

export default function CandidateDashboardPage() {
  const { analysisResult, isLoading } = useResumeStore();
  const { user } = useUser();

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user?.displayName?.split(' ')[0] || 'Candidate'}!`}
        description="Here's a quick overview of your job search journey."
      />
      
      {isLoading && (
        <Card className="mb-8">
            <CardHeader>
                <CardTitle className="font-headline">Latest Resume Analysis</CardTitle>
                <CardDescription>A quick look at your resume's performance.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center items-center h-48">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </CardContent>
        </Card>
      )}

      {analysisResult && !isLoading && (
        <div className="mb-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Latest Resume Analysis</CardTitle>
                    <CardDescription>A quick look at your resume's performance.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                        <div className="flex flex-col items-center gap-2">
                            <CircularProgress value={analysisResult.atsScore} />
                            <p className="text-center font-semibold text-sm">ATS Score</p>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <CircularProgress value={analysisResult.authenticityScore} />
                             <p className="text-center font-semibold text-sm">Authenticity Score</p>
                        </div>
                        <div className="text-center md:text-left">
                           <p className="text-muted-foreground">{analysisResult.summary}</p>
                           <Button asChild variant="link" className="px-0">
                                <Link href="/dashboard/resume">View Full Analysis <ArrowRight className="ml-2 h-4 w-4" /></Link>
                           </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
                <div className="bg-secondary p-3 rounded-full">
                    <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <CardTitle className="font-headline">Resume Analysis</CardTitle>
                    <CardDescription>Upload & analyze your resume</CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-muted-foreground mb-4">
              Get an instant ATS and authenticity score to see where you stand. Our AI will provide tips to improve.
            </p>
          </CardContent>
          <div className="p-6 pt-0">
            <Button asChild className="w-full">
              <Link href="/dashboard/resume">Analyze Resume <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
             <div className="flex items-center gap-4">
                <div className="bg-secondary p-3 rounded-full">
                    <PencilRuler className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <CardTitle className="font-headline">Resume Editor</CardTitle>
                    <CardDescription>Craft the perfect resume</CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-muted-foreground mb-4">
              Choose from professional templates and use AI to enhance your content, ensuring you stand out.
            </p>
          </CardContent>
           <div className="p-6 pt-0">
            <Button asChild className="w-full">
              <Link href="/dashboard/editor">Open Editor <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
             <div className="flex items-center gap-4">
                <div className="bg-secondary p-3 rounded-full">
                    <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <CardTitle className="font-headline">Recommended Jobs</CardTitle>
                    <CardDescription>Find your perfect match</CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-muted-foreground mb-4">
              Once your resume is optimized, discover job opportunities tailored to your unique skills and experience.
            </p>
          </CardContent>
           <div className="p-6 pt-0">
            <Button asChild className="w-full" disabled={isLoading || !analysisResult || analysisResult.atsScore < 80}>
              <Link href="/dashboard/jobs">View Jobs <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
