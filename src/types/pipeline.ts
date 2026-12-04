export type PipelineStage = {
  id: 'spec' | 'research' | 'synthesize' | 'plan' | 'build' | 'qa';
  skill: string;
  name: string;
  role: string;
  reads: string[];
  writes: string[];
  detail: string;
};
