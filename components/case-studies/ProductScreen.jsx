'use client';

import { useRef, useState } from 'react';
import { RESPONSIVE_SIZES, RESPONSIVE_SRCSETS } from '../../lib/responsive-srcsets';
import styles from './Results.module.css';

export default function ProductScreen({ screen, comparison, priority = false }) {
  const [after, setAfter] = useState(true);
  const dialog = useRef(null);
  const [opened, setOpened] = useState(false);
  const item = comparison && !after ? comparison : screen;
  const srcSet = RESPONSIVE_SRCSETS[item.src];
  return (
    <figure className={styles.figure}>
      <button type="button" className={styles.zoom} aria-label={`Enlarge ${item.label}`} onClick={() => { setOpened(true); dialog.current.showModal(); }}>
        <img src={item.src} srcSet={srcSet} sizes={srcSet ? RESPONSIVE_SIZES : undefined} width={item.width} height={item.height} alt={item.alt}
          loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
        <span aria-hidden="true">↗</span>
      </button>
      {comparison && (
        <div className={styles.switch} role="group" aria-label="Compare loyalty card balance">
          <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>Before visit</button>
          <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>After visit</button>
        </div>
      )}
      <figcaption aria-live={comparison ? 'polite' : undefined}>{item.caption}</figcaption>
      <dialog className={styles.dialog} ref={dialog} aria-label={item.label} onClose={() => setOpened(false)}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <form method="dialog"><button type="submit">Close ×</button></form>
        {opened && <img src={item.src} width={item.width} height={item.height} alt={item.alt} />}
      </dialog>
    </figure>
  );
}
