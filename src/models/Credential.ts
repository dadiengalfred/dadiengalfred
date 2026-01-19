import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICredential extends Document {
  platform: string;
  accessToken: string;
  refreshToken?: string;
  expiresAt?: Date;
  updatedAt: Date;
}

const CredentialSchema: Schema = new Schema(
  {
    platform: {
      type: String,
      required: true,
      unique: true, // One credential per platform for the admin
    },
    accessToken: {
      type: String,
      required: true,
    },
    refreshToken: {
      type: String,
    },
    expiresAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

const Credential: Model<ICredential> =
  mongoose.models.Credential ||
  mongoose.model<ICredential>("Credential", CredentialSchema);

export default Credential;
