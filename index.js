const express = require('express')
require('dotenv').config()
const app = express()



app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/munna" ,(req,res)=>{
    res.send("Hello  from Munna!")
})

app.get("/login" ,(req,res)=>{
    res.send("<h1>This is login page</h1>")
})
app.get("/youtube" ,(req,res)=>{
    res.send("<h2> hello from youtube </h2>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
