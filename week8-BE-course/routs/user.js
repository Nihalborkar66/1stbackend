const{Router} =require ("express")
const userRouter= Router();
const{UserSchema,PurchaseSchema}=require("../db/db")
const {z}=require("zod")
const jwt=require("jsonwebtoken");
const jwt_user=process.env.JWT_USER;
const{auth}=require("../auth/auth");
const bcrypt=require("bcrypt");

//zod schema for user

const userZod=z.object({
    name:z.string(),
    username:z.string(),
    password:z.string(),
    email:z.string().email()
})

////////////////
// userRouter.use(express.json())
userRouter.post("/signup",async function(req,res){
    const parsedData=userZod.safeParse(req.body) 

    if(!parsedData.success){
      return  res.json({
           message:"data in not parsed",
            //errors:parsedData.error.errors
        })
    }

    const {name,username,password,email}=parsedData.data;
    const haseddata= await bcrypt.hash(password,5)
    await UserSchema.create({
        name:name,
        username:username,
        password:haseddata,
        email:email
    })

    res.json({
        message:"signup"
    })
})

userRouter.post("/signin",async function(req,res){
   const email=req.body.email;
   const password=req.body.password;

  const response= await UserSchema.findOne({
       email:email,
      
   })


   if(!response){
    return res.json({
        message:"invalid cred"
    })
   }
       
    const ispasswordvalid= await bcrypt.compare(password,response.password);
    if(!ispasswordvalid){
       return res.json({
        message:"invalid data hai"
       })
    }
   const token=jwt.sign({
    id:response._id,
   },jwt_user)

  res.json({
        message:token
    })

})

userRouter.get("/purchase",auth, async function (req, res){
    const userId=req.userId;
    const purches= await PurchaseSchema.find({
        userId
    })
  res.json({
       purches
    })
})



 module.exports ={
  userRouter:userRouter
}