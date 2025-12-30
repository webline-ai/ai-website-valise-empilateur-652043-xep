'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Download, Trophy, Users, Clock, Star } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_GALLERY = {
  title: 'Galerie Valise Empilateur',
  subtitle: "Découvrez l'univers visuel de notre défi logique",
  description:
    "Explorez les captures d'écran, les mécaniques de jeu et les défis qui vous attendent dans cette aventure d'empilement stratégique.",
  playButtonText: 'Jouer Maintenant',
  downloadButtonText: 'Télécharger',
  playHref: '/play',
  downloadHref: '/download',
  screenshots: [
    {
      id: '1',
      title: 'Interface Principale',
      description: "Vue d'ensemble du plateau de jeu avec les valises à empiler",
      imageUrl: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop',
      imageAlt: "Interface de jeu principale montrant le plateau d'empilement",
      category: 'Gameplay',
    },
    {
      id: '2',
      title: 'Défi Avancé',
      description: 'Niveau complexe nécessitant une stratégie précise et une réflexion approfondie',
      imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop',
      imageAlt: 'Niveau avancé avec configuration complexe de valises',
      category: 'Défis',
    },
    {
      id: '3',
      title: 'Système de Progression',
      description: "Débloquez de nouveaux défis et maîtrisez l'art de l'empilement logique",
      imageUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop',
      imageAlt: 'Écran de progression montrant les niveaux débloqués',
      category: 'Progression',
    },
  ],
  features: [
    {
      icon: 'Trophy',
      title: 'Défis Progressifs',
      description: 'Plus de 100 niveaux conçus pour tester votre logique',
    },
    {
      icon: 'Users',
      title: 'Mode Multijoueur',
      description: 'Défiez vos amis dans des parties compétitives',
    },
    {
      icon: 'Clock',
      title: 'Contre la Montre',
      description: 'Modes chronométrés pour les joueurs expérimentés',
    },
  ],
} as const;

type GalleryProps = Partial<typeof DEFAULT_GALLERY>;

export default function Gallery(props: GalleryProps) {
  const config = { ...DEFAULT_GALLERY, ...props };
  const navigate = useSmartNavigation();
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = ['Tous', 'Gameplay', 'Défis', 'Progression'];

  const filteredScreenshots =
    selectedCategory === 'Tous'
      ? config.screenshots
      : config.screenshots.filter(screenshot => screenshot.category === selectedCategory);

  const handlePlayClick = () => {
    navigate(config.playHref);
  };

  const handleDownloadClick = () => {
    navigate(config.downloadHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Trophy':
        return <Trophy className="w-6 h-6" />;
      case 'Users':
        return <Users className="w-6 h-6" />;
      case 'Clock':
        return <Clock className="w-6 h-6" />;
      default:
        return <Star className="w-6 h-6" />;
    }
  };

  return (
    <section id="gallery" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-4">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={handlePlayClick}
              data-editable-href="playHref"
              data-href={config.playHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Play className="w-5 h-5 mr-2" />
              <span data-editable="playButtonText">{config.playButtonText}</span>
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleDownloadClick}
              data-editable-href="downloadHref"
              data-href={config.downloadHref}
            >
              <Download className="w-5 h-5 mr-2" />
              <span data-editable="downloadButtonText">{config.downloadButtonText}</span>
            </Button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className="transition-all duration-200"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Screenshots Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {filteredScreenshots.map((screenshot, idx) => (
            <Card
              key={screenshot.id}
              className="group overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedImage(screenshot.id)}
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={screenshot.imageUrl}
                  alt={screenshot.imageAlt}
                  data-editable-src={`screenshots[${idx}].imageUrl`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  <span data-editable={`screenshots[${idx}].category`}>{screenshot.category}</span>
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  <span data-editable={`screenshots[${idx}].title`}>{screenshot.title}</span>
                </h3>
                <p className="text-muted-foreground">
                  <span data-editable={`screenshots[${idx}].description`}>
                    {screenshot.description}
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="text-center p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full">
                  {getIcon(feature.icon)}
                </div>
                <h3 className="text-xl font-semibold">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>
                <p className="text-muted-foreground">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
