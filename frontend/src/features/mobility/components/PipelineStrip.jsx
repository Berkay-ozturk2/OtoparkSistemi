import styles from './Mobility.module.css';

/** Akıllı ulaşım akışının adımları. steps: [{ icon, title, text }] */
export default function PipelineStrip({ steps }) {
  return (
    <ol className={styles.pipeline} aria-label="Akıllı ulaşım nasıl çalışır">
      {steps.map((s) => (
        <li key={s.title} className={styles.step}>
          <span className={styles.stepIcon} aria-hidden="true">
            <i aria-hidden="true" className={`bi ${s.icon}`} />
          </span>
          <div className={styles.stepTitle}>{s.title}</div>
          <div className={styles.stepText}>{s.text}</div>
        </li>
      ))}
    </ol>
  );
}
