
import express from "express";

import { create, deletepatient, fetch, update } from "../controllers/controllers.js";

const route = express.Router();


route.get("/getall", fetch);
route.post ("/create", create);
route.put("/update/:id", update);
route.delete("/delete/:id", deletepatient);


export default route;
