/** Fortune content shapes (one locale per file). */

/** Xin xăm grades, best → most cautionary: Thượng Thượng, Thượng Cát, Trung Cát, Trung Bình, Hạ Hạ */
export type LotGrade = 'supreme' | 'great' | 'good' | 'fair' | 'caution';

export interface FortuneLot {
  /** 1..32 */
  number: number;
  grade: LotGrade;
  /** Poetic name of the lot, 2–5 words */
  title: string;
  /** Four-line verse */
  verse: [string, string, string, string];
  /** 2 sentences: what the verse is saying */
  meaning: string;
  /** One sentence each */
  career: string;
  wealth: string;
  love: string;
  family: string;
  /** Gentle well-being note — never medical advice */
  health: string;
  /** One sentence of guidance */
  advice: string;
}

export interface OracleAnswer {
  tone: 'yes' | 'no' | 'maybe';
  /** Short, cryptic, ≤ 60 chars */
  text: string;
}
