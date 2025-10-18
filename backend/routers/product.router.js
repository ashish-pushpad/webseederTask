import express from "express"
import * as Product from "../controller/product.controller.js"

const Routeeeer = express.Router();

Routeeeer.post("/save",Product.save);
Routeeeer.post("/fetch",Product.fetch);

export default Routeeeer;
