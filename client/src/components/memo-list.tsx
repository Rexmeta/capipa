import { Copy, Trash2, Paperclip, Code, Download, Search } from "lucide-react";
import { Memo } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { formatDate } from "@/lib/file-utils";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark, oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "@/components/theme-provider";

interface MemoListProps {
  memos: Memo[];
  onDeleteMemo: (memoId: string) => void;
  onUpdateMemo: (memo: Memo) => void;
  searchQuery: string;
}

export function MemoList({ memos, onDeleteMemo, onUpdateMemo, searchQuery }: MemoListProps) {
  const { toast } = useToast();
  const { theme } = useTheme();

  const copyToClipboard = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      toast({
        title: "복사 완료",
        description: "메모가 클립보드에 복사되었습니다.",
      });
    } catch (err) {
      toast({
        title: "복사 실패",
        description: "클립보드 복사에 실패했습니다.",
        variant: "destructive",
      });
    }
  };

  const deleteMemo = (memoId: string) => {
    if (window.confirm("정말로 이 메모를 삭제하시겠습니까?")) {
      onDeleteMemo(memoId);
      toast({
        title: "삭제 완료",
        description: "메모가 삭제되었습니다.",
      });
    }
  };

  const downloadFile = (file: any) => {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isCodeBlock = (content: string) => {
    return content.includes('```') || content.includes('    ') || 
           /^[A-Za-z].*[{}();]/.test(content.trim());
  };

  if (memos.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">저장된 메모</h2>
          <div className="text-sm text-muted-foreground">
            <span data-testid="filtered-memo-count">0개 메모</span>
          </div>
        </div>
        
        {searchQuery ? (
          <div className="text-center py-12">
            <div className="p-4 bg-muted rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Search className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">검색 결과가 없습니다</h3>
            <p className="text-muted-foreground text-sm">다른 키워드로 검색해보세요</p>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="p-4 bg-muted rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Copy className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">아직 작성된 메모가 없습니다</h3>
            <p className="text-muted-foreground text-sm">첫 번째 메모를 작성해보세요</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">저장된 메모</h2>
        <div className="text-sm text-muted-foreground">
          <span data-testid="filtered-memo-count">{memos.length}개 메모</span>
        </div>
      </div>

      {memos.map((memo) => (
        <div key={memo.id} className="rounded-lg border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {formatDate(memo.createdAt)}
                </span>
                {memo.files.length > 0 && (
                  <span className="text-xs text-accent bg-accent/10 px-2 py-1 rounded">
                    <Paperclip className="inline h-3 w-3 mr-1" />
                    첨부파일 {memo.files.length}개
                  </span>
                )}
                {isCodeBlock(memo.content) && (
                  <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded">
                    <Code className="inline h-3 w-3 mr-1" />
                    코드 스니펫
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(memo.content)}
                data-testid={`button-copy-${memo.id}`}
                title="복사"
              >
                <Copy className="h-3 w-3" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => deleteMemo(memo.id)}
                className="border-destructive/50 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                data-testid={`button-delete-${memo.id}`}
                title="삭제"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>

          <div className="prose prose-sm max-w-none text-card-foreground dark:prose-invert">
            <ReactMarkdown
              components={{
                code({ className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  const isInline = !match;
                  
                  return !isInline ? (
                    <SyntaxHighlighter
                      style={theme === 'dark' ? oneDark : oneLight}
                      language={match[1]}
                      PreTag="div"
                      className="rounded-md"
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {memo.content}
            </ReactMarkdown>
          </div>

          {memo.files.length > 0 && (
            <div className="mt-4 space-y-3">
              {memo.files.map((file) => (
                <div key={file.id} className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center space-x-3">
                    {file.type.startsWith('image/') ? (
                      <img 
                        src={file.url} 
                        alt={file.name}
                        className="w-20 h-20 object-cover rounded border border-border"
                        data-testid={`image-preview-${file.id}`}
                      />
                    ) : (
                      <div className="p-2 bg-primary rounded">
                        <Copy className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {file.type.startsWith('image/') ? '이미지 파일' : '첨부 파일'}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadFile(file)}
                      data-testid={`button-download-file-${file.id}`}
                    >
                      <Download className="h-3 w-3 mr-1" />
                      <span className="text-xs">다운로드</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
