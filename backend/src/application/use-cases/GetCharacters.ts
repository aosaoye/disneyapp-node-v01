import type { Character } from "../../domain/entities/Character.ts";
import type { CharacterRepository } from "../../domain/repositories/CharacterRepository.ts"

export class GetCharacters {
    private characterRepository: CharacterRepository;
    constructor(_characterRepository:  CharacterRepository) {
        this.characterRepository = _characterRepository;
    }

    async execute () : Promise<Character[]> {
        return this.characterRepository.findAll();
    }
}