import type { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'nova-horology',
    number: '01',
    title: 'NOVA HOROLOGY',
    client: 'Nova Chronographs — Geneva',
    year: '2025',
    category: 'Brand Identity / Digital Experience',
    tags: ['Identity', 'WebGL Experience', 'Motion System', 'Luxury Packaging'],
    description: 'A complete brand overhaul for Geneva’s next-generation timepiece manufacturer, merging Swiss mechanical mastery with digital art.',
    challenge: 'How to communicate centuries of haute horology precision to a new generation of digital luxury collectors without losing heritage power.',
    solution: 'We engineered a dynamic typography system inspired by escapement wheels, coupled with an immersive 3D online flagship that mirrors kinetic watch movements.',
    heroImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop'
    ],
    accentColor: '#ff3b00',
    award: 'Awwwards Site of the Month 2025',
    stats: [
      { label: 'Conversion Lift', value: '+340%' },
      { label: 'Global Media Reach', value: '4.2M' },
      { label: 'Red Dot Award', value: 'Best of Best' }
    ]
  },
  {
    id: 'form-architects',
    number: '02',
    title: 'FORM ATELIER',
    client: 'Form Structural Lab — Kyoto',
    year: '2025',
    category: 'Visual Identity / Spatial System',
    tags: ['Architectural Identity', 'Editorial Design', 'Grid Systems', 'Signage'],
    description: 'Minimalist Japanese structural architecture studio visual identity built around sacred geometry and light shadow interplay.',
    challenge: 'Translating physical space, concrete minimalism, and subtle shadows into a responsive visual system for print and web.',
    solution: 'Created an asymmetric grid framework where every layout element shifts like light through concrete facade louvers throughout the day.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop'
    ],
    accentColor: '#e4e4e7',
    award: 'ADC Gold Cube for Typography',
    stats: [
      { label: 'Project Inquiries', value: '12x' },
      { label: 'Exhibition Visitors', value: '85K' }
    ]
  },
  {
    id: 'echo-sound',
    number: '03',
    title: 'ECHO SOUNDLAB',
    client: 'Echo Generative Audio — London',
    year: '2024',
    category: 'Creative Development / Dynamic Brand',
    tags: ['Audio Reactive UI', 'Generative Logo', 'Brand System', 'WebGL'],
    description: 'An interactive generative visual identity that shifts pitch and color based on live sound frequencies ambiently captured from headphones.',
    challenge: 'Constructing a dynamic visual language that feels alive, organic, and instantaneous across web, mobile, and digital outdoor billboards.',
    solution: 'Designed an audio-reactive vector algorithm that renders custom SVG logo variants in real time, pairing it with dark-mode fluid typography.',
    heroImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200&auto=format&fit=crop'
    ],
    accentColor: '#3b82f6',
    award: 'FWA of the Day',
    stats: [
      { label: 'Interactive Sessions', value: '1.8M' },
      { label: 'Average Dwell Time', value: '6m 42s' }
    ]
  },
  {
    id: 'lumen-fashion',
    number: '04',
    title: 'LUMEN MAISON',
    client: 'Lumen Haute Couture — Paris',
    year: '2024',
    category: 'Editorial Magazine / Luxury Experience',
    tags: ['Luxury Branding', 'Digital Runway', 'Editorial Layout', 'Film Direction'],
    description: 'High-fashion digital atelier experience combining cinematic slow-motion editorial film with high-contrast serif typography.',
    challenge: 'Reinventing fashion campaign launches into interactive digital magazine covers that capture the texture of fabrics online.',
    solution: 'Engineered smooth displacement image masking that lets users scrub through collection dresses with liquid cursor tracking.',
    heroImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop'
    ],
    accentColor: '#ec4899',
    award: 'Vogue Tech & Fashion Identity Award',
    stats: [
      { label: 'Pre-Orders Sold Out', value: '4 Mins' },
      { label: 'Social Engagement', value: '+520%' }
    ]
  },
  {
    id: 'solaris-mobility',
    number: '05',
    title: 'SOLARIS EV',
    client: 'Solaris Mobility — Berlin',
    year: '2024',
    category: 'Brand Strategy / Visual Systems',
    tags: ['Autonomous Tech', 'EV Identity', 'HUD System', '3D Configurator'],
    description: 'Avant-garde brand positioning for ultra-high performance autonomous electric hypercars engineered in Germany.',
    challenge: 'Breaking away from green-tech clichés to forge a sleek, cyber-luxury persona that exudes power, speed, and intelligence.',
    solution: 'Crafted a sleek monochromatic visual system accented by hyper-saturated laser red indicators and monolithic editorial typography.',
    heroImage: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop'
    ],
    accentColor: '#10b981',
    award: 'German Design Award Gold 2024',
    stats: [
      { label: 'Series A Raised', value: '$120M' },
      { label: 'Waitlist Registrations', value: '45,000+' }
    ]
  }
];
