'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { Mail, Linkedin, Send, Loader2, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { submitContactForm } from '@/app/actions';
import { Label } from '../ui/label';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Sending...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Send Message
        </>
      )}
    </Button>
  );
}

export function Contact() {
  const initialState = { message: null, errors: {}, success: false };
  const [state, dispatch] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Message Sent!',
        description: state.message,
      });
    } else if (state.message && !state.success) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <section id="contact">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Contact Me</h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
            Have a question or want to work together? Let's connect.
          </p>
        </div>
        <div className="grid gap-12 md:grid-cols-2">
           <Card className="bg-card/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Get In Touch</CardTitle>
              <CardDescription>
                You can reach me directly through the following channels.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6 text-primary" />
                <a href="mailto:andile.mzolo@capaciti.org.za" className="text-foreground hover:underline">
                  andile.mzolo@capaciti.org.za
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Linkedin className="h-6 w-6 text-primary" />
                <a href="https://www.linkedin.com/in/andile-mzolo-67a1963a1/" target="_blank" rel="noopener noreferrer" className="text-foreground hover:underline">
                  LinkedIn Profile
                </a>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="h-6 w-6 text-primary" />
                <span className="text-foreground">Durban, South Africa</span>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card/70 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>Send a Message</CardTitle>
                <CardDescription>
                    Fill out the form below and I'll get back to you as soon as possible.
                </CardDescription>
            </CardHeader>
            <CardContent>
              <form action={dispatch} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" placeholder="Your Name" />
                  {state.errors?.name && <p className="text-sm font-medium text-destructive">{state.errors.name[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="your.email@example.com" />
                  {state.errors?.email && <p className="text-sm font-medium text-destructive">{state.errors.email[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" placeholder="Your message..." className="min-h-[100px]" />
                  {state.errors?.message && <p className="text-sm font-medium text-destructive">{state.errors.message[0]}</p>}
                </div>
                <SubmitButton />
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
