import { 
  ScanLine, 
  UtensilsCrossed, 
  ShoppingCart, 
  MessageCircle, 
  CreditCard, 
  Users, 
  CheckCircle2, 
  Edit3, 
  Share2, 
  Clock, 
  Sparkles, 
  Languages, 
  CalendarClock, 
  QrCode, 
  Headphones 
} from 'lucide-react';
import { Step, Advantage, Feature, Testimonial } from './types';

export const steps: Step[] = [
  {
    id: 1,
    title: "Scan du QR Code",
    description: "Le client scanne le QR code placé sur la table avec son smartphone.",
    icon: ScanLine
  },
  {
    id: 2,
    title: "Menu Interactif",
    description: "Accès instantané au menu complet avec photos, prix et catégories.",
    icon: UtensilsCrossed
  },
  {
    id: 3,
    title: "Panier & Personnalisation",
    description: "Le client choisit ses plats et ajoute ses préférences (sauces, cuisson...).",
    icon: ShoppingCart
  },
  {
    id: 4,
    title: "Commande WhatsApp",
    description: "La commande détaillée est envoyée automatiquement sur votre WhatsApp.",
    icon: MessageCircle
  },
  {
    id: 5,
    title: "Paiement Simplifié",
    description: "Règlement à la caisse ou au livreur selon vos préférences.",
    icon: CreditCard
  }
];

export const advantages: Advantage[] = [
  {
    id: 1,
    title: "Réduction du personnel",
    description: "Moins de serveurs nécessaires pour la prise de commande. Votre équipe se concentre sur le service et l'expérience client.",
    icon: Users
  },
  {
    id: 2,
    title: "Zéro erreur de commande",
    description: "Fini les malentendus. Les commandes arrivent par écrit, précises et détaillées, réduisant les retours en cuisine.",
    icon: CheckCircle2
  },
  {
    id: 3,
    title: "Économies d'impression",
    description: "Plus besoin de réimprimer vos menus à chaque changement de prix ou de carte. Modifiez tout en temps réel gratuitement.",
    icon: Edit3
  },
  {
    id: 4,
    title: "Commandes 24/7 & Réseaux Sociaux",
    description: "Partagez votre lien sur Facebook/Instagram. Recevez des commandes même quand vous êtes fermé ou en livraison.",
    icon: Share2
  },
  {
    id: 5,
    title: "Gain de temps énorme",
    description: "La prise de commande est instantanée. Vous servez plus de tables, plus vite, surtout en heure de pointe.",
    icon: Clock
  },
  {
    id: 6,
    title: "Image Moderne",
    description: "Impressionnez vos clients avec une interface fluide, professionnelle et esthétique. Marquez les esprits.",
    icon: Sparkles
  },
  {
    id: 7,
    title: "Multi-langue",
    description: "Accueillez les touristes et locaux sans barrière. Menu disponible en Français, Anglais et Arabe.",
    icon: Languages
  },
  {
    id: 8,
    title: "Promotions & Fidélisation",
    description: "Mettez en avant vos plats du jour et Happy Hours directement en tête de menu pour booster les ventes.",
    icon: CalendarClock
  },
  {
    id: 9,
    title: "QR Code par Table",
    description: "Chaque table possède son propre code unique pour un suivi précis (optionnel).",
    icon: QrCode
  },
  {
    id: 10,
    title: "Support & Formation",
    description: "Nous ne vous lâchons pas. Formation de 30 min incluse et assistance technique disponible.",
    icon: Headphones
  }
];

export const packFeatures: Feature[] = [
  { id: 1, text: "Menu digital responsive (Mobile / Tablette / PC)" },
  { id: 2, text: "Gestion du panier et options personnalisées" },
  { id: 3, text: "Chat d'assistance technique intégré" },
  { id: 4, text: "Lien unique partageable sur réseaux sociaux" },
  { id: 5, text: "Optimisation fiche Google Maps" },
  { id: 6, text: "Impression des QR codes incluse" },
  { id: 7, text: "Formation équipe express (30 min)" },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    content: "Depuis l'installation des QR codes, nos serveurs sont moins stressés et passent plus de temps à conseiller les clients. Le service est beaucoup plus fluide.",
    author: "Mehdi Ben Ali",
    role: "Gérant",
    establishment: "Le Gourmet Lounge"
  },
  {
    id: 2,
    content: "J'ai mis le lien du menu sur notre page Instagram. On reçoit des commandes de livraison même avant l'ouverture du service. C'est génial !",
    author: "Sarah K.",
    role: "Propriétaire",
    establishment: "Burger & Co."
  },
  {
    id: 3,
    content: "Une solution simple et efficace. La mise à jour des prix se fait en 2 secondes, fini les ratures sur les cartes papier.",
    author: "Ahmed T.",
    role: "Directeur",
    establishment: "Café de la Plage"
  }
];