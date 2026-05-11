import { TimerIcon, Cat } from 'lucide-react';
import styles from './Styles.module.css';
import { RouterLink } from '../RouterLink';

export function Logo() {
  return (
    <div className={styles.logo}>
      <RouterLink className={styles.logoLink} href='/'>
        
        <div className={styles.iconRow}>
          <Cat />
          <TimerIcon />
        </div>

        <span>Chronos</span>
        
      </RouterLink>
    </div>
  );
}