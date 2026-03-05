require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const connectDB = require('./config/db');
const orderRoutes = require("../Backend/routes/orderRoutes");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/orders", orderRoutes);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`)
});
