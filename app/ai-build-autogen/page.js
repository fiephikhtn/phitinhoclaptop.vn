'use client';

import Link from 'next/link';
import { useLanguage } from '@/lang/LanguageProvider';
import { simplePath } from '@/lang/paths';

export default function AiBuildAutogen() {
  const { t } = useLanguage();

  return (
    <main className="ai-agent-page">
      <h1>{t.nav.aiBuildAutogen}</h1>
      <section className="ai-agent-section">
        <h2>What is AI Build Autogen?</h2>
        <p>
          AI Build Autogen is an automated way to generate and assemble AI agents.
          You describe the goal and the steps, and the system creates the components
          needed to run them.
        </p>
      </section>
      <section className="ai-agent-section">
        <h2>How it works</h2>
        <ol className="ai-agent-list">
          <li>Provide a goal and the resources the agent needs.</li>
          <li>The builder generates the agent components automatically.</li>
          <li>Review the generated steps and adjust them if needed.</li>
          <li>Run and test the agent, then improve it over time.</li>
        </ol>
      </section>
      <section className="ai-agent-section">
        <h2>Best practices</h2>
        <ul className="ai-agent-list">
          <li>Keep the goal specific and measurable.</li>
          <li>Check generated output before using it.</li>
          <li>Start simple, then add complexity gradually.</li>
        </ul>
      </section>
      <p className="ai-agent-back">
        <Link className="sitemap-button" href={simplePath(t.code, 'demoAgentCourse')}>
          {t.nav.demoAgentCourse}
        </Link>
      </p>
    </main>
  );
}