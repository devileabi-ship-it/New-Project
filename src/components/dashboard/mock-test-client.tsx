'use client';

import { useState, useEffect, useCallback } from 'react';
import { type MockTestOutput, type MockTestQuestion } from '@/ai/flows/mock-test';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface MockTestClientProps {
  testData: MockTestOutput;
  jobType: string;
  onFinish: () => void;
}

const TEST_DURATION_SECONDS = 600; // 10 minutes

export function MockTestClient({ testData, jobType, onFinish }: MockTestClientProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>(Array(testData.questions.length).fill(null));
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION_SECONDS);
  const { toast } = useToast();
  const [showTabSwitchAlert, setShowTabSwitchAlert] = useState(false);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);


  const handleSubmit = useCallback(() => {
    let newScore = 0;
    testData.questions.forEach((q, index) => {
      if (userAnswers[index] === q.correctAnswerIndex) {
        newScore++;
      }
    });
    setScore(newScore);
    setIsFinished(true);
  }, [testData.questions, userAnswers]);

   useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && !isFinished) {
          const newCount = tabSwitchCount + 1;
          setTabSwitchCount(newCount);
          if (newCount >= 3) {
            toast({ variant: "destructive", title: "Test Auto-Submitted", description: "You switched tabs too many times." });
            handleSubmit();
          } else {
             setShowTabSwitchAlert(true);
          }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [tabSwitchCount, isFinished, toast, handleSubmit]);


  useEffect(() => {
    if (isFinished) return;

    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isFinished, handleSubmit]);

  const handleAnswerChange = (value: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = parseInt(value, 10);
    setUserAnswers(newAnswers);
  };
  
  if (isFinished) {
    return (
      <Card className="max-w-3xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl">Test Results</CardTitle>
          <CardDescription>Your score for the {jobType} mock interview.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
            <p className="text-6xl font-bold font-headline">{Math.round((score / testData.questions.length) * 100)}%</p>
            <p className="text-lg text-muted-foreground">You answered {score} out of {testData.questions.length} questions correctly.</p>
            <div className="w-full mt-4 space-y-4 max-h-96 overflow-y-auto p-2">
                {testData.questions.map((q, index) => (
                    <div key={index} className="p-4 rounded-md border">
                        <p className="font-semibold">{index + 1}. {q.question}</p>
                        <div className="mt-2 space-y-1 text-sm">
                            {q.options.map((opt, optIndex) => (
                                <div key={optIndex} className={`flex items-center gap-2 p-2 rounded ${
                                    optIndex === q.correctAnswerIndex ? 'bg-green-100 dark:bg-green-900' :
                                    userAnswers[index] === optIndex ? 'bg-red-100 dark:bg-red-900' : ''
                                }`}>
                                     {optIndex === q.correctAnswerIndex ? <CheckCircle className="h-4 w-4 text-green-600"/> :
                                      userAnswers[index] === optIndex ? <XCircle className="h-4 w-4 text-red-600"/> : <div className="h-4 w-4"/>}
                                    <p>{opt}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <Button onClick={onFinish} className="mt-6">Back to Dashboard</Button>
        </CardContent>
      </Card>
    );
  }

  const currentQuestion = testData.questions[currentQuestionIndex];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div>
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <div className="flex justify-between items-center">
                    <div>
                        <CardTitle className="font-headline">Mock Interview: {jobType}</CardTitle>
                        <CardDescription>Question {currentQuestionIndex + 1} of {testData.questions.length}</CardDescription>
                    </div>
                    <div className="text-lg font-semibold font-mono bg-muted px-3 py-1 rounded-md">
                        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                    </div>
                </div>
                 <Progress value={((currentQuestionIndex + 1) / testData.questions.length) * 100} className="mt-4" />
            </CardHeader>
            <CardContent>
                <p className="font-semibold text-lg mb-6">{currentQuestion.question}</p>
                <RadioGroup onValueChange={handleAnswerChange} value={userAnswers[currentQuestionIndex]?.toString()}>
                    {currentQuestion.options.map((option, index) => (
                        <div key={index} className="flex items-center space-x-2 p-3 border rounded-md has-[:checked]:bg-secondary">
                            <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                            <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">{option}</Label>
                        </div>
                    ))}
                </RadioGroup>
                
                <div className="flex justify-between mt-8">
                    <Button variant="outline" onClick={() => setCurrentQuestionIndex(p => p - 1)} disabled={currentQuestionIndex === 0}>
                        <ArrowLeft className="mr-2 h-4 w-4"/> Previous
                    </Button>
                    {currentQuestionIndex === testData.questions.length - 1 ? (
                        <Button onClick={handleSubmit}>Finish Test</Button>
                    ) : (
                        <Button onClick={() => setCurrentQuestionIndex(p => p + 1)}>
                            Next <ArrowRight className="ml-2 h-4 w-4"/>
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
        
        <AlertDialog open={showTabSwitchAlert} onOpenChange={setShowTabSwitchAlert}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2"><AlertCircle className="text-destructive"/> Test Warning</AlertDialogTitle>
                    <AlertDialogDescription>
                        You have switched tabs {tabSwitchCount} time(s). Switching tabs 3 times will result in your test being automatically submitted.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction>I Understand</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>

    </div>
  );
}
