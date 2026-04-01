# TODO Jeu de Cartes Fantasy

## 1. Setup projet
- [x] Créer projet React + TypeScript
- [x] Nettoyer le projet
- [x] Installer React Router
- [ ] Installer React DnD (drag & drop)
- [ ] Installer Framer Motion (animations)
- [x] Créer structure dossiers

---

## 2. Structure du projet
src/
│
├── components/
│   ├── Card
│   ├── Deck
│   ├── Hand
│   ├── Board
│   ├── Player
│
├── pages/
│   ├── Home
│   ├── Game
│   ├── DeckBuilder
│
├── data/
│   ├── cards.ts
│   ├── decks.ts
│
├── types/
│   ├── CardType.ts
│   ├── PlayerType.ts
│   ├── GameType.ts
│
├── utils/
│   ├── shuffle.ts
│   ├── drawCard.ts
│   ├── damage.ts
│
├── styles/
├── assets/
└── docs/

---

## 3. Système de cartes
- [x] Créer type CardType
- [x] Créer cartes unités
- [x] Créer cartes enchantements
- [x] Créer cartes sorts
- [x] Ajouter coût en mana
- [x] Ajouter attaque
- [x] Ajouter vie
- [x] Ajouter capacité spéciale
- [x] Ajouter rareté
- [x] Ajouter image

Exemple propriétés carte :
- id:
- cardName:
- manaCost:
- attack?:
- health?:
- ability?:
- description:
- image:
- type: "unit" | "spell" | "enchantment" | "token";
- rarity: "common" | "rare" | "epic" | "legendary";

---

## 4. Deck
- [ ] Créer système de deck
- [ ] Mélanger le deck
- [ ] Piocher une carte
- [ ] Défausse
- [ ] Main du joueur
- [ ] Limite de main
- [ ] Fatigue si plus de cartes

---

## 5. Plateau de jeu
- [ ] Zone joueur
- [ ] Zone ennemi
- [ ] Cartes sur le terrain
- [ ] Cartes dans la main
- [ ] Deck visible
- [ ] Cimetière
- [ ] Mana du joueur
- [ ] Points de vie joueur
- [ ] Bouton fin de tour

---

## 6. Système de combat
- [ ] Attaquer une carte
- [ ] Attaquer joueur
- [ ] Calcul dégâts
- [ ] Mort carte
- [ ] Envoyer au cimetière
- [ ] Effets spéciaux
- [ ] Tour par tour
- [ ] Mana par tour

---

## 7. Drag & Drop
- [ ] Glisser carte main → terrain
- [ ] Glisser carte → attaque
- [ ] Animation déplacement
- [ ] Highlight zones

---

## 8. Animations
- [ ] Hover carte
- [ ] Zoom carte
- [ ] Animation attaque
- [ ] Animation mort
- [ ] Animation pioche
- [ ] Glow rareté
- [ ] Effet magie

---

## 9. Deck Builder
- [ ] Liste cartes
- [ ] Ajouter carte au deck
- [ ] Retirer carte
- [ ] Compteur cartes
- [ ] Sauvegarder deck
- [ ] Charger deck

---

## 10. UI
- [ ] Menu principal
- [ ] Écran jeu
- [ ] Écran deck builder
- [ ] Barre mana
- [ ] Barre vie
- [ ] Log combat
- [ ] Bouton fin tour

---

## 11. Bonus
- [ ] IA adversaire
- [ ] Multijoueur
- [ ] Effets sonores
- [ ] Musique
- [ ] Sauvegarde partie
- [ ] Cartes légendaires
- [ ] Système d’éléments (feu, eau, etc.)
- [ ] Boost / poison / stun
- [ ] Quêtes
- [ ] Shop de cartes

## 12. Liens utiles
- https://freefrontend.com/javascript-cards/