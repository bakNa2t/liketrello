"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";

import { Board } from "../supabase/models";
import { useSupabase } from "../supabase/SupabaseProvider";
import { BoardDataService } from "../services";

export function useBoards() {
  const { user } = useUser();
  const { supabase } = useSupabase();
  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function createBoard(boardData: {
    title: string;
    description?: string;
    color?: string;
  }) {
    if (!user) throw new Error("User not authenticated");

    try {
      const newBoard = await BoardDataService.createBoardWithDefaultColumns(
        supabase!,
        {
          ...boardData,
          userId: user.id,
        },
      );

      setBoards((prev) => [newBoard, ...prev]);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to create board.",
      );
    }
  }

  return { boards, loading, error, createBoard };
}
