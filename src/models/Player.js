import mongoose from 'mongoose';

const playerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true
    },
    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true
    },
    level: {
      type: String,
      enum: ['unrated', 'beginner', 'intermediate low', 'intermediate high', 'advanced'],
      default: 'unrated'
    },
    stats: {
      matchesPlayed: { type: Number, default: 0 },
      wins: { type: Number, default: 0 },
      losses: { type: Number, default: 0 },
      winRate: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

const Player = mongoose.model('Player', playerSchema);

export default Player;
