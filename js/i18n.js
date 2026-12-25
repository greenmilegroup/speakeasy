/* =========================================================================
   SPEAKEASY: English / French

   Ottawa is bilingual, so the site carries a language toggle in the header.

   How it works: rather than tagging every element in every page with a key,
   the dictionary below is keyed on the exact English string. Anything not in
   the dictionary simply stays in English, so a missing translation is a gap,
   never a broken page.

   Where it runs: twice, on the same dictionary.
     - At build time, tools/build-fr.mjs walks each finished English page
       through translateText() and writes a French copy under /fr/. That is
       what a search engine indexes and what a reader lands on.
     - In the browser, on a /fr/ page only, initLang() translates what the
       scripts add after load: the header and footer, the events board, the
       hours line. The EN | FR control in the header is a pair of links
       between the two copies of the current page.

   To translate more of the site, add entries to FR. Keys must match the
   rendered text exactly, whitespace collapsed, curly quotes folded.
   ========================================================================= */

const FR = {
  /* ---- header, footer, chrome ---- */
  'Skip to content': 'Aller au contenu',
  'Home': 'Accueil',
  'Drinks': 'Le Bar',
  'Menu': 'Menu',
  'Host Your Event': 'Événements Privés',
  'Book': 'Réserver',
  'Book a table': 'Réserver une table',
  'Reserve a table': 'Réserver une table',
  'Call 613-241-6221': 'Appelez le 613-241-6221',
  'or call 613-241-6221': 'ou appelez le 613-241-6221',
  'Explore the menu': 'Voir le menu',
  'Open menu': 'Ouvrir le menu',
  'Instagram': 'Instagram',
  'Facebook': 'Facebook',
  '55 York Street, Ottawa · K1N 9B7': '55, rue York, Ottawa · K1N 9B7',
  '© 2022 Speakeasy Ottawa · ByWard Market · Please enjoy responsibly.':
    '© 2022 Speakeasy Ottawa · Marché By · À consommer avec modération.',
  '“ This must be the place ”': '“ Ce doit être ici ”',
  'scroll': 'défiler',
  '🔇 Sound off': '🔇 Son coupé',
  '🔊 Sound on': '🔊 Son activé',

  /* ---- home: about ---- */
  'The House Rules': 'La Maison',
  'Pull Up a': 'Prenez',
  'Seat.': 'place.',
  "Tucked into Ottawa's ByWard Market, Speakeasy is an elegant restaurant and live-music venue where the lights stay low and the night runs long.":
    'Niché dans le Marché By, le Speakeasy est un restaurant élégant et une salle de spectacle où la lumière reste tamisée et la soirée se prolonge.',
  'Internationally inspired plates, craft cocktails poured with prohibition-era swagger, live music every night we\'re open, and a candlelit room that feels like a secret worth keeping. Pull up a chair.':
    "Des assiettes d'inspiration internationale, des cocktails d'artisan servis avec l'allure de la prohibition, de la musique live tous les soirs d'ouverture et une salle aux chandelles qui a tout d'un secret bien gardé. Prenez place.",
  'This must be the place.': 'Ce doit être ici.',
  'Live music from 7 PM': 'Musique live dès 19 h',
  'ByWard Market': 'Marché By',
  'Food': 'Cuisine',
  'Live Music': 'Musique Live',
  'Comedy': 'Humour',
  'Concerts': 'Concerts',
  'Cocktails': 'Cocktails',

  /* ---- home: opening hours ---- */
  'When we are open': 'Nos heures',
  'Checking hours…': 'Vérification des heures…',
  'Opening hours': "Heures d'ouverture",
  'Monday': 'Lundi', 'Tuesday': 'Mardi', 'Wednesday': 'Mercredi', 'Thursday': 'Jeudi',
  'Friday': 'Vendredi', 'Saturday': 'Samedi', 'Sunday': 'Dimanche',
  'Closed': 'Fermé',
  '4 PM to 10:30 PM': '16 h à 22 h 30',
  '4 PM to Midnight': '16 h à minuit',
  'Tue to Thu, 4:00 PM to 10:30 PM · Fri and Sat, 4:00 PM to Midnight · Sun and Mon, closed':
    'Mar au jeu, 16 h à 22 h 30 · Ven et sam, 16 h à minuit · Dim et lun, fermé',

  /* ---- home: the doorman ---- */
  'At the door': 'À la porte',
  'The man in the': "L'homme au",
  'yellow suit.': 'complet jaune.',
  "Every speakeasy needs a doorman. Ours doesn't ask for a password. He just grins, holds the door, and points you down the red carpet.":
    "Tout speakeasy a son portier. Le nôtre ne demande pas de mot de passe : il sourit, tient la porte et vous indique le tapis rouge.",
  "If you spot him on York Street, you've found the right place. Say hello, get a photo, and head inside. The candles are already lit.":
    "Si vous l'apercevez rue York, vous êtes au bon endroit. Saluez-le, prenez une photo et entrez. Les chandelles sont déjà allumées.",
  'Find the door': 'Trouver la porte',
  "See what's on tonight →": "Voir la soirée →",
  'Most nights, out front · 55 York': 'Presque tous les soirs, devant · 55 York',

  /* ---- home: reviews ---- */
  'Word of mouth': 'Bouche à oreille',
  'What People Say': 'Ce Que L’On Dit',
  'on Google': 'sur Google',
  'reviews on Google': 'avis sur Google',
  'Read our Google reviews': 'Lire nos avis Google',
  'Leave a review': 'Laisser un avis',

  /* ---- home: instagram ---- */
  'Follow along': 'Suivez-nous',
  'Follow on Instagram': 'Suivre sur Instagram',

  /* ---- interior pages: bar and kitchen ---- */
  "Careers": "Carrières",
  "Send message": "Envoyer",
  "Subscribe": "S'abonner",
  "Name": "Nom",
  "Email": "Courriel",
  "Message": "Message",
  "Email address": "Adresse courriel",
  "The Bar": "Le Bar",
  "Ten signature cocktails, a curated cellar and cold bottled beer, poured with prohibition swagger.": "Dix cocktails signature, une cave choisie et des bières froides en bouteille, servis avec l'allure de la prohibition.",
  "Elevated Classics": "Classiques Rehaussés",
  "The canon, poured with a wink to the era.": "Les incontournables, servis avec un clin d'œil à l'époque.",
  "House Signatures": "Créations Maison",
  "Ours alone, built behind this bar.": "Les nôtres, montées derrière ce bar.",
  "Mocktails": "Sans Alcool",
  "All the sunshine, none of the proof.": "Tout le soleil, sans une goutte d'alcool.",
  "Alcohol Free": "Sans Alcool",
  "Beer & Cider": "Bières et Cidres",
  "Bubbles": "Bulles",
  "White": "Blancs",
  "Reds": "Rouges",
  "Rosé": "Rosés",
  "Juice": "Jus",
  "Pop": "Boissons gazeuses",
  "Red Bull": "Red Bull",
  "Ginger Beer": "Bière de gingembre",
  "All 16-18": "Tous 16-18",
  "All 17-24": "Tous 17-24",
  "All 8.5": "Tous 8,50",
  "5 oz / 8 oz / bottle": "5 oz / 8 oz / bouteille",
  "Everything but the spirit.": "Tout, sauf l'alcool.",
  "Ask about this week’s featured cocktail.": "Demandez le cocktail de la semaine.",
  "Prices in CAD. Wine shown as 5 oz / 8 oz / bottle. Ask your server about tonight’s features.": "Prix en dollars canadiens. Vins indiqués en 5 oz / 8 oz / bouteille. Demandez à votre serveur les suggestions du soir.",
  "Long, crisp and green over ice. The boss in a lighter suit.": "Long, vif et végétal sur glace. Le patron en complet léger.",
  "A northern take on the classic. Spirit-forward and warming.": "Une version nordique du classique. Franc en alcool et réconfortant.",
  "Tropical, tart and sunny. A little holiday in a glass.": "Tropical, acidulé et ensoleillé. De petites vacances dans un verre.",
  "Blackcurrant and ginger with a devilish kick of agave.": "Cassis et gingembre, avec un coup d'agave diabolique.",
  "Bright, floral and dangerously easy. The original hair-of-the-dog.": "Vif, floral et dangereusement facile. Le remède du lendemain original.",
  "Golden-hour aperitivo with a silky strawberry finish.": "Apéritif d'heure dorée, finale soyeuse à la fraise.",
  "Blush-pink and layered, with an almond-and-cherry heart.": "Rose pâle et tout en couches, sur un cœur d'amande et de cerise.",
  "Canadian comfort gone tall. Sweet, spiced and a little wild.": "Le réconfort canadien en version longue. Sucré, épicé et un brin sauvage.",
  "Elderflower and cucumber under a cloud of foam. Worth the wait.": "Sureau et concombre sous un nuage de mousse. Ça vaut l'attente.",
  "Our showpiece pour. Velvet-smooth, with bubbles on the side.": "Notre pièce maîtresse. Velouté, avec des bulles à côté.",
  "Tart, berry-dark and softly foamed.": "Acidulé, sombre comme les petits fruits, doucement mousseux.",
  "Foamed and tropical. The star turn, spirit-free.": "Mousseux et tropical. La vedette, sans alcool.",
  "Long, cold and unmistakably Canadian.": "Long, froid et résolument canadien.",
  "Rye · simple syrup · lime · cucumber-basil · ginger beer": "Rye · sirop simple · lime · concombre-basilic · bière de gingembre",
  "Rye · Grand Marnier · maple syrup · orange bitters": "Rye · Grand Marnier · sirop d'érable · amers à l'orange",
  "Passion fruit nectar · tequila · triple sec · lime": "Nectar de fruit de la passion · tequila · triple sec · lime",
  "Gin · Aperol · lime · strawberry syrup · egg white": "Gin · Aperol · lime · sirop de fraise · blanc d’œuf",
  "Tequila · cassis · simple syrup · lime · ginger beer": "Tequila · cassis · sirop simple · lime · bière de gingembre",
  "St. Germain · gin · triple sec · simple syrup · lemon": "St. Germain · gin · triple sec · sirop simple · citron",
  "White rum · apple · maple syrup · lemon · ginger beer": "Rhum blanc · pomme · sirop d'érable · citron · bière de gingembre",
  "Apple · maple syrup · lemon · ginger beer": "Pomme · sirop d'érable · citron · bière de gingembre",
  "Apple · passion fruit purée · lime · egg white": "Pomme · purée de fruit de la passion · lime · blanc d’œuf",
  "Cranberry · blackcurrant · lime · apple · lemon · egg white": "Canneberge · cassis · lime · pomme · citron · blanc d’œuf",
  "Orange · apple · passion fruit purée · vanilla · lime · soda water": "Orange · pomme · purée de fruit de la passion · vanille · lime · soda",
  "Vodka · amaretto · Luxardo · lime · cranberry · guava nectar · bitters": "Vodka · amaretto · Luxardo · lime · canneberge · nectar de goyave · amers",
  "St. Germain · gin · triple sec · simple syrup · egg white · lime · cucumber-basil": "St. Germain · gin · triple sec · sirop simple · blanc d’œuf · lime · concombre-basilic",
  "Vanilla vodka · passion fruit purée & juice · lime · egg white · side of prosecco": "Vodka vanille · purée et jus de fruit de la passion · lime · blanc d’œuf · prosecco à côté",
  "· bright & zingy": "· vif et pétillant",
  "· Champagne, France": "· Champagne, France",
  "· medium body, citrus, berry": "· corps moyen, agrumes, petits fruits",
  "· dry, red fruit, earthy oak": "· sec, fruits rouges, chêne terreux",
  "· mature, apple, citrus, vibrant": "· mûr, pomme, agrumes, vibrant",
  "· classic, crisp, fresh yellow fruit": "· classique, vif, fruits jaunes frais",
  "· NV · slightly sparkling, dark fruit": "· sans millésime · légèrement pétillant, fruits noirs",
  "· vanilla oak, red fruit, blackcurrant": "· chêne vanillé, fruits rouges, cassis",
  "· Italy · medium bodied, fresh cherries": "· Italie · corps moyen, cerises fraîches",
  "· Spain · delicate red fruits, refreshing": "· Espagne · fruits rouges délicats, rafraîchissant",
  "· Portugal · medium bodied, easy drinking": "· Portugal · corps moyen, facile à boire",
  "· Montefalco · pear, apple, citrus, mineral": "· Montefalco · poire, pomme, agrumes, minéral",
  "· Châteauneuf-du-Pape · full-bodied, elegant": "· Châteauneuf-du-Pape · corsé, élégant",
  "· Lombardy, Italy · NV · smooth foam, brioche": "· Lombardie, Italie · sans millésime · mousse soyeuse, brioche",
  "· Abruzzo, Italy · tobacco, cacao, dark fruit": "· Abruzzes, Italie · tabac, cacao, fruits noirs",
  "· Sonoma Coast · black cherries, subtle spice": "· Sonoma Coast · cerises noires, épices subtiles",
  "· Bouzy, France · NV · fine bubbles, structured": "· Bouzy, France · sans millésime · bulles fines, structuré",
  "· 100 Hill · organic, apple, grapefruit, mandarin": "· 100 Hill · biologique, pomme, pamplemousse, mandarine",
  "· Puligny-Montrachet Chardonnay · rich minerality": "· Puligny-Montrachet Chardonnay · belle minéralité",
  "· Treviso, Italy · strawberry, red berries · 6 oz pour": "· Trévise, Italie · fraise, petits fruits rouges · service 6 oz",
  "· Piedmont, Italy · elegant, fine tannins, red berries": "· Piémont, Italie · élégant, tanins fins, fruits rouges",
  "· Treviso, Italy · NV · elegant bubbles, crisp · 6 oz pour": "· Trévise, Italie · sans millésime · bulles élégantes, vif · service 6 oz",
  "Kitchen": "Cuisine",
  "The Menu": "Le Menu",
  "Small plates made for sharing, entrées worth the trip, and a sweet secret to finish. Toggle between the three.": "Des petites assiettes à partager, des plats qui valent le déplacement et un secret sucré pour finir. Passez de l’une à l’autre.",
  "To Begin": "Pour Commencer",
  "Soup & Salad": "Soupe et Salade",
  "For the Table": "Pour la Table",
  "Chef Plates": "Plats du Chef",
  "Sweets": "Douceurs",
  "Sweet Endings": "Fins Sucrées",
  "A Taste of the Evening": "Un Avant-goût de la Soirée",
  "House favourite": "Favori de la maison",
  "Guest favourite": "Coup de cœur des clients",
  "Vegetarian.": "Végétarien.",
  "Live music. Tapas. Atmosphere.": "Musique live. Tapas. Ambiance.",
  "The last secret of the night.": "Le dernier secret de la soirée.",
  "Dinner served": "Service du souper",
  "Tue to Thu, 4:00 to 10:30 PM": "Mar au jeu, 16 h à 22 h 30",
  "Fri and Sat, 4:00 PM to Midnight": "Ven et sam, 16 h à minuit",
  "Tuna Tartare": "Tartare de thon",
  "Atlantic Salmon": "Saumon de l’Atlantique",
  "Beef Tataki": "Tataki de bœuf",
  "Speakeasy Sliders": "Mini-burgers Speakeasy",
  "Duck Confit": "Confit de canard",
  "Duck Confit Spring Rolls": "Rouleaux impériaux au confit de canard",
  "Rigatoni Bolognese": "Rigatonis à la bolognaise",
  "Eggplant Cannelloni": "Cannellonis à l’aubergine",
  "Pear & Brie Crostini": "Crostinis poire et brie",
  "Burrata Tomato Bruschetta": "Bruschetta burrata et tomate",
  "Earl Grey Crème Brûlée": "Crème brûlée Earl Grey",
  "Pecan Cheesecake": "Gâteau au fromage et pacanes",
  "Affogato": "Affogato",
  "House sauces, lemon, horseradish.": "Sauces maison, citron, raifort.",
  "Ahi tuna, avocado, sesame, citrus soy, wonton chips.": "Thon ahi, avocat, sésame, soya aux agrumes, croustilles de wonton.",
  "6 oz sushi grade salmon, lemon risotto, grilled vegetables, citrus glaze, mango salsa.": "Saumon qualité sushi 6 oz, risotto au citron, légumes grillés, glaçage aux agrumes, salsa à la mangue.",
  "Two brioche sliders, aged cheddar, house sauce, fries.": "Deux mini-burgers sur brioche, cheddar vieilli, sauce maison, frites.",
  "8 oz breast, roasted vegetables, herbed mash.": "Poitrine de 8 oz, légumes rôtis, purée aux herbes.",
  "Asian slaw, sesame, basil, Thai chili.": "Salade de chou asiatique, sésame, basilic, piment thaï.",
  "Braised AAA beef, burrata, basil, chili.": "Bœuf AAA braisé, burrata, basilic, piment.",
  "Butter poached fingerling potatoes, kale pesto, gooseberry gastrique.": "Pommes de terre grelots pochées au beurre, pesto de chou frisé, gastrique aux groseilles.",
  "Vegetable purée, roasted sweet potato, arrabbiata sauce, basil oil.": "Purée de légumes, patate douce rôtie, sauce arrabbiata, huile de basilic.",
  "Bartlett pear, brie, honey mustard glaze, cinnamon walnut.": "Poire Bartlett, brie, glaçage miel et moutarde, noix à la cannelle.",
  "Tajine spice, lemon garlic aioli.": "Épices à tajine, aïoli citron et ail.",
  "Butter toasted sourdough, basil, aged balsamic.": "Pain au levain grillé au beurre, basilic, balsamique vieilli.",
  "Salted caramel, toasted pecan, berry gastrique.": "Caramel salé, pacanes grillées, gastrique aux petits fruits.",
  "Vanilla ice cream, espresso, cookie.": "Crème glacée à la vanille, espresso, biscuit.",

  /* ---- interior pages: on stage, private events, reservations ---- */
  "Events": "Événements",
  "Here's what's on.": "Voici la programmation.",
  "Live music every night we're open, and it is free. A few special concerts are ticketed, and those are marked.":
    "De la musique live tous les soirs d'ouverture, et c'est gratuit. Quelques concerts spéciaux sont à billets : ils sont indiqués.",
  "Worth making plans for": "À mettre à votre agenda",
  "The Main": "L'Événement",
  "Event.": "Principal.",
  "Comedy and the nights people book ahead for. Every ticketed event is sold through Eventbrite, so your seat is confirmed before you arrive.": "Humour et les soirées que l'on réserve d'avance. Chaque événement à billets est vendu sur Eventbrite : votre place est confirmée avant même d'arriver.",
  "Free with dinner": "Gratuit avec le souper",
  "Live": "Musique",
  "Music.": "Live.",
  "No ticket needed for live music. Just book a table.": "Aucun billet requis pour la musique live. Réservez simplement une table.",
  "On the stage": "Sur scène",
  "A taste of the room when the set starts.": "Un aperçu de la salle quand le spectacle commence.",
  "Tickets": "Billets",
  "Get tickets on Eventbrite": "Billets sur Eventbrite",
  "Add to calendar": "Ajouter au calendrier",
  "Free": "Gratuit",
  "Tonight": "Ce soir",
  "Coming soon": "Bientôt",
  "The line-up for this month is still being booked.": "La programmation de ce mois est encore en préparation.",
  "The line-up for this month is still being booked. Call and we will tell you what is taking shape.": "La programmation de ce mois est encore en préparation. Appelez-nous et nous vous dirons ce qui se dessine.",
  "Nothing on tonight": "Rien à l'affiche ce soir",
  "On now": "En cours",
  "Tomorrow": "Demain",
  "Nothing on the stage tonight. Live music Thursday to Saturday, always free.": "Rien sur scène ce soir. De la musique live du jeudi au samedi, toujours gratuite.",
  "Vocals": "Chant",
  "Piano": "Piano",
  "Saxophone": "Saxophone",
  "Saxophonist": "Saxophoniste",
  "Piano + vocals": "Piano et chant",
  "Guitar and vocals": "Guitare et chant",
  "Open Mic": "Micro ouvert",
  "Open stage": "Scène ouverte",
  "Private event": "Événement privé",
  "Full buyout": "Privatisation complète",
  "Not open to the public": "Fermé au public",
  "Saxophone; patio": "Saxophone; terrasse",

  /* Page titles and descriptions, used by tools/build-fr.mjs for the /fr/
     copies. Keyed on the decoded text, so "&" not "&amp;". */
  "Speakeasy Ottawa · ByWard Market": "Speakeasy Ottawa · Marché By",
  "The Bar · Speakeasy Ottawa": "Le Bar · Speakeasy Ottawa",
  "Menu · Speakeasy Ottawa": "Menu · Speakeasy Ottawa",
  "On Stage · Live Music & Events · Speakeasy Ottawa": "Sur Scène · Musique live et événements · Speakeasy Ottawa",
  "Host Your Event · Speakeasy Ottawa": "Organisez votre événement · Speakeasy Ottawa",
  "Reservations · Hours & Location · Speakeasy Ottawa": "Réservations · Heures et adresse · Speakeasy Ottawa",
  "A hidden destination for food, music & celebrations in Ottawa's ByWard Market. Craft cocktails, tapas & live music Thursday to Saturday. 55 York Street.":
    "Une adresse cachée pour manger, écouter de la musique et célébrer dans le Marché By, à Ottawa. Cocktails maison, tapas et musique live du jeudi au samedi.",
  "10 signature cocktails, a curated wine list, and bottled beer and cider at Speakeasy Ottawa.":
    "10 cocktails signature, une carte des vins choisie, bières et cidres en bouteille au Speakeasy Ottawa.",
  "First plates, chef plates and sweets at Speakeasy Ottawa: beef tataki, tuna tartare, burrata bruschetta, NY striploin, duck confit and more.":
    "Premières assiettes, plats du chef et douceurs au Speakeasy Ottawa : tataki de bœuf, tartare de thon, bruschetta à la burrata, contre-filet New York, confit de canard et plus.",
  "Free live music Thursday to Saturday, plus comedy and more at Speakeasy Ottawa. See what's on and book your table.":
    "Musique live gratuite du jeudi au samedi, plus humour et autres soirées au Speakeasy Ottawa. Voyez la programmation et réservez votre table.",
  "Private events at Speakeasy Ottawa, 55 York Street in the ByWard Market. Full buyouts for up to 100 guests. We handle everything; call 613-241-6221.":
    "Événements privés au Speakeasy Ottawa, 55, rue York dans le Marché By. Location complète jusqu'à 100 invités. Nous nous occupons de tout : 613-241-6221.",
  "Visit Speakeasy Ottawa at 55 York Street, Ottawa. Reservations by phone 613-241-6221. Live hours, map and contact.":
    "Visitez le Speakeasy Ottawa au 55, rue York, à Ottawa. Réservations par téléphone au 613-241-6221. Heures en direct, carte et coordonnées.",
  "Speakeasy Ottawa home": "Accueil Speakeasy Ottawa",

  /* The Speakeasy Society sign-up (js/society.js) */
  "The Speakeasy Society": "La Société Speakeasy",
  "The Society": "La Société",
  "Free tickets to shows": "Billets de spectacle gratuits",
  "For the ticketed nights on the stage.": "Pour les soirées à billets sur la scène.",
  "Invitations to invite-only events": "Invitations aux soirées sur invitation seulement",
  "The nights that are never announced. Members hear about them; nobody else does.": "Les soirées jamais annoncées. Les membres en entendent parler; personne d'autre.",
  "First name": "Prénom",
  "Optional": "Facultatif",

  /* host-your-event.html enquiry form */
  "Enquire about hosting your event": "Demander à organiser votre événement",

  /* Menu 2026 — new dishes, new prices, dietary markers */
  "Begin with a first plate, followed by a chef plate.": "Commencez par une première assiette, puis un plat du chef.",
  "vegetarian": "végétarien",
  "gluten free": "sans gluten",
  "vegan": "végétalien",
  "Items containing raw or undercooked seafood, meat or egg are prepared to order. Consuming raw or undercooked foods may increase your risk of foodborne illness. Please tell your server about any allergy or dietary restriction before ordering.":
    "Les plats contenant des fruits de mer, des viandes ou des œufs crus ou insuffisamment cuits sont préparés à la commande. La consommation d'aliments crus ou insuffisamment cuits peut augmenter le risque de maladie d'origine alimentaire. Signalez toute allergie ou restriction alimentaire à votre serveur avant de commander.",
  "Seared beef striploin, chili ponzu, scallions.": "Contre-filet de bœuf saisi, ponzu au piment, oignons verts.",
  "Market Oysters": "Huîtres du marché",
  "House sauces, lemon, horseradish. Half dozen.": "Sauces maison, citron, raifort. Demi-douzaine.",
  "Caesar Salad": "Salade César",
  "Shrimp Tempura": "Tempura de crevettes",
  "Tiger shrimp, spicy lemon aioli.": "Crevettes tigrées, aïoli au citron épicé.",
  "Cream of Mushroom": "Crème de champignons",
  "House made, herb croutons.": "Maison, croûtons aux herbes.",
  "Red Wine Poached Pear": "Poire pochée au vin rouge",
  "Whipped cream, mixed berry coulis, walnut.": "Crème fouettée, coulis de petits fruits, noix.",
  "Romaine, house anchovy dressing, parmigiano, sourdough croutons. Add grilled chicken $10 · tiger shrimp $14.":
    "Romaine, vinaigrette maison aux anchois, parmigiano, croûtons au levain. Ajoutez poulet grillé 10 $ · crevettes tigrées 14 $.",
  "Tajine Fries": "Frites tajine",
  "New York Striploin": "Contre-filet New York",
  "10 oz striploin, herb butter, Yukon mash, market vegetables, red wine jus.":
    "Contre-filet de 10 oz, beurre aux herbes, purée Yukon, légumes du marché, jus au vin rouge.",
  "Peri Peri Chicken": "Poulet peri peri",
  "Spaghetti dello Chef": "Spaghetti dello Chef",
  "Grilled chicken, cremini mushroom, house pesto, garlic confit, parmigiano.":
    "Poulet grillé, champignons cremini, pesto maison, ail confit, parmigiano.",
  "Vegetable purée, roasted sweet potato, arrabbiata, basil oil.":
    "Purée de légumes, patate douce rôtie, arrabbiata, huile de basilic.",
  "Spanish Shrimp Risotto": "Risotto aux crevettes espagnoles",
  "Spanish red shrimp, parmigiano, micro greens.": "Crevettes rouges d'Espagne, parmigiano, micropousses.",
  "Earl grey custard, torched demerara.": "Crème earl grey, sucre demerara caramélisé.",

  /* society-welcome.html — where Stripe sends a new member after paying */
  "Welcome to the Society · Speakeasy Ottawa": "Bienvenue à la Société · Speakeasy Ottawa",
  "Your Speakeasy Society membership is active. What happens next, and how to use your card from tonight.":
    "Votre adhésion à la Société Speakeasy est active. Ce qui suit, et comment utiliser votre carte dès ce soir.",
  "You're in.": "Vous êtes des nôtres.",
  "Your membership is active and your card is being made.": "Votre adhésion est active et votre carte est en préparation.",
  "Welcome to the Society.": "Bienvenue à la Société.",
  "What happens now": "Ce qui suit",
  "in order.": "dans l'ordre.",
  "A receipt, in your inbox": "Un reçu, dans votre boîte de réception",
  "From Speakeasy Ottawa, with your membership and the date it renews. Keep it; it is also how you manage your card.":
    "Du Speakeasy Ottawa, avec votre adhésion et sa date de renouvellement. Gardez-le : c'est aussi par là que vous gérez votre carte.",
  "Your card, with your name on it": "Votre carte, à votre nom",
  "We make it by hand and tell you when it is ready. Until it arrives, your name at the door is enough — you are already on the list.":
    "Nous la faisons à la main et vous prévenons quand elle est prête. D'ici là, votre nom à la porte suffit : vous êtes déjà sur la liste.",
  "The next invitation": "La prochaine invitation",
  "Members hear about the invite-only nights first, and about every ticketed show before it goes on sale.":
    "Les membres sont informés des soirées sur invitation en premier, et de chaque spectacle à billets avant sa mise en vente.",
  "See what's on": "Voir la programmation",
  "What the card does →": "Ce que fait la carte →",
  "Good to know": "Bon à savoir",
  "Using it": "L'utiliser",
  "from tonight.": "dès ce soir.",
  "Booking a show": "Réserver un spectacle",
  "Call 613-241-6221 or reply to any of our emails, by the day before. Your seats are held under your name — yours and a guest's.":
    "Appelez le 613-241-6221 ou répondez à l'un de nos courriels, la veille au plus tard. Vos places sont gardées à votre nom : la vôtre et celle d'un invité.",
  "Dining with us": "Souper chez nous",
  "Tell your server you are a member when you sit down. 10% comes off the table for you and up to three guests.":
    "Dites à votre serveur que vous êtes membre en vous installant. 10 % sont retirés de la table pour vous et jusqu'à trois invités.",
  "Your billing": "Votre facturation",
  "$50 a month plus HST, on the same day each month. Update your card or cancel any time from the link in your receipt — no need to ask us.":
    "50 $ par mois plus TVH, le même jour chaque mois. Changez de carte ou annulez en tout temps depuis le lien de votre reçu : sans avoir à nous le demander.",
  "Anything else": "Autre chose",
  "Write to": "Écrivez à",
  "or call": "ou appelez le",
  ". We know your name now.": ". Nous connaissons votre nom maintenant.",

  /* society.html and the Society block */
  "The Speakeasy Society · Membership · Speakeasy Ottawa": "La Société Speakeasy · Adhésion · Speakeasy Ottawa",
  "The Speakeasy Society: a membership card with your name on it. Free shows for you and a guest, priority seating, invite-only nights, 10% off your table.":
    "La Société Speakeasy : une carte de membre à votre nom. Spectacles gratuits pour vous et un invité, places prioritaires, soirées sur invitation, 10 % sur votre table.",
  "Your name on the card.": "Votre nom sur la carte.",
  "Your name": "Votre nom",
  "on the card.": "sur la carte.",
  "For the people who are already here. A card that gets you and a guest into the shows, a better table, and the nights we never announce.":
    "Pour ceux qui sont déjà ici. Une carte qui vous ouvre les spectacles, à vous et à un invité, une meilleure table, et les soirées que nous n'annonçons jamais.",
  "$50 a month. Founding members keep that for life.": "50 $ par mois. Les membres fondateurs gardent ce tarif à vie.",
  "The Speakeasy Society membership card": "La carte de membre de la Société Speakeasy",
  "Founding Member": "Membre fondateur",
  "Black, gold, your name and your number. In your wallet and on your phone.": "Noire, dorée, votre nom et votre numéro. Dans votre portefeuille et sur votre téléphone.",
  "What the card does": "Ce que fait la carte",
  "Five things,": "Cinq choses,",
  "every time.": "chaque fois.",
  "Free admission to ticketed shows, you and a guest": "Entrée gratuite aux spectacles à billets, vous et un invité",
  "General admission to every concert and comedy night on our stage, for you and one guest. Reserve by the day before; subject to availability.":
    "Admission générale à chaque concert et soirée d'humour sur notre scène, pour vous et un invité. Réservez la veille au plus tard; selon les disponibilités.",
  "Priority seating": "Places prioritaires",
  "Your reservation carries your name. We hold the better table.": "Votre réservation porte votre nom. Nous gardons la meilleure table.",
  "Invite-only nights": "Soirées sur invitation seulement",
  "Members' tastings, secret shows, the night before New Year's. Never announced. Members hear first, and only members come.":
    "Dégustations entre membres, spectacles secrets, la veille du Nouvel An. Jamais annoncées. Les membres l'apprennent d'abord, et seuls les membres viennent.",
  "First look at the big nights": "Premier accès aux grandes soirées",
  "New Year's Eve and Valentine's tickets before anyone else, at a member price.": "Les billets du Nouvel An et de la Saint-Valentin avant tout le monde, au tarif membre.",
  "10% off your table": "10 % sur votre table",
  "For you and up to three guests, every time you dine with us.": "Pour vous et jusqu'à trois invités, chaque fois que vous soupez chez nous.",
  "The membership": "L'adhésion",
  "Fifty": "Cinquante",
  "a month.": "par mois.",
  "per month": "par mois",
  "Cancel any time. Plus HST.": "Annulable en tout temps. Plus TVH.",
  "Founding Members: the first 100 cards keep $50 for as long as they hold them. After that, the price goes up.": "Membres fondateurs : les 100 premières cartes gardent le tarif de 50 $ tant qu'elles sont détenues. Ensuite, le prix augmente.",
  "Request your card": "Demandez votre carte",
  "Tell us": "Dites-nous",
  "who you are.": "qui vous êtes.",
  "Join the Society": "Rejoindre la Société",
  "Request a card instead": "Plutôt demander une carte",
  "Rather ask before you join? Tell us who you are and we will reply within a few days with your link and the answer to anything you want to ask.":
    "Vous préférez poser vos questions avant d'adhérer ? Dites-nous qui vous êtes et nous répondrons en quelques jours, avec votre lien et la réponse à tout ce que vous voulez savoir.",
  "for the card": "pour la carte",
  "How often are you in?": "Vous venez à quelle fréquence?",
  "Choose one": "Choisissez",
  "Most weeks": "Presque chaque semaine",
  "A few times a month": "Quelques fois par mois",
  "About once a month": "Environ une fois par mois",
  "Not yet, and I have been meaning to": "Pas encore, mais j'y pense",
  "By requesting a card you agree to hear from us about your membership. Nothing is charged until you say yes to the link we send.":
    "En demandant une carte, vous acceptez que nous vous écrivions au sujet de votre adhésion. Rien n'est facturé tant que vous n'avez pas dit oui au lien que nous envoyons.",
  "The terms, in plain words": "Les conditions, en mots simples",
  "How it": "Comment ça",
  "works.": "fonctionne.",
  "Who it is for": "Pour qui",
  "Anyone 19 or older. Membership is personal and carries your name; it cannot be lent or transferred.": "Toute personne de 19 ans ou plus. L'adhésion est personnelle et porte votre nom; elle ne peut être prêtée ni transférée.",
  "Shows": "Les spectacles",
  "General admission to ticketed shows on our stage for you and one guest, reserved by the day before, subject to availability. Two no-shows in a season and the seats go back to the list for that season.":
    "Admission générale aux spectacles à billets sur notre scène pour vous et un invité, réservée la veille au plus tard, selon les disponibilités. Deux absences sans avis dans une saison et les places retournent à la liste pour cette saison.",
  "The big nights": "Les grandes soirées",
  "New Year's Eve, Valentine's Day and other special events are not included. Members get first access to those tickets, at a member price.":
    "Le Nouvel An, la Saint-Valentin et les autres événements spéciaux ne sont pas inclus. Les membres ont un premier accès à ces billets, au tarif membre.",
  "Your table": "Votre table",
  "10% off food and drink for you and up to three guests when you dine with us, on your bill, before tax and gratuity. Not combined with other offers.":
    "10 % sur la nourriture et les boissons pour vous et jusqu'à trois invités lorsque vous soupez chez nous, sur votre facture, avant taxes et pourboire. Non cumulable avec d'autres offres.",
  "Paying": "Le paiement",
  "$50 a month, plus HST, charged automatically to the card you set up. You can cancel any time; your membership runs to the end of the period you have paid for.":
    "50 $ par mois, plus TVH, facturés automatiquement à la carte que vous enregistrez. Vous pouvez annuler en tout temps; votre adhésion court jusqu'à la fin de la période payée.",
  "Founding Members": "Membres fondateurs",
  "The first 100 members keep the $50 monthly rate for as long as they hold their membership without a break.": "Les 100 premiers membres gardent le tarif mensuel de 50 $ tant qu'ils conservent leur adhésion sans interruption.",
  "Your card": "Votre carte",
  "Lost or stolen cards are replaced once free of charge. Your card is ours to withdraw if the membership is misused.": "Une carte perdue ou volée est remplacée une fois sans frais. Nous pouvons retirer la carte en cas d'usage abusif de l'adhésion.",
  "Changes": "Modifications",
  "We may change these terms or the benefits with thirty days' notice by email. If you do not like a change, you can cancel before it takes effect, whatever your start date.":
    "Nous pouvons modifier ces conditions ou les avantages avec un préavis de trente jours par courriel. Si un changement ne vous convient pas, vous pouvez annuler avant son entrée en vigueur, quelle que soit votre date de début.",
  "Terms as of September 2026.": "Conditions en vigueur en septembre 2026.",
  "A membership for the people who are already here. $50 a month.": "Une adhésion pour ceux qui sont déjà ici. 50 $ par mois.",
  "Free admission to shows, you and a guest": "Entrée gratuite aux spectacles, vous et un invité",
  "Every concert and comedy night on our stage.": "Chaque concert et soirée d'humour sur notre scène.",
  "Priority seating and 10% off your table": "Places prioritaires et 10 % sur votre table",
  "Your name on the reservation, the better table held.": "Votre nom sur la réservation, la meilleure table gardée.",
  "The nights that are never announced. Members hear first; only members come.": "Les soirées jamais annoncées. Les membres l'apprennent d'abord; seuls les membres viennent.",
  "Not ready for the card?": "Pas encore prêt pour la carte?",
  "The Guest List": "La liste d'invités",
  "Hear what is on before anyone else. Free.": "Sachez ce qui s'en vient avant tout le monde. Gratuit.",
  "Join the Guest List": "Joindre la liste d'invités",
  "In good company": "En bonne compagnie",
  "Rooms we have hosted": "Des soirées que nous avons accueillies",
  "for.": "pour eux.",
  "Teams from these companies have held their evenings at 55 York Street: launches, client dinners, holiday parties and the nights that needed a stage.":
    "Des équipes de ces entreprises ont tenu leurs soirées au 55, rue York : lancements, soupers clients, partys des fêtes et les soirées qui avaient besoin d'une scène.",
  "Tell us about your event": "Parlez-nous de votre événement",
  "Four things and we can hold a date. Everything else we work out together.": "Quatre détails et nous pouvons réserver une date. Le reste, nous le réglons ensemble.",
  "Date, or roughly when": "Date, ou à peu près quand",
  "Sat 14 Nov, or a Friday in December": "Sam 14 nov, ou un vendredi de décembre",
  "How many people": "Combien de personnes",
  "Roughly": "Environ",
  "optional": "facultatif",
  "The occasion": "L'occasion",
  "Birthday, launch, the office…": "Anniversaire, lancement, le bureau…",
  "Send the details": "Envoyer les détails",

  "You will get email from Speakeasy Ottawa: what is on, the invitations, the occasional password. Unsubscribe any time.":
    "Vous recevrez des courriels du Speakeasy Ottawa : la programmation, les invitations, le mot de passe à l'occasion. Désabonnement en tout temps.",
  "Company": "Entreprise",

  /* happy-hour.html and prix-fixe.html */
  "Happy Hour · Speakeasy Ottawa": "Happy Hour · Speakeasy Ottawa",
  "Happy hour at Speakeasy Ottawa, ByWard Market: from doors until 6 PM, and 10 PM to close. $1 oysters, half price cocktail of the week, $5 rail drinks.":
    "Happy hour au Speakeasy Ottawa, Marché By : de l'ouverture à 18 h et 22 h à la fermeture. Huîtres à 1 $, cocktail de la semaine à moitié prix, alcools à 5 $.",
  "The Speakeasy Table · Three Courses · Speakeasy Ottawa": "La Table Speakeasy · Trois services · Speakeasy Ottawa",
  "The Speakeasy Table, Speakeasy Ottawa: a curated three course evening for $49 per guest. Thursday, all evening. Book on OpenTable.":
    "La Table Speakeasy, Speakeasy Ottawa : une soirée trois services, 49 $ par personne. Les jeudis, toute la soirée. Réservez sur OpenTable.",
  "Happy Hour": "Happy Hour",
  "Three Courses": "Trois services",
  "Two windows a night, early and late. Dollar oysters, the cocktail of the week at half price, and $5 house spirits.":
    "Deux moments par soir, tôt et tard. Huîtres à un dollar, cocktail de la semaine à moitié prix et alcools de la maison à 5 $.",
  "Walk in and take a seat.": "Entrez et prenez place.",
  "The hours": "Les heures",
  "Early,": "Tôt,",
  "and late.": "et tard.",
  "Thursday from 5 PM, Friday and Saturday from 4 PM.": "Jeudi dès 17 h, vendredi et samedi dès 16 h.",
  "Tonight's hours →": "Les heures de ce soir →",
  "What's on offer": "Au programme",
  "Three things,": "Trois choses,",
  "every night.": "chaque soir.",
  "House sauces, lemon, horseradish. A dollar each during happy hour.": "Sauces maison, citron, raifort. Un dollar chacune pendant le happy hour.",
  "Cocktail of the Week": "Cocktail de la semaine",
  "One of our signatures at half price. Ask your server which one.": "Un de nos cocktails signature à moitié prix. Demandez lequel à votre serveur.",
  "Bar Rail Drinks": "Alcools de base",
  "Rail spirits, five dollars, both windows.": "Spiritueux de base, cinq dollars, aux deux moments.",
  "Staying for dinner?": "Vous restez souper?",
  "Arrive at five,": "Arrivez à 17 h,",
  "stay for three courses.": "restez pour trois services.",
  "The Speakeasy Table is $49 for three courses on Thursday, all evening. Happy hour runs until six, so the first drink is on the house's terms.":
    "La Table Speakeasy, c'est trois services pour 49 $, le jeudi, toute la soirée. Le happy hour dure jusqu'à 18 h : le premier verre se prend aux conditions de la maison.",
  "The Speakeasy Table": "La Table Speakeasy",
  "Three courses · now on OpenTable": "Trois services · maintenant sur OpenTable",
  "A curated three course evening. Starter, main and dessert for one price, with live music on the nights the stage is lit.":
    "Une soirée trois services soigneusement composée. Entrée, plat et dessert pour un seul prix, avec musique live les soirs où la scène s'allume.",
  "$49 per guest.": "49 $ par personne.",
  "See the full menu →": "Voir le menu complet →",
  "How it works": "Comment ça marche",
  "Three courses,": "Trois services,",
  "one price.": "un seul prix.",
  "Book the Speakeasy Table on OpenTable, or tell your server when you sit down. Your server has the day's selection for each course. Prices in Canadian dollars, before tax and gratuity.":
    "Réservez la Table Speakeasy sur OpenTable, ou dites-le à votre serveur en vous installant. Votre serveur a la sélection du jour pour chaque service. Prix en dollars canadiens, avant taxes et pourboire.",
  "Starter": "Entrée",
  "Main": "Plat",
  "Dessert": "Dessert",
  "To begin. Your server has the day's selection.": "Pour commencer. Votre serveur a la sélection du jour.",
  "From the kitchen. Your server has the day's selection.": "De la cuisine. Votre serveur a la sélection du jour.",
  "Come early": "Venez tôt",
  "Happy hour": "Happy hour",
  "first.": "d'abord.",
  "The Table runs all evening on Thursday, and happy hour opens with it: dollar oysters, the cocktail of the week at half price and $5 house spirits until six. Live music with dinner every night we're open.":
    "La Table est servie toute la soirée le jeudi, et le happy hour commence avec elle : huîtres à un dollar, cocktail de la semaine à moitié prix et alcools de la maison à 5 $ jusqu'à 18 h. Musique live avec le souper tous les soirs d'ouverture.",
  "What's on stage →": "Sur scène →",
  "Closed to walk-ins Sunday to Wednesday. Sundays we open for ticketed concerts, and any day of the week for a private event.":
    "Fermé aux visiteurs sans réservation du dimanche au mercredi. Le dimanche, nous ouvrons pour les concerts à billets, et n'importe quel jour de la semaine pour un événement privé.",
  "book the room": "réserver la salle",
  ", or": ", ou",
  "Full details →": "Tous les détails →",
  "See the full experience →": "Voir l'expérience complète →",
  "Language / Langue": "Langue / Language",
  "Next up": "À venir",
  "Keep it between us.": "Ça reste entre nous.",
  "tap to enter": "touchez pour entrer",
  "Skip →": "Passer →",
  "Checking tonight's line-up…": "Vérification de la programmation de ce soir…",
  "Sections": "Sections",
  "Footer": "Pied de page",
  "Concert & dinner experience": "Concert et souper",
  "Live jazz dinner concert": "Souper-concert jazz",
  "With Woods & Gummeson.": "Avec Woods et Gummeson.",
  "Emil Khachaturian and Alex Zlotnik play Clapton and Di Meola on acoustic guitar and piano. Doors 6 PM, performance 6:30. General admission $35, with a three-course dinner $120; VIP booth $55, with dinner $140.": "Emil Khachaturian et Alex Zlotnik interprètent Clapton et Di Meola à la guitare acoustique et au piano. Portes 18 h, spectacle 18 h 30. Admission générale 35 $, avec souper trois services 120 $; banquette VIP 55 $, avec souper 140 $.",
  "Private events · any day of the week": "Événements privés · tous les jours de la semaine",
  "Live music, curated dining and the whole room to yourselves.": "Musique live, cuisine soignée et toute la salle rien que pour vous.",
  "It Starts With": "Tout Commence Par",
  "a Phone Call.": "un Appel.",
  "A phone call": "Un appel",
  "Fifteen unhurried minutes. Tell us your date and roughly how many people, and we’ll hold it while you think.": "Quinze minutes sans presse. Donnez-nous votre date et le nombre approximatif d'invités, et nous la réservons pendant votre réflexion.",
  "We build it together": "Nous bâtissons ensemble",
  "You arrive as a guest": "Vous arrivez en invité",
  "And we take it from there": "Et nous prenons le relais",
  "Enjoy your own event. We'll take care of everything else.": "Profitez de votre événement. Nous nous occupons du reste.",
  "or email us →": "ou écrivez-nous →",
  "Where your evening happens": "Où se déroule votre soirée",
  "Two Rooms,": "Deux Salles,",
  "Both Yours.": "Toutes à Vous.",
  "Take the lounge downstairs, the room above it, or both floors for a bigger night.": "Prenez le lounge en bas, la salle à l'étage, ou les deux pour une plus grande soirée.",
  "The Lounge": "Le Lounge",
  "Upstairs": "L'Étage",
  "The whole room": "Toute la salle",
  "becomes yours.": "devient la vôtre.",
  "For a private event the entire venue is yours: the stage, the bar, the kitchen and our team, with nobody else in the building.": "Pour un événement privé, tout l'établissement est à vous : la scène, le bar, la cuisine et notre équipe, sans personne d'autre dans l'immeuble.",
  "Planning a night like this shouldn't feel like a second job. We do this every week and we genuinely love it, so we'd rather carry the details than hand you a checklist. Your only job on the night is to be present with your guests.": "Organiser une telle soirée ne devrait pas être un deuxième emploi. Nous le faisons chaque semaine et nous adorons ça : nous préférons porter les détails plutôt que de vous remettre une liste. Votre seule tâche, le soir venu, est d'être présent auprès de vos invités.",
  "Seated, full table service": "Places assises, service à table complet",
  "Cocktail-style": "Format cocktail",
  "Set for dinner": "Dressée pour le souper",
  "Set for a reception": "Dressée pour une réception",
  "Upstairs is": "L'Étage",
  "yours to rent.": "à louer.",
  "Above the lounge there's a brighter room of its own: white brick, a small stage and its own sound. Rent it on its own, or take both floors for a bigger night.": "Au-dessus du lounge se trouve une salle plus lumineuse : brique blanche, petite scène et sonorisation autonome. Louez-la seule, ou prenez les deux étages pour une plus grande soirée.",
  "Private, separate from the main room": "Privée, séparée de la salle principale",
  "Stage and sound for live sets, showcases or talks": "Scène et sonorisation pour spectacles, vitrines ou conférences",
  "Standing receptions, seated dinners or workshops": "Réceptions debout, soupers assis ou ateliers",
  "Available alongside the downstairs lounge": "Disponible en complément du lounge du bas",
  "Ask about upstairs": "Informez-vous sur l'étage",
  "Hours & how to find us →": "Heures et comment nous trouver →",
  "A night we hosted, start to finish. Filmed at 55 York Street.": "Une soirée que nous avons accueillie, du début à la fin. Filmée au 55, rue York.",
  "Included in every buyout, either floor": "Compris dans toute privatisation, sur les deux étages",
  "Exclusive use of the space": "Usage exclusif des lieux",
  "A dedicated event lead": "Un responsable d'événement attitré",
  "Full kitchen, bar and service team": "Cuisine, bar et équipe de service au complet",
  "House sound and stage lighting": "Sonorisation maison et éclairage de scène",
  "Tables, seating, glassware and service ware": "Tables, sièges, verrerie et vaisselle de service",
  "Coat check": "Vestiaire",
  "Audiovisual and presenter requirements are reviewed at your site visit. Client-supplied AV is welcome with advance notice.": "Les besoins audiovisuels et de présentation sont examinés lors de votre visite. L'équipement fourni par le client est bienvenu sur préavis.",
  "Visit & Reserve": "Visite et Réservations",
  "Book on OpenTable": "Réserver sur OpenTable",
  "Or by telephone": "Ou par téléphone",
  "By phone. We hold tables for the evening and can seat walk-ins at the bar most nights.": "Par téléphone. Nous gardons des tables pour la soirée et pouvons accueillir les visiteurs sans réservation au bar presque tous les soirs.",
  "Reservations by telephone. Walk-ins welcome. Look for the red awning on York Street.": "Réservations par téléphone. Sans réservation bienvenus. Cherchez l’auvent rouge rue York.",
  "Good to Know": "Bon à Savoir",
  "Before you come": "Avant de venir",
  "Getting here": "Pour nous trouver",
  "In the heart of the ByWard Market. Street parking on York, and the Market parking garage is a two-minute walk.": "Au cœur du Marché By. Stationnement sur rue York, et le stationnement étagé du Marché est à deux minutes à pied.",
  "Large groups": "Grands groupes",
  "Six or more? Call ahead. For a private night, see": "Six personnes ou plus ? Appelez à l’avance. Pour une soirée privée, voir",
  "private events": "événements privés",
  ", including the upstairs room.": ", y compris la salle à l'étage.",
  "Dietary needs": "Restrictions alimentaires",
  "Vegetarian options on every menu. Tell us about allergies when you book and the kitchen will work around them.": "Des options végétariennes à chaque menu. Signalez-nous vos allergies lors de la réservation et la cuisine s’y adaptera.",
  "Live music": "Musique live",
  "Gift cards": "Cartes-cadeaux",
  "Available in-house, a good answer for the person who has everything.": "Offertes sur place, une bonne réponse pour la personne qui a tout.",
  "Send a note": "Écrivez-nous",
  "Questions, private-event enquiries, or just say hello.": "Questions, demandes pour un événement privé, ou simplement pour dire bonjour.",
  "Join the list": "Joignez la liste",
  "Secret shows, seasonal menus and the occasional password. No spam.": "Spectacles secrets, menus de saison et, à l’occasion, un mot de passe. Aucun pourriel.",
  "Open in Maps": "Ouvrir dans Maps",
  "55 York Street": "55, rue York",
  "55 York Street, Ottawa ·": "55, rue York, Ottawa ·",
  "Ottawa, Ontario · K1N 9B7": "Ottawa (Ontario) · K1N 9B7",
  "No planning experience required. That part is our job, and it's the part we love most.": "Aucune expérience en organisation requise. C'est notre métier, et c'est la partie que nous préférons.",
  "We're a short walk from Rogers Centre Ottawa, the Rideau Centre and the Market's principal hotels, which is why we see so many": "Nous sommes à quelques pas du Centre Rogers Ottawa, du Centre Rideau et des principaux hôtels du Marché, ce qui explique le nombre de",
  "holiday parties, client appreciation evenings, conference receptions, delegation dinners, product launches and milestone birthdays.": "partys des fêtes, soirées de reconnaissance client, réceptions de congrès, soupers de délégation, lancements de produits et anniversaires marquants.",
  "Menu, timing, run of show, music, staffing: your event lead carries all of it. Walk in, greet your people, enjoy the night. That's the whole point.": "Menu, horaire, déroulement, musique, personnel : votre responsable d'événement s'occupe de tout. Entrez, accueillez vos invités, profitez de la soirée. C'est tout l'intérêt.",
  "Any day of the week, including the days we are closed to the public. No forms, nothing to figure out first. One easy conversation gets us aligned on your date, your people and what the night should feel like. Everything after that is ours to carry.":
    "N'importe quel jour de la semaine, y compris les jours où nous sommes fermés au public. Aucun formulaire, rien à démêler d'avance. Une conversation simple suffit à nous entendre sur votre date, vos invités et l'ambiance souhaitée. Tout le reste nous revient.",
  "Walk the room, hear the sound system, shape the evening around what you actually want. One clear estimate follows: packages, bar and any additions in a single total. A signed estimate and a deposit secure the date, and the deposit comes off your final bill.": "Visitez la salle, écoutez la sonorisation, façonnez la soirée selon vos envies. Une estimation claire suit : forfaits, bar et ajouts en un seul total. Une estimation signée et un dépôt confirment la date, et le dépôt est déduit de votre facture finale.",
  "btl 98": "bout. 98",
  "btl 100": "bout. 100",
  "btl 160": "bout. 160",
  "btl 180": "bout. 180",
  "btl 240": "bout. 240",
  "btl 280": "bout. 280",
  "btl 380": "bout. 380",
  "btl 750": "bout. 750",
  "Night by night": "Soir après soir",
  "Dinner & velvet masquerade party": "Souper et bal masqué velours",
  "With Alyssa Hope.": "Avec Alyssa Hope.",
  "The nights marked in red are ticketed, sold on Eventbrite.": "Les soirs en rouge sont à billets, vendus sur Eventbrite.",
  "Ticketed": "À billets",
  "On Stage": "Sur Scène",
  "Reservations": "Réservations",
  "Signature cocktails": "Cocktails signature",
  "Thu to Sat": "Jeu. au sam.",
  "Open three nights a week, Thursday to Saturday. Live music every night, free. Private events any day.":
    "Ouvert trois soirs par semaine, du jeudi au samedi. Musique live tous les soirs, gratuite. Événements privés tous les jours.",
  "Live music, always free": "Musique live, toujours gratuite",
  "Sets from Thursday, new pours and the odd secret. Come find us.": "Des spectacles dès le jeudi, de nouveaux services et quelques secrets. Venez nous trouver.",
  "Thursday to Saturday on the stage": "Du jeudi au samedi sur scène",
  "Live, Thursday to Saturday": "En direct, du jeudi au samedi",
  "Live music Thursday, Friday and Saturday, every night we are open. It is free: book a table and stay for the set. The only nights you need a ticket are the concerts marked in red.":
    "De la musique live les jeudis, vendredis et samedis, tous les soirs où nous sommes ouverts. C'est gratuit : réservez une table et restez pour le spectacle. Les seuls soirs où il faut un billet sont les concerts en rouge.",
  "Thursday to Saturday from 7 PM, and it is free.": "Du jeudi au samedi dès 19 h, et c'est gratuit.",
  "See who is on the stage": "Voyez qui est sur scène",
  "Worth knowing": "Bon à savoir",
  "Two Ways to": "Deux Façons de",
  "Sit Down.": "S'attabler.",
  "Now on OpenTable": "Maintenant sur OpenTable",
  "The Speakeasy": "La Table",
  "Table.": "Speakeasy.",
  "per guest": "par personne",
  "A curated three course evening.": "Une soirée trois services, soigneusement composée.",
  "Starter · Main · Dessert": "Entrée · Plat · Dessert",
  "Thursday · all evening": "Les jeudis · toute la soirée",
  "Book the Table": "Réserver la Table",
  "Thursday to Saturday": "Du jeudi au samedi",
  "Thu from 5 PM · Fri and Sat from 4 PM": "Jeu dès 17 h · ven et sam dès 16 h",
  "Happy": "Happy",
  "Hour.": "Hour.",
  "4 to 6 PM": "16 h à 18 h",
  "Until 6 PM": "Jusqu'à 18 h",
  "and 10 PM to close": "et 22 h jusqu'à la fermeture",
  "oysters": "huîtres",
  "Half price": "Demi-prix",
  "cocktail of the week": "cocktail de la semaine",
  "house spirits": "alcools de la maison",
  "See the bar list": "Voir la carte du bar",
  "$1": "1 $",
  "$5": "5 $",
  "$49": "49 $",
  "$50": "50 $",
  "On offer": "Nos offres",
  "The Table &": "La Table &",
  "Happy Hour.": "Happy Hour.",

  /* ---- tickets ---- */
  "Tickets · Speakeasy Ottawa": "Billets · Speakeasy Ottawa",
  "Tickets for concerts at Speakeasy Ottawa, 55 York Street in the ByWard Market. New Year's Eve, Sinatra, a candlelight tribute to Rihanna, Raphael Weinroth-Browne.":
    "Billets pour les concerts au Speakeasy Ottawa, 55, rue York, Marché By. Nouvel An, Sinatra, un hommage aux chandelles à Rihanna, Raphael Weinroth-Browne.",
  "Tickets": "Billets",
  "On Sale Now": "En vente",
  "The nights worth crossing town for. Every other night on our stage is free with a table — these are the ones you book ahead.":
    "Les soirées qui valent le déplacement. Tous les autres soirs, la scène est gratuite avec une table — voici celles qui se réservent à l'avance.",

  "The big one": "L'événement",
  "Get tickets": "Prendre des billets",
  "Sold on Eventbrite. Your seat is confirmed before you arrive.":
    "Vendus sur Eventbrite. Votre place est confirmée avant même d'arriver.",
  "Also on sale": "Également en vente",
  "The rest of": "Le reste de",
  "the season.": "la saison.",

  "With Alyssa Hope. Doors at 5:45. Dinner from 6, dinner and party at 7:30, VIP booths at 7:45, and party doors at 10:30.":
    "Avec Alyssa Hope. Ouverture des portes à 17 h 45. Souper dès 18 h, souper et fête à 19 h 30, loges VIP à 19 h 45, portes de la fête à 22 h 30.",
  "With Woods & Gummeson. Doors at 5:30, music at 6. Two 45-minute sets with a short break.":
    "Avec Woods & Gummeson. Portes à 17 h 30, musique à 18 h. Deux prestations de 45 minutes avec une courte pause.",
  "Nissita Francis, live": "Nissita Francis, en direct",
  "Nissita Francis, late show": "Nissita Francis, représentation tardive",
  "Empyrean, live": "Empyrean, en direct",
  "Empyrean, late show": "Empyrean, représentation tardive",
  "A Candlelight Tribute to Rihanna": "Un hommage aux chandelles à Rihanna",
  "Doors at 5:30 for the six o’clock show. Dinner and the full bar à la carte all evening.":
    "Portes à 17 h 30 pour la représentation de 18 h. Souper et bar complet à la carte toute la soirée.",
  "Doors at 8:30. Dinner and the full bar à la carte all evening.":
    "Portes à 20 h 30. Souper et bar complet à la carte toute la soirée.",

  "Before you book": "Avant de réserver",
  "What to": "À quoi vous",
  "expect.": "attendre.",
  "Your seat is confirmed": "Votre place est confirmée",
  "Tickets are sold through Eventbrite, so you get a confirmation and a ticket to show at the door. Bring it on your phone.":
    "Les billets sont vendus sur Eventbrite : vous recevez une confirmation et un billet à présenter à la porte. Apportez-le sur votre téléphone.",
  "Dinner is separate": "Le souper est à part",
  "The kitchen and the full bar are open à la carte through the evening. A ticket is for the show; you order as you would any night.":
    "La cuisine et le bar complet sont ouverts à la carte toute la soirée. Le billet donne accès au spectacle; vous commandez comme n'importe quel soir.",
  "Come early": "Arrivez tôt",
  "Doors open half an hour before the music on most nights. The room is small and the good seats go to whoever is in them.":
    "Les portes ouvrent une demi-heure avant la musique la plupart des soirs. La salle est petite et les bonnes places reviennent à qui s'y assoit.",
  "Questions, or a group": "Des questions, ou un groupe",
  ". For a table of eight or more on a ticketed night, call rather than book online.":
    ". Pour une table de huit personnes ou plus lors d'une soirée à billets, appelez plutôt que de réserver en ligne.",

  "Every other night": "Tous les autres soirs",
  "Live music,": "Musique live,",
  "Thursday, Friday and Saturday there is someone on the stage and it costs nothing — book a table and stay for the set.":
    "Les jeudis, vendredis et samedis, quelqu'un est sur scène et cela ne coûte rien — réservez une table et restez pour le spectacle.",
  "Book a table →": "Réserver une table →",

  /* ---- gift certificates ---- */
  "Gift Certificates · Speakeasy Ottawa": "Chèques-cadeaux · Speakeasy Ottawa",
  "Speakeasy Ottawa gift cards and certificates, $50 to $200. Collect it at the restaurant or have it emailed. Never expires, no fees. 55 York Street, ByWard Market.":
    "Chèques-cadeaux du Speakeasy Ottawa, de 50 $ à 200 $. À récupérer au restaurant ou à recevoir par courriel. Sans expiration, sans frais. 55, rue York, Marché By.",
  "Gift certificates": "Chèques-cadeaux",
  "Gifts": "Cadeaux",
  "Give an Evening": "Offrez une soirée",
  "A table, a bottle, and the stage lit. Choose an amount and we will have it waiting at the door or in their inbox.":
    "Une table, une bouteille et la scène allumée. Choisissez un montant et nous l'aurons prêt à la porte ou dans leur boîte de réception.",
  "It never expires.": "Il n'expire jamais.",

  "Choose an amount": "Choisissez un montant",
  "Any of these": "L'un de ces",
  "four.": "quatre.",
  "Paid by card through Stripe. We never see your card number.":
    "Payé par carte via Stripe. Nous ne voyons jamais votre numéro de carte.",
  "$100": "100 $",
  "$150": "150 $",
  "$200": "200 $",
  "Buy $50": "Acheter 50 $",
  "Buy $100": "Acheter 100 $",
  "Buy $150": "Acheter 150 $",
  "Buy $200": "Acheter 200 $",
  "A drink and a plate or two.": "Un verre et une assiette ou deux.",
  "Dinner for two on a music night.": "Un souper pour deux un soir de musique.",
  "Dinner, cocktails and dessert.": "Souper, cocktails et dessert.",
  "An evening with nothing held back.": "Une soirée sans rien retenir.",
  "No tax is added. $50 buys $50 to spend; tax applies when it is used, as on any bill.":
    "Aucune taxe n'est ajoutée. 50 $ donnent 50 $ à dépenser; la taxe s'applique au moment de l'utiliser, comme sur toute addition.",

  "Four steps,": "Quatre étapes,",
  "no fuss.": "sans tracas.",
  "Pick one of the four above and pay by card. It takes a minute.":
    "Choisissez l'un des quatre montants ci-dessus et payez par carte. Cela prend une minute.",
  "Tell us how to send it": "Dites-nous comment l'envoyer",
  "At checkout you choose: collect a printed certificate at the restaurant, or have a digital one emailed. You can give us the recipient's name and a short message to go with it.":
    "Au moment du paiement, vous choisissez : récupérer un chèque imprimé au restaurant, ou en recevoir un numérique par courriel. Vous pouvez nous donner le nom du destinataire et un court message à y joindre.",
  "We prepare it": "Nous le préparons",
  "A printed certificate waits at the host stand under your name. A digital one is emailed within one business day.":
    "Un chèque imprimé vous attend à l'accueil, à votre nom. Un chèque numérique est envoyé par courriel en un jour ouvrable.",
  "They spend it": "Ils le dépensent",
  "On food, drink, or a ticketed night. It can be used over more than one visit, and whatever is left stays on it.":
    "Pour la nourriture, les boissons ou une soirée à billets. Il peut servir sur plus d'une visite, et le solde restant y demeure.",

  "The fine print, in plain words": "Les petits caractères, en mots simples",
  "No expiry,": "Aucune expiration,",
  "no fees.": "aucuns frais.",
  "Ontario does not allow a gift card like this to expire, and we would not want it to. There is no activation fee, no monthly fee, and nothing is taken off it for sitting unused. Lost it? Call us with the name it was bought under and we will look it up.":
    "L'Ontario ne permet pas qu'un chèque-cadeau comme celui-ci expire, et nous n'en voudrions pas autrement. Aucuns frais d'activation, aucuns frais mensuels, et rien n'en est retiré parce qu'il dort. Perdu ? Appelez-nous avec le nom sous lequel il a été acheté et nous le retrouverons.",

  "Or just call": "Ou appelez simplement",
  "We can take it": "Nous pouvons le prendre",
  "by phone.": "par téléphone.",
  "Prefer a person, want an amount that is not listed, or buying several for a team? Call and we will sort it out.":
    "Vous préférez parler à quelqu'un, voulez un montant qui n'est pas listé, ou en achetez plusieurs pour une équipe ? Appelez et nous arrangerons cela.",
  "Find us →": "Nous trouver →",

  /* ---- privacy policy ---- */
  "Privacy Policy · Speakeasy Ottawa": "Politique de confidentialité · Speakeasy Ottawa",
  "What personal information Speakeasy Ottawa collects, why we collect it, and the choices you have. Written to Canada's privacy law, PIPEDA.":
    "Quels renseignements personnels Speakeasy Ottawa recueille, pourquoi nous les recueillons et les choix qui s'offrent à vous. Rédigée selon la loi canadienne sur la protection des renseignements personnels, la LPRPDE.",
  "Last updated: October 23, 2026": "Dernière mise à jour : le 23 octobre 2026",
  "Privacy Policy": "Politique de confidentialité",
  "Privacy": "Confidentialité",
  "Speakeasy Ottawa is operated by 14197852 Canada Inc. at 55 York Street, Ottawa, Ontario K1N 9B7. This policy explains what personal information we collect, why we collect it, and the choices you have. We follow Canada's Personal Information Protection and Electronic Documents Act (PIPEDA).":
    "Speakeasy Ottawa est exploité par 14197852 Canada Inc., au 55, rue York, Ottawa (Ontario) K1N 9B7. Cette politique explique quels renseignements personnels nous recueillons, pourquoi nous les recueillons et les choix qui s'offrent à vous. Nous nous conformons à la Loi sur la protection des renseignements personnels et les documents électroniques (LPRPDE).",

  "What we collect": "Ce que nous recueillons",
  "Event inquiries.": "Demandes d'événement.",
  "When you ask about a private event through our website, a Facebook or Instagram lead form, Google, email or phone, we collect what you give us: your name, email, phone number, company, event date, guest count, budget range and any details about your event.":
    "Lorsque vous nous écrivez au sujet d'un événement privé par notre site, par un formulaire Facebook ou Instagram, par Google, par courriel ou par téléphone, nous recueillons ce que vous nous donnez : votre nom, votre courriel, votre numéro de téléphone, votre entreprise, la date de l'événement, le nombre d'invités, votre fourchette budgétaire et tout détail concernant votre événement.",
  "Reservations.": "Réservations.",
  "Table bookings are handled by OpenTable under": "Les réservations de table sont traitées par OpenTable selon",
  "its own privacy policy": "sa propre politique de confidentialité",
  "Payments.": "Paiements.",
  "Deposits and memberships are processed by": "Les dépôts et les abonnements sont traités par",
  ". We never see or store your full card number.": ". Nous ne voyons ni ne conservons jamais votre numéro de carte complet.",
  "Website use.": "Utilisation du site.",
  "Our website uses cookies and similar tools, including Google tags, to measure visits and how well our ads work. These collect information such as pages viewed, the ad that brought you here, device and browser type, and approximate location.":
    "Notre site utilise des témoins et des outils semblables, dont les balises Google, pour mesurer les visites et l'efficacité de nos annonces. Ils recueillent par exemple les pages consultées, l'annonce qui vous a amené ici, le type d'appareil et de navigateur, ainsi qu'une localisation approximative.",

  "How we use it": "Ce que nous en faisons",
  "To reply to your inquiry, prepare a quote and plan your event.":
    "Répondre à votre demande, préparer une soumission et planifier votre événement.",
  "To follow up about an event you asked about.":
    "Faire un suivi au sujet d'un événement dont vous nous avez parlé.",
  "To understand which of our ads and pages are useful, and to show our ads to people likely to be interested, including people who have visited our website.":
    "Comprendre lesquelles de nos annonces et de nos pages sont utiles, et présenter nos annonces aux personnes susceptibles d'être intéressées, y compris celles qui ont visité notre site.",
  "To meet our legal, tax and accounting obligations.":
    "Respecter nos obligations légales, fiscales et comptables.",
  "We do not sell your personal information.": "Nous ne vendons pas vos renseignements personnels.",

  "Email from us": "Nos courriels",
  "We only send marketing email with your consent or where Canada's Anti-Spam Legislation (CASL) allows it, for example after you have asked us about an event. Every marketing email includes a way to unsubscribe.":
    "Nous n'envoyons des courriels de marketing qu'avec votre consentement ou lorsque la Loi canadienne anti-pourriel (LCAP) le permet, par exemple après que vous nous avez écrit au sujet d'un événement. Chaque courriel de marketing comporte un moyen de se désabonner.",

  "Who we share it with": "Avec qui nous les partageons",
  "We share information only with service providers who help us run the business, and only as needed. These include Meta (Facebook and Instagram), Google, OpenTable, Stripe, and our email and accounting providers. Some of them may store information outside Canada, where it is subject to local law.":
    "Nous ne partageons des renseignements qu'avec les fournisseurs de services qui nous aident à exploiter l'entreprise, et seulement dans la mesure nécessaire. Il s'agit notamment de Meta (Facebook et Instagram), de Google, d'OpenTable, de Stripe, ainsi que de nos fournisseurs de courriel et de comptabilité. Certains d'entre eux peuvent conserver des renseignements à l'extérieur du Canada, où ils sont soumis au droit local.",

  "Advertising and your choices": "Publicité et vos choix",
  "You can block or delete cookies in your browser settings.":
    "Vous pouvez bloquer ou supprimer les témoins dans les réglages de votre navigateur.",
  "You can manage how Meta uses data for ads in your Facebook or Instagram":
    "Vous pouvez gérer l'utilisation de vos données par Meta à des fins publicitaires dans vos réglages Facebook ou Instagram, sous",
  "ad preferences": "préférences publicitaires",
  "You can manage Google ad personalisation at":
    "Vous pouvez gérer la personnalisation des annonces Google à",
  "You can opt out of interest-based ads from participating companies through the":
    "Vous pouvez refuser les annonces par centres d'intérêt des entreprises participantes auprès de",
  "Digital Advertising Alliance of Canada": "l'Alliance de la publicité numérique du Canada",

  "How long we keep it": "Combien de temps nous les conservons",
  "We keep inquiry and event records for as long as we need them to serve you, and financial records for as long as Canadian tax law requires. After that, we delete them or make them anonymous.":
    "Nous conservons les dossiers de demandes et d'événements aussi longtemps qu'ils nous sont nécessaires pour vous servir, et les dossiers financiers aussi longtemps que la loi fiscale canadienne l'exige. Ensuite, nous les supprimons ou les rendons anonymes.",

  "Your rights": "Vos droits",
  "You can ask to see the personal information we hold about you, correct it, or ask us to delete it, subject to any legal requirement to keep it. You can withdraw consent at any time.":
    "Vous pouvez demander à consulter les renseignements personnels que nous détenons à votre sujet, à les faire corriger ou à les faire supprimer, sous réserve de toute obligation légale de les conserver. Vous pouvez retirer votre consentement à tout moment.",

  "Contact": "Nous joindre",
  "For any privacy question or request, email":
    "Pour toute question ou demande en matière de confidentialité, écrivez à",
  ". If you are not satisfied with our answer, you can contact the":
    ". Si notre réponse ne vous satisfait pas, vous pouvez vous adresser au",
  "Office of the Privacy Commissioner of Canada": "Commissariat à la protection de la vie privée du Canada",
};

