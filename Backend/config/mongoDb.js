import mongoose, { connect } from "mongoose";

const connectDb = async () => {
  mongoose.connection.on("connected", () => {
    console.log("Mongodb connected succesfully");
  });
  await mongoose.connect(`${process.env.MONGODB_URI}/FroverShop`);
};
export default connectDb;
