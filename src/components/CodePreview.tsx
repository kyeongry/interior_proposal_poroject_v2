'use client';

import React, { useState } from 'react';
import { Eye, Code2, Copy, Check, Download } from 'lucide-react';

interface CodePreviewProps {
  previewContent?: React.ReactNode;
  code?: string;
  isLoading?: boolean;
}

export default function CodePreview({
  previewContent,
  code = '',
  isLoading = false
}: CodePreviewProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const handleDownload = () => {
    if (!code) return;

    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'component.tsx';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full flex flex-col bg-card">
      {/* 탭 헤더 */}
      <div className="flex items-center justify-between border-b border-border">
        <div className="flex">
          <button
            onClick={() => setActiveTab('preview')}
            className={`
              flex items-center gap-2 px-4 py-3 text-sm font-medium
              border-b-2 transition-colors
              ${activeTab === 'preview'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
              }
            `}
          >
            <Eye className="w-4 h-4" />
            미리보기
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`
              flex items-center gap-2 px-4 py-3 text-sm font-medium
              border-b-2 transition-colors
              ${activeTab === 'code'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
              }
            `}
          >
            <Code2 className="w-4 h-4" />
            코드
          </button>
        </div>

        {/* 코드 탭일 때만 액션 버튼 표시 */}
        {activeTab === 'code' && code && (
          <div className="flex items-center gap-1 px-2">
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium
                rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-500" />
                  <span className="text-green-500">복사됨</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>복사</span>
                </>
              )}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium
                rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            >
              <Download className="w-3.5 h-3.5" />
              <span>다운로드</span>
            </button>
          </div>
        )}
      </div>

      {/* 컨텐츠 영역 */}
      <div className="flex-1 overflow-auto">
        {isLoading ? (
          <div className="h-full flex flex-col items-center justify-center">
            <div className="w-10 h-10 border-4 border-muted border-t-primary rounded-full animate-spin mb-4" />
            <p className="text-sm text-muted-foreground">변환 중...</p>
          </div>
        ) : activeTab === 'preview' ? (
          // 미리보기 탭
          <div className="h-full">
            {previewContent ? (
              <div className="p-4">
                {previewContent}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Eye className="w-8 h-8" />
                </div>
                <p className="text-lg font-medium mb-2">미리보기</p>
                <p className="text-sm text-center">
                  파일을 업로드하고 변환하면<br />
                  결과물이 여기에 표시됩니다.
                </p>
              </div>
            )}
          </div>
        ) : (
          // 코드 탭
          <div className="h-full">
            {code ? (
              <pre className="p-4 text-sm font-mono overflow-auto h-full bg-muted/30">
                <code className="text-foreground">{code}</code>
              </pre>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Code2 className="w-8 h-8" />
                </div>
                <p className="text-lg font-medium mb-2">코드 뷰</p>
                <p className="text-sm text-center">
                  변환된 컴포넌트 코드가<br />
                  여기에 표시됩니다.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
