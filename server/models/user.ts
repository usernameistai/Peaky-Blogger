import mongoose, { HydratedDocument, Model, Schema } from "mongoose";
import passportLocalMongoose from "passport-local-mongoose";
import type { PassportLocalMongooseModel, PassportLocalMongooseDocument } from "passport-local-mongoose";

export interface IUser {
  email: string;
  username: string;
};
// Adding more stuff
export interface IUserDocument extends PassportLocalMongooseDocument {
  email: string;
  username: string;
};
// Adding stuff 
export interface IUserModel extends PassportLocalMongooseModel<IUserDocument> {};

const UserSchema = new Schema<IUserDocument>({
  email: {
    type: String,
    required: true,
    unique: true // Sets up a unique index
  },
  username: {
    type: String,
    required: true,
    unique: true
  }
});

UserSchema.plugin(passportLocalMongoose.default, {
  usernameField: "username",
});

const User = mongoose.model<IUserDocument, IUserModel>('User', UserSchema);
export default User;