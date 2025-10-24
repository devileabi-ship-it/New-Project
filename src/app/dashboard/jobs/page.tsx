'use client';

import { useState, useEffect, useMemo } from 'react';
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
import type { Job } from '@/types';

const APPLICATION_LIMIT = 3;

export default function RecommendedJobsPage() {
  const [isFetchingJobs, setIsFetchingJobs] = useState(true);
  const [jobs, setJobs] = useState<(Job & { recommendationId: string })[]>([]);
  const { toast } = useToast();
  const { profile } = useProfileStore();
  const { analysisResult, isLoading: isResumeLoading } = useResumeStore();
  const { applications, addApplication, isLoading: isAppsLoading } = useApplicationStore();

  const atsScore = analysisResult?.atsScore ?? 0;
  const canViewJobs = atsScore >= 80;

  const { applicationsThisMonth, appliedJobIds } = useMemo(() => {
    if (!profile) return { applicationsThisMonth: 0, appliedJobIds: new Set() };
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const userApplications = applications.filter(app => app.candidateId === profile.uid);

    const applicationsThisMonth = userApplications.filter(app => {
      const appliedDate = new Date(app.appliedAt);
      return appliedDate.getMonth() === currentMonth && appliedDate.getFullYear() === currentYear;
    }).length;

    const appliedJobIds = new Set(userApplications.map(app => app.jobId));

    return { applicationsThisMonth, appliedJobIds };
  }, [applications, profile]);

  const hasReachedLimit = applicationsThisMonth >= APPLICATION_LIMIT;

  useEffect(() => {
    if (!canViewJobs || isResumeLoading) {
      setIsFetchingJobs(false);
      return;
    }

    const fetchJobs = async () => {
      setIsFetchingJobs(true);
      try {
        if (analysisResult && profile) {
          const mockResumeData = {
            skills: analysisResult.skills.join(', '),
            experience: analysisResult.summary,
            title: 'Software Engineer', // This would come from parsed data in a real app
            isDisabled: profile.isDisabled || false,
          };
          const result = await recommendJobs(mockResumeData);
          const jobsWithIds = result.map(job => ({ ...job, recommendationId: nanoid() }));
          setJobs(jobsWithIds);
        }
      } catch (error) {
        console.error(error);
        toast({ variant: 'destructive', title: 'Failed to fetch jobs', description: 'An error occurred while fetching job recommendations.' });
      } finally {
        setIsFetchingJobs(false);
      }
    };
    fetchJobs();
  }, [toast, profile, canViewJobs, analysisResult, isResumeLoading]);

  const handleApply = (job: Job) => {
    if (!profile) return;
    if (hasReachedLimit) {
      toast({
        variant: 'destructive',
        title: 'Application Limit Reached',
        description: `You can only apply for ${APPLICATION_LIMIT} jobs per month.`,
      });
      return;
    }
    
    addApplication({
      candidateId: profile.uid,
      candidateName: profile.name || 'Test Candidate',
      jobId: job.id,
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
  
  const isLoading = isFetchingJobs || isResumeLoading || isAppsLoading;

  return (
    <div>
      <PageHeader
        title="AI-Powered Job Recommendations"
        description={canViewJobs ? `Here are jobs tailored to your profile. You have applied to ${applicationsThisMonth}/${APPLICATION_LIMIT} jobs this month.` : "Improve your resume's ATS score to unlock job recommendations."}
      />

      {!canViewJobs && !isResumeLoading && (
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

      {isLoading && (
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
          {jobs.map((job) => {
            const logo = getLogo(job.company);
            const isApplied = appliedJobIds.has(job.id);
            const canApply = !isApplied && !hasReachedLimit;

            return (
              <Card key={job.recommendationId} className="hover:shadow-lg transition-shadow duration-300">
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
                   <Button className="w-full" onClick={() => handleApply(job)} disabled={!canApply}>
                        {isApplied ? 'Applied' : 'Apply Now'}
                   </Button>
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
