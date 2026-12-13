export interface UserProps {
  _id: string;
  username: string;
};

export interface FoodItemProps {
  description: string;
  price: number;
}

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
  pubrest?: {
    title: string,
    foodItems: FoodItemProps[];
  };
  cafe?: {
    title: string,
    foodItems: FoodItemProps[];
  };
  picnicspot?: string;
  images: WalkImageProps[];
  geometry: {
    type: "Point";
    coordinates: [number, number];
  };
};

export interface WalkDataProps extends WalkListItemProps {
  price: number;
  // geometry: {
  //   type: "Point";
  //   coordinates: [number, number];
  // };
  author: UserProps;
  reviews: ReviewDataProps[];
};