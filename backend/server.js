const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const connectDB = require("./config/db");
const companyRoutes = require("./routes/companyRoutes");
const blockchainRoutes =
require("./routes/blockchainRoutes");
dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());


app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

app.use(
    "/api/blockchain",
    blockchainRoutes
);

app.use(
    "/api/company",
    companyRoutes
);

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.use(
 "/api/profile",
 require("./routes/profileRoutes")
);

app.use(
 "/api/skills",
 require("./routes/skillRoutes")
);

app.use(
 "/api/projects",
 require("./routes/projectRoutes")
);

app.use(
 "/api/certificates",
 require("./routes/certificateRoutes")
);

app.use(
 "/api/organization",
 require(
 "./routes/organizationRoutes"
 )
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on ${PORT}`
  );
});