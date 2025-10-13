import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import Image from "next/image";

const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Next.js",
      "Angular",
      "Responsive Design",
      "GSAP",
      "Three.js",
    ],
  },
  {
    title: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "MySQL",
      "RESTful APIs",
      "Authentication (JWT/OAuth)",
      "TypeScript (Backend)",
      "API Documentation (Swagger)",
      "CI/CD Pipelines",
    ],
  },
  {
    title: "Design Systems",
    skills: [
      "Component Libraries",
      "Design Tokens",
      "Style Guides",
      "Documentation",
      "Accessibility",
    ],
  },
  {
    title: "Specializations",
    skills: [
      "Mobile Design",
      "Web Apps",
      "SaaS Products",
      "E-commerce",
      "Responsive Design",
    ],
  },
  {
    title: "Certifications",
    skills: [
      "JavaScript Essentials 1 – Cisco Networking Academy",
      "Responsive Web Design – FreeCodeCamp",
      "React JS Tutorial – Great Learning",
      "Software Engineering – Power Learning Academy (PLP)",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <Image
          src="/imgs/skill.jpeg"
          alt=""
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
      </div>

      {/* Geometric overlay patterns */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-accent rotate-45"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-secondary rounded-2xl rotate-12"></div>
        <div className="absolute bottom-40 right-10 w-28 h-28 bg-primary/20 rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-medium mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for creating exceptional digital experiences
            from concept to implementation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className="md:p-6 backdrop-blur-sm bg-card/80 hover:bg-card/90 transition-all duration-300"
            >
              <CardContent>
                <h3 className="mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="text-sm"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="p-8 max-w-4xl mx-auto backdrop-blur-sm bg-card/80">
            <CardContent>
              <h3 className="mb-4">Always Learning</h3>
              <p className="text-muted-foreground">
                The design and technology landscape evolves rapidly, and I&apos;m
                committed to staying current. I regularly explore new tools,
                attend design conferences, and participate in the design
                community to ensure my skills remain sharp and relevant.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
