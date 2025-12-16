"use client";

import { useState } from "react";
import { useScaffoldReadContract, useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

export default function Dashboard() {
  const { data: tasksCount } = useScaffoldReadContract({
    contractName: "YourContract",
    functionName: "getTasksCount",
    watch: true,
  });

  const [taskText, setTaskText] = useState("");
  const [taskId, setTaskId] = useState("");

  const { writeContractAsync } = useScaffoldWriteContract("YourContract");

  return (
    <div className="flex flex-col items-center pt-10 gap-6">
      <h1 className="text-3xl font-bold mb-6">📝 TODO Dashboard</h1>

      <div className="bg-base-200 p-6 rounded-xl w-full max-w-md">
        <p className="font-medium mb-2">Toplam Görev Sayısı:</p>

        <div className="text-2xl font-bold mb-6">{tasksCount !== undefined ? Number(tasksCount) : "––"}</div>

        <input
          type="text"
          placeholder="Yeni görev"
          className="input input-bordered w-full mb-2"
          value={taskText}
          onChange={e => setTaskText(e.target.value)}
        />

        <button
          className="btn btn-primary w-full mb-4"
          onClick={async () => {
            if (!taskText) return;

            await writeContractAsync({
              functionName: "addTask",
              args: [taskText],
            });

            setTaskText("");
          }}
        >
          ➕ Görev Ekle
        </button>

        <input
          type="number"
          placeholder="Görev ID"
          className="input input-bordered w-full mb-2"
          value={taskId}
          onChange={e => setTaskId(e.target.value)}
        />

        <button
          className="btn btn-secondary w-full"
          onClick={async () => {
            if (taskId === "") return;

            await writeContractAsync({
              functionName: "toggleTask",
              args: [BigInt(taskId)],
            });

            setTaskId("");
          }}
        >
          🔁 Görevi Tamamla / Geri Al
        </button>
      </div>
    </div>
  );
}
