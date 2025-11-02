import { Schema, model } from 'mongoose';

const PostSchema = new Schema({
    user : { type : Schema.Types.ObjectId, ref: 'User',required:true },
    text : { type : String, required : true },   
},{ timestamps : true });

export default model('Post',PostSchema);