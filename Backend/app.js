const express=require('express');
const app=express();
const cors=require('cors');
const cookieParser = require('cookie-parser');
const authRoutes=require('./routes/auth.routes');
app.use(cors({
    origin: 'http://localhost:5000',
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());



app.use('/api/auth',authRoutes);

app.get('/',(req,res)=>{
    res.send("Welcome to the API");
});

module.exports=app;
