'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { Menu, X, Gamepad2 } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'Valise Empilateur',
  brandIcon: 'gamepad',
  menuItems: [
    { label: 'Accueil', href: '#hero' },
    { label: 'Le Jeu', href: '#about' },
    { label: 'Fonctionnalités', href: '#features' },
    { label: 'Galerie', href: '#gallery' },
    { label: 'Télécharger', href: '#download' },
    { label: 'About', href: '#about' },
    { label: 'Features', href: '#features' },
    { label: 'Testimonials', href: '#testimonials' },
  ],
  ctaText: 'Jouer Maintenant',
  ctaHref: '#download',
  showCTA: true,
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section
      id="navigation"
      className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <div className="flex items-center space-x-2">
            <Gamepad2 className="h-8 w-8 text-primary" />
            <span
              className="text-xl font-bold text-foreground cursor-pointer hover:text-primary transition-colors"
              onClick={() => handleNavClick('#hero')}
              data-editable="brandName"
            >
              {config.brandName}
            </span>
          </div>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="flex space-x-1">
              {config.menuItems.map((item, idx) => (
                <NavigationMenuItem key={idx}>
                  <Button
                    variant="ghost"
                    className="text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                    onClick={() => handleNavClick(item.href)}
                    data-editable-href={`menuItems[${idx}].href`}
                    data-href={item.href}
                  >
                    <span data-editable={`menuItems[${idx}].label`}>{item.label}</span>
                  </Button>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Desktop CTA */}
          {config.showCTA && (
            <Button
              className="hidden md:inline-flex bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          )}

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-foreground hover:bg-accent"
                aria-label="Toggle menu"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-card text-card-foreground">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-2">
                  <Gamepad2 className="h-6 w-6 text-primary" />
                  <span className="text-lg font-bold" data-editable="brandName">
                    {config.brandName}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <nav className="flex flex-col space-y-2">
                {config.menuItems.map((item, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    className="justify-start text-left text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                    onClick={() => handleNavClick(item.href)}
                    data-editable-href={`menuItems[${idx}].href`}
                    data-href={item.href}
                  >
                    <span data-editable={`menuItems[${idx}].label`}>{item.label}</span>
                  </Button>
                ))}

                {config.showCTA && (
                  <Button
                    className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                    onClick={handleCTAClick}
                    data-editable-href="ctaHref"
                    data-href={config.ctaHref}
                  >
                    <span data-editable="ctaText">{config.ctaText}</span>
                  </Button>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </section>
  );
}
