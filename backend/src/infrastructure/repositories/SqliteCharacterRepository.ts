import { Character } from "../../domain/entities/Character.ts";
import type { CharacterRepository } from "../../domain/repositories/CharacterRepository.ts";
import { Db } from "../db/sqliteDB.ts";


export class SqliteCharacterRepository implements CharacterRepository {
    findAll(): Promise<Character[]> {
        return new Promise<Character[]>((resolve, reject) => {
            Db.all("SELECT * FROM characters", (err, rows: any) => {
                if (err) {
                    reject(err);
                } else {
                    const result = rows.map((row) =>
                        new Character(
                            row.id,
                            row.name,
                            row.movie,
                            Boolean(row.hero),
                            row.created_at));
                    resolve(result);
                }
            })
        })
    }

} 