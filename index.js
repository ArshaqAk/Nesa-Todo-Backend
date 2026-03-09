import express, {json} from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import route from './route/route.js'
import connectDB from './db/db.js'


dotenv.config()
connectDB()
const app = express()
app.use(cors())

app.use(json())
app.use(route)

let port= process.env.PORT



app.listen(port, ()=>{
    console.log(`Server running on http://localhost:${port}`)
})