require("dotenv").config()

const express = require('express')
const app = express()
const port = 2000
const {userRouter}= require("./routs/user");
const {courseRoute}=require("./routs/course")
const {adminRouter}=require("./routs/admin")
const mongoose=require("mongoose");


app.use(express.json());
app.use("/api/v1/user",userRouter);
app.use("/api/v1/course",courseRoute);
app.use("/api/v1/admin",adminRouter);


async function main (){

  await mongoose.connect(process.env.MONGO_URL);  
  app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

}
main();