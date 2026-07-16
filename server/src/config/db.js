import mongoose from 'mongoose';

export async function connectDB() {
  console.log("URI =", process.env.MONGODB_URI);

  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error("MONGODB_URI is missing.");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected:", mongoose.connection.host);
  } catch (err) {
    console.error("Full Error:");
    console.error(err);
    process.exit(1);
  }
}