/* The live open/closed badge and the hours table are composed at runtime from
   a day and a time, so there is no fixed string to key on. These rules cover
   those shapes; a 12-hour clock also becomes the 24-hour one Quebec and
   francophone Ontario expect (16 h, 22 h 30). */
const DAY_ABBR_FR = { Sun: 'dim', Mon: 'lun', Tue: 'mar', Wed: 'mer', Thu: 'jeu', Fri: 'ven', Sat: 'sam' };
const DAY_FULL_FR = { Sunday: 'dimanche', Monday: 'lundi', Tuesday: 'mardi', Wednesday: 'mercredi',
  Thursday: 'jeudi', Friday: 'vendredi', Saturday: 'samedi' };
const MON_ABBR_FR = { Jan: 'janv', Feb: 'févr', Mar: 'mars', Apr: 'avr', May: 'mai', Jun: 'juin',
  Jul: 'juill', Aug: 'août', Sep: 'sept', Oct: 'oct', Nov: 'nov', Dec: 'déc' };
const MON_FULL_FR = { January: 'janvier', February: 'février', March: 'mars', April: 'avril',
  May: 'mai', June: 'juin', July: 'juillet', August: 'août', September: 'septembre',
  October: 'octobre', November: 'novembre', December: 'décembre' };

function timeFr(t) {
  const s = String(t).trim();
  /* A ticketed night can run two shows: "6 PM and 8:30 PM". */
  if (/ and /i.test(s)) return s.split(/ and /i).map(timeFr).join(' et ');
  if (/^midnight$/i.test(s)) return 'minuit';
  const m = s.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!m) return s;
  let h = Number(m[1]) % 12;
  if (/pm/i.test(m[3])) h += 12;
  return m[2] ? `${h} h ${m[2]}` : `${h} h`;
}

