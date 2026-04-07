export function shuffleDeck(deck: any) {
	let newDeck = deck.filter((card: any) => card.type !== "Jeton");

	for (let i = newDeck.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
	}

	return newDeck;
}
