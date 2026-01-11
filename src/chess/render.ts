export type PieceCode = string;

export const files = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;
export const ranks = [8, 7, 6, 5, 4, 3, 2, 1] as const; // de arriba a abajo

export function squareKey(file: string, rank: number): string {
  return `${file}${rank}`;
}

const unicodeMap: Record<string, string> = {
  wK: "♔",
  wQ: "♕",
  wR: "♖",
  wB: "♗",
  wN: "♘",
  wP: "♙",
  bK: "♚",
  bQ: "♛",
  bR: "♜",
  bB: "♝",
  bN: "♞",
  bP: "♟",
};

export function pieceToUnicode(code?: PieceCode): string {
  if (!code) return "";
  return unicodeMap[code] ?? "";
}