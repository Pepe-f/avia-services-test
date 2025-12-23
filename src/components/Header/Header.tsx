import type { FC } from 'react';
import styles from './Header.module.css';

export const Header: FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h2 className={styles.logoText}>Avia Services</h2>
      </div>
    </header>
  );
};
