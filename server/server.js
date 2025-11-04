require('dotenv').config();
const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');
const studentRoutes=require('./routes/studentRoutes');

const app=express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI||"mongodb://localhost:27017/studentdb")
.then(()=>console.log("MongoDB Connected"))
.catch(e=>console.log(e))

app.use("/students",studentRoutes);

app.listen(process.env.PORT||5000,()=>console.log("Server Running"));
