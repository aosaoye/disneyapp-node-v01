import { Router } from "express";
import { CharacterController } from "../controllers/CharacterController.ts";


const router = Router()
const controller = new CharacterController()
router.get("/", controller.getAll.bind(controller))

export default router