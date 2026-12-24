'use client';

import Link from 'next/link';
import { useLanguage } from '@/lang/LanguageProvider';
import { simplePath } from '@/lang/paths';
import '@/app/styles/ai-agent.css';

export default function DemoAgentCourse() {
  const { t } = useLanguage();

  return (
    <main className="ai-agent-page">
      <h1>{t.nav.demoAgentCourse}</h1>
      <section className="ai-agent-section">
        <h2>Course overview</h2>
        <p>
          This demo course walks you through building a simple AI agent step by step.
          Each lesson introduces one concept, then shows a small example you can run.
        </p>
      </section>
      <section className="ai-agent-section">
        <h2>Lessons</h2>
        <ol className="ai-agent-list">
          <li>Set up your workspace and choose your first tool.</li>
          <li>Define a clear goal and the steps to complete it.</li>
          <li>Connect the agent to a model and a sample input.</li>
          <li>Add a simple action and handle the result.</li>
          <li>Test, debug, and improve the agent.</li>
        </ol>
      </section>
      <section className="ai-agent-section">
        <h2>What you will build</h2>
        <p>
          By the end of this demo you will have a working agent that reads a short
          task, follows the steps, and returns a result you can check and reuse.
        </p>
      </section>
      <p className="ai-agent-back">
        <Link className="sitemap-button" href={simplePath(t.code, 'aiBeginner')}>
          {t.nav.aiBeginner}
        </Link>
      </p>
    </main>
  );
}