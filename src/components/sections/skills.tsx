import { SKILLS } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-accent-foreground sm:text-4xl">Technical Skills & Competencies</h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
            My proficiency in various technologies and concepts in the AI/ML and web development space.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2">
          {SKILLS.map((skill) => (
            <div key={skill.name} className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <skill.icon className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">{skill.name}</h3>
                </div>
                <span className="text-sm font-medium text-muted-foreground">{skill.level}%</span>
              </div>
              <Progress value={skill.level} aria-label={`${skill.name} proficiency`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
