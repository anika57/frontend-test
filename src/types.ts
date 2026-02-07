export interface TreeNodeType {
  id: string;
  name: string;
  children?: TreeNodeType[];
  hasChildren?: boolean;
}

export interface CardType {
  id: string;
  title: string;
}

export interface ColumnType {
  id: string;
  title: string;
  cards: CardType[];
}
