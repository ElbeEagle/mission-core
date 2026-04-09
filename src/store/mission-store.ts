"use client";

import { create } from "zustand";

import {
  ACTIVE_NODE,
  LOG_SNAPSHOT,
  RESOURCE_BASELINE,
  TECH_TREE_SNAPSHOT,
} from "@/lib/constants/mock-data";
import { MissionLogEntry, ResourcePool, TechNode } from "@/types/domain";

interface MissionState {
  resources: ResourcePool;
  activeNode: string;
  activeBuff: string;
  projects: TechNode[];
  logs: MissionLogEntry[];
  updateResources: (delta: Partial<ResourcePool>) => void;
  appendLog: (entry: MissionLogEntry) => void;
}

export const useMissionStore = create<MissionState>((set) => ({
  resources: RESOURCE_BASELINE,
  activeNode: ACTIVE_NODE.name,
  activeBuff: ACTIVE_NODE.buff ?? "No active buff",
  projects: TECH_TREE_SNAPSHOT,
  logs: LOG_SNAPSHOT,
  updateResources: (delta) =>
    set((state) => ({
      resources: {
        AP: state.resources.AP + (delta.AP ?? 0),
        SC: state.resources.SC + (delta.SC ?? 0),
        PR: state.resources.PR + (delta.PR ?? 0),
        IN: state.resources.IN + (delta.IN ?? 0),
      },
    })),
  appendLog: (entry) =>
    set((state) => ({
      logs: [entry, ...state.logs].slice(0, 40),
    })),
}));
