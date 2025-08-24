const jwt=require("jsonwebtoken");
const jwt_user=process.env.JWT_USER;

function auth(req, res,next){
   const token= req.headers.authorization;
   //const response=jwt.verify(token,jwt_sec)

   if(!token){
    return res.json({
      message:"missing token"
    })
   }
   try{
       const decoded= jwt.verify(token,jwt_user);
       req.user=decoded;

       next();
   }catch {
        return res.json({
         message:"jwt decoded problem"
        })
   }
   

}

module.exports={
   auth
};