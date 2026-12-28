import type { GoalStack } from './types';

export const GOAL_STACKS: GoalStack[] = [
  {
    id: '3d-worlds',
    label: '3D & Worlds',
    shortLabel: '3D & Worlds',
    cardTitle: 'The 3D stack',
    cardSubtitle: 'From the first idea to the final render.',
    artwork: './images/stack-3d.jpg',
    artworkAlt:
      'Minimalist stone sphere on a plinth beside a brutalist concrete arch overlooking misty mountains at sunrise',
    workflow: [
      {
        stepNumber: '01',
        stage: 'Create',
        toolId: 'blender',
        alternativeIds: ['blockbench', 'magicavoxel', 'freecad'],
      },
      {
        stepNumber: '02',
        stage: 'Texture',
        toolId: 'ambientcg',
        alternativeIds: ['poly-haven', 'material-maker'],
      },
      {
        stepNumber: '03',
        stage: 'Light',
        toolId: 'cloud-atlas',
        alternativeIds: ['poly-haven'],
      },
      {
        stepNumber: '04',
        stage: 'Render',
        toolId: 'blender-cycles',
        alternativeIds: ['luxcorerender'],
      },
    ],
  },
  {
    id: 'film-motion',
    label: 'Film & Motion',
    shortLabel: 'Film & Motion',
    cardTitle: 'The Film & Motion stack',
    cardSubtitle: 'From rough cut and motion graphics to final master.',
    artwork: './images/stack-film.jpg',
    artworkAlt:
      'Sunlit brutalist studio interior with a warm diagonal shaft of morning projector light across plaster',
    workflow: [
      {
        stepNumber: '01',
        stage: 'Edit & Grade',
        toolId: 'davinci-resolve',
        alternativeIds: ['kdenlive', 'shotcut'],
      },
      {
        stepNumber: '02',
        stage: 'Animate',
        toolId: 'friction',
        alternativeIds: ['cavalry', 'opentoonz', 'natron'],
      },
      {
        stepNumber: '03',
        stage: 'Sound',
        toolId: 'audacity',
        alternativeIds: ['freesound'],
      },
      {
        stepNumber: '04',
        stage: 'Deliver',
        toolId: 'handbrake',
        alternativeIds: ['ffmpeg', 'obs-studio'],
      },
    ],
  },
  {
    id: 'design-illustration',
    label: 'Design & Illustration',
    shortLabel: 'Design & Illustration',
    cardTitle: 'The Design stack',
    cardSubtitle: 'From early wireframes and vectors to finished type.',
    artwork: './images/stack-design.jpg',
    artworkAlt:
      'Archival cotton paper sheets, a matte black prism, and a brushed steel drafting ruler in morning light',
    workflow: [
      {
        stepNumber: '01',
        stage: 'Interface',
        toolId: 'penpot',
        alternativeIds: ['figma', 'excalidraw'],
      },
      {
        stepNumber: '02',
        stage: 'Vector',
        toolId: 'inkscape',
        alternativeIds: ['lucide'],
      },
      {
        stepNumber: '03',
        stage: 'Paint & Photo',
        toolId: 'krita',
        alternativeIds: ['gimp', 'photopea', 'darktable'],
      },
      {
        stepNumber: '04',
        stage: 'Typography',
        toolId: 'google-fonts',
        alternativeIds: ['fontshare', 'scribus'],
      },
    ],
  },
  {
    id: 'game-development',
    label: 'Game Development',
    shortLabel: 'Game Development',
    cardTitle: 'The Game Dev stack',
    cardSubtitle: 'From playable prototype to shipped cross-platform build.',
    artwork: './images/stack-games.jpg',
    artworkAlt:
      'Stepped travertine sandstone citadel and geometric bridge overlooking a misty slate-blue canyon at dawn',
    workflow: [
      {
        stepNumber: '01',
        stage: 'Engine',
        toolId: 'godot',
        alternativeIds: ['unreal-engine', 'bevy', 'defold', 'gdevelop'],
      },
      {
        stepNumber: '02',
        stage: 'Sprites & Art',
        toolId: 'pixelorama',
        alternativeIds: ['kenney-assets'],
      },
      {
        stepNumber: '03',
        stage: 'Levels',
        toolId: 'tiled',
        alternativeIds: ['ldtk', 'twine'],
      },
      {
        stepNumber: '04',
        stage: 'Audio',
        toolId: 'lmms',
        alternativeIds: ['vital', 'jsfxr'],
      },
    ],
  },
];