/* The events board composes its own strings from a date, so there is no fixed
   key to look up: "Sun · Sep 27 · 6 PM", "10 nights on the stage in September",
   "Next up · In 3 weeks". These rules translate those shapes, and the
   MutationObserver below catches the board when it repaints on a month change. */
/* The hours sentence is composed from the schedule, so it changes whenever the
   hours do and no fixed key can reach it. Translate it a segment at a time:
   "Fri and Sat, 4 PM to Midnight" -> "ven et sam, 16 h à minuit". */
function hoursFr(sentence) {
  const day = (d) => DAY_ABBR_FR[d] || d;
  const out = sentence.split(' · ').map((seg) => {
    const m = seg.match(/^(\w{3})(?: (to|and) (\w{3}))?, (closed|.+)$/i);
    if (!m) return null;
    const days = m[2]
      ? `${day(m[1])} ${/to/i.test(m[2]) ? 'au' : 'et'} ${day(m[3])}`
      : day(m[1]);
    if (/^closed$/i.test(m[4])) return `${days}, fermé`;
    const t = m[4].match(/^(.+?) to (.+)$/i);
    return t ? `${days}, ${timeFr(t[1])} à ${timeFr(t[2])}` : null;
  });
  return out.every(Boolean) ? out.join(' · ') : undefined;
}

