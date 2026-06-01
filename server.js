require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes =
require("./routes/auth.routes");

// const userRoutes = require("./routes/user.routes");

// const messageRoutes =require("./routes/message.routes");

const app = express();

app.use(express.json());

app.use(cookieParser());

app.use(cors({
    origin: "http://127.0.0.1:64293",
    credentials: true
}));

app.use("/api/auth", authRoutes);

// app.use("/api/users", userRoutes);

// app.use("/api/messages", messageRoutes);

app.listen(process.env.PORT, () => {

    console.log(
        `Server Running On Port ${process.env.PORT}`
    );

});