export class Card // a useless card that has no attributes other than it's image
{
    constructor(image)
    {
        this.image = image; // path to card's image
    }

    getImage()
    {
        return this.image;
    }

    setImage(image)
    {
        this.image = image;
    }
}
