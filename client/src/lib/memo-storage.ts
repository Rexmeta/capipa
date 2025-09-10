import { Memo } from "@shared/schema";

const STORAGE_KEY = "personal-memos";

export function loadMemos(): Memo[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Failed to load memos:", error);
    return [];
  }
}

export function saveMemos(memos: Memo[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
  } catch (error) {
    console.error("Failed to save memos:", error);
  }
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
