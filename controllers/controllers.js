import Patient from "../schema/patient_schema.js";

export const create = async(req, res)=>{
   try {
       const patientData = new Patient( req.body);
       const patientExist = await Patient.findOne({name,admittedDate})
       if (patientExist){
           return res.status(400).json({message : "Patient already exists."})
       }
       const savedPatient = await patientData.save();
       res.status(200).json(savedPatient)
   } catch (error) {
       res.status(500).json({error : "Internal Server Error. "})
   }
}

export const fetch = async (req, res)=>{
    try {
        const patients = await Patient.find();
        if(Patient.length === 0 ){ 
           return res.status(404).json({message : "Patients not Found."}) 
        }
        res.status(200).json(patients);
    
    } catch (error) {
         res.status(500).json({error : " Internal Server Error. "})
    }
}

export const update = async (req, res)=>{ 
   try {  
       const id = req.params.id; 
       const patientExist = await Patient.findOne({_id:id}) 
       if (!patientExist){ 
           return res.status(404).json({message : "Patient not found."}) 
       }  
       const updatePatient = await Patient.findByIdAndUpdate(id, req.body, {new : true}); 
       res.status(201).json(updatePatient); 
   } catch (error) { 
       res.status(500).json({error : " Internal Server Error. "}) 
   } 
}

export const deletepatient = async (req, res)=>{ 
   try { 
       const id = req.params.id; 
       const patientExist = await Patient.findOne({_id:id}) 
       if(!patientExist){ 
           return res.status(404).json({message : " Patient Not Found. "}) 
       } 
       await Patient.findByIdAndDelete(id); 
       res.status(201).json({message : " Patient deleted Successfully."}) 
   } catch (error) {  
       res.status(500).json({error : " Internal Server Error. "}) 
   } 
} 