const NIGHTS_FR = { zero: 'zéro', one: 'un', two: 'deux', three: 'trois',
  four: 'quatre', five: 'cinq', six: 'six', seven: 'sept' };

const PATTERNS = [
  [/^Open now · until (.+)$/i, (m) => `Ouvert · jusqu'à ${timeFr(m[1])}`],
  // the whole week's hours, however many days it happens to cover
  [/·/, (m) => (/\d|closed/i.test(m.input) ? hoursFr(m.input) : undefined)],
  // a bare "Six nights" stat, whatever the count happens to be
  [/^(zero|one|two|three|four|five|six|seven) nights?$/i, (m) => {
    const w = NIGHTS_FR[m[1].toLowerCase()] || m[1];
    return `${/^[A-Z]/.test(m[1]) ? w[0].toUpperCase() + w.slice(1) : w} soirs`;
  }],
  // "Kitchen and bar, six nights a week. Live music from 7 PM."
  [/^Kitchen and bar, (\w+) nights? a week\. Live music from 7 PM\.$/i,
    (m) => `Cuisine et bar, ${NIGHTS_FR[m[1].toLowerCase()] || m[1]} soirs par semaine. Musique live dès 19 h.`],
  /* --- the events board --- */
  // "Sun · Sep 27 · 6 PM"
  [/^(\w{3}) · (\w{3}) (\d{1,2}) · (.+)$/,
    (m) => `${DAY_ABBR_FR[m[1]] || m[1]} · ${m[3]} ${MON_ABBR_FR[m[2]] || m[2]} · ${timeFr(m[4])}`],
  // "Tonight · Sunday 6 Sep"
  [/^Tonight · (\w+) (\d{1,2}) (\w{3})$/,
    (m) => `Ce soir · ${DAY_FULL_FR[m[1]] || m[1]} ${m[2]} ${MON_ABBR_FR[m[3]] || m[3]}`],
  // "Fri 18 Sep · 2 sets on the stage"
  [/^(\w{3}) (\d{1,2}) (\w{3}) · (\d+) sets? on the stage$/,
    (m) => `${DAY_ABBR_FR[m[1]] || m[1]} ${m[2]} ${MON_ABBR_FR[m[3]] || m[3]} · ${m[4]} spectacle${Number(m[4]) > 1 ? 's' : ''} sur scène`],
  // "Sun 4 Oct"
  [/^(\w{3}) (\d{1,2}) (\w{3})$/,
    (m) => `${DAY_ABBR_FR[m[1]] || m[1]} ${m[2]} ${MON_ABBR_FR[m[3]] || m[3]}`],
  // "11 nights on the stage between September and October" (the pre-rendered
  // board lists every upcoming night; the live one shows a month at a time)
  [/^(\d+) nights? on the stage between (\w+) and (\w+)$/,
    (m) => `${m[1]} soir${Number(m[1]) > 1 ? 's' : ''} sur scène de ${MON_FULL_FR[m[2]] || m[2].toLowerCase()} à ${MON_FULL_FR[m[3]] || m[3].toLowerCase()}`],
  // "10 nights on the stage in September"
  [/^(\d+) nights? on the stage in (\w+)$/,
    (m) => `${m[1]} soir${Number(m[1]) > 1 ? 's' : ''} sur scène en ${MON_FULL_FR[m[2]] || m[2].toLowerCase()}`],
  // "September 2026" and "October · coming soon"
  [/^(\w+) (\d{4})$/, (m) => (MON_FULL_FR[m[1]] ? `${MON_FULL_FR[m[1]]} ${m[2]}` : undefined)],
  [/^(\w+) · coming soon$/, (m) => `${MON_FULL_FR[m[1]] || m[1].toLowerCase()} · bientôt`],
  // "Next up · In 3 weeks" / "· Tonight" / "· Tomorrow" / "· In 5 days" / "· On now"
  [/^Next up · In (\d+) (day|days|week|weeks)$/,
    (m) => `À venir · dans ${m[1]} ${/week/.test(m[2]) ? (Number(m[1]) > 1 ? 'semaines' : 'semaine') : 'jours'}`],
  [/^Next up · Tonight$/, () => 'À venir · ce soir'],
  [/^Next up · Tomorrow$/, () => 'À venir · demain'],
  [/^Next up · On now$/, () => 'À venir · en cours'],
  // "Next up: Martin Leblanc, 7 PM"
  [/^Next up: (.+), (\d{1,2}(?::\d{2})?\s*(?:AM|PM))$/i, (m) => `À venir : ${m[1]}, ${timeFr(m[2])}`],
  // "From $35" / "From $33.28"
  [/^From \$([\d.,]+)$/, (m) => `À partir de ${m[1].replace('.', ',')} $`],
  // a bare clock time, as the set-time chips carry
  [/^(\d{1,2}(?::\d{2})?\s*(?:AM|PM))$/i, (m) => timeFr(m[1])],
  // bare day and month abbreviations in the date blocks
  [/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat)$/, (m) => DAY_ABBR_FR[m[1]]],
  [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/, (m) => MON_ABBR_FR[m[1]]],
  [/^Closed · opens today (.+)$/i, (m) => `Fermé · ouvre aujourd'hui à ${timeFr(m[1])}`],
  [/^Closed · opens (\w{3}) (.+)$/i, (m) => `Fermé · ouvre ${DAY_ABBR_FR[m[1]] || m[1]} à ${timeFr(m[2])}`],
  [/^(\d{1,2}(?::\d{2})?\s*(?:AM|PM)) to (midnight|\d{1,2}(?::\d{2})?\s*(?:AM|PM))$/i,
    (m) => `${timeFr(m[1])} à ${timeFr(m[2])}`],
];

