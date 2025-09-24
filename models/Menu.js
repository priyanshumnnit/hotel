const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({

name : {
  type : String ,
  required : true 
},
price : {
  type : Number ,
  required : true ,       
},
taste : {
  type : String ,
  enum : [ 'sweet' , 'sour' , 'spicy' , 'bitter' , 'salty'] ,
  required : true ,
},
is_drink : {
  type : Boolean ,
  required : true ,
  default : false ,
},
ingredients : {
  type : [String] ,
  required : true ,
  default : [] ,
},
num_sales : {   
  type : Number ,
  required : true ,
  default : 0 ,
},


}) ;

const MenuItem = mongoose.model('MenuItem' , menuItemSchema) ;

module.exports = MenuItem ;