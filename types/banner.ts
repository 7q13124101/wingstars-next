export interface BannerImage {
  id: number;
  imageUrl: string;
  linkUrl: string | null;
  displayOrder: number;
  startTime?: string;
  endTime?: string;
  status?: number;
  deleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface BannerData {
  id: number;
  title: string;
  positionCode: string;
  status: number;
  durationMs: number;
  displayOrder: number | null;
  deleted: boolean;
  images: BannerImage[];
  createdAt: string;
  updatedAt: string;
}
