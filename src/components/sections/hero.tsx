import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Linkedin, ArrowDown } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');
  const profileImage = PlaceHolderImages.find(img => img.id === 'profile');

  return (
    <section id="hero" className="relative h-[calc(100vh-4rem)] min-h-[500px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-background/50 backdrop-blur-sm"></div>
      <div className="container relative z-10 flex h-full items-center">
        <div className="grid max-w-5xl mx-auto grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div className="flex justify-center">
                {profileImage && (
                <Avatar className="h-48 w-48 lg:h-64 lg:w-64 border-4 border-background shadow-lg">
                    <AvatarImage src={profileImage.imageUrl} alt={profileImage.description} data-ai-hint={profileImage.imageHint} />
                    <AvatarFallback>AM</AvatarFallback>
                </Avatar>
                )}
            </div>
            <div className="text-center md:text-left">
                <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                Hi, im Andile Mzolo
                </h1>
                <p className="mt-4 max-w-2xl text-lg text-foreground/90 md:text-xl mx-auto md:mx-0">
                Aspiring AI/ML engineer| passionate about continuous learning and building intelligent systems through hands-on projects.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
                <Button asChild size="lg">
                    <Link href="#projects">
                    View My Work <ArrowDown className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                <Button variant="secondary" asChild size="lg">
                    <a href="https://www.linkedin.com/in/andile-mzolo-67a1963a1/" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="mr-2 h-4 w-4" /> LinkedIn Profile
                    </a>
                </Button>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
