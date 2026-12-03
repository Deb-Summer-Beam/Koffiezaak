class Bestelregel {
    constructor(omschrijving, prijs, aantal) {
        this.omschrijving = omschrijving;
        this.prijs = prijs;
        this.aantal = aantal;
    }

    berekenSubtotaal() {
        return this.prijs * this.aantal;
    }
}

const regel = new Bestelregel('Notitieboek', 4, 3);
console.log(regel.berekenSubtotaal()); // 12