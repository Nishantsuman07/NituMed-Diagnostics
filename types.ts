
export interface Product {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  features: string[];
  specs: string[];
  category: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}
