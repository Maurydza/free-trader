import { Card } from "./card.js";

export class PlanetCard extends Card
{
    constructor(image, agriculturalsModifier, weaponsModifier, industrialsModifier, illegalsModifier, police, isVoid)
    {
        super(image);
        this.agriculturalsModifier = agriculturalsModifier; // aslo pretty self explainatory
        this.weaponsModifier = weaponsModifier;
        this.industrialsModifier = industrialsModifier;
        this.illegalsModifier = illegalsModifier;
        this.police = police; // to this line
        this.isVoid = isVoid; // whether the planet is visitable, or just a universe space filler
    }

    setCoords(x, y)
    {
        this.x = x;
        this.y = y;
    }

    setImgTagId(id)
    {
        this.imgTagId = id;
    }
}
