import { cards } from "../../data/cards";
import "./Card.css";

interface CardProps {
	card: (typeof cards)[number];
}

function Card({ card }: CardProps) {
	return (
		<div className="cardGlobal">
			<div className="imgAndManaCostDiv">
				<p className="manaCost">{card.manaCost}</p>
				<img src={card.image} alt={card.cardName} className="cardImg" />
			</div>
			<div className="cardInfoGlobal">
				<h2 className="cardName">{card.cardName}</h2>

				{card.ability && <p className="cardAbility">{card.ability}</p>}
				{card.ability && <hr className="btwAbiltyAndDesc"></hr>}
				<p className="cardDesc">{card.description}</p>
				<hr />
				<div className="rarityAndInfoAndTypeDiv">
					<p className="cardType">{card.type}</p>
					<p className="cardRarity">{card.rarity}</p>
					{card.attack !== undefined && card.health !== undefined && (
						<div className="infoCard">
							<p className="infoCardText">
								{card.attack}/{card.health}
							</p>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}

export default Card;
