'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Loader2, UploadCloud, CheckCircle, XCircle, ArrowRight, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { parseResume, type ParseResumeOutput } from '@/ai/flows/parse-resume';
import { CircularProgress } from '@/components/dashboard/circular-progress';
import { useResumeStore } from '@/stores/resume-store';
import Link from 'next/link';
import { parsePdf } from '@/app/actions/parse-pdf';
import { Badge } from '@/components/ui/badge';
import { useUser } from '@/firebase';

const formSchema = z.object({
  resume: z.custom<File>((v) => v instanceof File, {
    message: 'Please upload a file.',
  }).refine((file) => file.size < 5 * 1024 * 1024, 'File size must be less than 5MB.')
   .refine(
      (file) => ["application/pdf", "text/plain"].includes(file.type),
      ".pdf and .txt files are supported."
    ),
});


type FormValues = z.infer<typeof formSchema>;

export default function ResumeAnalysisPage() {
  const [isParsing, setIsParsing] = useState(false);
  const { analysisResult, setAnalysisResult, isLoading: isStoreLoading } = useResumeStore();
  const { user } = useUser();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormValues) => {
    if (!user) {
        toast({ variant: 'destructive', title: 'You must be logged in.'});
        return;
    }

    setIsParsing(true);

    try {
      const formData = new FormData();
      formData.append('file', data.resume);
      
      const { text, error: parseError } = await parsePdf(formData);

      if (parseError || !text) {
        throw new Error(parseError || 'Failed to extract text from the file.');
      }
      
      const result = await parseResume({ resumeText: text });
      await setAnalysisResult(user.uid, result);
      toast({ title: 'Analysis Complete', description: 'Your resume has been successfully analyzed.' });

    } catch (error: any) {
        console.error(error);
        toast({ 
            variant: 'destructive', 
            title: 'Analysis Failed', 
            description: error.message || 'An error occurred while analyzing your resume.' 
        });
    } finally {
        setIsParsing(false);
    }
  };

  const isLoading = isParsing || isStoreLoading;

  return (
    <div>
      <PageHeader
        title="Resume Analysis"
        description="Upload your resume to get an AI-powered analysis of its strengths and weaknesses."
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
            <Card>
            <CardHeader>
                <CardTitle className="font-headline">Upload Your Resume</CardTitle>
                <CardDescription>Supports PDF and TXT formats, up to 5MB.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                    control={form.control}
                    name="resume"
                    render={({ field }) => (
                        <FormItem>
                        <FormControl>
                            <Input 
                                type="file" 
                                accept=".pdf,.txt"
                                onChange={(e) => field.onChange(e.target.files ? e.target.files[0] : null)}
                                className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit" className="w-full" disabled={isParsing}>
                    {isParsing ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
                    ) : (
                        <><UploadCloud className="mr-2 h-4 w-4" /> Analyze Resume</>
                    )}
                    </Button>
                </form>
                </Form>
            </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2">
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-card rounded-lg border">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-semibold">Loading analysis...</p>
                <p className="text-muted-foreground">This may take a moment.</p>
            </div>
          )}

          {analysisResult && !isLoading && (
             <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Analysis Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div className="flex flex-col items-center gap-2">
                               <CircularProgress value={analysisResult.atsScore} />
                               <p className="text-center font-semibold text-sm">ATS Score</p>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                               <CircularProgress value={analysisResult.authenticityScore} />
                               <p className="text-center font-semibold text-sm">Authenticity Score</p>
                            </div>
                        </div>
                         <p className="mt-6 text-muted-foreground">{analysisResult.summary}</p>
                    </CardContent>
                    <CardFooter className="flex-col sm:flex-row gap-2">
                        {analysisResult.atsScore < 80 && (
                            <Button asChild className="w-full">
                                <Link href="/dashboard/editor">Enhance Resume <ArrowRight className="ml-2 h-4 w-4"/></Link>
                            </Button>
                        )}
                         {analysisResult.atsScore >= 80 && (
                            <Button asChild className="w-full">
                                <Link href="/dashboard/jobs">Get Job Recommendations <ArrowRight className="ml-2 h-4 w-4"/></Link>
                            </Button>
                        )}
                    </CardFooter>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Extracted Skills</CardTitle>
                    </CardHeader>
                     <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {analysisResult.skills.map((skill, index) => (
                                <Badge key={index} variant="secondary">{skill}</Badge>
                            ))}
                        </div>
                     </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Breakdown</CardTitle>
                    </CardHeader>
                     <CardContent className="space-y-4">
                        <div>
                            <h3 className="font-semibold flex items-center mb-2"><CheckCircle className="h-5 w-5 mr-2 text-green-500" /> Strengths</h3>
                            <p className="text-muted-foreground pl-7">{analysisResult.strengths}</p>
                        </div>
                         <div>
                            <h3 className="font-semibold flex items-center mb-2"><XCircle className="h-5 w-5 mr-2 text-red-500" /> Weaknesses</h3>
                            <p className="text-muted-foreground pl-7">{analysisResult.weaknesses}</p>
                        </div>
                     </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Improvement Tips</CardTitle>
                    </CardHeader>
                     <CardContent>
                        <p className="text-muted-foreground">{analysisResult.tips}</p>
                     </CardContent>
                </Card>
            </div>
          )}

          {!isLoading && !analysisResult && (
             <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-card rounded-lg border border-dashed">
                <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-semibold">Your analysis will appear here</p>
                <p className="text-muted-foreground">Upload your resume to get started.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
