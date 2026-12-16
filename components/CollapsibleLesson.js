export default function CollapsibleLesson({ title, children, listItem = true, defaultOpen = false }) {
  const panel = (
    <details className="lesson-collapsible" open={defaultOpen || undefined}>
      <summary className="lesson-summary">
        <span className="lesson-collapsible-title">{title}</span>
        <span className="lesson-chevron" aria-hidden="true">▾</span>
      </summary>
      <div className="lesson-body">{children}</div>
    </details>
  );

  if (!listItem) {
    return <div className="lesson lesson-collapsible-box">{panel}</div>;
  }

  return <li className="lesson lesson-collapsible-item">{panel}</li>;
}
