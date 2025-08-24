const {Router}=require("express");
const courseRoute=Router();
const{CourseSchema,PurchaseSchema}=require("../db/db");
const {auth}=require("../auth/auth")

courseRoute.post("/purchse",auth ,async function(req,res){
     const userId=req.body.userId;
     const courseId=req.body.courseId

     await PurchaseSchema.create({
        userId,
        courseId
     })

    res.json({
        message:"you bought the course"
    })

})

courseRoute.get("/preview",async function(req,res){

    const course=await CourseSchema.find({})
   res.json({
        message:"course"
    })
})


module.exports={
    courseRoute:courseRoute
}