const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3000
require("dotenv").config();
const connectionString = process.env.CONNECT_STRING

mongoose
	.connect(connectionString)
	.then(() => console.log("Connected to Mongodb"))
	.catch((err) => console.log(err));

app.listen(port, () => {
	console.log(`Server is Running on Port ${port}`);
});


//UyhoiVBkAv0jAhcF
//buelar3_db_user