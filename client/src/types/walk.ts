export interface UserProps {
  _id: string;
  username: string;
};

export interface WalkImageProps {
  url: string;
  filename: string;
  carousel?: string;
  thumbnail?: string;
};

export interface ReviewDataProps {
  _id: string;
  rating: number;
  body: string;
  author: UserProps;
};

export interface WalkListItemProps {
  _id: string;
  title: string;
  description: string;
  location: string;
  images: WalkImageProps[];
  geometry: {
    type: "Point";
    // coordinate: [number, number];
    coordinates: [number, number];
  };
};

export interface WalkDataProps extends WalkListItemProps {
  price: number;
  geometry: {
    type: "Point";
    // coordinate: [number, number];
    coordinates: [number, number];
  };
  author: UserProps;
  reviews: ReviewDataProps[];
}