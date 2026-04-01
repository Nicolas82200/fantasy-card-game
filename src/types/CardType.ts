export type CardType = {
	id: number;
	name: string;
	manaCost: number;
	attack?: number;
	health?: number;
	ability?: string;
	description: string;
	image: string;
	type: "unit" | "spell" | "enchantment" | "token";
	rarity: "common" | "rare" | "epic" | "legendary";
};