function fromPattern(key) {
  for (const [re, fn] of PATTERNS) {
    const m = key.match(re);
    if (!m) continue;
    const fr = fn(m);
    if (fr !== undefined) return fr;   // a rule may match the shape but decline
  }
  return undefined;
}

/* Attributes worth translating as well as text. */
const ATTRS = ['aria-label', 'placeholder', 'title'];

/* Keys are matched on normalised text: whitespace collapsed, and curly quotes
   folded to straight ones. The HTML and the dictionary disagreed on apostrophes
   often enough ("we'll" against "we’ll") that half a dozen paragraphs silently
   stayed in English. Fold both sides and the class of bug goes away. */
const norm = (s) => s
  .replace(/[\u2018\u2019\u02BC]/g, "'")
  .replace(/[\u201C\u201D]/g, '"')
  .replace(/\s+/g, ' ')
  .trim();

/** The dictionary, re-keyed the same way, so lookups cannot miss on a quote. */
const FR_NORM = new Map(Object.entries(FR).map(([k, v]) => [norm(k), v]));

/** French for one English string, or undefined. The dictionary first, then the
    pattern rules for runtime-composed text. Pure, so tools/build-fr.mjs can
    use it on the HTML without a DOM. */
export function translateText(s) {
  const key = norm(s);
  if (!key) return undefined;
  return FR_NORM.get(key) ?? fromPattern(key);
}

