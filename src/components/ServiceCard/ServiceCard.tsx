import React from 'react';
import type { Service } from '../../shared/types';
import { formatPrice } from '../../lib/utils/formatPrice';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
  service: Service;
  isInCart: boolean;
  onAdd: () => void;
  onRemove: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  isInCart,
  onAdd,
  onRemove,
}) => {
  return (
    <article className={styles.card}>
      <div className={styles.content}>
        <h3 className={styles.name}>{service.name}</h3>
        <p className={styles.description}>{service.description}</p>
        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(service.price)}</span>
          {isInCart ? (
            <button className={styles.button} onClick={onRemove}>
              -
            </button>
          ) : (
            <button className={styles.button} onClick={onAdd}>
              +
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
