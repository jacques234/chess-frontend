
export type GetBoardResponse = {
    gameId: string;
    status: string;
    turn: string;
    board: Record<string,string>;
}

export type CreateGameResponse = {
    gameId: string;
}

export type MakeMoveRequest = { from: string; to: string; promotion?: string | null };

const baseUrl = import.meta.env.VITE_API_BASE_URL as string;

async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} ${res.statusText} - ${text}`);
  }

  return (await res.json()) as T;
}

export async function createGame(): Promise<CreateGameResponse> {
  return http<CreateGameResponse>("/api/games", { method: "POST" });
}

export async function getBoard(gameId: string): Promise<GetBoardResponse> {
  return http<GetBoardResponse>(`/api/games/${gameId}/board`);
}

export async function makeMove(gameId: string, req: MakeMoveRequest): Promise<GetBoardResponse> {
  // el back devuelve {gameId,status,turn,board} compatible
  return http<GetBoardResponse>(`/api/games/${gameId}/moves`, {
    method: "POST",
    body: JSON.stringify(req),
  });
}