import express from 'express';
import cors from 'cors';
import 'dotenv/config' 
import { connectDB } from './config/db.js';
import userRoutes from './routes/userRoutes.js';
const app = express();
const port = 4000;

app.use(cors());

// Database Connection
connectDB(); 

//Middleware
app.use(express.json());
app.use('/api/auth', userRoutes)
 
//Routes
app.get("/", (req, res)=>{
    res.send('Api Working');
});

app.listen(port, ()=>{
    console.log(`Server is listening on http://localhost:${port}`);
});