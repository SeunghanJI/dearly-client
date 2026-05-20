export type CardType = 'WEDDING' | 'FUNERAL' | 'INVITE';

export interface Card {
  id: number;
  type: CardType;
  title: string;
  slug: string;
  contentJson: Record<string, any>;
  thumbnailImage?: string | null;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}
