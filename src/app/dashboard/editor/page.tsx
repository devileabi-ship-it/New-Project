'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { ResumeEditor } from '@/components/dashboard/resume-editor';
import type { ResumeTemplate } from '@/types';
import ModernTemplate from '@/templates/Modern.json';
import MinimalistTemplate from '@/templates/Minimalist.json';
import CorporateTemplate from '@/templates/Corporate.json';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const templates: ResumeTemplate[] = [
    ModernTemplate as ResumeTemplate,
    MinimalistTemplate as ResumeTemplate,
    CorporateTemplate as ResumeTemplate,
];

export default function ResumeEditorPage() {
    const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplate | null>(null);

    const getThumbnail = (thumbnailId: string) => {
        return placeholderImages.placeholderImages.find(p => p.id === thumbnailId);
    };

    if (selectedTemplate) {
        return (
            <div>
                 <Button variant="ghost" onClick={() => setSelectedTemplate(null)} className="mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4"/> Back to Templates
                </Button>
                <ResumeEditor
                    template={selectedTemplate}
                />
            </div>
        );
    }

    return (
        <div>
            <PageHeader
                title="AI-Powered Resume Editor"
                description="Choose a template to start crafting your perfect resume. Our AI will help you shine."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {templates.map((template) => {
                    const thumbnail = getThumbnail(template.thumbnailId);
                    return (
                        <Card 
                            key={template.id} 
                            className="overflow-hidden cursor-pointer group transition-all hover:shadow-xl hover:-translate-y-1"
                            onClick={() => setSelectedTemplate(template)}
                        >
                            <CardContent className="p-0">
                                <div className="relative aspect-[400/565] overflow-hidden">
                                     {thumbnail && (
                                        <Image
                                            src={thumbnail.imageUrl}
                                            alt={template.name}
                                            data-ai-hint={thumbnail.imageHint}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                                        <h3 className="text-white font-bold text-xl font-headline">{template.name}</h3>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
