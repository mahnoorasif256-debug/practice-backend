import express from 'express';
import 'dotenv/config';
import authroutes from './routes/authroute.js'
import connectDb from './confiq/confiq.js';
import cors from "cors";


const app = express();


app.use(cors());
app.use(express.json());

///// connect Db //////

app.use(async(req,res,next)=>{
    try {
        await connectDb();
        next()
    } catch (error) {
        next(error)
    }
});


app.use('/auth' , authroutes);


// app.get('/', (req, res) => {
//     res.send('home created ❤️');
// });








if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`server is running ${PORT}`));
}

export default app;

