type Cards = {
	value: number;
	suit: string;
};
export function drawCard(deck: Cards[], hand: Cards[]) {
	const newDeck = [...deck];
	const newHand = [...hand];

	const card = newDeck.shift();

	if (card) {
		newHand.push(card);
	}

	return {
		deck: newDeck,
		hand: newHand,
	};
}
