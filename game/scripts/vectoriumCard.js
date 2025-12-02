import { Card } from "./card.js";

export class VectoriumCard extends Card
{
    constructor(image, vectorium)
    {
        super(image);
        this.vectorium = vectorium; // amount of vectorium fuel
    }
}
