'use client';

import React, { useState, useCallback } from 'react';
import { Sparkles, Github, Settings } from 'lucide-react';
import FileUploader from '@/components/FileUploader';
import CodePreview from '@/components/CodePreview';

export default function Home() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [previewContent, setPreviewContent] = useState<React.ReactNode>(null);

  const handleFileSelect = useCallback((file: File) => {
    setUploadedFile(file);
    // 변환 로직은 나중에 추가
    setGeneratedCode('');
    setPreviewContent(null);
  }, []);

  const handleConvert = useCallback(async () => {
    if (!uploadedFile) return;

    setIsConverting(true);

    // TODO: 실제 변환 로직 추가
    // 임시로 2초 후 완료되는 것처럼 시뮬레이션
    setTimeout(() => {
      setGeneratedCode(`// Generated from: ${uploadedFile.name}
import React from 'react';

export default function GeneratedComponent() {
  return (
    <div className="p-4">
      <h1>변환된 컴포넌트</h1>
      <p>이 코드는 업로드한 파일을 기반으로 생성됩니다.</p>
    </div>
  );
}`);
      setPreviewContent(
        <div className="p-6 border border-border rounded-lg bg-background">
          <h1 className="text-xl font-bold mb-2">변환된 컴포넌트</h1>
          <p className="text-muted-foreground">이 코드는 업로드한 파일을 기반으로 생성됩니다.</p>
        </div>
      );
      setIsConverting(false);
    }, 2000);
  }, [uploadedFile]);

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* 헤더 */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">Image to Component</h1>
            <p className="text-xs text-muted-foreground">이미지/PDF를 웹 컴포넌트로 변환</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
            <Github className="w-5 h-5" />
          </button>
          <button className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* 메인 컨텐츠 - Split View */}
      <main className="flex-1 flex overflow-hidden">
        {/* 왼쪽 패널 - 파일 업로드 */}
        <div className="w-1/2 border-r border-border flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
            <h2 className="text-sm font-semibold text-foreground">원본 파일</h2>
            {uploadedFile && (
              <button
                onClick={handleConvert}
                disabled={isConverting}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                  transition-all duration-200
                  ${isConverting
                    ? 'bg-muted text-muted-foreground cursor-not-allowed'
                    : 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow'
                  }
                `}
              >
                <Sparkles className="w-4 h-4" />
                {isConverting ? '변환 중...' : '변환하기'}
              </button>
            )}
          </div>
          <div className="flex-1 overflow-hidden">
            <FileUploader onFileSelect={handleFileSelect} />
          </div>
        </div>

        {/* 오른쪽 패널 - 미리보기/코드 */}
        <div className="w-1/2 flex flex-col">
          <div className="flex items-center px-4 py-3 border-b border-border bg-muted/30">
            <h2 className="text-sm font-semibold text-foreground">결과물</h2>
          </div>
          <div className="flex-1 overflow-hidden">
            <CodePreview
              previewContent={previewContent}
              code={generatedCode}
              isLoading={isConverting}
            />
          </div>
        </div>
      </main>

      {/* 푸터 */}
      <footer className="px-6 py-3 border-t border-border bg-card">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <p>AI 기반 이미지/PDF to 웹 컴포넌트 변환 서비스</p>
          <p>Built with Next.js, TypeScript, Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
