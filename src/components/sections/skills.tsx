import { SKILLS } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-accent sm:text-4xl">Technical Skills & Competencies</h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
            A look at my proficiency in various technologies, from web development to machine learning.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {SKILLS.map((skill) => (
            <div key={skill.name} className="group relative">
              <Card className="h-full w-full overflow-hidden transition-all duration-300 group-hover:shadow-xl bg-card/70 backdrop-blur-sm">
                <CardContent className="flex h-32 flex-col items-center justify-center gap-2 p-4 text-center">
                  <skill.icon className="h-8 w-8 text-primary transition-all duration-300 group-hover:h-10 group-hover:w-10" />
                  <h3 className="text-sm font-semibold">{skill.name}</h3>
                </CardContent>
              </Card>
              <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-primary/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="font-headline text-3xl font-bold text-primary-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
