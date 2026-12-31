"use client";

import { Navbar } from "@/components/navbar";
import { useParams } from "next/navigation";
import { useBoard } from "@/lib/hooks/useBoards";

const BoardPage = () => {
  const { id } = useParams<{ id: string }>();
  const { board } = useBoard(id);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar boardTitle={board?.title} />
    </div>
  );
};

export default BoardPage;
