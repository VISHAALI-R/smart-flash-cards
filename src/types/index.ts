export type ScreenType =
  | 'login'
  | 'home'
  | 'scan'
  | 'recognition'
  | 'categories'
  | 'card_list'
  | 'detail';

export interface CardCategory {
  id: string;
  name: string;
  iconImage: string;
}

export interface FlashCardItem {
  id: string;
  name: string;
  category: string;
  image: string;
  group: string;
  use: string;
  action: string;
  properties: string;
  location: string;
  association: string;
}
