const {Router}=require("express");
const courseRoute=Router();
const{CourseSchema}=require("../db/db");


courseRoute.post("/purchse",function(req,res){
    res.json({
        message:"/course/purchse"
    })

})

courseRoute.get("/",function(req,res){
   res.json({
        message:"course"
    })
})


module.exports={
    courseRoute:courseRoute
}