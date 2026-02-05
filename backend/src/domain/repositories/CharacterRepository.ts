import type { Character } from "../entities/Character.js";

export interface CharacterRepository {
    findAll(): Promise<Character[]>;
} 