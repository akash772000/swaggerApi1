require("dotenv").config()
const express=require("express")
const path=require("path")
const db=require("./app/config/dbCon")
const authRouter=require("./app/router/authRouter")
const productRouter=require("./app/router/productRouter")

const swaggerUi = require('swagger-ui-express');
const swaggerFile = require('./swagger-output.json');
db()






const app=express()

app.use(express.json())
app.use(express.urlencoded({extended:false}))

// static files
app.use(express.static(path.join(__dirname,"public")))

// uploads
app.use("/uploads",express.static(path.join(__dirname,"uploads")))

// router


app.use("/auth",authRouter)
app.use("/product",productRouter)

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));

const PORT=3698||process.env.PORT

app.listen(PORT,()=>{
    console.log(`server is running at ${PORT}`)
})