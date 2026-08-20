export type Master = {
  id: string;
  name: string;
  profession: string;
  rating: number;
  distanceKm: number;
  price: string;
  verified: boolean;
  lat: number;
  lng: number;
};

// Demo data only — initials-based avatars, no real photos or personal info.
// Replace with a real backend query filtered by admin-approval status.
export const MASTERS_PREVIEW: Master[] = [
  {
    id: "m1",
    name: "Аслидин",
    profession: "Сантехник",
    rating: 4.9,
    distanceKm: 2.1,
    price: "100 000 сум",
    verified: true,
    lat: 41.3111,
    lng: 69.2797,
  },
  {
    id: "m2",
    name: "Даврон",
    profession: "Сантехник",
    rating: 4.8,
    distanceKm: 3.4,
    price: "200 000 сум",
    verified: true,
    lat: 41.318,
    lng: 69.29,
  },
  {
    id: "m3",
    name: "Шерзод",
    profession: "Сантехник",
    rating: 4.7,
    distanceKm: 1.8,
    price: "120 000 сум",
    verified: true,
    lat: 41.305,
    lng: 69.271,
  },
  {
    id: "m4",
    name: "Botir",
    profession: "Электрик",
    rating: 4.9,
    distanceKm: 2.6,
    price: "90 000 сум",
    verified: true,
    lat: 41.309,
    lng: 69.283,
  },
  {
    id: "m5",
    name: "Жасур",
    profession: "Электрик",
    rating: 4.6,
    distanceKm: 4.2,
    price: "110 000 сум",
    verified: true,
    lat: 41.322,
    lng: 69.301,
  },
  {
    id: "m6",
    name: "Рустам",
    profession: "Кондиционеры",
    rating: 4.8,
    distanceKm: 3.1,
    price: "150 000 сум",
    verified: true,
    lat: 41.298,
    lng: 69.266,
  },
  {
    id: "m7",
    name: "Фаррух",
    profession: "Стиральные машины",
    rating: 4.7,
    distanceKm: 2.9,
    price: "130 000 сум",
    verified: true,
    lat: 41.315,
    lng: 69.277,
  },
  {
    id: "m8",
    name: "Азиз",
    profession: "Холодильники",
    rating: 4.9,
    distanceKm: 1.5,
    price: "140 000 сум",
    verified: true,
    lat: 41.301,
    lng: 69.288,
  },
  {
    id: "m9",
    name: "Ойбек",
    profession: "Мебель",
    rating: 4.5,
    distanceKm: 5.0,
    price: "80 000 сум",
    verified: false,
    lat: 41.327,
    lng: 69.269,
  },
];

export const SERVICES = [
  { id: "plumbing", label: "Сантехника" },
  { id: "electrics", label: "Электрика" },
  { id: "hvac", label: "Кондиционеры" },
  { id: "washer", label: "Стиральные машины" },
  { id: "fridge", label: "Холодильники" },
  { id: "electronics", label: "Электроника" },
  { id: "furniture", label: "Мебель" },
  { id: "other", label: "Другое" },
];
