'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Trophy, Brain, Target } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Valise Empilateur',
  subtitle: "Maîtrisez l'art de l'empilement",
  description:
    "Chaque valise compte dans ce défi logique ultime. Développez votre stratégie, affinez votre précision et découvrez la satisfaction d'un empilement parfait.",
  ctaText: 'Commencer le Défi',
  ctaHref: '#game',
  secondaryCtaText: 'Voir la Démo',
  secondaryCtaHref: '#demo',
  gameImageUrl:
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop&crop=center',
  gameImageAlt: 'Valises colorées empilées avec précision',
  features: ['Défi logique progressif', 'Stratégie et réflexion', 'Satisfaction garantie'],
  stats: [
    { icon: 'Brain', label: 'Niveaux', value: '50+' },
    { icon: 'Trophy', label: 'Défis', value: '200+' },
    { icon: 'Target', label: 'Précision', value: '100%' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentFeature(prev => (prev + 1) % config.features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [config.features.length]);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain':
        return <Brain className="w-6 h-6" />;
      case 'Trophy':
        return <Trophy className="w-6 h-6" />;
      case 'Target':
        return <Target className="w-6 h-6" />;
      default:
        return <Play className="w-6 h-6" />;
    }
  };

  return (
    <section
      id="hero"
      className="bg-background text-foreground min-h-screen flex items-center py-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:gap-20 lg:grid-cols-2 items-center">
          {/* Content Column */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Title Section */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                <span
                  data-editable="title"
                  className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                >
                  {config.title}
                </span>
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-muted-foreground">
                <span data-editable="subtitle">{config.subtitle}</span>
              </h2>
            </div>

            {/* Description */}
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Features Carousel */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                <span className="text-lg font-medium transition-all duration-500">
                  <span data-editable={`features[${currentFeature}]`}>
                    {config.features[currentFeature]}
                  </span>
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {config.stats.map((stat, idx) => (
                <Card
                  key={idx}
                  className="bg-card/50 border-border/50 hover:bg-card transition-colors"
                >
                  <CardContent className="p-4 text-center">
                    <div className="flex justify-center mb-2 text-primary">
                      {getIcon(stat.icon)}
                    </div>
                    <div className="text-2xl font-bold">
                      <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-xl transition-all duration-300 hover:scale-105"
              >
                <Play className="w-5 h-5 mr-2" />
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border hover:bg-accent hover:text-accent-foreground text-lg px-8 py-6 rounded-xl transition-all duration-300"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>

            {/* Feature Tags */}
            <div className="flex flex-wrap gap-2">
              {config.features.map((feature, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className={`transition-all duration-300 ${idx === currentFeature ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}
                >
                  <span data-editable={`features[${idx}]`}>{feature}</span>
                </Badge>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <div className="relative">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-3xl transform scale-110"></div>

              {/* Main Image */}
              <div className="relative bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={config.gameImageUrl}
                  alt={config.gameImageAlt}
                  data-editable-src="gameImageUrl"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>

                {/* Floating Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    size="lg"
                    onClick={handlePrimaryClick}
                    data-editable-href="ctaHref"
                    data-href={config.ctaHref}
                    className="bg-primary/90 text-primary-foreground hover:bg-primary backdrop-blur-sm rounded-full w-20 h-20 transition-all duration-300 hover:scale-110 shadow-2xl"
                  >
                    <Play className="w-8 h-8 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
