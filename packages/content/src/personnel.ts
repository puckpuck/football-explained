/** Share of plays by group. The numbers are PFF averages for the 2025 season. See `sources.ts`. */
export const PERSONNEL_SEASON = 2025;

export interface OffensePersonnel {
  /** Running backs, then tight ends, as in "12". */
  code: string;
  formationId: string;
  backs: number;
  ends: number;
  receivers: number;
  /** Percent of plays. Missing when PFF's table gives no percentage. */
  share?: number;
}

export interface DefensePackage {
  name: string;
  formationId: string;
  /** Defensive backs. */
  backs: number;
  share: number;
}

const SHARE: Record<string, number> = { "11": 58.1, "12": 24.3, "21": 6.9, "22": 3.0 };

export const OFFENSE_PERSONNEL: OffensePersonnel[] = ["11", "12", "21", "22", "13", "10", "23"].map(
  (code) => {
    const [backs, ends] = [Number(code[0]), Number(code[1])];
    return {
      code,
      formationId: `${code}-personnel`,
      backs,
      ends,
      receivers: 5 - backs - ends,
      share: SHARE[code],
    };
  },
);

export const DEFENSE_PACKAGES: DefensePackage[] = [
  { name: "Nickel", formationId: "nickel-4-2-5", backs: 5, share: 59.0 },
  { name: "Base", formationId: "4-3-over", backs: 4, share: 29.6 },
  { name: "Dime", formationId: "dime", backs: 6, share: 9.4 },
];
