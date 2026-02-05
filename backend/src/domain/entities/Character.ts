export class Character {
    private readonly id: number;
    private readonly name: string;
    private readonly movie: string;
    private readonly hero: boolean;
    private readonly createdAt: string;

    constructor(
        id: number,
        name: string,
        movie: string,
        hero: boolean,
        createdAt: string
    ) {
        this.id = id;
        this.name = name;
        this.movie = movie;
        this.hero = hero;
        this.createdAt = createdAt;
    }
}
