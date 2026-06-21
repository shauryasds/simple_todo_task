import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    todoName: {
      type: String,
      required: true,
    },

    todoDetail: {
      type: String,
      default: "",
    },

    todoTime: {
      type: Date,
    },

    isTodoComplete: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Todo", todoSchema);
