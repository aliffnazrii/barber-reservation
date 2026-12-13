export type User = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  avatar_url: string | null;
  roles: string[];
  permissions: string[];
  created_at: string;
};

export type Shop = {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  address: string | null;
  city: string;
  state: string | null;
  latitude: number | null;
  longitude: number | null;
  price_from: number;
  rating: number;
  reviews_count: number;
  cover_image_url: string | null;
};

export type Paginated<T> = {
  data: T[];
  links: { first: string | null; last: string | null; prev: string | null; next: string | null };
  meta: { current_page: number; last_page: number; per_page: number; total: number };
};

export type AuthResponse = { token: string; user: User };
