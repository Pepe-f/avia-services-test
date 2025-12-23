import type { FC } from 'react';
import type { Service } from '../../shared/types';
import { ServiceCard } from '../ServiceCard/ServiceCard';
import styles from './ServiceList.module.css';

interface ServiceListProps {
  services: Service[];
  onAddToCart: (service: Service) => void;
  onRemoveFromCart: (serviceId: string) => void;
  isInCart: (serviceId: string) => boolean;
}

export const ServiceList: FC<ServiceListProps> = ({
  services,
  onAddToCart,
  onRemoveFromCart,
  isInCart,
}) => {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Дополнительные услуги</h2>
      <div className={styles.grid}>
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onAdd={() => onAddToCart(service)}
            onRemove={() => onRemoveFromCart(service.id)}
            isInCart={isInCart(service.id)}
          />
        ))}
      </div>
    </section>
  );
};
