export type Ability = {
  id: number;
  name: string;
  description: string;
  power: number;
}

export type Element = {
  id: number;
  name: string;
  color: string;
}

export type Pokemon = {
  id: number;
  name: string;
  hp: number;
  image_url: string;
  element: Element;
  abilities: Ability[];
}
