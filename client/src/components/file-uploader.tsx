import { useRef } from "react";
import { CloudUpload, X, FileImage, Download } from "lucide-react";
import { FileAttachment } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { generateId } from "@/lib/memo-storage";
import { formatFileSize } from "@/lib/file-utils";

interface FileUploaderProps {
  files: FileAttachment[];
  onFilesChange: (files: FileAttachment[]) => void;
}

export function FileUploader({ files, onFilesChange }: FileUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;

    const newFiles: FileAttachment[] = [];
    
    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      const fileAttachment = await convertFileToAttachment(file);
      newFiles.push(fileAttachment);
    }

    onFilesChange([...files, ...newFiles]);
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

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
  };

  const removeFile = (fileId: string) => {
    onFilesChange(files.filter(file => file.id !== fileId));
  };

  const downloadFile = (file: FileAttachment) => {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="mb-4">
      <div 
        className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer bg-background"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        data-testid="file-drop-zone"
      >
        <div className="flex flex-col items-center space-y-2">
          <div className="p-3 bg-muted rounded-full">
            <CloudUpload className="h-6 w-6 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">파일을 드래그하거나 클릭하여 첨부</p>
            <p className="text-xs text-muted-foreground">이미지, 문서 등 모든 파일 형식 지원</p>
          </div>
        </div>
        <input 
          ref={fileInputRef}
          type="file" 
          multiple 
          className="hidden" 
          onChange={(e) => handleFileSelect(e.target.files)}
          data-testid="input-file-upload"
        />
      </div>
      
      {files.length > 0 && (
        <div className="mt-3 space-y-2">
          {files.map((file) => (
            <div key={file.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary rounded">
                  <FileImage className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {file.type.startsWith('image/') && (
                  <img 
                    src={file.url} 
                    alt={file.name}
                    className="w-12 h-12 object-cover rounded border border-border"
                    data-testid={`image-preview-${file.id}`}
                  />
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadFile(file)}
                  data-testid={`button-download-${file.id}`}
                >
                  <Download className="h-3 w-3" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => removeFile(file.id)}
                  data-testid={`button-remove-file-${file.id}`}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
