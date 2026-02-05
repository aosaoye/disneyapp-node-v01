import { SqliteCharacterRepository } from "../../../infrastructure/repositories/SqliteCharacterRepository.ts"
import { Character } from "../../../domain/entities/Character.ts"
import { GetCharacters } from "../../../application/use-cases/GetCharacters.ts"
import type { Request, Response } from "express";

export class CharacterController {
    async getAll(req: Request, res: Response) {
        try {
            const repo = new SqliteCharacterRepository()
            const useCase = new GetCharacters(repo)
            const characters = await useCase.execute()
            res.json(characters)
        } catch (error) {
            res.status(500).json({error: "Internal Server Error"})  
        }
    }
}