'use client';

import { useState } from 'react';
import { Account } from '@/types';
import ModuleTag from './ModuleTag';

type ActionType = 'email' | 'talking_points' | 'objections' | null;

interface Props {
  account: Account;
}

export default function ActionPanel({ account }: Props) {
  const [activeAction, setActiveAction] = useState<ActionType>(null);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState<string | null>(null);
  const [taskCreated, setTaskCreated] = useState(false);
  const [copied, setCopied] = useState(false);

  const trigger = (type: ActionType) => {
    if (type === activeAction) { setActiveAction(null); setContent(null); return; }
    setActiveAction(type);
    setLoading(true);
    setContent(null);

    // Simulate AI generation with a brief delay
    setTimeout(() => {
      if (type === 'email') setContent(account.mockContent.email);
      else if (type === 'talking_points') {
        setContent(account.mockContent.talkingPoints.map((p, i) => `${i + 1}. ${p}`).join('\n\n'));
      } else if (type === 'objections') {
        setContent(
          account.mockContent.objections
            .map((o, i) => `**Objection ${i + 1}:** ${o.objection}\n\n*Response:* ${o.response}`)
            .join('\n\n---\n\n')
        );
      }
      setLoading(false);
    }, 1200);
  };

  const createTask = () => {
    setTaskCreated(true);
    setTimeout(() => setTaskCreated(false), 3000);
  };

  const copy = () => {
    if (content) {
      navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="sf-card overflow-hidden">
      {/* Header */}
      <div className="sf-section-title flex items-center gap-2">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Next Best Actions
      </div>

      <div className="p-4 space-y-3">
        {/* Recommended play banner */}
        <div className="bg-sf-blue/5 border border-sf-blue/20 rounded p-3">
          <div className="text-xs text-sf-gray-dark font-medium mb-1">Recommended Play</div>
          <div className="flex items-center gap-2">
            <ModuleTag module={account.recommendedModule} highlight />
            <span className="text-xs text-sf-text">{account.recommendedModuleReason}</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-2">
          <ActionButton
            icon="✉"
            label="Generate Email"
            active={activeAction === 'email'}
            onClick={() => trigger('email')}
          />
          <ActionButton
            icon="📋"
            label="Talking Points"
            active={activeAction === 'talking_points'}
            onClick={() => trigger('talking_points')}
          />
          <ActionButton
            icon="🛡"
            label="Objection Handling"
            active={activeAction === 'objections'}
            onClick={() => trigger('objections')}
          />
          <button
            onClick={createTask}
            className={`sf-btn-neutral flex items-center justify-center gap-1.5 ${taskCreated ? '!bg-sf-success-bg !text-sf-success !border-sf-success' : ''}`}
          >
            <span>{taskCreated ? '✓' : '+'}</span>
            <span>{taskCreated ? 'Task Created' : 'Create SF Task'}</span>
          </button>
        </div>

        {/* Generated content area */}
        {(loading || content) && (
          <div className="border border-sf-gray-border rounded overflow-hidden">
            {/* Content header */}
            <div className="bg-sf-gray flex items-center justify-between px-3 py-2 border-b border-sf-gray-border">
              <span className="text-xs font-semibold text-sf-text-mid">
                {activeAction === 'email' && 'Generated Outreach Email'}
                {activeAction === 'talking_points' && 'Call Talking Points'}
                {activeAction === 'objections' && 'Objection Handling Guide'}
              </span>
              {content && (
                <button
                  onClick={copy}
                  className="text-xs text-sf-blue hover:underline flex items-center gap-1"
                >
                  {copied ? '✓ Copied' : '⧉ Copy'}
                </button>
              )}
            </div>

            {/* Body */}
            <div className="p-3 bg-white max-h-80 overflow-y-auto">
              {loading ? (
                <div className="flex items-center gap-2 py-4 justify-center">
                  <div className="w-4 h-4 border-2 border-sf-blue border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs text-sf-gray-dark">Claude is drafting...</span>
                </div>
              ) : (
                <ContentRenderer content={content ?? ''} />
              )}
            </div>

            {/* AI disclaimer */}
            {content && (
              <div className="px-3 py-1.5 bg-sf-gray border-t border-sf-gray-border">
                <span className="text-xs text-sf-gray-dark">
                  ✦ AI-generated — review before sending
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ActionButton({
  icon, label, active, onClick,
}: {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded border transition-colors ${
        active
          ? 'bg-sf-blue text-white border-sf-blue-dark'
          : 'bg-white text-sf-blue border-sf-gray-border hover:bg-sf-gray'
      }`}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function ContentRenderer({ content }: { content: string }) {
  // Simple markdown-lite renderer for bold and italic
  const lines = content.split('\n');
  return (
    <div className="space-y-2 text-xs text-sf-text leading-relaxed">
      {lines.map((line, i) => {
        if (line === '---') {
          return <hr key={i} className="border-sf-gray-border" />;
        }
        if (line === '') {
          return <div key={i} className="h-1" />;
        }
        // Handle **bold** and *italic*
        const rendered = line
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
        return (
          <p key={i} dangerouslySetInnerHTML={{ __html: rendered }} />
        );
      })}
    </div>
  );
}