function translateNode(node, toFr) {
  const raw = node.textContent;
  const key = norm(raw);
  if (!key) return;
  if (toFr) {
    const fr = FR_NORM.get(key) ?? fromPattern(key);
    if (!fr) return;
    if (node.__en === undefined) node.__en = raw;
    // The key is normalised, so it may not appear verbatim inside raw. Keep the
    // node's own leading and trailing whitespace and swap the words themselves.
    const lead = raw.match(/^\s*/)[0];
    const tail = raw.match(/\s*$/)[0];
    node.textContent = lead + fr + tail;
  } else if (node.__en !== undefined) {
    node.textContent = node.__en;
    delete node.__en;
  }
}

function walk(root, toFr) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const nodes = [];
  let n; while ((n = w.nextNode())) nodes.push(n);
  nodes.forEach((node) => translateNode(node, toFr));

  const els = root.nodeType === 1 ? [root, ...root.querySelectorAll('*')] : [...root.querySelectorAll('*')];
  els.forEach((el) => {
    if (el.nodeType !== 1) return;
    ATTRS.forEach((a) => {
      const cur = el.getAttribute(a);
      if (cur === null) return;
      const store = `__en_${a}`;
      if (toFr) {
        const fr = FR_NORM.get(norm(cur));
        if (!fr) return;
        if (el[store] === undefined) el[store] = cur;
        el.setAttribute(a, fr);
      } else if (el[store] !== undefined) {
        el.setAttribute(a, el[store]);
        delete el[store];
      }
    });
  });
}

let current = 'en';

export function applyLang(lang, root = document.body) {
  walk(root, lang === 'fr');
}

/* The language lives in the URL: /fr/... is French, everything else English,
   and the header's EN | FR control is a pair of links between the two. Nothing
   is toggled in place and nothing is remembered, so a page is always the same
   page for every reader and for a search engine — the reason the French copies
   exist at all.

   On a French page the HTML arrives translated by the build. What this does is
   translate the parts the scripts add afterwards: the header and footer, the
   events board, the hours line. */
export function initLang() {
  current = /^fr/i.test(document.documentElement.lang) ? 'fr' : 'en';
  if (current !== 'fr') return;
  applyLang('fr');
  new MutationObserver((records) => {
    records.forEach((r) => r.addedNodes.forEach((n) => {
      if (n.nodeType === 1) applyLang('fr', n);
      else if (n.nodeType === 3) translateNode(n, true);
    }));
  }).observe(document.body, { childList: true, subtree: true });
}
