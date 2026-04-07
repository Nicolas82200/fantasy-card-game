export type CardType = {
	id: number;
	cardName: string;
	manaCost?: number;
	attack?: number;
	health?: number;
	ability?: string;
	description: string;
	image?: string;
	type: "Unité" | "Sort" | "Enchantement" | "Jeton";
	rarity: "Commun" | "Rare" | "Épic" | "Légendaire";
};
