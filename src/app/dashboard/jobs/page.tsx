'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { recommendJobs, type RecommendJobsOutput } from '@/ai/flows/recommend-jobs';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Briefcase, ShieldAlert, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { Skeleton } from '@/components/ui/skeleton';
import { useResumeStore } from '@/stores/resume-store';
import Link from 'next/link';
import { useProfileStore } from '@/stores/profile-store';
import { useApplicationStore } from '@/stores/application-store';
import { nanoid } from 'nanoid';

export default function RecommendedJobsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [jobs, setJobs] = useState<RecommendJobsOutput>([]);
  const { toast } = useToast();
  const { profile } = useProfileStore();
  const { analysisResult } = useResumeStore();
  const { addApplication } = useApplicationStore();

  const atsScore = analysisResult?.atsScore ?? 0;
  const canViewJobs = atsScore >= 80;

  useEffect(() => {
    if (!canViewJobs) {
      setIsLoading(false);
      return;
    }

    const fetchJobs = async () => {
      setIsLoading(true);
      try {
        // In a real app, you'd fetch resume data from Firestore
        const mockResumeData = {
          skills: analysisResult?.skills.join(', ') || 'React, TypeScript, Next.js, Node.js',
          experience: analysisResult?.summary || '5 years as a Senior Software Engineer',
          title: 'Senior Software Engineer', // This would come from parsed data
          isDisabled: profile?.isDisabled || false,
        };
        const result = await recommendJobs(mockResumeData);
        setJobs(result);
      } catch (error) {
        console.error(error);
        toast({ variant: 'destructive', title: 'Failed to fetch jobs', description: 'An error occurred while fetching job recommendations.' });
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, [toast, profile, canViewJobs, analysisResult]);

  const handleApply = (job: RecommendJobsOutput[0]) => {
    if (!profile) return;
    addApplication({
      id: nanoid(),
      candidateId: profile.uid,
      candidateName: profile.name || 'Test Candidate',
      jobId: nanoid(), // In a real app, this would be the job's actual ID
      jobTitle: job.title,
      company: job.company,
      status: 'pending',
      appliedAt: new Date().toISOString(),
    });
    toast({ title: 'Application Sent!', description: `You have applied for the ${job.title} position.` });
  };

  const getLogo = (company: string) => {
    const companyKey = `logo-${company.toLowerCase().split(' ')[0]}`;
    return placeholderImages.placeholderImages.find(p => p.id === companyKey) || placeholderImages.placeholderImages.find(p => p.id === "logo-google");
  };

  return (
    <div>
      <PageHeader
        title="AI-Powered Job Recommendations"
        description={canViewJobs ? "Here are jobs tailored to your profile. Apply with one click." : "Improve your resume's ATS score to unlock job recommendations."}
      />

      {!canViewJobs && (
        <Card className="flex flex-col items-center justify-center text-center p-8 border-dashed">
            <ShieldAlert className="h-12 w-12 text-accent mb-4" />
            <h2 className="text-2xl font-bold font-headline mb-2">Unlock Job Recommendations</h2>
            <p className="text-muted-foreground mb-6 max-w-md">
                Your current ATS score is <strong className="text-foreground">{atsScore}%</strong>. You need a score of 80% or higher to get access to personalized job recommendations.
            </p>
            <Button asChild>
                <Link href="/dashboard/resume">Improve Your Resume <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </Card>
      )}

      {canViewJobs && isLoading && (
        <div className="grid gap-6 md:grid-cols-2">
            {[...Array(4)].map((_, i) => (
                <Card key={i}>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            <Skeleton className="h-12 w-12 rounded-full" />
                            <div className="space-y-2">
                                <Skeleton className="h-6 w-48" />
                                <Skeleton className="h-4 w-32" />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-4 w-full mb-4" />
                        <div className="flex flex-wrap gap-2">
                            <Skeleton className="h-6 w-20 rounded-full" />
                            <Skeleton className="h-6 w-20 rounded-full" />
                            <Skeleton className="h-6 w-20 rounded-full" />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
      )}

      {canViewJobs && !isLoading && jobs.length > 0 && (
         <div className="grid gap-6 md:grid-cols-2">
          {jobs.map((job, index) => {
            const logo = getLogo(job.company);
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    {logo && (
                        <Image src={logo.imageUrl} alt={`${job.company} logo`} data-ai-hint={logo.imageHint} width={48} height={48} className="rounded-full border" />
                    )}
                    <div className="flex-1">
                        <CardTitle className="font-headline text-xl">{job.title}</CardTitle>
                        <p className="text-muted-foreground">{job.company} - {job.location}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{job.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.skills.split(',').slice(0, 3).map(skill => (
                      <Badge key={skill.trim()} variant="secondary">{skill.trim()}</Badge>
                    ))}
                    {job.isDisabledFriendly && <Badge variant="default" className="bg-green-600 hover:bg-green-700 text-white">Disability-Friendly</Badge>}
                  </div>
                   <Button className="w-full" onClick={() => handleApply(job)}>Apply Now</Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
      
      {canViewJobs && !isLoading && jobs.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-card rounded-lg border border-dashed">
            <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-semibold">No job recommendations found</p>
            <p className="text-muted-foreground text-center">We couldn't find any job recommendations for you at the moment.<br/>Try updating your resume for better matches.</p>
        </div>
      )}
    </div>
  );
}
