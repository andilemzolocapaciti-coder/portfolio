import { Mail, Phone, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function Contact() {
  return (
    <section id="contact" className="bg-card">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Contact Details</h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
            I'm open to new opportunities and collaborations. Feel free to reach out.
          </p>
        </div>
        <div className="mx-auto max-w-lg">
            <Card>
                <CardHeader>
                    <CardTitle className="text-center">Get In Touch</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                        <Mail className="h-6 w-6 text-primary" />
                        <a href="mailto:andile.mzolo@example.com" className="text-foreground hover:underline">
                            andile.mzolo@example.com
                        </a>
                    </div>
                    <div className="flex items-center gap-4">
                        <Phone className="h-6 w-6 text-primary" />
                        <span className="text-foreground">(+27) 81 234 5678</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Linkedin className="h-6 w-6 text-primary" />
                        <a href="https://www.linkedin.com/in/andile-mzolo-67a1963a1/" target="_blank" rel="noopener noreferrer" className="text-foreground hover:underline">
                            LinkedIn Profile
                        </a>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
