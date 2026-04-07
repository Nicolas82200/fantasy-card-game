import brazierImage from "../assets/cardImages/enchantments/brazier.png";
import bowmanImage from "../assets/cardImages/units/bowman.png";
import campmentImage from "../assets/cardImages/enchantments/campment.png";
import catapultImage from "../assets/cardImages/units/catapult.png";
import crossbowmanImage from "../assets/cardImages/units/crossbowman.png";
import generalImage from "../assets/cardImages/units/general.png";
import knightImage from "../assets/cardImages/units/knight.png";
import mountedKnightImage from "../assets/cardImages/units/mountedKnight.png";
import rainOfArrowsImage from "../assets/cardImages/spells/rainOfArrows.png";
import rallyingTheTroopssImage from "../assets/cardImages/spells/rallyingTheTroops.png";
import regroupingTheTroopsImage from "../assets/cardImages/spells/regroupingTheTroops.png";
import soldierImage from "../assets/cardImages/units/soldier.png";
import kingImage from "../assets/cardImages/units/king.png";
import assassinImage from "../assets/cardImages/units/assassin.png";
import plagueMonkImage from "../assets/cardImages/units/plagueMonk.png";

import type { CardType } from "../types/CardType";
export const cards: CardType[] = [
	{
		id: 1,
		cardName: "Soldat",
		manaCost: 1,
		attack: 2,
		health: 2,
		description: "Un soldat de base de l'armée du royaume.",
		image: soldierImage,
		type: "Unité",
		rarity: "Commun",
	},
	{
		id: 2,
		cardName: "Général",
		manaCost: 4,
		attack: 2,
		health: 4,
		ability: "Toutes vos unités gagnent +1 attaque.",
		description: "Un grand chef mène toujours à la victoire.",
		image: generalImage,
		type: "Unité",
		rarity: "Commun",
	},
	{
		id: 3,
		cardName: "Campement militaire",
		manaCost: 3,
		ability: "Invoque un Soldat 2/2 à chaque tour.",
		description: "Les armées ont besoin de repos.",
		image: campmentImage,
		type: "Enchantement",
		rarity: "Commun",
	},
	{
		id: 4,
		cardName: "Pluie de flèches",
		manaCost: 2,
		ability: "Inflige 2 points de dégâts à tout les ennemies.",
		description: "Le ciel s'assombrit sous les flèches.",
		image: rainOfArrowsImage,
		type: "Sort",
		rarity: "Commun",
	},
	{
		id: 5,
		cardName: "Archer",
		manaCost: 2,
		description: "Mes flêche touchent toujours leurs cibles",
		image: bowmanImage,
		type: "Sort",
		rarity: "Commun",
	},
	{
		id: 6,
		cardName: "Catapulte",
		manaCost: 4,
		attack: 5,
		health: 3,
		description: "TIREZ ! Tuez-les tous !",
		image: catapultImage,
		type: "Unité",
		rarity: "Commun",
	},
	{
		id: 7,
		cardName: "arbaletrier",
		manaCost: 2,
		health: 2,
		attack: 4,
		ability: "Inflige 2 points de dégâts à une unité ennemie.",
		description: "Les carreaux percent les armures.",
		image: crossbowmanImage,
		type: "Sort",
		rarity: "Rare",
	},
	{
		id: 8,
		cardName: "Chevalier à pied",
		manaCost: 4,
		attack: 4,
		health: 4,
		ability: "Charge : attaque immédiatement.",
		description: "La cavalerie renverse les batailles.",
		image: knightImage,
		type: "Unité",
		rarity: "Rare",
	},
	{
		id: 9,
		cardName: "Chevalier monté",
		manaCost: 5,
		attack: 5,
		health: 6,
		ability: "Charge : attaque immédiatement.",
		description: "La cavalerie renverse les batailles.",
		image: mountedKnightImage,
		type: "Unité",
		rarity: "Rare",
	},
	{
		id: 10,
		cardName: "Soldat",
		attack: 2,
		health: 2,
		description: "Un soldat de base de l'armée du royaume.",
		image: soldierImage,
		type: "Jeton",
		rarity: "Commun",
	},
	{
		id: 11,
		cardName: "Brasier",
		manaCost: 3,
		ability: "Tout vos tireurs inflige brûlure",
		description: "Le ciel s'assombrit sous les flèches.",
		image: brazierImage,
		type: "Sort",
		rarity: "Rare",
	},
	{
		id: 12,
		cardName: "Le Roi",
		manaCost: 5,
		attack: 6,
		health: 6,
		ability: "Tout vos unités gagnent +2/+2.",
		description:
			"Quand le Roi arrive sur le champ de bataille tout le monde se tient prêts",
		image: kingImage,
		type: "Unité",
		rarity: "Légendaire",
	},
	{
		id: 13,
		cardName: "Assassin du royaume",
		manaCost: 4,
		attack: 5,
		health: 1,
		ability:
			"Quand l'assasins arrive sur le champ de bataille, il détruit une unité ennemie ciblée.",
		description:
			"Ils agissent dans l'ombre pour le bien du royaume. Oû plutôt pour le bien du roi",
		image: assassinImage,
		type: "Unité",
		rarity: "Rare",
	},
	{
		id: 14,
		cardName: "Moine de la peste",
		manaCost: 4,
		attack: 2,
		health: 2,
		ability:
			"Le moine transmet la peste aux unités ennemies. Ils subissent -1/-1",
		description:
			"Silhouette silencieuse errant entre vie et mort, il manipule poisons et remèdes interdits. Sa présence affaiblit les ennemis",
		image: assassinImage,
		type: "Unité",
		rarity: "Rare",
	},
	{
		id: 15,
		cardName: "Cri de guerre",
		manaCost: 4,
		ability: "Vos unités sont galavanisées, elle gagne +3/+3",
		description: "Aux armes soldats !!",
		image: rallyingTheTroopssImage,
		type: "Sort",
		rarity: "Rare",
	},
	{
		id: 15,
		cardName: "Regroupement",
		manaCost: 6,
		ability: "Invoque 3 Soldats 2/2",
		description: "En formation !",
		image: rallyingTheTroopssImage,
		type: "Sort",
		rarity: "Rare",
	},
];
