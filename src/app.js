import express from "express"
import cors from "cors"
import cookieParser  from "cookie-parser"

const app=express()

app.use(cors()({
    origin : process.env.CORS_ORIGIN,
    credintials:true
}))


app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))  
// extended is used to add object in objects like chaining

app.use(express.static("public")) // to store images to local
app.use(cookieParser())


export {app}


