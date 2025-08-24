const {Router}= require("express");
const adminRouter=Router();
const{AdminSchema,CourseSchema}=require("../db/db");
const jwt=require("jsonwebtoken");
const jwt_admin=process.env.JWT_ADMIN;
const {z}=require("zod");
const bcrypt=require("bcrypt");
const{authadmin}=require("../auth/authadmin")
//admin schema for zod

const zodforadmin=z.object({
    username:z.string(),
    password:z.string(),
    email:z.string().email()
})

adminRouter.post('/signup',async function(req,res){
    const parseddata=zodforadmin.safeParse(req.body);

    if(!parseddata.success){
        return res.json({
            message:"admin safeparsed problem"
        })
    }

     const {username,password,email}=parseddata.data;

     const hasedpass=await bcrypt.hash(password,5)

    await AdminSchema.create({
        username:username,
        password:hasedpass,
        email:email
    })
    

    res.json({
        message:"admin signup"
    })
})

adminRouter.post("/signin",async function(req,res){
    const email=req.body.email;
    const password= req.body.password;
    
    const response =await AdminSchema.findOne({
        email:email,
    })
    
    if(!response){
        return res.json({
            message:"admin data nhi aaya"
        })
    }
    
    const decoded=await bcrypt.compare(password,response.password)
    if(decoded){
         const token= jwt.sign({
            id:response._id
         },jwt_admin)
      res.json({
        message:token
      })
    }else{
        res.json({
            message:"invalid hai admin"
        })
    }

    
   
})

adminRouter.post("/course",authadmin, async function(req,res){
     const userId= req.userId;
      const{title,discription,price,courseId}=req.body;

     try {
    const newcourse = await CourseSchema.create({
      title,
      discription,
      price,
      courseId,
    });

    console.log("Created course:", newcourse);
    
    res.json({
      message: "admin course",
      courseId: newcourse._id.toString(),
      userid: userId,
    });
  } catch (error) {
    console.error("Error creating course:", error);
    res.status(500).json({ message: "Error creating course" });
  }
})

adminRouter.put("/course",authadmin, async function(req,res){
    const adminId=req.userId;
    const{title,discription,price,courseId}=req.body;

    const course= await CourseSchema.updateOne({
        _id:courseId,
        createrId:adminId
    },{
        title:title,
        discription:discription,
        price:price,

    })

    res.json({
        message:" course updated",
        courseId:course._id
    })
})

adminRouter.get("/course/bulk",authadmin,async function(req,res){
     const adminId=req.userId;
    
    const course= await CourseSchema.find({
   
        createrId:adminId
    });

    res.json({
        message:"course/bulk",
        course
    })
})


module.exports={
adminRouter:adminRouter
}