import { useState } from "react";
import { starterDeck } from "../../data/starterDeck";
import { shuffleDeck } from "../../utils/shuffleDeck";
import { drawCard } from "../../utils/drawCard";
import Card from "../../components/Card/Card";
type Cards = {
	value: number;
	suit: string;
};

function Game() {
	const [deck, setDeck] = useState<Cards[]>(shuffleDeck(starterDeck));
	const [hand, setHand] = useState<Cards[]>([]);

	function handleDraw() {
		const result = drawCard(deck, hand);
		setDeck(result.deck);
		setHand(result.hand); //any[]
	}

	return (
		<div>
			<h1>Jeu de cartes</h1>

			<button onClick={handleDraw}>Piocher</button>

			<h2>Main</h2>
			<div className="hand">
				{hand.map((card: any) => (
					<Card key={card.id} card={card} />
				))}
			</div>
		</div>
	);
}

export default Game;
