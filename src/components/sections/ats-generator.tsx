'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateResumeAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Wand2, Loader2, Download, Clipboard } from 'lucide-react';

const formSchema = z.object({
  jobDescription: z.string().min(50, 'Job description must be at least 50 characters.'),
  userSkills: z.string().min(10, 'Please list at least a few skills.'),
});

type FormValues = z.infer<typeof formSchema>;

export function AtsGenerator() {
  const [generatedResume, setGeneratedResume] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobDescription: '',
      userSkills: 'React, Node.js, Python, Machine Learning, Data Analysis, SQL, Tailwind CSS, Project Management',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setGeneratedResume('');
    const result = await generateResumeAction(values);
    setIsLoading(false);

    if (result.success && result.data?.resume) {
      setGeneratedResume(result.data.resume);
      toast({
        title: 'Resume Generated Successfully!',
        description: 'Your ATS-optimized resume is ready.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error Generating Resume',
        description: result.error || 'An unexpected error occurred. Please try again.',
      });
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedResume);
    toast({ title: 'Copied to clipboard!' });
  };
  
  const handleDownload = () => {
    const blob = new Blob([generatedResume], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ats-resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({ title: 'Downloading resume...' });
  };

  return (
    <section id="resume-ai" className="bg-card">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">ATS Resume Generator</h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
            Generate a tailored, ATS-optimized resume that emphasizes your unique skills based on a job description.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardHeader>
                  <CardTitle>Input Your Details</CardTitle>
                  <CardDescription>Provide a job description and your skills to get started.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="jobDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Job Description</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Paste the job description here..." className="min-h-[200px]" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="userSkills"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Skills</FormLabel>
                        <FormControl>
                          <Textarea placeholder="List your skills, comma separated..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Wand2 className="mr-2 h-4 w-4" />
                    )}
                    Generate Resume
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Generated Resume</CardTitle>
              <CardDescription>Your AI-powered resume will appear below.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <Textarea
                readOnly
                placeholder="Resume content will be generated here..."
                value={generatedResume}
                className="min-h-[350px] w-full resize-none bg-background"
              />
            </CardContent>
            {generatedResume && (
              <CardFooter className="justify-end gap-2">
                <Button variant="outline" onClick={handleCopy}>
                  <Clipboard className="mr-2 h-4 w-4" /> Copy
                </Button>
                <Button onClick={handleDownload}>
                  <Download className="mr-2 h-4 w-4" /> Download
                </Button>
              </CardFooter>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
