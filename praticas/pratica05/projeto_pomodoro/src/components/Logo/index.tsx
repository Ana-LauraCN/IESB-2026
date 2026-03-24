import { TimerIcon, Cat } from 'lucide-react';
import styles from './logo.module.css';

export function Logo() {
  return (
    <div className={styles.logo}>
      <a className={styles.logoLink} href='#'>
        <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
          <TimerIcon />
          <Cat />
        </div>
        <span>Chronos</span>
      </a>
    </div>
  );
}