'use client';
import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Loader2, Play } from 'lucide-react';
import { generateMockTest, type MockTestOutput } from '@/ai/flows/mock-test';
import { useResumeStore } from '@/stores/resume-store';
import { useToast } from '@/hooks/use-toast';
import { MockTestClient } from '@/components/dashboard/mock-test-client';

export default function MockTestPage() {
  const [jobType, setJobType] = useState('');
  const [roundType, setRoundType] = useState('');
  const [numQuestions, setNumQuestions] = useState('10');
  const [isLoading, setIsLoading] = useState(false);
  const [testData, setTestData] = useState<MockTestOutput | null>(null);
  const { analysisResult } = useResumeStore();
  const { toast } = useToast();

  const handleStartTest = async () => {
    if (!jobType) {
      toast({ variant: 'destructive', title: 'Please select a job type.' });
      return;
    }
     if (!roundType) {
      toast({ variant: 'destructive', title: 'Please select an interview round.' });
      return;
    }
    if (!analysisResult) {
      toast({ variant: 'destructive', title: 'Please analyze your resume first.' });
      return;
    }

    setIsLoading(true);
    try {
      const result = await generateMockTest({
        resumeText: analysisResult.summary + '\n' + analysisResult.skills.join(', '),
        jobType: jobType,
        roundType: roundType,
        numQuestions: parseInt(numQuestions, 10),
      });
      setTestData(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Failed to generate test',
        description: 'An error occurred while creating your mock interview.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  if (testData) {
    return <MockTestClient testData={testData} jobType={jobType} onFinish={() => setTestData(null)} />;
  }

  return (
    <div>
      <PageHeader
        title="AI Mock Interview"
        description="Prepare for your next interview with a personalized test based on your resume."
      />
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline">Start a New Mock Interview</CardTitle>
          <CardDescription>
            Select your preferences to generate relevant interview questions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div className="space-y-2">
              <Label htmlFor="round-type">Interview Round</Label>
              <Select onValueChange={setRoundType} value={roundType}>
                <SelectTrigger id="round-type">
                  <SelectValue placeholder="Select a round..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="HR">HR Round</SelectItem>
                  <SelectItem value="Technical">Technical Round</SelectItem>
                  <SelectItem value="Aptitude">Aptitude Test</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="job-type">Job Type</Label>
              <Select onValueChange={setJobType} value={jobType}>
                <SelectTrigger id="job-type">
                  <SelectValue placeholder="Select a job type..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Software Engineer">Software Engineer</SelectItem>
                  <SelectItem value="Product Manager">Product Manager</SelectItem>
                  <SelectItem value="UX/UI Designer">UX/UI Designer</SelectItem>
                  <SelectItem value="Data Scientist">Data Scientist</SelectItem>
                  <SelectItem value="Marketing Manager">Marketing Manager</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="num-questions">Number of Questions</Label>
            <Select onValueChange={setNumQuestions} value={numQuestions}>
              <SelectTrigger id="num-questions">
                <SelectValue placeholder="Select number of questions..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 Questions</SelectItem>
                <SelectItem value="10">10 Questions</SelectItem>
                <SelectItem value="15">15 Questions</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleStartTest} disabled={isLoading} className="w-full">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Play className="mr-2 h-4 w-4" />
            )}
            Start Test
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
