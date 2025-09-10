import { type Memo, type InsertMemo } from "@shared/schema";
import { randomUUID } from "crypto";

// Storage interface for memo operations
export interface IStorage {
  getMemo(id: string): Promise<Memo | undefined>;
  getMemos(): Promise<Memo[]>;
  createMemo(memo: InsertMemo): Promise<Memo>;
  updateMemo(id: string, memo: Partial<Memo>): Promise<Memo | undefined>;
  deleteMemo(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private memos: Map<string, Memo>;

  constructor() {
    this.memos = new Map();
  }

  async getMemo(id: string): Promise<Memo | undefined> {
    return this.memos.get(id);
  }

  async getMemos(): Promise<Memo[]> {
    return Array.from(this.memos.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createMemo(insertMemo: InsertMemo): Promise<Memo> {
    const id = randomUUID();
    const now = new Date().toISOString();
    const memo: Memo = { 
      ...insertMemo, 
      id, 
      createdAt: now, 
      updatedAt: now 
    };
    this.memos.set(id, memo);
    return memo;
  }

  async updateMemo(id: string, updateData: Partial<Memo>): Promise<Memo | undefined> {
    const existing = this.memos.get(id);
    if (!existing) return undefined;
    
    const updated: Memo = {
      ...existing,
      ...updateData,
      updatedAt: new Date().toISOString(),
    };
    this.memos.set(id, updated);
    return updated;
  }

  async deleteMemo(id: string): Promise<boolean> {
    return this.memos.delete(id);
  }
}

export const storage = new MemStorage();
