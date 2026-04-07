import Card from "../Card/Card";
import { cards } from "../../data/cards";
import "./Hand.css";

interface HandProps {
	hand: typeof cards;
}

function Hand({ hand }: HandProps) {
	return (
		<div className="hand">
			{hand.map((card) => (
				<Card key={card.id} card={card} />
			))}
		</div>
	);
}

export default Hand;
