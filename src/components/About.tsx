import { Card, CardContent } from './ui/card';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';
import Image from 'next/image';

export function About() {
  return (
    <section id="about" className="py-20 bg-secondary/20 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <Image
          src="/imgs/about.jpeg"
          alt="user"
          width={200}
          height={200}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-medium mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I believe great software design happens at the intersection of user needs, 
            business goals, and technical possibilities.
          </p>
        </AnimatedSection>
        
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          <StaggerItem>
            <Card className="text-center p-8 backdrop-blur-sm bg-card/80 hover:shadow-xl hover:scale-105 transition-all duration-300">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3>Creative Problem Solver</h3>
                <p className="text-muted-foreground">
                  I approach every challenge with curiosity and creativity, finding innovative solutions that delight users.
                </p>
              </CardContent>
            </Card>
          </StaggerItem>

          <StaggerItem>
            <Card className="text-center p-8 backdrop-blur-sm bg-card/80 hover:shadow-xl hover:scale-105 transition-all duration-300">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3>Collaborative Leader</h3>
                <p className="text-muted-foreground">
                  I work closely with cross-functional teams, ensuring designs are both beautiful and technically feasible.
                </p>
              </CardContent>
            </Card>
          </StaggerItem>

          <StaggerItem>
            <Card className="text-center p-8 backdrop-blur-sm bg-card/80 hover:shadow-xl hover:scale-105 transition-all duration-300">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3>Results Driven</h3>
                <p className="text-muted-foreground">
                  My designs don&apos;t just look good—they drive meaningful business outcomes and user satisfaction.
                </p>
              </CardContent>
            </Card>
          </StaggerItem>
        </StaggerContainer>

        <AnimatedSection delay={0.4} className="mt-16 max-w-4xl mx-auto">
          <Card className="p-8 backdrop-blur-sm bg-card/80 hover:shadow-xl transition-shadow duration-300">
            <CardContent>
              <h3 className="mb-6 text-center">My Design Philosophy</h3>
              <p className="text-muted-foreground text-center leading-relaxed">
                Great design is invisible—it solves problems so elegantly that users don&apos;t even think about it. 
                I focus on creating intuitive experiences that feel natural and effortless, backed by solid research 
                and validated through user testing. Every pixel has a purpose, every interaction tells a story, 
                and every solution respects both user needs and business constraints.
              </p>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
}