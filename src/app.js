const express = require('express');
const app =  express();
app.use('/test',(req,res)=> {
    res.send("Hello test")
})
app.use('/home',(req,res)=> {
    res.send("Hello home")
})
app.listen(3000 , ()=>{
    console.log('Hi from NODE SERVER')
})
