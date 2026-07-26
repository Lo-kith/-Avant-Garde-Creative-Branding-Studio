import type { Service } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'brand-identity',
    number: '01',
    title: 'BRAND IDENTITY',
    subtitle: 'Nomenclature, Positioning & Sensory Identity Systems',
    description: 'We distill the soul of your company into an unshakeable visual language. From custom typographic logotypes to sonic logos and olfactory brand guidelines.',
    deliverables: [
      'Visual Identity Strategy',
      'Custom Logotype Architecture',
      'Bespoke Typography Design',
      'Brand Guidelines & Token Systems',
      'Sensory & Spatial Brand Touchpoints'
    ],
    previewImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    interactiveBadge: 'STRATEGY + LOGO + VOICE'
  },
  {
    id: 'digital-experiences',
    number: '02',
    title: 'DIGITAL EXPERIENCES',
    subtitle: 'High-Impact Flagships, WebGL & Interactive Storytelling',
    description: 'We construct web flagships that look like high-art cinema and function like Swiss clocks. Immersive web applications designed to captivate and convert high-net-worth audiences.',
    deliverables: [
      'Interactive Web Architecture',
      '3D / WebGL Art Direction',
      'Kinetic Micro-Interactions',
      'E-Commerce Luxury Flagships',
      'Spatial UI & Mobile Platforms'
    ],
    previewImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop',
    interactiveBadge: 'WEBGL + SCROLL + MOTION'
  },
  {
    id: 'visual-systems',
    number: '03',
    title: 'VISUAL SYSTEMS',
    subtitle: 'Editorial Packaging, Motion Guidelines & Design Tokens',
    description: 'Cohesive, scalable visual rulebooks that empower international brand teams. Dynamic layout grids, motion physics specs, and generative brand toolkits.',
    deliverables: [
      'Generative Graphics Systems',
      'Motion Design Guidelines',
      'Editorial Packaging & Print',
      'Global Design System Libraries',
      '3D Product Art Direction'
    ],
    previewImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
    interactiveBadge: 'GRIDS + MOTION + SYSTEM'
  },
  {
    id: 'creative-development',
    number: '04',
    title: 'CREATIVE DEVELOPMENT',
    subtitle: 'Custom Shader Engineering, GSAP Animation & WebGL',
    description: 'Where technical mastery unlocks artistic freedom. Code is our chisel — writing custom fragment shaders, buttery GSAP pipelines, and hyper-responsive frontends.',
    deliverables: [
      'GSAP / ScrollTrigger Engineering',
      'Custom Three.js & Shader Graphics',
      'React & Next.js Architecture',
      'FPS Performance Optimization',
      'Headless CMS Integrations'
    ],
    previewImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
    interactiveBadge: 'GSAP + CANVAS + SHADERS'
  }
];
