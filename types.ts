export interface Product {
  id: number;
  name: string;
  category: 'Brush' | 'Roller' | 'Kit';
  price: number;
  image: string;
  description: string;
  badge?: string;
}

export interface ColorPalette {
  id: number;
  name: string;
  description: string;
  colors: string[]; // hex codes
  image: string;
}

export interface AIRecommendation {
  mood: string;
  suggestedColors: {
    hex: string;
    name: string;
    description: string;
  }[];
  recommendedTool: {
    name: string;
    type: string;
    reason: string;
  };
}
