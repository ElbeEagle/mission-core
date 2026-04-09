import { MapNode, MissionLogEntry, ResourcePool, TechNode } from "@/types/domain";

export const RESOURCE_BASELINE: ResourcePool = {
  AP: 100,
  SC: 415,
  PR: 262,
  IN: 118,
};

export const ACTIVE_NODE: MapNode = {
  id: "japan",
  name: "Japan",
  type: "active",
  buff: "Cross-Cultural Insight +20%",
};

export const OBSERVATION_NODES: MapNode[] = [
  { id: "hk-observe", name: "Hong Kong Evolution", type: "observation" },
  { id: "tw-observe", name: "Taiwan Allocation Model", type: "observation" },
];

export const TECH_TREE_SNAPSHOT: TechNode[] = [
  {
    id: "phd-solver",
    title: "Neural-Symbolic Solver (PhD)",
    tier: 1,
    status: "in_progress",
    progress: 68,
    prerequisites: ["master-cs"],
    buff: "Academic Prestige",
  },
  {
    id: "aus-pr",
    title: "Australia PR Province",
    tier: 2,
    status: "locked",
    progress: 12,
    prerequisites: ["phd-solver"],
    buff: "Remove Survival Anxiety Debuff",
  },
];

export const LOG_SNAPSHOT: MissionLogEntry[] = [
  {
    id: "log-1",
    timestamp: "2026-04-08 08:20",
    message: "Boot sequence complete. HUD synchronization stable.",
  },
  {
    id: "log-2",
    timestamp: "2026-04-08 10:15",
    message: "Branch merge completed. AP -20, SC +12.",
  },
  {
    id: "log-3",
    timestamp: "2026-04-08 11:05",
    message: "Macro observation protocol queued for HK/TW model.",
  },
];
