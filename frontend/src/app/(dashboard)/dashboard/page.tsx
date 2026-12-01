
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  fetchTasks,
  addTask,
  editTask,
} from "@/services/task-api";
import type { Task, TaskStatus, TaskPriority } from "@/types/task";
import Dashboard from "@/components/dashboard/dashboard";

export default function DashboardPage() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = useCallback(async () => {
    try {
      setError("");
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load tasks"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function initialize() {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (!active) return;

      if (sessionError || !session) {
        router.replace("/login");
        return;
      }

      await loadTasks();
    }

    initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.replace("/login");
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [router, loadTasks]);

  async function handleCreateTask(input: {
    title: string;
    description: string;
    priority: TaskPriority;
    due_date: string | null;
  }) {
    const task = await addTask(input);
    setTasks((current) => [task, ...current]);
  }

  async function handleToggleTask(id: string) {
    const currentTask = tasks.find((task) => task.id === id);

    if (!currentTask) return;

    const nextStatus: TaskStatus =
      currentTask.status === "completed" ? "pending" : "completed";

    const updatedTask = await editTask(id, {
      status: nextStatus,
    });

    setTasks((current) =>
      current.map((task) =>
        task.id === id ? updatedTask : task
      )
    );
  }

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError(error.message);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p>Loading your workspace...</p>
      </main>
    );
  }

  if (error && tasks.length === 0) {
    return (
      <main className="mx-auto max-w-3xl space-y-4 p-8">
        <h1 className="text-2xl font-bold">Unable to load TaskFlow</h1>
        <p className="text-red-500">{error}</p>

        <button
          onClick={loadTasks}
          className="rounded-lg bg-amber-600 px-4 py-2 text-white"
        >
          Try again
        </button>

        <button
          onClick={handleLogout}
          className="ml-2 rounded-lg border px-4 py-2"
        >
          Log out
        </button>
      </main>
    );
  }

  return (
    <>
      {error && (
        <div role="alert" className="px-6 pt-4 text-sm text-red-500">
          {error}
        </div>
      )}

      <Dashboard
        tasks={tasks}
        onCreateTask={handleCreateTask}
        onToggleTask={handleToggleTask}
      />
    </>
  );
}
