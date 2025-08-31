import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "Symmex Client Landing Page",
    url: "https://symmex.tech/",
    github: "https://github.com/SYMMEX-RX/symmex-landing-page-client",
    description:
      "Symmex aims to lead Africa's industrial renaissance by pioneering technological solutions that drive growth, innovation, and sustainability.",
    image: "/imgs/symmex.png",
    technologies: [
      "Unit Testing",
      "Nodemailer",
      "Next JS",
      "TypeScript",
      "Node",
      "Tailwind CSS",
    ],
    outcomes: [
      "40% increase in user online presence",
      "Increased user engagement",
    ],
  },
  {
    title: "GIHU Jobs",
    url: "https://gihujobs.netlify.app/",
    github: "https://github.com/EmmyIs4Christ/NEXT-JS-Full-stack",
    description:
      "A secure and intuitive job posting/search application that simplifies hiring process. Includes features like job searching, tracking user activities like number of applications or jub posted, Premium user account, payment systems for account subscription.",
    image: "/imgs/gihujobs.png",
    technologies: ["Next JS", "MongoDB", "Node", "Authentication"],
    outcomes: ["Easy Job search", "300% increase in Job posting and hiring"],
  },
  {
    title: "Gospel Take Over Music Platform",
    url: "https://gospel-take-over.netlify.app/",
    github: "https://github.com/EmmyIs4Christ/Gospel-Take-Over",
    description: `This is a musical platform dedicated to 
connecting gospel musicians with their fans worldwide. 
It provide tools and resources to help artists build a 
strong online presence, reach new audiences, and grow 
their careers.`,
    image: "/imgs/gto.png",
    technologies: ["React", "Firebase console", "Tailwind CSS", "Figma"],
    outcomes: ["Easy streaming", "Easy audio download"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-secondary/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-medium mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that showcase my ability to solve complex
            problems through thoughtful design and technical implementation.
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-0">
                <div
                  className={`grid lg:grid-cols-2 gap-8 ${
                    index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                  }`}
                >
                  <div
                    className={`relative h-64 lg:h-auto ${
                      index % 2 === 1 ? "lg:col-start-2" : ""
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={1080}
                      height={720}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className={`p-8 space-y-6 ${
                      index % 2 === 1 ? "lg:col-start-1" : ""
                    }`}
                  >
                    <div>
                      <h3 className="mb-4">{project.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-3">Key Outcomes</h4>
                      <ul className="space-y-2">
                        {project.outcomes.map((outcome, outcomeIndex) => (
                          <li
                            key={outcomeIndex}
                            className="flex items-start gap-2 text-muted-foreground"
                          >
                            <svg
                              className="w-5 h-5 text-primary mt-0.5 flex-shrink-0"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex gap-4">
                      <Link href={project.url}>
                        <Button variant="outline">Live Demo</Button>
                      </Link>
                      <Link href={project.github}>
                        <Button variant="outline">Github Repo</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href={"https://github.com/EmmyIs4Christ"}>
            <Button size="lg" variant="outline">
              View All Projects
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
