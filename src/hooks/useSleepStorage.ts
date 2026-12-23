"use client";

import { useSyncExternalStore } from "react";
import {
  WEARABLE_STORAGE_KEY,
  getWearableById,
  type WearableId,
} from "@/data/wearables";
import {
  DEFAULT_DIARY_ENTRIES,
  type DiaryEntry,
} from "@/data/sleepAiData";

const PLAN_STORAGE_KEY = "son_wellness_7day_plan";
const DIARY_STORAGE_KEY = "son_wellness_sleep_diary";
const CHANGE_EVENT = "son-wellness-storage-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function notifyChange() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function getWearableSnapshot(): WearableId | null {
  try {
    const raw = window.localStorage.getItem(WEARABLE_STORAGE_KEY) as WearableId | null;
    return raw && getWearableById(raw) ? raw : null;
  } catch {
    return null;
  }
}

function getServerWearableSnapshot(): WearableId | null {
  return null;
}

export function useWearableStorage(): [
  WearableId | null,
  (next: WearableId | null) => void,
] {
  const connectedId = useSyncExternalStore(
    subscribe,
    getWearableSnapshot,
    getServerWearableSnapshot
  );

  const setConnectedId = (next: WearableId | null) => {
    try {
      if (next) {
        window.localStorage.setItem(WEARABLE_STORAGE_KEY, next);
      } else {
        window.localStorage.removeItem(WEARABLE_STORAGE_KEY);
      }
      notifyChange();
    } catch {
      // Ignore private mode storage errors
    }
  };

  return [connectedId, setConnectedId];
}

function getPlanSnapshot(): string {
  try {
    return window.localStorage.getItem(PLAN_STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerPlanSnapshot(): string {
  return "[]";
}

export function useSevenDayPlanStorage(): {
  completedDays: number[];
  toggleDay: (day: number) => void;
  resetPlan: () => void;
} {
  const raw = useSyncExternalStore(
    subscribe,
    getPlanSnapshot,
    getServerPlanSnapshot
  );

  let completedDays: number[] = [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) completedDays = parsed;
  } catch {
    completedDays = [];
  }

  const toggleDay = (day: number) => {
    const next = completedDays.includes(day)
      ? completedDays.filter((d) => d !== day)
      : [...completedDays, day];
    try {
      window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(next));
      notifyChange();
    } catch {
      // Ignore
    }
  };

  const resetPlan = () => {
    try {
      window.localStorage.removeItem(PLAN_STORAGE_KEY);
      notifyChange();
    } catch {
      // Ignore
    }
  };

  return { completedDays, toggleDay, resetPlan };
}

function getDiarySnapshot(): string {
  try {
    return window.localStorage.getItem(DIARY_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function getServerDiarySnapshot(): string {
  return "";
}

export function useSleepDiaryStorage(): {
  entries: DiaryEntry[];
  addEntry: (entry: DiaryEntry) => void;
  resetDiary: () => void;
} {
  const raw = useSyncExternalStore(
    subscribe,
    getDiarySnapshot,
    getServerDiarySnapshot
  );

  let entries: DiaryEntry[] = DEFAULT_DIARY_ENTRIES;
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        entries = parsed;
      }
    } catch {
      entries = DEFAULT_DIARY_ENTRIES;
    }
  }

  const addEntry = (entry: DiaryEntry) => {
    const next = [entry, ...entries].slice(0, 10);
    try {
      window.localStorage.setItem(DIARY_STORAGE_KEY, JSON.stringify(next));
      notifyChange();
    } catch {
      // Ignore storage errors
    }
  };

  const resetDiary = () => {
    try {
      window.localStorage.removeItem(DIARY_STORAGE_KEY);
      notifyChange();
    } catch {
      // Ignore
    }
  };

  return { entries, addEntry, resetDiary };
}
