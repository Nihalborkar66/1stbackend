const mongoose=require("mongoose")

const Schema=mongoose.Schema;
const OjectId=mongoose.Types.ObjectId;
console.log("aagya")


const userSchema=new Schema({
    name:String,
    username:String,
    password:String,
    email:String,
});

const adminSchema=new Schema({
    username:String,
    password:String,
    email:String,
});

const courseSchema= new Schema({
   title:String,
   discription:String,
   price:Number,
   courseId:OjectId
});

const purchaseSchema= new Schema({
   title:String,
   
})

const UserSchema=mongoose.model("user",userSchema);
const AdminSchema=mongoose.model("admin",adminSchema);
const CourseSchema=mongoose.model("course",courseSchema);
const PurchaseSchema=mongoose.model("purchase",purchaseSchema);

module.exports={
    UserSchema,
    AdminSchema,
    CourseSchema,
    PurchaseSchema
}