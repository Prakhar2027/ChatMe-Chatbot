import express from 'express'; 
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import chatbotRoutes from './routes/chatbot.route.js';
import dns from 'dns';
import cors from 'cors';

const app = express()
dotenv.config();
const port = process.env.PORT || 3000

//Change DNS
dns.setServers(["1.1.1.1", "8.8.8.8"]);

//Middleware to parse JSON data in request body
app.use(express.json());
app.use(cors())
// Connect to MongoDB DATABASE
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log('Connected to MongoDB')  //For successful connection
}).catch((error)=>{
    console.log('Error connecting to MongoDB:', error) //for error in connection
})  

//Define routes
app.use("/bot/v1", chatbotRoutes)


//for parsing JSON data in request body
app.listen(port, () => {
  console.log(`Server is running on port ${port}`) 
})


