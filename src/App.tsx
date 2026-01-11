import { useEffect, useState } from "react";
import { ChessBoard } from "./components/ChessBoard";
import { createGame, getBoard,makeMove, type GetBoardResponse } from "./api/chessApi";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [game, setGame] = useState<GetBoardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  async function newGame() {
    setError(null);
    setLoading(true);
    try {
      const created = await createGame();
      const board = await getBoard(created.gameId);
      setGame(board);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  async function onSquareClick(square: string) {
    if (!game) return;

    // primer click: seleccionar origen si hay pieza
    if (!selected) {
      if (!game.board[square]) return; // no selecciones vacío (MVP)
      setSelected(square);
      return;
    }

    // segundo click: destino
    const from = selected;
    const to = square;
    setSelected(null);

    try {
      setLoading(true);
      const updated = await makeMove(game.gameId, { from, to });
      setGame(updated);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Auto-crear partida al cargar
    void newGame();
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, Arial" }}>
      <h1 style={{ marginTop: 0 }}>Chess</h1>

      <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
        <div>
          {game ? <ChessBoard board={game.board} selected={selected} onSquareClick={onSquareClick} /> : <div>No game loaded</div>}
        </div>

        <div style={{ minWidth: 260 }}>
          <button
            onClick={newGame}
            disabled={loading}
            style={{
              padding: "10px 12px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Creando..." : "Nueva partida"}
          </button>

          <div style={{ marginTop: 12 }}>
            {game && (
              <>
                <div>
                  <b>GameId:</b> {game.gameId}
                </div>
                <div>
                  <b>Status:</b> {game.status}
                </div>
                <div>
                  <b>Turn:</b> {game.turn}
                </div>
              </>
            )}
          </div>

          {error && (
            <div style={{ marginTop: 12, color: "crimson" }}>
              <b>Error:</b> {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
