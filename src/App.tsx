import Card from "./components/Card/Card";
import { cards } from "./data/cards";

function App() {
	return (
		<div>
			{cards.map((card) => (
				<Card key={card.id} card={card} />
			))}
		</div>
	);
}

export default App;
