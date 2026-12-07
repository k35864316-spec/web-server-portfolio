import mongoose, { Schema, type Model } from "mongoose";
import type { ProfileData } from "./profileData";

type ProfileDoc = { key: string; hash: string; data: ProfileData };

const profileSchema = new Schema<ProfileDoc>({
  key: { type: String, required: true, unique: true },
  hash: { type: String, required: true },
  data: { type: Schema.Types.Mixed, required: true },
});

export const Profile: Model<ProfileDoc> =
  (mongoose.models.Profile as Model<ProfileDoc>) ?? mongoose.model<ProfileDoc>("Profile", profileSchema);

/* ---------- 회원 / 로그인 세션 ---------- */

type UserDoc = { name: string; email: string; passwordHash: string; createdAt: Date };

const userSchema = new Schema<UserDoc>(
  {
    name: { type: String, required: true, trim: true, maxlength: 30 },
    // unique 인덱스: 같은 이메일로 동시에 가입 요청이 와도 DB 가 한 번만 받아 준다.
    email: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 100 },
    // 비밀번호 원문은 저장하지 않고 bcrypt 해시만 저장한다.
    passwordHash: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export const User: Model<UserDoc> =
  (mongoose.models.User as Model<UserDoc>) ?? mongoose.model<UserDoc>("User", userSchema);

type SessionDoc = { tokenHash: string; userId: mongoose.Types.ObjectId; expiresAt: Date };

const sessionSchema = new Schema<SessionDoc>({
  // 쿠키에 든 토큰 원문이 아니라 SHA-256 해시만 저장한다. DB 가 유출돼도 세션을 가로챌 수 없다.
  tokenHash: { type: String, required: true, unique: true },
  userId: { type: Schema.Types.ObjectId, required: true, ref: "User" },
  // TTL 인덱스: 만료 시각이 지나면 MongoDB 가 세션 문서를 자동으로 지운다.
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
});

export const Session: Model<SessionDoc> =
  (mongoose.models.Session as Model<SessionDoc>) ?? mongoose.model<SessionDoc>("Session", sessionSchema);
