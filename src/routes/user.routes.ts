import { Router } from "express";
import { getUsers } from "../controllers/user.controller";
const router = Router();

router.post('/get',getUsers);

export default router;