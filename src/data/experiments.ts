import type { Experiment } from '../types';

export const EXPERIMENTS: Experiment[] = [
  {
    id: 'exp-1',
    title: 'MAGNETIC TYPOGRAPHY',
    subtitle: 'Kinetic letterform vector displacement reacting to cursor gravity.',
    type: 'magnetic',
    tags: ['GSAP Motion', 'Physics', 'Typography']
  },
  {
    id: 'exp-2',
    title: 'LIQUID CURSOR & RIPPLE CANVAS',
    subtitle: 'Real-time HTML5 Canvas particle fluid simulation with cursor turbulence.',
    type: 'liquid',
    tags: ['Canvas 2D', 'Particle Math', 'Interactive']
  },
  {
    id: 'exp-3',
    title: 'SVG LOGO MORPH & SHADER',
    subtitle: 'Continuous organic vector node interpolation with geometry controls.',
    type: 'morph',
    tags: ['SVG Animation', 'Geometry', 'Brand System']
  },
  {
    id: 'exp-4',
    title: '3D TILT & PARALLAX DEPTH',
    subtitle: 'Gyroscope & cursor 3D rotation transform with lighting sheen reflections.',
    type: 'tilt',
    tags: ['3D Transforms', 'Depth Map', 'UI Feel']
  },
  {
    id: 'exp-5',
    title: 'IMAGE MASK DISTORTION REVEAL',
    subtitle: 'Lens distortion aperture reveal following cursor focus across editorial visuals.',
    type: 'distortion',
    tags: ['Image Masking', 'Shader Lens', 'Editorial']
  },
  {
    id: 'exp-6',
    title: 'KINETIC INFINITE MARQUEE',
    subtitle: 'Variable font weight scroll-driven velocity marquee with drag interaction.',
    type: 'marquee',
    tags: ['Velocity Scroll', 'Variable Fonts', 'Micro-UI']
  }
];
