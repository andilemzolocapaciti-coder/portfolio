import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PROJECTS } from "@/lib/data";
import { Github, ExternalLink, Video } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Featured Projects</h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
            A selection of my best work, showcasing my skills in AI, web development, and beyond.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <Card key={project.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 bg-card/70 backdrop-blur-sm">
              {project.image && (
                <div className="aspect-video overflow-hidden">
                   <Image
                    src={project.image.imageUrl}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={project.image.imageHint}
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                {project.sourceCodeUrl && (
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={project.sourceCodeUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Source
                    </Link>
                  </Button>
                )}

                {project.videoUrl ? (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Video className="mr-2 h-4 w-4" />
                        Watch Demo
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl">
                      <DialogHeader>
                        <DialogTitle>{project.title} - Demo</DialogTitle>
                      </DialogHeader>
                      <div className="aspect-video">
                        <iframe
                          className="w-full h-full rounded-lg"
                          src={project.videoUrl}
                          title={`${project.title} video player`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>
                    </DialogContent>
                  </Dialog>
                ) : (
                  project.liveDemoUrl && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Test this project
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-5xl w-full h-[90vh] flex flex-col">
                        <DialogHeader>
                          <DialogTitle>{project.title} - Live Demo</DialogTitle>
                        </DialogHeader>
                        <div className="flex-grow border rounded-lg overflow-hidden">
                          <iframe
                            className="w-full h-full"
                            src={project.liveDemoUrl}
                            title={`${project.title} live demo`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          ></iframe>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
