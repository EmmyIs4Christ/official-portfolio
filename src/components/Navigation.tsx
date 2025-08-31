'use client'

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetTrigger, SheetContent } from './ui/sheet';
import { Menu, X } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' }
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    navItems.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm animate-slide-up">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="font-semibold text-lg gradient-primary bg-clip-text text-transparent animate-fade-in">
            Emmanuel Ugwu
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 animate-fade-in">
            {navItems.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`text-sm font-medium transition-all duration-300 hover:text-primary hover:scale-105 relative ${
                  activeSection === id ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {label}
                {activeSection === id && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
              </button>
            ))}
          </div>
          
          <div className="animate-fade-in">
            <Button 
              size="sm"
              onClick={() => scrollToSection('contact')}
              className="hidden md:inline-flex gradient-primary hover:scale-105 transition-transform duration-200"
            >
              Get in Touch
            </Button>
          </div>

          {/* Mobile Menu Button */}
        <div className='lg:hidden'>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger onClick={() => setIsOpen(true)}>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            
            {isOpen && (
              <SheetContent>
                <div className="flex pt-10 px-2 flex-col h-full animate-fade-in">
                  <div className="flex border-b-2 items-center justify-between mb-8">
                    <div className="font-semibold gradient-primary bg-clip-text text-transparent">
                      Menu
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                  
                  <div className="flex flex-col space-y-6">
                    {navItems.map(({ id, label }) => (
                      <button
                        key={id}
                        onClick={() => scrollToSection(id)}
                        className={`text-left text-lg font-medium transition-all duration-300 hover:text-primary hover:translate-x-2 ${
                          activeSection === id ? 'text-primary' : 'text-muted-foreground'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  
                  <div className="mt-8">
                    <Button 
                      onClick={() => scrollToSection('contact')}
                      className="w-full gradient-primary"
                    >
                      Get in Touch
                    </Button>
                  </div>
                </div>
              </SheetContent>
            )}
          </Sheet>
        </div>
        </div>
      </div>
    </nav>
  );
}