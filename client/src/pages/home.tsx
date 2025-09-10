import { useState, useEffect } from "react";
import { StickyNote } from "lucide-react";
import { Memo } from "@shared/schema";
import { loadMemos, saveMemos } from "@/lib/memo-storage";
import { SearchBar } from "@/components/search-bar";
import { MemoInput } from "@/components/memo-input";
import { MemoList } from "@/components/memo-list";
import { ThemeToggle } from "@/components/theme-toggle";
import { InstallButton } from "@/components/install-button";

export default function Home() {
  const [memos, setMemos] = useState<Memo[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredMemos, setFilteredMemos] = useState<Memo[]>([]);

  useEffect(() => {
    const savedMemos = loadMemos();
    setMemos(savedMemos);
    setFilteredMemos(savedMemos);
  }, []);

  useEffect(() => {
    const filtered = memos.filter(memo =>
      memo.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredMemos(filtered);
  }, [memos, searchQuery]);

  const handleAddMemo = (newMemo: Memo) => {
    const updatedMemos = [newMemo, ...memos];
    setMemos(updatedMemos);
    saveMemos(updatedMemos);
  };

  const handleDeleteMemo = (memoId: string) => {
    const updatedMemos = memos.filter(memo => memo.id !== memoId);
    setMemos(updatedMemos);
    saveMemos(updatedMemos);
  };

  const handleUpdateMemo = (updatedMemo: Memo) => {
    const updatedMemos = memos.map(memo =>
      memo.id === updatedMemo.id ? updatedMemo : memo
    );
    setMemos(updatedMemos);
    saveMemos(updatedMemos);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary rounded-lg">
                <StickyNote className="text-primary-foreground text-xl" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">개인용 메모장</h1>
                <p className="text-sm text-muted-foreground">Personal Notes App</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-sm text-muted-foreground hidden sm:block">
                <span data-testid="memo-count">총 {memos.length}개의 메모</span>
              </div>
              <InstallButton />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-6xl">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        
        <MemoInput onAddMemo={handleAddMemo} />
        
        <MemoList
          memos={filteredMemos}
          onDeleteMemo={handleDeleteMemo}
          onUpdateMemo={handleUpdateMemo}
          searchQuery={searchQuery}
        />
      </main>

      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-6 right-6 sm:hidden">
        <button 
          className="inline-flex items-center justify-center rounded-full text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-14 w-14 shadow-lg"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          data-testid="button-scroll-top"
        >
          <StickyNote className="text-lg" />
        </button>
      </div>
    </div>
  );
}
