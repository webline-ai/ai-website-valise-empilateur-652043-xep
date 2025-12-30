'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Puzzle, Target, Trophy, Users, Lightbulb, Zap } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ABOUT = {
  title: "L'Art de l'Empilement Stratégique",
  subtitle: 'Découvrez le défi logique qui révolutionne les puzzles de réflexion',
  description:
    "Valise Empilateur transforme l'empilement en véritable art stratégique. Chaque placement compte, chaque décision influence votre réussite dans ce défi captivant qui allie logique spatiale et planification ingénieuse.",
  gameImageUrl:
    'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=800&h=600&fit=crop&crop=center',
  gameImageAlt: 'Interface du jeu Valise Empilateur montrant des valises colorées à empiler',
  features: [
    {
      icon: 'puzzle',
      title: 'Défi Spatial Évolutif',
      description:
        "Progressez à travers des niveaux qui testent votre vision spatiale et votre capacité d'anticipation",
    },
    {
      icon: 'target',
      title: 'Précision Stratégique',
      description:
        "Chaque mouvement demande réflexion et maîtrise pour optimiser l'espace disponible",
    },
    {
      icon: 'trophy',
      title: 'Satisfaction Progressive',
      description: "Ressentez l'accomplissement à chaque niveau maîtrisé et défi relevé avec brio",
    },
  ],
  stats: [
    { label: 'Niveaux de Défi', value: '50+' },
    { label: 'Mécaniques Uniques', value: '12' },
    { label: 'Heures de Réflexion', value: '∞' },
  ],
  highlights: [
    'Gameplay accessible mais profondément stratégique',
    'Progression équilibrée pour tous les niveaux',
    'Mécaniques satisfaisantes et intuitives',
  ],
  ctaText: 'Commencer le Défi',
  ctaHref: '/play',
  secondaryCtaText: 'Voir les Règles',
  secondaryCtaHref: '/rules',
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      puzzle: Puzzle,
      target: Target,
      trophy: Trophy,
      users: Users,
      lightbulb: Lightbulb,
      zap: Zap,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Puzzle;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCtaClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="about" className="bg-background text-foreground py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Content Column */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                  <span data-editable="title">{config.title}</span>
                </h2>
                <p className="text-xl text-muted-foreground">
                  <span data-editable="subtitle">{config.subtitle}</span>
                </p>
              </div>

              <p className="text-lg leading-relaxed text-foreground/80">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid gap-6 sm:grid-cols-1">
              {config.features.map((feature, idx) => (
                <Card
                  key={idx}
                  className="bg-card text-card-foreground border-border/50 hover:border-border transition-colors"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary text-primary-foreground p-3 rounded-lg shrink-0">
                        {getIcon(feature.icon)}
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-lg">
                          <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                        </h3>
                        <p className="text-muted-foreground">
                          <span data-editable={`features[${idx}].description`}>
                            {feature.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Stats */}
            <div className="bg-muted text-muted-foreground p-6 rounded-lg">
              <div className="grid grid-cols-3 gap-4 text-center">
                {config.stats.map((stat, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="text-2xl font-bold text-foreground">
                      <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                    </div>
                    <div className="text-sm">
                      <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handleCtaClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryCtaClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border hover:bg-accent hover:text-accent-foreground"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Visual Column */}
          <div className="space-y-8">
            <div className="relative">
              <Image
                src={config.gameImageUrl}
                alt={config.gameImageAlt}
                width={600}
                height={450}
                className="rounded-xl shadow-2xl"
                data-editable-src="gameImageUrl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-xl" />
            </div>

            {/* Highlights */}
            <Card className="bg-accent text-accent-foreground border-border/50">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  Points Clés
                </h3>
                <div className="space-y-3">
                  {config.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="bg-primary text-primary-foreground rounded-full p-1 mt-0.5 shrink-0">
                        <div className="w-2 h-2 rounded-full" />
                      </div>
                      <span className="text-sm leading-relaxed">
                        <span data-editable={`highlights[${idx}]`}>{highlight}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
