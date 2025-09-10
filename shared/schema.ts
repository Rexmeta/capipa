import { z } from "zod";

export const fileSchema = z.object({
  id: z.string(),
  name: z.string(),
  size: z.number(),
  type: z.string(),
  url: z.string(),
  lastModified: z.number(),
});

export const memoSchema = z.object({
  id: z.string(),
  content: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  files: z.array(fileSchema).default([]),
});

export const insertMemoSchema = memoSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type Memo = z.infer<typeof memoSchema>;
export type InsertMemo = z.infer<typeof insertMemoSchema>;
export type FileAttachment = z.infer<typeof fileSchema>;
