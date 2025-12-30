'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const DEFAULT_TESTIMONIALS = {
  title: 'Ce que disent nos joueurs',
  subtitle:
    'Découvrez pourquoi Valise Empilateur captive des milliers de joueurs à travers le monde',
  testimonials: [
    {
      id: '1',
      name: 'Marie Dubois',
      role: 'Joueuse passionnée',
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      content:
        "Un défi logique absolument génial ! Chaque niveau demande une réflexion stratégique qui me tient en haleine. L'art de l'empilement n'a jamais été aussi satisfaisant.",
      badge: 'Niveau Expert',
    },
    {
      id: '2',
      name: 'Thomas Martin',
      role: 'Développeur',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      content:
        'La progression est parfaitement équilibrée. On commence accessible puis ça devient vraiment ingénieux. Mes pauses café ne sont plus les mêmes !',
      badge: '100 niveaux',
    },
    {
      id: '3',
      name: 'Sophie Chen',
      role: 'Étudiante',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      content:
        "Ce jeu développe vraiment le raisonnement spatial. Parfait pour stimuler la logique tout en s'amusant. Chaque valise compte vraiment !",
      badge: 'Maître Stratège',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('testimonials');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % config.testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [config.testimonials.length]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-muted/30 text-foreground py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={testimonial.id}
              className={`bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-500 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${idx * 200}ms` }}
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-primary mb-4 opacity-60" />

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Content */}
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  <span data-editable={`testimonials[${idx}].content`}>
                    "{testimonial.content}"
                  </span>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12 border-2 border-border">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">
                      <span data-editable={`testimonials[${idx}].name`}>{testimonial.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].role`}>{testimonial.role}</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    <span data-editable={`testimonials[${idx}].badge`}>{testimonial.badge}</span>
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-primary text-primary-foreground border-0 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80" />
            <CardContent className="relative p-8 sm:p-12 text-center">
              <Quote className="w-12 h-12 mx-auto mb-6 opacity-60" />

              <blockquote className="text-xl sm:text-2xl font-medium mb-8 leading-relaxed">
                <span data-editable={`testimonials[${currentIndex}].content`}>
                  "{config.testimonials[currentIndex].content}"
                </span>
              </blockquote>

              <div className="flex items-center justify-center gap-4">
                <Avatar className="w-16 h-16 border-2 border-primary-foreground/20">
                  <img
                    src={config.testimonials[currentIndex].avatar}
                    alt={config.testimonials[currentIndex].name}
                    className="w-full h-full object-cover"
                    data-editable-src={`testimonials[${currentIndex}].avatar`}
                  />
                </Avatar>
                <div className="text-left">
                  <div className="font-semibold text-lg">
                    <span data-editable={`testimonials[${currentIndex}].name`}>
                      {config.testimonials[currentIndex].name}
                    </span>
                  </div>
                  <div className="text-primary-foreground/80">
                    <span data-editable={`testimonials[${currentIndex}].role`}>
                      {config.testimonials[currentIndex].role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Carousel Indicators */}
              <div className="flex justify-center gap-2 mt-8">
                {config.testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex
                        ? 'bg-primary-foreground w-8'
                        : 'bg-primary-foreground/40 hover:bg-primary-foreground/60'
                    }`}
                    aria-label={`Témoignage ${idx + 1}`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
