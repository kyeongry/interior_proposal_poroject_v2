'use client';

import React, { useState, useCallback, useRef } from 'react';
import { Upload, Image, FileText, X, File } from 'lucide-react';

interface FileUploaderProps {
  onFileSelect?: (file: File) => void;
}

export default function FileUploader({ onFileSelect }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const processFile = useCallback((file: File) => {
    const isValidType = file.type.startsWith('image/') || file.type === 'application/pdf';

    if (!isValidType) {
      alert('이미지 파일 또는 PDF 파일만 업로드할 수 있습니다.');
      return;
    }

    setUploadedFile(file);
    onFileSelect?.(file);

    // 이미지 파일인 경우 미리보기 생성
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
  }, [onFileSelect]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleRemoveFile = useCallback(() => {
    setUploadedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // 파일이 업로드된 상태
  if (uploadedFile) {
    return (
      <div className="h-full flex flex-col">
        {/* 파일 정보 헤더 */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-card">
          <div className="flex items-center gap-3">
            {uploadedFile.type === 'application/pdf' ? (
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-destructive" />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Image className="w-5 h-5 text-primary" />
              </div>
            )}
            <div>
              <p className="font-medium text-sm text-foreground truncate max-w-[200px]">
                {uploadedFile.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatFileSize(uploadedFile.size)}
              </p>
            </div>
          </div>
          <button
            onClick={handleRemoveFile}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label="파일 제거"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* 미리보기 영역 */}
        <div className="flex-1 p-4 overflow-auto bg-muted/30">
          {previewUrl ? (
            <div className="h-full flex items-center justify-center">
              <img
                src={previewUrl}
                alt="업로드된 이미지"
                className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
              />
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
              <FileText className="w-16 h-16 mb-4" />
              <p className="text-lg font-medium">PDF 파일</p>
              <p className="text-sm">PDF 미리보기는 변환 후 확인할 수 있습니다.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 업로드 대기 상태
  return (
    <div className="h-full flex flex-col p-6">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf"
        onChange={handleFileInput}
        className="hidden"
      />

      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          flex-1 flex flex-col items-center justify-center
          border-2 border-dashed rounded-xl cursor-pointer
          transition-all duration-200 ease-in-out
          ${isDragging
            ? 'border-primary bg-primary/5 scale-[0.99]'
            : 'border-border hover:border-primary/50 hover:bg-muted/50'
          }
        `}
      >
        <div className={`
          w-16 h-16 rounded-full flex items-center justify-center mb-4
          transition-colors duration-200
          ${isDragging ? 'bg-primary/10' : 'bg-muted'}
        `}>
          <Upload className={`
            w-8 h-8 transition-colors duration-200
            ${isDragging ? 'text-primary' : 'text-muted-foreground'}
          `} />
        </div>

        <h3 className="text-lg font-semibold text-foreground mb-2">
          {isDragging ? '여기에 파일을 놓으세요' : '파일 업로드'}
        </h3>

        <p className="text-sm text-muted-foreground text-center mb-4">
          이미지 또는 PDF 파일을 드래그하거나<br />
          클릭하여 선택하세요
        </p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Image className="w-4 h-4" />
            <span>PNG, JPG, GIF, WebP</span>
          </div>
          <div className="flex items-center gap-1.5">
            <File className="w-4 h-4" />
            <span>PDF</span>
          </div>
        </div>
      </div>
    </div>
  );
}
