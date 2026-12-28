export type CategoryId =
  | '3d-worlds'
  | 'film-motion'
  | 'design-illustration'
  | 'game-development';

export type AccessCategory =
  | 'open-source'
  | 'cc0'
  | 'free-no-paid'
  | 'free-with-paid';

export type Platform =
  | 'Windows'
  | 'macOS'
  | 'Linux'
  | 'Web'
  | 'Android';

export type ToolIconId =
  | 'blender'
  | 'cubes'
  | 'cloud'
  | 'cycles'
  | 'globe'
  | 'layers'
  | 'voxel'
  | 'cube-grid'
  | 'compass'
  | 'mesh'
  | 'camera'
  | 'scan'
  | 'film'
  | 'scissors'
  | 'motion'
  | 'pen-motion'
  | 'nodes'
  | 'broadcast'
  | 'waveform'
  | 'audio-lib'
  | 'transcode'
  | 'terminal'
  | 'video-stock'
  | 'layout'
  | 'pen-nib'
  | 'brush'
  | 'type'
  | 'image'
  | 'aperture'
  | 'book'
  | 'icons'
  | 'whiteboard'
  | 'gamepad'
  | 'pixel'
  | 'map'
  | 'synth'
  | 'engine'
  | 'package'
  | 'branch';

export interface Badge {
  label: string;
  tone: 'neutral' | 'paid-note';
}

export interface Resource {
  id: string;
  name: string;
  category: CategoryId;
  stage: string;
  shortDescription: string;
  url: string;
  sourceUrl?: string;
  icon: ToolIconId;
  platforms: Platform[];
  licenseName: string;
  accessCategory: AccessCategory;
  isOpenSource: boolean;
  hasOptionalPaid: boolean;
  badges: Badge[];
  accessNote: string;
  tags: string[];
}

export interface WorkflowStep {
  stepNumber: string;
  stage: string;
  toolId: string;
  alternativeIds: string[];
}

export interface GoalStack {
  id: CategoryId;
  label: string;
  shortLabel: string;
  cardTitle: string;
  cardSubtitle: string;
  artwork: string;
  artworkAlt: string;
  workflow: WorkflowStep[];
}
