// State of the agent, make sure this aligns with your agent's state.
export type AgentState = {
  proverbs: string[];
};

export interface Laptop {
  id: string;
  brand: string;
  model: string;
  image: string;
  price: number;
  originalPrice?: number; // For discounts
  battery: number; // Battery life in hours
  processor: string; // e.g. "Intel Core i7-13700H"
  ram: number; // RAM in GB
  storage: string | number; // String or number
  weight: number; // Weight in grams
  ratings: {
      keyboard: number; // 0-5 
      overall: number; // 0-5
      reviewCount: number; // number of reviews
  }
  gpu?: string;
  display?: string;
  ports?: (string | number)[];
  pros?: string[];
  cons?: string[];
  availability?: Availability;
  releaseDate?: string;
  manufacturer?: string;
  warranty?: string;
}

export type Availability = 'in-stock' | 'low-stock' | 'out-of-stock';

