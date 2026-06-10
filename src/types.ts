/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'antipasti' | 'primi' | 'secondi' | 'dolci' | 'bevande';
  image: string;
  tags?: string[]; // e.g., ['Vegetariano', 'Senza Glutine', 'Piccante', 'Tipico Cremonese']
  rating?: number;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: 'confermato' | 'in_attesa' | 'annullato';
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: 'cibo' | 'ambiente' | 'chef';
  aspectRatio: '1:1' | '4:3' | '16:9';
}

export interface Review {
  id: string;
  author: string;
  role?: string;
  rating: number;
  text: string;
  date: string;
  avatar?: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
  isOpen: boolean;
  notes?: string;
}
