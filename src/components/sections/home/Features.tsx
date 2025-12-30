'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Layers, Target, Trophy, Zap, Brain, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Fonctionnalités du Jeu',
  subtitle: 'Découvrez ce qui rend Valise Empilateur si captivant',
  ctaText: 'Commencer à Jouer',
  ctaHref: '/play',
  features: [
    {
      id: 'strategic-gameplay',
      icon: 'Brain',
      title: 'Gameplay Stratégique',
      description:
        'Développez votre réflexion spatiale avec des défis qui demandent précision et logique',
      highlight: 'Réflexion',
    },
    {
      id: 'progressive-difficulty',
      icon: 'Target',
      title: 'Difficulté Progressive',
      description:
        "Des niveaux accessibles aux débutants jusqu'aux défis les plus ingénieux pour les maîtres",
      highlight: 'Progression',
    },
    {
      id: 'satisfying-mechanics',
      icon: 'Trophy',
      title: 'Mécaniques Satisfaisantes',
      description:
        'Chaque empilement réussi procure une satisfaction immédiate et récompense votre maîtrise',
      highlight: 'Satisfaction',
    },
  ],
  secondaryFeatures: [
    {
      id: 'intuitive-controls',
      title: 'Contrôles Intuitifs',
      description: 'Interface simple et responsive',
    },
    {
      id: 'visual-feedback',
      title: 'Retour Visuel',
      description: 'Animations fluides et indicateurs clairs',
    },
    {
      id: 'challenge-modes',
      title: 'Modes de Défi',
      description: 'Variété de challenges pour tous les styles',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Brain: Brain,
      Target: Target,
      Trophy: Trophy,
      Layers: Layers,
      Zap: Zap,
      Users: Users,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Brain;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300"
            >
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].highlight`}>{feature.highlight}</span>
                  </Badge>
                </div>

                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Secondary Features */}
        <div className="bg-muted/30 rounded-2xl p-8 sm:p-12 mb-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {config.secondaryFeatures.map((feature, idx) => (
              <div key={feature.id} className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground p-2 rounded-lg flex-shrink-0">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">
                    <span data-editable={`secondaryFeatures[${idx}].title`}>{feature.title}</span>
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    <span data-editable={`secondaryFeatures[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105"
          >
            <Layers className="mr-2 h-5 w-5" />
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
