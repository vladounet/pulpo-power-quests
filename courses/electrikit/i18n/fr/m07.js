/* Mission 7 · La porte à sens unique — français */
Quest.i18n.add("fr", { m07: {
  pageTitle: "La porte à sens unique · Mission 7",
  art: { dark: "La Porte des Méduses, toute éteinte", lit: "La Porte des Méduses, toute lumineuse" },
  hook: [
    { t: "Capitaine ! La <b>Porte des Méduses</b>, c'est l'entrée du marché de nuit de Voltopia. Son enseigne est faite de minuscules lumières super brillantes : des <b>LED</b>.", mood: "wow" },
    "J'en ai branché une sur une pile, comme une ampoule… et rien. Pas la moindre lueur !",
    { t: "Alors je l'ai retournée et <b>pouf</b>, elle s'est allumée ! La même LED, la même pile, les mêmes fils. Saperlipoulpe, qu'est-ce qui se passe ?", mood: "think" },
    { t: "Je crois que cette petite lumière cache un secret. Allez, on le perce ensemble !", mood: "happy" }
  ],
  door: {
    label: "Le secret", h2: "Une porte qui ne s'ouvre que dans un sens",
    intro: [
      "Voici une LED, reliée à une pile. Elle est éteinte. Touche le bouton pour <b>retourner la LED</b>.",
      { t: "Puis retourne-la encore une fois. Ouvre bien les yeux !", mood: "think" }
    ],
    flip: "↻ Retourner la LED",
    lit: { t: "Elle brille ! Maintenant, la grande patte, le côté <b>+</b>, est tournée vers le <b>+</b> de la pile.", mood: "wow" },
    dark: { t: "Éteinte à nouveau ! Dans l'autre sens, l'électricité ne peut pas passer.", mood: "oops" },
    progress: "Retourne la LED deux fois",
    done: [
      { t: "Tu as percé le secret ! Une LED, c'est une <b>porte à sens unique</b> pour l'électricité.", mood: "proud" },
      "Les scientifiques appellent une porte à sens unique une <b>diode</b>. LED, ce sont les initiales de trois mots anglais. En français, on dit <b>diode électroluminescente</b> : une porte à sens unique qui fabrique de la lumière.",
      { t: "Une LED a donc un bon sens. Sa patte la plus longue, c'est le côté <b>+</b>. Elle doit être tournée vers le <b>+</b> de la pile.", mood: "think" }
    ]
  },
  meet: {
    label: "Ampoule ou LED", h2: "Deux sortes de lumière",
    intro: "Les ampoules et les LED font toutes les deux de la lumière, mais pas du tout de la même façon. Touche chaque carte pour découvrir comment !",
    tap: "touche-moi", flipAll: "Retourne les 3 cartes", flipped: "{n} sur 3 retournées", done: "Toutes retournées ! ★",
    allMet: { t: "Maintenant, tu sais pourquoi le monde entier passe aux LED !", mood: "proud" },
    cards: {
      bulb: { name: "Ampoule", nick: "La brûlante", back: "Dedans, un fil super fin devient si <b>chaud</b> qu'il se met à briller. La plus grande partie de l'électricité se transforme en chaleur, pas en lumière. Attention, une ampoule peut te brûler les doigts !" },
      led: { name: "LED", nick: "La fraîche", back: "Dedans, il y a une puce minuscule, à peu près grosse comme un grain de sable. L'électricité la fait briller <b>sans qu'elle chauffe</b>. Chaque LED fait une seule couleur : rouge, vert, bleu…" },
      legs: { name: "Pattes de LED", nick: "Longue + / courte −", back: "Une LED a deux pattes. La <b>grande patte</b>, c'est le <b>+</b>. La petite patte, c'est le <b>−</b>. Sur le module LED de ton kit, la grande patte va vers la borne <span class=\"red-dot\"></span> rouge." }
    }
  },
  play: {
    l1name: "Allume la LED", l2name: "Deux LED, deux couleurs",
    l1intro: { t: "Monte une boucle : une pile, un interrupteur et une LED. Souviens-toi de la porte à sens unique : la borne <b>+</b> de la LED doit être tournée vers le <b>+</b> de la pile.", mood: "happy" },
    l2intro: { t: "Allume l'enseigne de la porte : fais briller la LED <b>rouge</b> et la LED <b>verte</b> en même temps !", mood: "happy" },
    l1win: { t: "Elle brille ! Et tu l'as mise dans le bon sens. Tu réfléchis comme les ingénieurs !", mood: "proud" },
    l2win: { t: "Le rouge et le vert, côte à côte, chaque LED sur son propre chemin. Très chic !", mood: "proud" },
    reversed: { t: "La boucle est fermée, mais une LED est dans le <b>mauvais sens</b> : sa porte reste close. Échange ses deux fils.", mood: "think" },
    conga: { t: "Hum, les deux LED restent éteintes. Deux LED en <b>Chenille</b>, ça demande plus de poussée qu'une seule pile n'en donne. Donne à chacune ses propres bras, comme une Pieuvre !", mood: "think" },
    hint1: { t: "<b>+</b> de la pile → interrupteur → borne <span class=\"red-dot\"></span> rouge <b>+</b> de la LED. Borne noire de la LED → <b>−</b> de la pile. Puis ferme l'interrupteur.", mood: "think" },
    hint2: { t: "La Pieuvre ! Chaque LED a ses deux fils à elle : sa borne <b>+</b> vers le <b>+</b> de la pile, sa borne <b>−</b> vers le <b>−</b> de la pile.", mood: "think" },
    red: "LED ROUGE", green: "LED VERTE"
  },
  build: {
    intro: "Trouve le <b>module LED</b> dans ton kit. Il contient une minuscule résistance qui protège la LED. Ne branche jamais une LED toute seule directement sur des piles : elle pourrait griller !",
    steps: [
      "Accroche <b>deux supports de pile</b> ensemble et mets une pile AA dans chacun. Les LED ont besoin d'un peu plus de poussée qu'une seule pile.",
      "Relie le <b>+</b> de la pile à l'interrupteur, puis l'interrupteur à la borne <span class=\"red-dot\"></span> rouge du module LED (la grande patte).",
      "Relie la borne noire de la LED au <b>−</b> de la pile.",
      "Ferme l'interrupteur. Ça brille ? Sinon, vérifie que la borne rouge va bien vers le <b>+</b>.",
      "Maintenant, échange les deux fils de la LED. Que se passe-t-il ? Remets-les comme avant.",
      "Bonus : ajoute aussi une ampoule dans la boucle, après la LED. L'ampoule brille-t-elle autant que d'habitude ?"
    ],
    done: { t: "Tu as dompté la porte à sens unique ! Aujourd'hui, la plupart des lumières du monde sont des LED, et toi, tu connais leur secret.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de l'énergie",
    intro: "Fais ta <b>prédiction</b> !",
    q: "Une ampoule et une LED donnent <b>autant de lumière</b> l'une que l'autre. Laquelle consomme le moins d'électricité ?",
    opts: { bulb: "L'ampoule", led: "La LED", same: "Elles consomment pareil" },
    test: "Repense aux cartes : à part de la lumière, qu'est-ce qu'une ampoule fabrique en grande quantité ?",
    answer: "💡 <b>La LED !</b> Une ampoule transforme la plus grande partie de son électricité en <b>chaleur</b>. Une LED en transforme beaucoup plus en lumière : pour briller autant, il lui faut environ <b>quatre fois moins</b> d'électricité.",
    fact: "🌍 <b>Histoire vraie :</b> c'est pour ça que beaucoup de pays ont arrêté de vendre les anciennes ampoules. Passer aux LED fait économiser énormément d'électricité dans le monde entier, chaque nuit.",
    star: "Une diode ne laisse passer que dans un seul sens. Connais-tu d'autres portes à sens unique ? En voici trois pour commencer : la chatière, le tourniquet du métro… et les petites valves de ton propre cœur, qui font circuler ton sang dans le bon sens !"
  },
  draw: {
    h2: "Dessine la porte à sens unique",
    intro: [
      "Fais une BD sur la porte à sens unique de la LED : l'électricité qui arrive dans le bon sens et qui entre, et l'électricité qui arrive dans le mauvais sens et qui reste coincée.",
      { t: "Bonus : dessine le symbole de la LED : un triangle qui pointe vers un trait, avec deux petites flèches pour la lumière.", mood: "think" }
    ],
    check: ["🚪 la porte à sens unique", "➡️ le bon sens : ça brille", "⛔ le mauvais sens : tout noir", "🔺 le symbole de la LED"],
    nice: { t: "Ha ! Voilà une BD que je relirais deux fois. Bravo !", mood: "proud" },
    file: "porte-a-sens-unique.png"
  },
  badge: {
    h1: "La Porte des Méduses s'illumine !", name: "Pro des LED",
    lines: [
      { t: "Le marché de nuit est ouvert, et les méduses brillent avec tes LED ! 🪼", mood: "proud" },
      "Aujourd'hui, tu as appris qu'une <b>LED</b> est une <b>diode</b>, une porte à sens unique pour l'électricité : la grande patte, le <b>+</b>, doit être tournée vers le <b>+</b> de la pile. Et les LED font de la lumière avec beaucoup moins d'électricité que les ampoules.",
      { t: "Prochaine étape : Pinçou le crabe me vole mon trésor. Il est temps de fabriquer une alarme ! Rendez-vous sur la carte.", mood: "happy" }
    ]
  }
}});
