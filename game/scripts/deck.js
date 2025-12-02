export class Deck
{
    constructor(cards, currentIndex)
    {
        this.cards = cards; // array of cards in a deck
        this.currentIndex = currentIndex // current card index from the deck in use
    }

    getCurrent()
    {
        return this.cards[this.currentIndex];
    }

    getCurrentIndex()
    {
        return this.currentIndex;
    }

    setCurrentIndex(currentIndex)
    {
        this.currentIndex = currentIndex;
    }

    shuffle(shuffles, index = this.currentIndex)
    {
        this.currentIndex = index;
        var temp; // temp for swapping
        var card1; // first card index
        var card2; // second card index

        for (var i = 0; i < shuffles; i++)
        {
            card1 = Math.floor(Math.random() * this.cards.length);
            card2 = Math.floor(Math.random() * this.cards.length);

            temp = this.cards[card1];
            this.cards[card1] = this.cards[card2];
            this.cards[card2] = temp;
        }
    }

    next()
    {
        this.previous = this.cards[this.currentIndex];
        this.currentIndex++;
    }

    getPrevious()
    {
        return this.previous;
    }
}
