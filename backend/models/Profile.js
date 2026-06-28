const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    college: {
      type: String,
      required: true
    },

    degree: String,

    branch: String,

    graduationYear: String,

    linkedin: String,

    github: String,

    bio: String
  },
  {
    timestamps: true
  }
);

module.exports =
mongoose.model(
  "Profile",
  profileSchema
);