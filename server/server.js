const {config} = require('dotenv')
const connectionToDB = require('./config/dbConnection.js')
config()
const app = require('./app.js');
const PORT = process.env.PORT||5000;
app.listen(PORT,async()=>{
    await connectionToDB()
    console.log(`App is running at http:localhost:${PORT}`)
})
