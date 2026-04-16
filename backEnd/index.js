
import express from 'express'
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import cors from 'cors';

app.use(cors);
dotenv.config();
connectDB();

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cors({
  origin: "http//localhost:3000",
  credentails: true
}));



  
app.get('/', (req, res) => {
  res.send('API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
