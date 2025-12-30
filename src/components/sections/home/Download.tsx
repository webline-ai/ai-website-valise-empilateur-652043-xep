'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Download as DownloadIcon,
  Smartphone,
  Monitor,
  Gamepad2,
  Star,
  Shield,
  Zap,
} from 'lucide-react';
import { useState } from 'react';

const DEFAULT_DOWNLOAD = {
  title: 'Téléchargez Valise Empilateur',
  subtitle: 'Disponible sur toutes vos plateformes préférées',
  description:
    "Commencez votre défi logique dès maintenant et maîtrisez l'art de l'empilement stratégique",
  primaryCta: 'Télécharger Maintenant',
  secondaryCta: 'Voir la Démo',
  platforms: [
    {
      name: 'Windows',
      icon: 'Monitor',
      version: 'v2.1.0',
      size: '125 MB',
      requirements: 'Windows 10+',
      downloadUrl: '/download/windows',
      featured: true,
    },
    {
      name: 'Android',
      icon: 'Smartphone',
      version: 'v2.0.8',
      size: '89 MB',
      requirements: 'Android 8.0+',
      downloadUrl: '/download/android',
      featured: true,
    },
    {
      name: 'Steam',
      icon: 'Gamepad2',
      version: 'v2.1.0',
      size: '132 MB',
      requirements: 'Steam Client',
      downloadUrl: '/download/steam',
      featured: false,
    },
  ],
  features: [
    'Installation rapide en moins de 2 minutes',
    'Synchronisation cloud de vos progrès',
    'Mode hors-ligne disponible',
  ],
  rating: '4.8',
  downloads: '50K+',
  demoUrl: '/demo',
} as const;

type DownloadProps = Partial<typeof DEFAULT_DOWNLOAD>;

export default function Download(props: DownloadProps) {
  const config = { ...DEFAULT_DOWNLOAD, ...props };
  const [selectedPlatform, setSelectedPlatform] = useState(config.platforms[0]);

  const handleDownload = (platform: (typeof config.platforms)[0]) => {
    // Simulate download start
    window.open(platform.downloadUrl, '_blank');
  };

  const handleDemo = () => {
    window.open(config.demoUrl, '_blank');
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Monitor':
        return <Monitor className="w-8 h-8" />;
      case 'Smartphone':
        return <Smartphone className="w-8 h-8" />;
      case 'Gamepad2':
        return <Gamepad2 className="w-8 h-8" />;
      default:
        return <DownloadIcon className="w-8 h-8" />;
    }
  };

  return (
    <section id="download" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span data-editable="title">{config.title}</span>
            </h2>
            <p className="text-xl sm:text-2xl text-muted-foreground mb-4">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Rating & Downloads */}
            <div className="flex items-center justify-center gap-6 mt-8">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <span className="font-semibold" data-editable="rating">
                  {config.rating}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <DownloadIcon className="w-5 h-5 text-muted-foreground" />
                <span data-editable="downloads">{config.downloads}</span>
                <span className="text-muted-foreground">téléchargements</span>
              </div>
            </div>
          </div>

          {/* Platform Selection */}
          <div className="grid gap-8 lg:grid-cols-3 mb-12">
            {config.platforms.map((platform, idx) => (
              <Card
                key={idx}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  selectedPlatform.name === platform.name
                    ? 'ring-2 ring-primary bg-primary/5'
                    : 'hover:bg-accent/50'
                }`}
                onClick={() => setSelectedPlatform(platform)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      {getIcon(platform.icon)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">
                        <span data-editable={`platforms[${idx}].name`}>{platform.name}</span>
                      </h3>
                      {platform.featured && (
                        <Badge variant="secondary" className="mt-1">
                          <Star className="w-3 h-3 mr-1" />
                          Recommandé
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Version:</span>
                      <span data-editable={`platforms[${idx}].version`}>{platform.version}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taille:</span>
                      <span data-editable={`platforms[${idx}].size`}>{platform.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Requis:</span>
                      <span data-editable={`platforms[${idx}].requirements`}>
                        {platform.requirements}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Download Actions */}
          <div className="text-center mb-12">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg"
                onClick={() => handleDownload(selectedPlatform)}
              >
                <DownloadIcon className="w-5 h-5 mr-2" />
                <span data-editable="primaryCta">{config.primaryCta}</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg"
                onClick={handleDemo}
                data-editable-href="demoUrl"
                data-href={config.demoUrl}
              >
                <span data-editable="secondaryCta">{config.secondaryCta}</span>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              Téléchargement pour <strong>{selectedPlatform.name}</strong> • {selectedPlatform.size}
            </p>
          </div>

          {/* Features */}
          <div className="bg-card text-card-foreground rounded-lg p-8">
            <h3 className="text-xl font-bold mb-6 text-center">
              Pourquoi choisir Valise Empilateur ?
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {config.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    {idx === 0 && <Zap className="w-4 h-4 text-primary" />}
                    {idx === 1 && <Shield className="w-4 h-4 text-primary" />}
                    {idx === 2 && <DownloadIcon className="w-4 h-4 text-primary" />}
                  </div>
                  <span className="text-sm" data-editable={`features[${idx}]`}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
