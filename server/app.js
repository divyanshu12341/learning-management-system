const express = require('express')
const cors = require('cors')
const app = express();
const cookieParser = require('cookie-parser')
const morgan = require('morgan')
app.use(express.json())
app.use(cors({
    origin:[process.env.FRONTEND_URL],
    credentials:true
}));
app.use(cookieParser())
app.get('/ping',(req,res)=>{
    res.send('pong')
})

// routes of 3 modules 

app.use(morgan('dev'));
module.exports = app;