import mongoose, { Schema, Document } from "mongoose";
import Review from "./review.js";

const ImageSchema = new Schema({
  url: String,
  filename: String
});

ImageSchema.virtual('carousel').get(function() {
  return this.url?.replace('/upload/', '/upload/f_auto,q_auto,w_800/');
});

ImageSchema.virtual('thumbnail').get(function() {
  return this.url?.replace('/upload', '/upload/w_300');
});

const opts  = { toJSON: { virtuals: true }};

interface IWalkImage {
  url: string;
  filename: string;
};

export interface FoodItem {
  description: string;
  price: number;
};

export interface IWalk extends Document {
  title: string;
  images: IWalkImage[];
  geometry: {
    type: string;
    coordinates: number[];
  };
  price: number;
  description: string;
  location: string;

  pubrest?: {
    title: string;
    foodItems: FoodItem[];
  };
  cafe?: {
    title: string;
    foodItems: FoodItem[];
  };
  picnicspot?: string;
  journey: string;
  foodplace: string;
  opinion: string;
  url: string;
  file: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  author: mongoose.Types.ObjectId;
  reviews: mongoose.Types.ObjectId[];
}

const WalkSchema = new Schema<IWalk>({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  images: [ImageSchema],
  geometry: {
    type: { type: String, enum: [ 'Point'], required: true },
    coordinates: { type: [Number], required: true }
  },
  price: { type: Number, required: true, min: 0 },
  description: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },

  pubrest: {
    title: { type: String, trim: true },
    foodItems: [{ 
      description: { type: String, trim: true }, 
      price: { type: Number, min: 0 } 
    }]
  },
  cafe: {
    title: { type: String, trim: true },
    foodItems: [{ 
      description: { type: String, trim: true }, 
      price: { type: Number, min: 0 } 
    }]
  },
  picnicspot: { type:String, trim: true },
  url: { type: String, trim: true },
  file: { type: String, trim: true},
  name: { type: String, trim: true },
  email: { type: String, trim: true },
  phone: { type: String, trim: true },
  message: { type: String, trim: true },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Review',
    },
  ],
}, opts);

WalkSchema.virtual('properties.popUpMarkup').get(function(){
  return `<div class="p-1">
    <strong>
      <a href="/walks/${this._id}" style="text-decoration: none;">
        ${this.title}
      </a>
    </strong>
    <p class="text-dark m-0"><i>${this.description.substring(0, 20)}...</i></p>
    <p class="text-muted small">${this.location}</p>
  </div>`
});

WalkSchema.post('findOneAndDelete', async function (doc) {
  if (doc) {
    await Review.deleteMany({ _id: { $in: doc.reviews } });
  }
});

const Walk = mongoose.model<IWalk>('Walk', WalkSchema);
export default Walk;