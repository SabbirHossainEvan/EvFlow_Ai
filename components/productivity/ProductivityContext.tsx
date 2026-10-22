import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Priority } from "../tasks/PriorityBadge";

export type ProductivityTask = {
  id: string;
  title: string;
  priority: Priority;
  dueLabel: string;
  completed: boolean;
  description?: string;
  dueDate?: string;
  category?: string;
  reminder?: boolean;
};

export type ProductivityHabit = {
  id: string;
  title: string;
  detail: string;
  streak: number;
  completedToday: boolean;
};

export type ProductivityNote = { id: string; title: string; body: string; tags: string[]; pinned: boolean; createdAt: string; updatedAt: string };

type ProductivityContextValue = {
  tasks: ProductivityTask[];
  habits: ProductivityHabit[];
  notes: ProductivityNote[];
  completedTasks: number;
  focusMinutes: number;
  focusSecondsLeft: number;
  focusActive: boolean;
  toggleTask: (id: string) => void;
  addTask: (task: Omit<ProductivityTask, "id" | "completed">) => void;
  updateTask: (id: string, task: Omit<ProductivityTask, "id" | "completed">) => void;
  deleteTask: (id: string) => void;
  toggleHabit: (id: string) => void;
  addHabit: (title: string, detail: string) => void;
  addNote: (title: string, body: string) => void;
  createNote: (title: string, body: string, tags?: string[]) => string;
  updateNote: (id: string, title: string, body: string, tags: string[]) => void;
  deleteNote: (id: string) => void;
  toggleNotePin: (id: string) => void;
  toggleFocus: () => void;
};

const ProductivityContext = createContext<ProductivityContextValue | null>(null);

const initialTasks: ProductivityTask[] = [
  { id: "task-1", title: "Review today’s priorities", priority: "High", dueLabel: "9:30 AM", completed: true },
  { id: "task-2", title: "Finish product wireframes", priority: "High", dueLabel: "11:00 AM", completed: false },
  { id: "task-3", title: "Reply to project updates", priority: "Medium", dueLabel: "1:30 PM", completed: false },
  { id: "task-4", title: "Read for 20 minutes", priority: "Low", dueLabel: "Anytime", completed: false },
];

const initialHabits: ProductivityHabit[] = [
  { id: "habit-1", title: "Morning journaling", detail: "Start the day with intention", streak: 6, completedToday: true },
  { id: "habit-2", title: "Move your body", detail: "A little movement counts", streak: 3, completedToday: false },
  { id: "habit-3", title: "Read 10 pages", detail: "Make steady progress", streak: 12, completedToday: false },
];

export function ProductivityProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [habits, setHabits] = useState(initialHabits);
  const [notes, setNotes] = useState<ProductivityNote[]>([]);
  const [focusMinutes, setFocusMinutes] = useState(68);
  const [focusSecondsLeft, setFocusSecondsLeft] = useState(25 * 60);
  const [focusActive, setFocusActive] = useState(false);

  useEffect(() => {
    if (!focusActive) return;
    const timer = setTimeout(() => {
      if (focusSecondsLeft <= 1) {
        setFocusActive(false);
        setFocusMinutes((minutes) => minutes + 25);
        setFocusSecondsLeft(25 * 60);
      } else {
        setFocusSecondsLeft(focusSecondsLeft - 1);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [focusActive, focusSecondsLeft]);

  const value = useMemo<ProductivityContextValue>(() => ({
    tasks,
    habits,
    notes,
    completedTasks: tasks.filter((task) => task.completed).length,
    focusMinutes,
    focusSecondsLeft,
    focusActive,
    toggleTask: (id) => setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task)),
    addTask: (task) => setTasks((current) => [...current, { ...task, id: `task-${Date.now()}`, completed: false }]),
    updateTask: (id, task) => setTasks((current) => current.map((item) => item.id === id ? { ...item, ...task } : item)),
    deleteTask: (id) => setTasks((current) => current.filter((item) => item.id !== id)),
    toggleHabit: (id) => setHabits((current) => current.map((habit) => habit.id === id ? { ...habit, completedToday: !habit.completedToday, streak: Math.max(0, habit.streak + (habit.completedToday ? -1 : 1)) } : habit)),
    addHabit: (title, detail) => setHabits((current) => [...current, { id: `habit-${Date.now()}`, title, detail, streak: 0, completedToday: false }]),
    addNote: (title, body) => setNotes((current) => { const now = new Date().toISOString(); return [{ id: `note-${Date.now()}`, title, body, tags: [], pinned: false, createdAt: now, updatedAt: now }, ...current]; }),
    createNote: (title, body, tags = []) => {
      const now = new Date().toISOString();
      const id = `note-${Date.now()}`;
      setNotes((current) => [{ id, title, body, tags, pinned: false, createdAt: now, updatedAt: now }, ...current]);
      return id;
    },
    updateNote: (id, title, body, tags) => setNotes((current) => current.map((note) => note.id === id ? { ...note, title, body, tags, updatedAt: new Date().toISOString() } : note)),
    deleteNote: (id) => setNotes((current) => current.filter((note) => note.id !== id)),
    toggleNotePin: (id) => setNotes((current) => current.map((note) => note.id === id ? { ...note, pinned: !note.pinned, updatedAt: new Date().toISOString() } : note)),
    toggleFocus: () => setFocusActive((active) => !active),
  }), [tasks, habits, notes, focusMinutes, focusSecondsLeft, focusActive]);

  return <ProductivityContext.Provider value={value}>{children}</ProductivityContext.Provider>;
}

export function useProductivity() {
  const context = useContext(ProductivityContext);
  if (!context) throw new Error("useProductivity must be used inside ProductivityProvider");
  return context;
}
