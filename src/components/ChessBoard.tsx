import React from "react";

import { files, ranks, pieceToUnicode, squareKey } from "../chess/render";

type Props = {
  board: Record<string, string>;
  selected?: string | null;
  onSquareClick?: (square: string) => void;
};

export function ChessBoard({ board, selected, onSquareClick }: Props) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(8, 56px)",
        gridTemplateRows: "repeat(8, 56px)",
        border: "2px solid #222",
        width: 8 * 56,
      }}
    >
      {ranks.flatMap((rank, rIdx) =>
        files.map((file, fIdx) => {
          const isDark = (rIdx + fIdx) % 2 === 1;
          const key = squareKey(file, rank);
          const piece = board[key];
          const isSelected = key === selected;
          return (
            <div
              key={key}
              onClick={() => onSquareClick?.(key)}
              title={key}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 34,
                userSelect: "none",
                background: isDark ? "#769656" : "#eeeed2",
                outline: isSelected ? "3px solid #111" : undefined,
                cursor: "pointer",
              }}
            >
              {pieceToUnicode(piece)}
            </div>
          );
        })
      )}
    </div>
  );
}
