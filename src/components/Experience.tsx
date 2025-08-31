import { Card, CardContent } from './ui/card';
import Image from 'next/image';


const experiences = [
  {
    company: "Symmex Tech.",
    position: "Senior Frontend Developer",
    period: "Jul 2025",
    description:
      "Developed modern, responsive websites using Angular and Next.js.",
    achievements: [
      "Increased user satisfaction scores by 35%",
      "Reduced design debt by implementing component library",
      "Led redesign that improved conversion rates by 28%",
    ],
  },
  {
    company: "Power Learning Project Academy (PLP)",
    position: "Intern Software Developer",
    period: "Aug 2024",
    description:
      "Designed user experiences for web applications, collaborated with product managers and developers to deliver high-quality solutions.",
    achievements: [
      "Built responsive apps with HTML, CSS, JavaScript.",
      "Worked with Node.js, Express.js, MongoDB, MySQL.",
      "Gained hands‑on experience in project pitching and teamwork.",
      "Intro programming with Python.",
    ],
  },
  {
    company: "Web’s Pharmacy Coding Hub",
    position: "Frontend Intern",
    period: "Jul 2023",
    description:
      "Contributed to early-stage product design, conducted user research, created wireframes and prototypes for various digital products.",
    achievements: [
      "Built with TypeScript, Tailwind CSS, and Next.js.",
      "Used Redux workflows; implemented automated testing and debugging.",
    ],
  },
  {
    company: "Nano Codes Programming Ltd",
    position: "Frontend Developer",
    period: "Mar 2023",
    description:
      "Contributed to early-stage product design, conducted user research, and prototypes for various digital products.",
    achievements: [
      "Developed responsive apps with React, HTML, CSS, and JavaScript.",
      "Collaborated across design and backend to deliver usable UI.",
      "Optimized for performance and usability; implemented API integrations.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <Image
          src="/imgs/experience.jpeg"
          alt=""
          width={1000}
          height={1000}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Professional overlay elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-16 w-36 h-2 bg-primary"></div>
        <div className="absolute top-32 right-20 w-24 h-2 bg-accent"></div>
        <div className="absolute bottom-32 left-16 w-28 h-2 bg-secondary"></div>
        <div className="absolute bottom-20 left-12 w-40 h-2 bg-primary/30"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-medium mb-4">Professional Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A journey of growth, learning, and creating impactful digital experiences 
            across various industries and company stages.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="relative backdrop-blur-sm bg-card/80 hover:bg-card/90 transition-all duration-300">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="md:col-span-1">
                    <div className="space-y-2">
                      <h3>{exp.position}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                      <p className="text-sm text-muted-foreground">{exp.period}</p>
                    </div>
                  </div>
                  
                  <div className="md:col-span-3 space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                    
                    <div>
                      <h4 className="mb-3">Key Achievements</h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start gap-2 text-muted-foreground">
                            <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
              
              {index < experiences.length - 1 && (
                <div className="absolute left-8 bottom-0 w-px h-8 bg-border"></div>
              )}
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="p-8 max-w-4xl mx-auto backdrop-blur-sm bg-card/80">
            <CardContent>
              <h3 className="mb-4">What I Bring to Teams</h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="mb-2">Strategic Thinking</h4>
                  <p className="text-muted-foreground text-sm">
                    I approach design challenges with business goals and user needs in perfect balance.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2">Cross-functional Collaboration</h4>
                  <p className="text-muted-foreground text-sm">
                    I work seamlessly with developers, PMs, and stakeholders to deliver exceptional results.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2">Continuous Growth</h4>
                  <p className="text-muted-foreground text-sm">
                    I&apos;m always learning, adapting, and pushing the boundaries of what&apos;s possible.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}