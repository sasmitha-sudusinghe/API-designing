import mongoose from "mongoose"; 
import { string } from "xpress";

const patient_schema = new mongoose.Schema({

name: { 
type: String, 
required: true, 
}, 

age: {
type: Number,
required:true,
},

disease: {
type: String,
required: true,
},

doctor:{
type: String
},

admittedDate:{
type: Date
}
});

export default mongoose.model("patients", patient_schema);