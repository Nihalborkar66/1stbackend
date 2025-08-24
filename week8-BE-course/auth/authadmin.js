const jwt=require("jsonwebtoken");
const { model } = require("mongoose");
const jwt_admin=process.env.JWT_ADMIN;

function authadmin(req,res,next){
   const token= req.headers.authorization;
   const decoded=jwt.verify(token,jwt_admin);
   if(token){
      req.userId=decoded.id
      next()
   }else{
      res.status(403).json({
         message:"admin auth problem"
      })
   }
}

module.exports={
   authadmin:authadmin
}