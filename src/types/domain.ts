export type ResourceKey = "AP" | "SC" | "PR" | "IN";

export interface ResourcePool {
  AP: number;
  SC: number;
  PR: number;
  IN: number;
}

export type ResourceDelta = ResourcePool;

export type TechNodeStatus = "locked" | "unlocked" | "in_progress" | "completed";

export interface TechNode {
  id: string;
  title: string;
  tier: 1 | 2 | 3;
  status: TechNodeStatus;
  progress: number;
  prerequisites: string[];
  buff?: string;
}

export interface MapNode {
  id: string;
  name: string;
  type: "active" | "observation";
  buff?: string;
}

export interface MissionLogEntry {
  id: string;
  timestamp: string;
  message: string;
}
