import express from "express"
import * as User from "../controller/user_controler.js"
const router = express.Router();


router.post("/save",User.save);
router.post("/login",User.login);
router.post("/logout",User.logOut);
// router.post("/fetch",User.)


export default router;