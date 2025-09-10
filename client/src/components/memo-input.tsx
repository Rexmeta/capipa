import { useState } from "react";
import { Plus } from "lucide-react";
import { Memo, FileAttachment } from "@shared/schema";
import { FileUploader } from "./file-uploader";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { generateId } from "@/lib/memo-storage";

interface MemoInputProps {
  onAddMemo: (memo: Memo) => void;
}

export function MemoInput({ onAddMemo }: MemoInputProps) {
  const [content, setContent] = useState("");
  const [files, setFiles] = useState<FileAttachment[]>([]);

  const handleSubmit = () => {
    if (!content.trim()) return;

    const now = new Date().toISOString();
    const newMemo: Memo = {
      id: generateId(),
      content: content.trim(),
      createdAt: now,
      updatedAt: now,
      files: [...files],
    };

    onAddMemo(newMemo);
    setContent("");
    setFiles([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handlePaste = async (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.indexOf('image') !== -1) {
        e.preventDefault();
        const file = item.getAsFile();
        if (file) {
          const fileAttachment = await convertFileToAttachment(file);
          setFiles(prev => [...prev, fileAttachment]);
        }
      }
    }
  };

  const convertFileToAttachment = async (file: File): Promise<FileAttachment> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve({
          id: generateId(),
          name: file.name,
          size: file.size,
          type: file.type,
          url: reader.result as string,
          lastModified: file.lastModified,
        });
      };
      reader.readAsDataURL(file);
    });
  };

  return (
    <div className="mb-8">
      <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-card-foreground">새 메모 작성</h2>
        
        <FileUploader
          files={files}
          onFilesChange={setFiles}
        />

        <div className="space-y-4">
          <Textarea 
            placeholder="메모를 입력하세요... (Ctrl+V로 붙여넣기 가능, Ctrl+Enter로 저장)"
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            className="min-h-[120px] resize-none"
            data-testid="textarea-memo-content"
          />
          
          <div className="flex justify-between items-center">
            <div className="text-xs text-muted-foreground">
              <span>Markdown 지원 • 코드 하이라이팅 포함</span>
            </div>
            <Button 
              onClick={handleSubmit}
              disabled={!content.trim()}
              data-testid="button-add-memo"
            >
              <Plus className="mr-2 h-4 w-4" />
              메모 추가
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
