export interface BossRushStage {
  stage: number;
  map: string;
  boss: string;
  towers: string[];
  removed: string[];
  relics: string[];
  newRelic: string | null;
}

export interface BossRushResult {
  seed: string;
  numericSeed: number;
  hero: string | null;
  availableTowers: string[];
  stages: BossRushStage[];
}

export interface TowerSetting {
  chance?: number;         Chance?: number;
  canPopLead?: boolean;    CanPopLead?: boolean;
  canPopCamo?: boolean;    CanPopCamo?: boolean;
  isCheapTower?: boolean;  IsCheapTower?: boolean;
}

export interface BossSpecialEntry {
  Primary?: string[] | null;
  Military?: string[] | null;
  Magic?: string[] | null;
  Support?: string[] | null;
  AllTowers?: string[] | null;
}

export interface BossRushSettings {
  StageScores: number[];
  RandomSettings: {
    MapDifficultyChances: Partial<Record<"Beginner" | "Intermediate" | "Advanced" | "Expert", number>>[];
    FinalStageTowerCount: number;
    StageTowerIncrement: number;
    AvailableBosses: string[];
    BannedMaps: string[] | null;
    BannedRelics: string[] | null;
    BannedHeroes: string[] | null;
    BannedTowers: string[] | null;
    RelicChances: Record<string, number>;
    HeroChances: Record<string, number>;
    TowerSettings: Record<string, TowerSetting>;
    BossSpecialTowers: Record<string, BossSpecialEntry[]>;
  };
  Overrides?: {
    Hero?: string | null;
    BaseTowerSet?: string[] | null;
  } | null;
}
