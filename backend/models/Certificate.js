const mongoose = require("mongoose");

const certificateSchema =
new mongoose.Schema(
{
  studentId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },

  title:{
    type:String,
    required:true
  },

  issuer:{
    type:String,
    required:true
  },

  issueDate:{
    type:Date,
    default:Date.now
  },

  certificateUrl:String,

  verificationId:String,

  status:{
    type:String,
    enum:[
      "Pending",
      "Verified",
      "Rejected"
    ],
    default:"Pending"
  },

  verifiedBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  verifiedAt:{
    type:Date
  },
  aiPrediction: {
    type: String,
    default: "Not Predicted"
},

confidence: {
    type: Number,
    default: 0
},

predictionDate: {
    type: Date
},
blockchainHash: {
    type: String,
    default: ""
},
transactionHash: {
    type: String,
    default: ""
}

},
{
  timestamps:true
}
);

module.exports =
mongoose.model(
"Certificate",
certificateSchema
);