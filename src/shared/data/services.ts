import type { Service } from '../types';

export const services: Service[] = [
  {
    id: '1',
    name: 'Выбор места',
    description: 'Выберите комфортное место заранее',
    price: 890,
  },
  {
    id: '2',
    name: 'Дополнительный багаж',
    description: 'Ещё одно место багажа до 23 кг',
    price: 3500,
  },
  {
    id: '3',
    name: 'Питание на борту',
    description: 'Горячее питание и напитки',
    price: 650,
  },
  {
    id: '4',
    name: 'Приоритетная посадка',
    description: 'Посадка в первой группе пассажиров',
    price: 1200,
  },
  {
    id: '5',
    name: 'Страховка от невылета',
    description: 'Защита при отмене или переносе рейса',
    price: 1800,
  },
  {
    id: '6',
    name: 'Трансфер из аэропорта',
    description: 'Комфортный трансфер до центра города',
    price: 2500,
  },
  {
    id: '7',
    name: 'Ручная кладь +5 кг',
    description: 'Увеличение веса ручной клади',
    price: 1500,
  },
  {
    id: '8',
    name: 'Бизнес-зал ожидания',
    description: 'Доступ в VIP-зал аэропорта',
    price: 3200,
  },
];
