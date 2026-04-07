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
		description:
			"Ni gloire ni médaille. Juste un bouclier, une lame, et l'ordre d'avancer.",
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
		description:
			"Il n'a pas besoin de crier. Son regard suffit à faire charger mille hommes.",
		image: generalImage,
		type: "Unité",
		rarity: "Commun",
	},
	{
		id: 3,
		cardName: "Campement militaire",
		manaCost: 3,
		ability: "Invoque un Soldat 2/2 à chaque tour.",
		description:
			"Derrière chaque grande victoire se cachent des semaines de boue, de froid et de discipline.",
		image: campmentImage,
		type: "Enchantement",
		rarity: "Commun",
	},
	{
		id: 4,
		cardName: "Pluie de flèches",
		manaCost: 2,
		ability: "Inflige 2 points de dégâts à tout les ennemies.",
		description:
			"Ils n'ont pas vu le soleil se coucher. Seulement l'ombre de mille flèches.",
		image: rainOfArrowsImage,
		type: "Sort",
		rarity: "Commun",
	},
	{
		id: 5,
		cardName: "Archer",
		manaCost: 2,
		description: "Il ne vise pas l'ennemi. Il vise l'endroit où l'ennemi sera.",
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
		description:
			"Les murailles que les hommes mettent des années à bâtir, elle les réduit en poussière en un instant.",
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
		description:
			"L'armure n'est qu'une promesse. Le carreau d'arbalète, une vérité.",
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
		description:
			"Pas de cheval. Pas de recul. Juste l'acier et la volonté de ne jamais tomber.",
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
		description:
			"Le sol tremble avant même qu'il frappe. C'est suffisant pour briser les rangs.",
		image: mountedKnightImage,
		type: "Unité",
		rarity: "Rare",
	},
	{
		id: 10,
		cardName: "Soldat",
		attack: 2,
		health: 2,
		description:
			"Ni gloire ni médaille. Juste un bouclier, une lame, et l'ordre d'avancer.",
		image: soldierImage,
		type: "Jeton",
		rarity: "Commun",
	},
	{
		id: 11,
		cardName: "Brasier",
		manaCost: 3,
		ability: "Tout vos tireurs inflige brûlure",
		description:
			"Le feu ne distingue pas le juste du traître. Il consume, c'est tout.",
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
		ability: "Toutes vos unités gagnent +2/+2.",
		description:
			"Sa couronne ne le protège pas. C'est la peur qu'il inspire qui le rend invincible.",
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
			"On ne l'entend jamais arriver. On ne le voit jamais partir. On trouve seulement ce qu'il laisse derrière.",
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
			"Il ne tue pas. Il laisse la maladie faire ce travail, lentement, sûrement, sans pitié.",
		image: plagueMonkImage,
		type: "Unité",
		rarity: "Rare",
	},
	{
		id: 15,
		cardName: "Cri de guerre",
		manaCost: 4,
		ability: "Vos unités sont galavanisées, elles gagnent +3/+3",
		description:
			"Ce n'est pas le nombre qui gagne les batailles. C'est le moment où chaque homme décide de mourir debout.",
		image: rallyingTheTroopssImage,
		type: "Sort",
		rarity: "Rare",
	},
	{
		id: 16,
		cardName: "Regroupement",
		manaCost: 6,
		ability: "Invoque 3 Soldats 2/2",
		description:
			"Une armée dispersée n'est qu'une foule. Reformez les rangs — redevenez une tempête.",
		image: regroupingTheTroopsImage,
		type: "Sort",
		rarity: "Rare",
	},
];
