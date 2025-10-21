'use client';
import { useState } from 'react';
import type { ResumeTemplate, ResumeData } from '@/types';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Separator } from '../ui/separator';
import { Mail, Phone, Linkedin, MapPin, Sparkles, Loader2, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { enhanceResumeSection } from '@/ai/flows/ai-rewrite-resume-sections';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '../ui/textarea';

interface ResumeEditorProps {
  template: ResumeTemplate;
}

export function ResumeEditor({ template }: ResumeEditorProps) {
  const [resumeData, setResumeData] = useState<ResumeData>(template.data);
  const { toast } = useToast();
  const [enhancingSection, setEnhancingSection] = useState<string | null>(null);
  const [enhancedContent, setEnhancedContent] = useState('');
  const [originalContent, setOriginalContent] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleEnhanceClick = async (section: keyof ResumeData, content: string, index?: number) => {
    setEnhancingSection(index !== undefined ? `${section}-${index}` : section);
    setOriginalContent(content);
    try {
      const result = await enhanceResumeSection({
        resumeSection: content,
        feedback: "Make it more professional and impactful. Highlight key achievements.",
      });
      setEnhancedContent(result.enhancedResumeSection);
      setIsDialogOpen(true);
    } catch (error) {
      console.error("Failed to enhance section:", error);
      toast({
        variant: 'destructive',
        title: 'Enhancement Failed',
        description: 'Could not enhance the resume section at this time.',
      });
    } finally {
      setEnhancingSection(null);
    }
  };

  const handleAcceptEnhancement = () => {
    // This is a simplified update logic. A real implementation would be more robust.
    if (enhancingSection?.startsWith('summary')) {
      setResumeData(prev => ({ ...prev, summary: enhancedContent }));
    } else if (enhancingSection?.startsWith('experience')) {
      const index = parseInt(enhancingSection.split('-')[1], 10);
      setResumeData(prev => {
        const newExperience = [...prev.experience];
        newExperience[index].description = enhancedContent;
        return { ...prev, experience: newExperience };
      });
    }
    setIsDialogOpen(false);
    toast({ title: 'Section Updated!', description: 'The section has been updated with the AI-enhanced version.' });
  };
  

  const IsEnhancing = ({ section, index }: { section: string; index?: number }) => {
    const id = index !== undefined ? `${section}-${index}` : section;
    return enhancingSection === id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />;
  };

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold font-headline">{template.name} Template</h2>
        <div className="flex gap-2">
            <Button variant="outline">Save</Button>
            <Button onClick={() => toast({title: "Coming Soon!", description: "PDF downloads will be available shortly."})}><Download className="mr-2 h-4 w-4" /> Download as PDF</Button>
        </div>
      </div>
      <Card className="shadow-2xl">
        <CardContent className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {/* Left Column (Blue) */}
            <div className="bg-primary text-primary-foreground p-8 space-y-8 rounded-l-lg">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold font-headline">{resumeData.personal.name}</h1>
                <p className="text-lg text-primary-foreground/80">{resumeData.personal.title}</p>
              </div>
              
              <div className="space-y-4">
                 <h3 className="text-xl font-semibold font-headline border-b border-primary-foreground/30 pb-2">Contact</h3>
                 <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2"><Mail size={16} /> {resumeData.personal.email}</p>
                    <p className="flex items-center gap-2"><Phone size={16} /> {resumeData.personal.phone}</p>
                    <p className="flex items-center gap-2"><MapPin size={16} /> {resumeData.personal.location}</p>
                    <p className="flex items-center gap-2"><Linkedin size={16} /> {resumeData.personal.linkedin}</p>
                 </div>
              </div>

               <div className="space-y-4">
                 <h3 className="text-xl font-semibold font-headline border-b border-primary-foreground/30 pb-2">Skills</h3>
                 <ul className="list-disc list-inside space-y-1 text-sm">
                    {resumeData.skills.map(skill => <li key={skill}>{skill}</li>)}
                 </ul>
              </div>

               <div className="space-y-4">
                 <h3 className="text-xl font-semibold font-headline border-b border-primary-foreground/30 pb-2">Education</h3>
                 {resumeData.education.map((edu, index) => (
                    <div key={index} className="text-sm">
                        <p className="font-bold">{edu.degree}</p>
                        <p className="text-primary-foreground/80">{edu.school}</p>
                        <p className="text-primary-foreground/70 text-xs">{edu.dates}</p>
                    </div>
                 ))}
              </div>
            </div>

            {/* Right Column (White) */}
            <div className="md:col-span-2 p-8 space-y-8">
              <div className="space-y-4 editable-section">
                <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-semibold font-headline text-primary">Professional Summary</h3>
                    <Button variant="ghost" size="sm" onClick={() => handleEnhanceClick('summary', resumeData.summary)} disabled={!!enhancingSection}>
                        <IsEnhancing section="summary" /> <span className="ml-2">Enhance</span>
                    </Button>
                </div>
                <Textarea 
                  value={resumeData.summary} 
                  onChange={(e) => setResumeData({...resumeData, summary: e.target.value})}
                  className="bg-muted border-0 focus-visible:ring-1 focus-visible:ring-ring"
                  rows={5}
                />
              </div>
              <Separator />
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold font-headline text-primary">Work Experience</h3>
                {resumeData.experience.map((exp, index) => (
                  <div key={index} className="space-y-2 editable-section">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-bold text-lg">{exp.title}</p>
                            <p className="text-muted-foreground">{exp.company} | {exp.location}</p>
                            <p className="text-muted-foreground text-sm">{exp.dates}</p>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => handleEnhanceClick('experience', exp.description, index)} disabled={!!enhancingSection}>
                             <IsEnhancing section="experience" index={index} /> <span className="ml-2">Enhance</span>
                        </Button>
                    </div>
                     <Textarea 
                        value={exp.description} 
                        onChange={(e) => {
                            const newExperience = [...resumeData.experience];
                            newExperience[index].description = e.target.value;
                            setResumeData({...resumeData, experience: newExperience});
                        }}
                        className="bg-muted border-0 focus-visible:ring-1 focus-visible:ring-ring"
                        rows={4}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl">
              <DialogHeader>
                  <DialogTitle className="font-headline">AI-Enhanced Content</DialogTitle>
                  <DialogDescription>Review the AI-generated enhancement for your resume section. You can edit it before accepting.</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                  <div>
                      <h4 className="font-semibold mb-2">Original</h4>
                      <div className="text-sm p-3 rounded-md bg-muted h-64 overflow-y-auto">{originalContent}</div>
                  </div>
                   <div>
                      <h4 className="font-semibold mb-2">Enhanced</h4>
                      <Textarea value={enhancedContent} onChange={(e) => setEnhancedContent(e.target.value)} className="h-64" />
                  </div>
              </div>
              <DialogFooter>
                  <Button variant="ghost" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleAcceptEnhancement}>Accept & Update</Button>
              </DialogFooter>
          </DialogContent>
      </Dialog>
    </>
  );
}
