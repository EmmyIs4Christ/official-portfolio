'use client'

import Image from 'next/image';
import { Button } from './ui/button';

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-gradient-to-br from-background to-secondary/50">
      {/* Background geometric patterns */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-pink-500 to-orange-400 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-orange-300 to-pink-400 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-pink-300 to-orange-300 rounded-full blur-3xl animate-bounce-slow" />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-slide-in-left">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground animate-fade-in">
                Software Developer
              </h1>
              <p className="text-xl md:text-2xl bg-gradient-to-r from-pink-600 to-orange-500 bg-clip-text text-transparent font-semibold animate-fade-in">
                Crafting beautiful, functional digital experiences
              </p>
            </div>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed animate-fade-in">
              I&apos;m Emmanuel Ugwu, a passionate software development with expertise in React, Next.js, Angular, Node.js and modern web technologies. 
              I create user-centered designs that bridge aesthetics and functionality.
            </p>
            <div className="flex gap-4 animate-fade-in">
              <Button size="lg" onClick={scrollToProjects} className="gradient-primary shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                View My Works
              </Button>
              <Button variant="outline" size="lg" onClick={scrollToContact} className="border-2 hover:bg-gradient-to-r hover:from-orange-50 hover:to-pink-50 hover:scale-105 transition-all duration-300">
                Get in Touch
              </Button>
            </div>
          </div>
          <div className="relative animate-slide-in-right">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-pink-100 to-orange-100 shadow-2xl hover:scale-105 transition-transform duration-300">
              <Image
                src="/imgs/blendBoard.png"
                alt="Ugwu Emmanuel"
                width={1000}
                height={1000}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-pink-500 to-orange-400 rounded-2xl opacity-30 animate-float" />
            <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-xl opacity-40 animate-pulse-slow" />
          </div>
        </div>
      </div>
    </section>
  );
}