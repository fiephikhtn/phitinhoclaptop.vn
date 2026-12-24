'use client';

import Link from 'next/link';
import { useLanguage } from '@/lang/LanguageProvider';
import { simplePath } from '@/lang/paths';
import '@/app/styles/ai-agent.css';

export default function AiAgentForBeginner() {
  const { t } = useLanguage();

  return (
    <main className="ai-agent-page">
      <h1>{t.nav.aiBeginner}</h1>
      <section className="ai-agent-section">
        <h2>What is an AI agent?</h2>
        <p>
          An AI agent is a program that can understand a goal, plan the steps, and carry
          them out using tools or a model. For beginners, start with simple tasks such as
          answering questions, summarizing a text, or generating a first draft.
        </p>
      </section>
      <section className="ai-agent-section">
        <h2>How to start</h2>
        <ol className="ai-agent-list">
          <li>Choose a simple task you want to help with.</li>
          <li>Write a clear goal and the steps you expect.</li>
          <li>Try a minimal version, then add features step by step.</li>
          <li>Test and fix mistakes before using it for anything important.</li>
        </ol>
      </section>
      <section className="ai-agent-section">
        <h2>Safety tips</h2>
        <ul className="ai-agent-list">
          <li>Never share secrets, passwords, or personal data.</li>
          <li>Check the output before you rely on it.</li>
          <li>Know what the AI can and cannot do.</li>
        </ul>
      </section>
      <p className="ai-agent-back">
        <Link className="sitemap-button" href={simplePath(t.code, 'home')}>
          {t.nav.home || 'Home'}
        </Link>
      </p>
    </main>
  );
}