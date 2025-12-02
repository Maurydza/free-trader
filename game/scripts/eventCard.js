import { Card } from "./card.js";

export class EventCard extends Card
{
    constructor(image, eventType, eventNumber, agriculturalsBuy, agriculturalSell, weaponsBuy, weaponsSell, industrialsBuy, industrialsSell, illegalsBuy, illegalsSell, aggression, defensive, fineMultiplier, isEJumpSafe)
    {
        super(image);
        this.eventType = eventType; // pretty self explainatory since this line
        this.eventNumber = eventNumber;
        this.agriculturalsBuy = agriculturalsBuy;
        this.agriculturalSell = agriculturalSell;
        this.weaponsBuy = weaponsBuy;
        this.weaponsSell = weaponsSell;
        this.industrialsBuy = industrialsBuy;
        this.industrialsSell = industrialsSell;
        this.illegalsBuy = illegalsBuy;
        this.illegalsSell = illegalsSell;
        this.aggression = aggression;
        this.defensive = defensive;
        this.fineMultiplier = fineMultiplier;
        this.isEJumpSafe = isEJumpSafe; // right to this line
    }
}
