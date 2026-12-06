/**
 * 🌍 BANQUE COMPLÈTE DES QUESTIONS KWIZZ CLASSÉES PAR THÈME ET PAR DIFFICULTÉ
 * 8 Thèmes : Sport, Cinéma, Tech, Histoire, Science, Musique, Culture, Gastronomie
 * Niveaux : easy (🟢 Facile), medium (🟡 Moyen), hard (🔴 Difficile)
 */

const QUESTIONS_DB = {
    sport: {
        easy: [
            { q: "Quel pays a remporté la Coupe du Monde de football en 2018 ?", options: ["La France", "La Croatie", "Le Brésil", "L'Allemagne"], a: "La France" },
            { q: "Quel pays a remporté la Coupe du monde de football 2022 ?", options: ["L'Argentine", "La France", "Le Maroc", "Le Brésil"], a: "L'Argentine" },
            { q: "Qui détient le record du monde du 100 m en 9 s 58 ?", options: ["Usain Bolt", "Tyson Gay", "Carl Lewis", "Asafa Powell"], a: "Usain Bolt" },
            { q: "Quel pays détient le record de victoires en Coupe du monde de football (5) ?", options: ["Le Brésil", "L'Allemagne", "L'Italie", "L'Argentine"], a: "Le Brésil" },
            { q: "Quel joueur superstar a remporté 6 titres NBA avec les Chicago Bulls ?", options: ["Michael Jordan", "Kobe Bryant", "LeBron James", "Shaquille O'Neal"], a: "Michael Jordan" },
            { q: "Quel est le sport national traditionnel du Japon ?", options: ["Le sumo", "Le judo", "Le karaté", "Le kendo"], a: "Le sumo" },
            { q: "Quelle est la durée réglementaire d'un match de football sans prolongations ?", options: ["90 minutes", "80 minutes", "100 minutes", "70 minutes"], a: "90 minutes" }
        ],
        medium: [
            { q: "Dans quel club argentin Diego Maradona a-t-il débuté sa carrière ?", options: ["Argentinos Juniors", "Boca Juniors", "River Plate", "Newell's Old Boys"], a: "Argentinos Juniors" },
            { q: "Quel buteur camerounais a marqué 4 buts à la Coupe du monde 1990 à 38 ans ?", options: ["Roger Milla", "Samuel Eto'o", "Patrick Mboma", "Rigobert Song"], a: "Roger Milla" },
            { q: "Dans quel pays le volley-ball a-t-il été inventé en 1895 ?", options: ["Aux États-Unis", "Au Brésil", "En Angleterre", "En France"], a: "Aux États-Unis" },
            { q: "Quel cycliste espagnol a gagné 5 Tours de France consécutifs (1991-1995) ?", options: ["Miguel Indurain", "Alberto Contador", "Pedro Delgado", "Carlos Sastre"], a: "Miguel Indurain" },
            { q: "Combien de joueurs composent une équipe de rugby à XV sur le terrain ?", options: ["15", "13", "11", "17"], a: "15" },
            { q: "Quelle distance exacte parcourt un marathon officiel ?", options: ["42,195 km", "40,000 km", "45,500 km", "38,250 km"], a: "42,195 km" }
        ],
        hard: [
            { q: "Qui a établi le record du monde du marathon masculin (2 h 00 min 35 s) en 2023 ?", options: ["Kelvin Kiptum", "Eliud Kipchoge", "Kenenisa Bekele", "Haile Gebrselassie"], a: "Kelvin Kiptum" },
            { q: "Quel sport équestre traditionnel afghan se joue avec une carcasse de chèvre ?", options: ["Le buzkachi", "Le polo", "Le rodeo", "La fantasia"], a: "Le buzkachi" },
            { q: "Quel coureur éthiopien a réalisé le doublé 5 000 m / 10 000 m aux JO de Pékin 2008 ?", options: ["Kenenisa Bekele", "Haile Gebrselassie", "Sileshi Sihine", "Mo Farah"], a: "Kenenisa Bekele" },
            { q: "Quel Sud-Coréen a été le premier joueur asiatique en Ligue majeure de baseball ?", options: ["Park Chan-ho", "Shin-Soo Choo", "Ryu Hyun-jin", "Ichiro Suzuki"], a: "Park Chan-ho" },
            { q: "Comment appelle-t-on le derby historique du Caire entre Al Ahly et Zamalek ?", options: ["Le derby du Caire", "Le choc des Pyramides", "Le classico du Nil", "Le derby d'Afrique"], a: "Le derby du Caire" }
        ]
    },

    cinema: {
        easy: [
            { q: "Dans 'Star Wars', quel est le vrai nom de Dark Vador ?", options: ["Anakin Skywalker", "Luke Skywalker", "Obi-Wan Kenobi", "Han Solo"], a: "Anakin Skywalker" },
            { q: "Quel acteur incarne Jack Dawson dans le film culte 'Titanic' ?", options: ["Leonardo DiCaprio", "Brad Pitt", "Johnny Depp", "Tom Cruise"], a: "Leonardo DiCaprio" },
            { q: "Quel film Pixar met en scène une maison volante soulevée par des ballons ?", options: ["Là-haut (Up)", "Toy Story", "Wall-E", "Coco"], a: "Là-haut (Up)" },
            { q: "Quel film d'animation Disney met en scène un lionceau nommé Simba ?", options: ["Le Roi Lion", "Tarzan", "Madagascar", "Le Livre de la Jungle"], a: "Le Roi Lion" },
            { q: "Quel est le premier film officiel du MCU sorti en 2008 ?", options: ["Iron Man", "Thor", "Captain America", "L'Incroyable Hulk"], a: "Iron Man" },
            { q: "Dans 'Harry Potter', quel est le prénom du meilleur ami roux de Harry ?", options: ["Ron", "Neville", "Drago", "Fred"], a: "Ron" }
        ],
        medium: [
            { q: "Qui a réalisé les chefs-d'œuvre 'Inception' et 'Interstellar' ?", options: ["Christopher Nolan", "Steven Spielberg", "Denis Villeneuve", "James Cameron"], a: "Christopher Nolan" },
            { q: "Dans 'Matrix', quelle pilule permet de rester dans l'illusion de la Matrice ?", options: ["La pilule bleue", "La pilule rouge", "La pilule jaune", "La pilule verte"], a: "La pilule bleue" },
            { q: "Qui incarne le Joker dans 'The Dark Knight : Le Chevalier Noir' (2008) ?", options: ["Heath Ledger", "Joaquin Phoenix", "Jack Nicholson", "Jared Leto"], a: "Heath Ledger" },
            { q: "Quelle actrice a remporté l'Oscar pour la comédie musicale 'La La Land' ?", options: ["Emma Stone", "Anne Hathaway", "Jennifer Lawrence", "Natalie Portman"], a: "Emma Stone" },
            { q: "À quelle vitesse la DeLorean doit-elle rouler pour voyager dans le temps ?", options: ["88 mph", "100 mph", "66 mph", "120 mph"], a: "88 mph" },
            { q: "Quel film français détient le record d'entrées au box-office en France ?", options: ["Bienvenue chez les Ch'tis", "Intouchables", "La Grande Vadrouille", "Le Fabuleux Destin d'Amélie Poulain"], a: "Bienvenue chez les Ch'tis" }
        ],
        hard: [
            { q: "Quel film a remporté l'Oscar du meilleur film en 1994 devant Pulp Fiction ?", options: ["La Liste de Schindler", "Forrest Gump", "Les Évadés", "Le Roi Lion"], a: "La Liste de Schindler" },
            { q: "Dans 'Pulp Fiction', quelle est la combinaison de la mystérieuse mallette ?", options: ["666", "777", "123", "999"], a: "666" },
            { q: "Qui a réalisé le western sans concession 'Django Unchained' ?", options: ["Quentin Tarantino", "Martin Scorsese", "Coen Brothers", "David Fincher"], a: "Quentin Tarantino" },
            { q: "Quel est le nom du royaume fictif dans 'Un prince à New York' ?", options: ["Le Zamunda", "Le Wakanda", "Le Genovia", "Le Sokovia"], a: "Le Zamunda" },
            { q: "Dans 'Fight Club', quelle est la première règle du Fight Club ?", options: ["On ne parle pas du Fight Club", "Toujours obéir à Tyler", "Combats à mains nues", "Un seul combat à la fois"], a: "On ne parle pas du Fight Club" }
        ]
    },

    tech: {
        easy: [
            { q: "Que signifie précisément l'acronyme HTML ?", options: ["HyperText Markup Language", "HyperTech Modern Language", "Home Tool Markup Link", "High Transfer Machine Logic"], a: "HyperText Markup Language" },
            { q: "Quel langage est principalement utilisé pour styliser les pages web ?", options: ["CSS", "HTML", "C++", "SQL"], a: "CSS" },
            { q: "En Python, quelle fonction standard permet d'afficher du texte dans le terminal ?", options: ["print()", "echo()", "console.log()", "display()"], a: "print()" },
            { q: "Quel système de contrôle de versions est le standard mondial des développeurs ?", options: ["Git", "SVN", "Mercurial", "Perforce"], a: "Git" },
            { q: "Dans le web, quel code HTTP indique 'Page Non Trouvée' ?", options: ["404", "500", "403", "301"], a: "404" },
            { q: "Quel langage est exécuté nativement par les navigateurs web côté client ?", options: ["JavaScript", "Python", "PHP", "Java"], a: "JavaScript" }
        ],
        medium: [
            { q: "Qui est le créateur historique du noyau Linux ?", options: ["Linus Torvalds", "Richard Stallman", "Steve Jobs", "Bill Gates"], a: "Linus Torvalds" },
            { q: "Que signifie l'acronyme API en informatique ?", options: ["Application Programming Interface", "Advanced Program Instruction", "Automated Process Integration", "Application Protocol Index"], a: "Application Programming Interface" },
            { q: "Quelle grande entreprise tech a créé et maintient la bibliothèque React ?", options: ["Meta (Facebook)", "Google", "Microsoft", "Twitter"], a: "Meta (Facebook)" },
            { q: "Que signifie l'acronyme SQL pour les bases de données relationnelles ?", options: ["Structured Query Language", "Standard Question Logic", "System Query Link", "Simple Query Layout"], a: "Structured Query Language" },
            { q: "Quel langage de programmation partage son nom avec une île d'Indonésie ?", options: ["Java", "Ruby", "Kotlin", "Swift"], a: "Java" },
            { q: "Quelle commande Git permet d'enregistrer des modifications dans l'historique ?", options: ["git commit", "git push", "git save", "git record"], a: "git commit" }
        ],
        hard: [
            { q: "Qui est reconnu comme l'inventeur du World Wide Web au CERN en 1989 ?", options: ["Tim Berners-Lee", "Vint Cerf", "Alan Turing", "Marc Andreessen"], a: "Tim Berners-Lee" },
            { q: "Que signifie l'acronyme JSON ?", options: ["JavaScript Object Notation", "Java System Online Node", "JavaScript Open Network", "Joint Standard Object Name"], a: "JavaScript Object Notation" },
            { q: "À quel type de base de données MongoDB appartient-il ?", options: ["NoSQL (orientée documents)", "Relationnelle SQL", "Graphe", "En mémoire clé-valeur"], a: "NoSQL (orientée documents)" },
            { q: "En JavaScript moderne, quel mot-clé déclare une variable à portée de bloc non réassignable ?", options: ["const", "let", "var", "static"], a: "const" },
            { q: "Quel protocole sécurisé succède à HTTP en chiffrant les échanges avec TLS ?", options: ["HTTPS", "SSH", "FTP", "DNSSEC"], a: "HTTPS" }
        ]
    },

    histoire: {
        easy: [
            { q: "En quelle année la Révolution française a-t-elle débuté ?", options: ["1789", "1799", "1804", "1776"], a: "1789" },
            { q: "Quel est le plus grand et vaste océan de notre planète ?", options: ["L'océan Pacifique", "L'océan Atlantique", "L'océan Indien", "L'océan Arctique"], a: "L'océan Pacifique" },
            { q: "Quel mur célèbre est tombé en 1989 marquant la fin de la Guerre Froide ?", options: ["Le Mur de Berlin", "La Muraille de Chine", "Le Mur d'Hadrien", "Le Mur de Varsovie"], a: "Le Mur de Berlin" },
            { q: "Quel navigateur a atteint les côtes américaines en 1492 ?", options: ["Christophe Colomb", "Vasco de Gama", "Magellan", "Jacques Cartier"], a: "Christophe Colomb" },
            { q: "Quel pays asiatique est poétiquement surnommé 'Le pays du Soleil Levant' ?", options: ["Le Japon", "La Chine", "La Corée du Sud", "Le Vietnam"], a: "Le Japon" },
            { q: "Quelle était la capitale de l'Empire romain antique ?", options: ["Rome", "Athènes", "Alexandrie", "Constantinople"], a: "Rome" }
        ],
        medium: [
            { q: "Quelle est la capitale fédérale officielle de l'Australie ?", options: ["Canberra", "Sydney", "Melbourne", "Brisbane"], a: "Canberra" },
            { q: "Quel est le plus long fleuve s'écoulant entièrement sur le territoire français ?", options: ["La Loire", "La Seine", "Le Rhône", "La Garonne"], a: "La Loire" },
            { q: "Dans quel pays d'Amérique du Sud se trouve la citadelle du Machu Picchu ?", options: ["Le Pérou", "Le Mexique", "La Bolivie", "Le Chili"], a: "Le Pérou" },
            { q: "Quel pays du monde possède la plus vaste superficie terrestre ?", options: ["La Russie", "Le Canada", "La Chine", "Les États-Unis"], a: "La Russie" },
            { q: "Quelle était la monnaie de la France avant l'instauration de l'Euro ?", options: ["Le Franc français", "La Livre tournois", "Le Florin", "L'Écu"], a: "Le Franc français" },
            { q: "Qui était président des États-Unis pendant l'essentiel de la Seconde Guerre mondiale ?", options: ["Franklin D. Roosevelt", "Harry Truman", "Dwight Eisenhower", "Theodore Roosevelt"], a: "Franklin D. Roosevelt" }
        ],
        hard: [
            { q: "Quel est le plus petit pays souverain du monde en superficie ?", options: ["Le Vatican", "Monaco", "Saint-Marin", "Le Liechtenstein"], a: "Le Vatican" },
            { q: "Quel célèbre paquebot britannique a coulé en 1912 après avoir percuté un iceberg ?", options: ["Le Titanic", "Le Lusitania", "Le Britannic", "L'Olympic"], a: "Le Titanic" },
            { q: "Quel désert chaud est le plus vaste et étendu du globe ?", options: ["Le Sahara", "Le désert de Gobi", "Le désert d'Atacama", "Le Kalahari"], a: "Le Sahara" },
            { q: "En quelle année l'esclavage a-t-il été définitivement aboli en France sous la IIe République ?", options: ["1848", "1794", "1802", "1865"], a: "1848" },
            { q: "Quel empereur français a été exilé et est mort sur l'île de Sainte-Hélène ?", options: ["Napoléon Ier", "Napoléon III", "Louis-Philippe", "Charles X"], a: "Napoléon Ier" }
        ]
    },

    science: {
        easy: [
            { q: "Quelle planète de notre système solaire est la plus proche du Soleil ?", options: ["Mercure", "Vénus", "Mars", "Neptune"], a: "Mercure" },
            { q: "Quelle est la formule chimique exacte de l'eau pure ?", options: ["H2O", "CO2", "NaCl", "O2"], a: "H2O" },
            { q: "Quel organe vital pompe et fait circuler le sang dans le corps humain ?", options: ["Le cœur", "Les poumons", "Le foie", "Les reins"], a: "Le cœur" },
            { q: "Quel est le plus grand mammifère vivant sur notre planète ?", options: ["La baleine bleue", "L'éléphant d'Afrique", "Le cachalot", "Le requin-baleine"], a: "La baleine bleue" },
            { q: "Quelle force universelle nous maintient attirés au sol terrestre ?", options: ["La gravité", "Le magnétisme", "La force centrifuge", "L'inertie"], a: "La gravité" },
            { q: "Combien de pattes possède une araignée adulte ?", options: ["8", "6", "10", "12"], a: "8" }
        ],
        medium: [
            { q: "Combien d'os compte le squelette d'un être humain adulte en moyenne ?", options: ["206", "180", "245", "300"], a: "206" },
            { q: "Quel gaz compose à environ 78 % l'atmosphère que nous respirons ?", options: ["L'azote", "L'oxygène", "Le dioxyde de carbone", "L'argon"], a: "L'azote" },
            { q: "Quel scientifique légendaire a formulé la théorie de la relativité ?", options: ["Albert Einstein", "Isaac Newton", "Niels Bohr", "Galilée"], a: "Albert Einstein" },
            { q: "Quelle est approximativement la vitesse de la lumière dans le vide ?", options: ["300 000 km/s", "150 000 km/s", "30 000 km/s", "1 000 000 km/s"], a: "300 000 km/s" },
            { q: "Quel est le plus grand organe en surface et en poids du corps humain ?", options: ["La peau", "Le foie", "L'intestin", "Le cerveau"], a: "La peau" },
            { q: "Quel métal liquide à température ambiante était autrefois utilisé dans les thermomètres ?", options: ["Le mercure", "Le plomb", "Le zinc", "L'étain"], a: "Le mercure" }
        ],
        hard: [
            { q: "Quel est l'élément chimique le plus abondant et le plus léger de l'univers ?", options: ["L'hydrogène", "L'hélium", "Le carbone", "L'oxygène"], a: "L'hydrogène" },
            { q: "Quelle particule subatomique possède une charge électrique négative ?", options: ["L'électron", "Le proton", "Le neutron", "Le neutrino"], a: "L'électron" },
            { q: "Quel processus biologique permet aux végétaux de synthétiser de la matière organique grâce au soleil ?", options: ["La photosynthèse", "La fermentation", "La mitose", "L'osmose"], a: "La photosynthèse" },
            { q: "Quelle structure cellulaire est désignée comme la centrale énergétique des cellules ?", options: ["La mitochondrie", "Le ribosome", "L'appareil de Golgi", "Le lysosome"], a: "La mitochondrie" },
            { q: "Quelle est l'unité de mesure standard de la fréquence sonore ?", options: ["Le Hertz (Hz)", "Le Décibel (dB)", "Le Watt (W)", "Le Pascal (Pa)"], a: "Le Hertz (Hz)" }
        ]
    },

    musique: {
        easy: [
            { q: "Quel chanteur de légende est mondialement surnommé 'The King of Pop' ?", options: ["Michael Jackson", "Prince", "Elvis Presley", "Freddie Mercury"], a: "Michael Jackson" },
            { q: "Quel groupe de rock britannique mythique a composé 'Bohemian Rhapsody' ?", options: ["Queen", "The Beatles", "Led Zeppelin", "Pink Floyd"], a: "Queen" },
            { q: "De combien de cordes une guitare classique standard est-elle munie ?", options: ["6", "4", "7", "8"], a: "6" },
            { q: "Quel genre musical né en Jamaïque a été popularisé dans le monde par Bob Marley ?", options: ["Le Reggae", "Le Ska", "Le Calypso", "L'Afrobeat"], a: "Le Reggae" },
            { q: "Quel instrument à clavier acoustique possède traditionnellement 88 touches ?", options: ["Le piano", "L'orgue", "Le clavecin", "L'accordéon"], a: "Le piano" },
            { q: "Quel est le célèbre groupe de rock composé de John, Paul, George et Ringo ?", options: ["The Beatles", "The Rolling Stones", "The Who", "The Doors"], a: "The Beatles" }
        ],
        medium: [
            { q: "Quel compositeur de génie est devenu sourd tout en créant sa 9e Symphonie ?", options: ["Ludwig van Beethoven", "Wolfgang Amadeus Mozart", "Johann Sebastian Bach", "Frédéric Chopin"], a: "Ludwig van Beethoven" },
            { q: "Quel groupe de rock légendaire a écrit le morceau culte 'Stairway to Heaven' ?", options: ["Led Zeppelin", "Deep Purple", "Black Sabbath", "The Eagles"], a: "Led Zeppelin" },
            { q: "Quel instrument à vent en laiton à trois pistons est emblématique du jazz ?", options: ["La trompette", "Le saxophone", "La clarinette", "Le trombone"], a: "La trompette" },
            { q: "Quel pays a remporté la toute première édition de l'Eurovision en 1956 ?", options: ["La Suisse", "La France", "L'Italie", "Le Luxembourg"], a: "La Suisse" },
            { q: "Qui chante les tubes planétaires 'Rocket Man' et 'Your Song' ?", options: ["Elton John", "David Bowie", "Phil Collins", "Billy Joel"], a: "Elton John" },
            { q: "Combien de mouvements composent généralement une symphonie classique ?", options: ["4", "3", "5", "2"], a: "4" }
        ],
        hard: [
            { q: "Comment s'appelle le chef d'orchestre autrichien légendaire du Philharmonique de Berlin ?", options: ["Herbert von Karajan", "Leonard Bernstein", "Arturo Toscanini", "Claudio Abbado"], a: "Herbert von Karajan" },
            { q: "Quel instrument à cordes frottées est légèrement plus grand et grave que le violon ?", options: ["L'alto", "Le violoncelle", "La contrebasse", "La mandoline"], a: "L'alto" },
            { q: "Quel groupe britannique a sorti l'album mythique 'The Dark Side of the Moon' en 1973 ?", options: ["Pink Floyd", "Genesis", "King Crimson", "Yes"], a: "Pink Floyd" },
            { q: "Dans la terminologie musicale italienne, que signifie le terme 'Largo' ?", options: ["Très lent et majestueux", "Rapide et vif", "Doux et modéré", "En accélérant"], a: "Très lent et majestueux" },
            { q: "Quel trompettiste de jazz virtuose chantant 'What a Wonderful World' était surnommé Satchmo ?", options: ["Louis Armstrong", "Miles Davis", "Dizzy Gillespie", "Chet Baker"], a: "Louis Armstrong" }
        ]
    },

    culture: {
        easy: [
            { q: "Quel illustre écrivain français a écrit le chef-d'œuvre 'Les Misérables' ?", options: ["Victor Hugo", "Émile Zola", "Gustave Flaubert", "Marcel Proust"], a: "Victor Hugo" },
            { q: "Dans la mythologie grecque antique, quel dieu trône au sommet de l'Olympe ?", options: ["Zeus", "Poséidon", "Hadès", "Apollon"], a: "Zeus" },
            { q: "Quel détective privé londonien résidant au 221B Baker Street a été créé par Conan Doyle ?", options: ["Sherlock Holmes", "Hercule Poirot", "Arsène Lupin", "Philip Marlowe"], a: "Sherlock Holmes" },
            { q: "Combien de couleurs composent traditionnellement le spectre d'un arc-en-ciel ?", options: ["7", "5", "8", "6"], a: "7" },
            { q: "Quelle est la devise monétaire officielle du Royaume-Uni ?", options: ["La Livre sterling", "L'Euro", "Le Dollar", "La Couronne"], a: "La Livre sterling" },
            { q: "Dans quelle ville peut-on admirer la célèbre Joconde de Léonard de Vinci ?", options: ["Paris", "Rome", "Florence", "Londres"], a: "Paris" }
        ],
        medium: [
            { q: "Combien de lettres compte l'alphabet grec classique, de l'Alpha à l'Oméga ?", options: ["24", "26", "22", "28"], a: "24" },
            { q: "Qui a écrit le célèbre roman dystopique d'anticipation et de surveillance '1984' ?", options: ["George Orwell", "Aldous Huxley", "Ray Bradbury", "Philip K. Dick"], a: "George Orwell" },
            { q: "Dans quelle pièce tragique de Shakespeare le prince danois dit-il 'Être ou ne pas être' ?", options: ["Hamlet", "Macbeth", "Othello", "Le Roi Lear"], a: "Hamlet" },
            { q: "Quel pays de l'Antiquité a vu naître les premiers Jeux Olympiques ?", options: ["La Grèce", "L'Égypte", "Rome", "La Perse"], a: "La Grèce" },
            { q: "Quel artiste de la Renaissance a peint le plafond grandiose de la Chapelle Sixtine ?", options: ["Michel-Ange", "Raphaël", "Léonard de Vinci", "Botticelli"], a: "Michel-Ange" },
            { q: "Qui a sculpté la célèbre statue du Penseur en bronze ?", options: ["Auguste Rodin", "Camille Claudel", "Antoine Bourdelle", "Donatello"], a: "Auguste Rodin" }
        ],
        hard: [
            { q: "Quelle créature mythologique au corps de lion posait l'énigme du matin, midi et soir ?", options: ["Le Sphinx", "La Chimère", "Le Minotaure", "L'Hydre de Lerne"], a: "Le Sphinx" },
            { q: "Quel philosophe grec antique a été condamné à boire la ciguë à Athènes en 399 av. J.-C. ?", options: ["Socrate", "Platon", "Aristote", "Épicure"], a: "Socrate" },
            { q: "Quel écrivain russe est l'auteur des monuments 'Guerre et Paix' et 'Anna Karénine' ?", options: ["Léon Tolstoï", "Fiodor Dostoïevski", "Anton Tchekhov", "Alexandre Pouchkine"], a: "Léon Tolstoï" },
            { q: "Dans quelle cité d'Italie du Nord se déroule la tragédie de 'Roméo et Juliette' ?", options: ["Vérone", "Venise", "Florence", "Milan"], a: "Vérone" },
            { q: "Quel auteur de théâtre classique français a écrit 'Le Misanthrope' et 'Tartuffe' ?", options: ["Molière", "Jean Racine", "Pierre Corneille", "Beaumarchais"], a: "Molière" }
        ]
    },

    gastronomie: {
        easy: [
            { q: "De quel pays la pizza Margherita est-elle originaire ?", options: ["L'Italie", "La Grèce", "L'Espagne", "La France"], a: "L'Italie" },
            { q: "Quel est l'ingrédient phare et indispensable du guacamole traditionnel ?", options: ["L'avocat", "La tomate", "Le concombre", "Le poivron vert"], a: "L'avocat" },
            { q: "Quelle boisson alcoolisée est issue exclusivement de la fermentation du raisin ?", options: ["Le vin", "La bière", "Le cidre", "Le saké"], a: "Le vin" },
            { q: "Quel plat emblématique de la cuisine japonaise marie riz vinaigré et poisson cru ?", options: ["Les sushis", "Les ramen", "Les gyozas", "Le tempura"], a: "Les sushis" },
            { q: "Quel fruit du verger est utilisé comme base pour fabriquer le cidre ?", options: ["La pomme", "La poire", "Le raisin", "La cerise"], a: "La pomme" },
            { q: "De quelle sauce réputée la mayonnaise additionnée d'herbes est-elle la base ?", options: ["La sauce tartare", "La béchamel", "La sauce hollandaise", "La vinaigrette"], a: "La sauce tartare" }
        ],
        medium: [
            { q: "De quel pays le croissant dérive-t-il historiquement sous la forme du kipferl ?", options: ["L'Autriche", "La France", "L'Allemagne", "La Suisse"], a: "L'Autriche" },
            { q: "Quel fromage suisse traditionnel à pâte pressée cuite est réputé pour ses gros trous ?", options: ["L'Emmental", "Le Gruyère", "Le Comté", "L'Appenzeller"], a: "L'Emmental" },
            { q: "Quel légume fait pleurer lors de sa découpe à cause de gaz soufrés volatils ?", options: ["L'oignon", "L'échalote", "Le poireau", "L'ail"], a: "L'oignon" },
            { q: "Quelle boisson spiritueuse distillée claire est emblématique de Russie et Pologne ?", options: ["La Vodka", "Le Gin", "Le Rhum", "La Tequila"], a: "La Vodka" },
            { q: "Quel champignon gastronomique prestigieux est surnommé le diamant noir ?", options: ["La truffe noire", "Le cèpe", "La morille", "La girolle"], a: "La truffe noire" },
            { q: "Quelle est la céréale de base pour la fabrication des pâtes italiennes traditionnelles ?", options: ["Le blé dur", "Le blé tendre", "Le seigle", "L'épeautre"], a: "Le blé dur" }
        ],
        hard: [
            { q: "Quelle épice précieuse extraite des pistils de crocus est la plus chère du monde au kilo ?", options: ["Le safran", "La vanille Bourbon", "La cardamome", "Le clou de girofle"], a: "Le safran" },
            { q: "De quelle région italienne la fameuse sauce bolognaise (ragù) est-elle issue ?", options: ["L'Émilie-Romagne", "La Toscane", "La Lombardie", "Le Piémont"], a: "L'Émilie-Romagne" },
            { q: "Quel cocktail cubain culte allie rhum blanc, menthe fraîche, citron vert et eau gazeuse ?", options: ["Le Mojito", "Le Daiquiri", "La Piña Colada", "La Caïpirinha"], a: "Le Mojito" },
            { q: "Comment qualifie-t-on la méthode de cuisson hermétique à basse température et longue durée ?", options: ["La cuisson sous vide", "Le braisage", "Le pochage", "Le confisage"], a: "La cuisson sous vide" },
            { q: "Quelle fève sud-américaine aux arômes d'amande et de vanille parfume les grands desserts ?", options: ["La fève tonka", "La fève de cacao", "La muscade", "L'anis étoilé"], a: "La fève tonka" }
        ]
    }
};


const QUESTIONS_DB_EN = {
    sport: {
        easy: [
            { q: "Which country won the 2018 FIFA World Cup?", options: ["France", "Croatia", "Brazil", "Germany"], a: "France" },
            { q: "Which country won the 2022 FIFA World Cup?", options: ["Argentina", "France", "Morocco", "Brazil"], a: "Argentina" },
            { q: "Who holds the 100m world record at 9.58 seconds?", options: ["Usain Bolt", "Tyson Gay", "Carl Lewis", "Asafa Powell"], a: "Usain Bolt" },
            { q: "Which country holds the record for most FIFA World Cup titles (5)?", options: ["Brazil", "Germany", "Italy", "Argentina"], a: "Brazil" },
            { q: "Which NBA superstar won 6 championships with the Chicago Bulls?", options: ["Michael Jordan", "Kobe Bryant", "LeBron James", "Shaquille O'Neal"], a: "Michael Jordan" },
            { q: "What is the traditional national sport of Japan?", options: ["Sumo", "Judo", "Karate", "Kendo"], a: "Sumo" },
            { q: "What is the regulation duration of a football (soccer) match without extra time?", options: ["90 minutes", "80 minutes", "100 minutes", "70 minutes"], a: "90 minutes" }
        ],
        medium: [
            { q: "At which Argentine club did Diego Maradona start his professional career?", options: ["Argentinos Juniors", "Boca Juniors", "River Plate", "Newell's Old Boys"], a: "Argentinos Juniors" },
            { q: "Which Cameroonian striker scored 4 goals at the 1990 World Cup at age 38?", options: ["Roger Milla", "Samuel Eto'o", "Patrick Mboma", "Rigobert Song"], a: "Roger Milla" },
            { q: "In which country was volleyball invented in 1895?", options: ["United States", "Brazil", "England", "France"], a: "United States" },
            { q: "Which Spanish cyclist won 5 consecutive Tours de France (1991–1995)?", options: ["Miguel Indurain", "Alberto Contador", "Pedro Delgado", "Carlos Sastre"], a: "Miguel Indurain" },
            { q: "How many players per team are on the field in rugby union?", options: ["15", "13", "11", "17"], a: "15" },
            { q: "What is the exact official distance of a marathon?", options: ["42.195 km", "40.000 km", "45.500 km", "38.250 km"], a: "42.195 km" }
        ],
        hard: [
            { q: "Who set the men's marathon world record (2:00:35) in 2023?", options: ["Kelvin Kiptum", "Eliud Kipchoge", "Kenenisa Bekele", "Haile Gebrselassie"], a: "Kelvin Kiptum" },
            { q: "Which traditional Afghan equestrian sport is played with a goat carcass?", options: ["Buzkashi", "Polo", "Rodeo", "Fantasia"], a: "Buzkashi" },
            { q: "Which Ethiopian runner won both the 5,000m and 10,000m at the 2008 Beijing Olympics?", options: ["Kenenisa Bekele", "Haile Gebrselassie", "Sileshi Sihine", "Mo Farah"], a: "Kenenisa Bekele" },
            { q: "Who was the first Asian-born player in Major League Baseball?", options: ["Chan Ho Park", "Shin-Soo Choo", "Hyun-Jin Ryu", "Ichiro Suzuki"], a: "Chan Ho Park" },
            { q: "What is the historic Cairo football derby between Al Ahly and Zamalek called?", options: ["The Cairo Derby", "Clash of the Pyramids", "Nile Classico", "Africa Derby"], a: "The Cairo Derby" }
        ]
    },

    cinema: {
        easy: [
            { q: "In 'Star Wars', what is Darth Vader's real name?", options: ["Anakin Skywalker", "Luke Skywalker", "Obi-Wan Kenobi", "Han Solo"], a: "Anakin Skywalker" },
            { q: "Which actor plays Jack Dawson in 'Titanic'?", options: ["Leonardo DiCaprio", "Brad Pitt", "Johnny Depp", "Tom Cruise"], a: "Leonardo DiCaprio" },
            { q: "Which Pixar movie features a house lifted into the sky by balloons?", options: ["Up", "Toy Story", "Wall-E", "Coco"], a: "Up" },
            { q: "Which Disney animated film features a lion cub named Simba?", options: ["The Lion King", "Tarzan", "Madagascar", "The Jungle Book"], a: "The Lion King" },
            { q: "What was the first official film in the Marvel Cinematic Universe (2008)?", options: ["Iron Man", "Thor", "Captain America", "The Incredible Hulk"], a: "Iron Man" },
            { q: "In 'Harry Potter', what is the first name of Harry's red-haired best friend?", options: ["Ron", "Neville", "Draco", "Fred"], a: "Ron" }
        ],
        medium: [
            { q: "Who directed 'Inception' and 'Interstellar'?", options: ["Christopher Nolan", "Steven Spielberg", "Denis Villeneuve", "James Cameron"], a: "Christopher Nolan" },
            { q: "In 'The Matrix', which pill lets you stay in the simulated illusion?", options: ["The blue pill", "The red pill", "The yellow pill", "The green pill"], a: "The blue pill" },
            { q: "Who played the Joker in 'The Dark Knight' (2008)?", options: ["Heath Ledger", "Joaquin Phoenix", "Jack Nicholson", "Jared Leto"], a: "Heath Ledger" },
            { q: "Which actress won the Academy Award for 'La La Land'?", options: ["Emma Stone", "Anne Hathaway", "Jennifer Lawrence", "Natalie Portman"], a: "Emma Stone" },
            { q: "What speed must the DeLorean reach to travel through time in 'Back to the Future'?", options: ["88 mph", "100 mph", "66 mph", "120 mph"], a: "88 mph" },
            { q: "Which French film holds the all-time box office admission record in France?", options: ["Bienvenue chez les Ch'tis", "Intouchables", "La Grande Vadrouille", "Amélie"], a: "Bienvenue chez les Ch'tis" }
        ],
        hard: [
            { q: "Which film won the Oscar for Best Picture in 1994 ahead of 'Pulp Fiction'?", options: ["Schindler's List", "Forrest Gump", "The Shawshank Redemption", "The Lion King"], a: "Schindler's List" },
            { q: "In 'Pulp Fiction', what is the combination on the mysterious briefcase?", options: ["666", "777", "123", "999"], a: "666" },
            { q: "Who directed the western 'Django Unchained'?", options: ["Quentin Tarantino", "Martin Scorsese", "Coen Brothers", "David Fincher"], a: "Quentin Tarantino" },
            { q: "What is the name of the fictional African kingdom in 'Coming to America'?", options: ["Zamunda", "Wakanda", "Genovia", "Sokovia"], a: "Zamunda" },
            { q: "In 'Fight Club', what is the first rule of Fight Club?", options: ["You do not talk about Fight Club", "Always obey Tyler", "Bare-knuckle fights only", "One fight at a time"], a: "You do not talk about Fight Club" }
        ]
    },

    tech: {
        easy: [
            { q: "What does the acronym HTML stand for?", options: ["HyperText Markup Language", "HyperTech Modern Language", "Home Tool Markup Link", "High Transfer Machine Logic"], a: "HyperText Markup Language" },
            { q: "Which language is primarily used to style web pages?", options: ["CSS", "HTML", "C++", "SQL"], a: "CSS" },
            { q: "In Python, which standard function prints text to the terminal?", options: ["print()", "echo()", "console.log()", "display()"], a: "print()" },
            { q: "Which version control system is the global standard for developers?", options: ["Git", "SVN", "Mercurial", "Perforce"], a: "Git" },
            { q: "On the web, which HTTP status code means 'Not Found'?", options: ["404", "500", "403", "301"], a: "404" },
            { q: "Which language runs natively in web browsers on the client side?", options: ["JavaScript", "Python", "PHP", "Java"], a: "JavaScript" }
        ],
        medium: [
            { q: "Who is the creator of the Linux kernel?", options: ["Linus Torvalds", "Richard Stallman", "Steve Jobs", "Bill Gates"], a: "Linus Torvalds" },
            { q: "What does the acronym API stand for in software development?", options: ["Application Programming Interface", "Advanced Program Instruction", "Automated Process Integration", "Application Protocol Index"], a: "Application Programming Interface" },
            { q: "Which major tech company created and maintains React?", options: ["Meta (Facebook)", "Google", "Microsoft", "Twitter"], a: "Meta (Facebook)" },
            { q: "What does SQL stand for in relational databases?", options: ["Structured Query Language", "Standard Question Logic", "System Query Link", "Simple Query Layout"], a: "Structured Query Language" },
            { q: "Which programming language shares its name with an Indonesian island?", options: ["Java", "Ruby", "Kotlin", "Swift"], a: "Java" },
            { q: "Which Git command records staged changes into the repository history?", options: ["git commit", "git push", "git save", "git record"], a: "git commit" }
        ],
        hard: [
            { q: "Who is credited with inventing the World Wide Web at CERN in 1989?", options: ["Tim Berners-Lee", "Vint Cerf", "Alan Turing", "Marc Andreessen"], a: "Tim Berners-Lee" },
            { q: "What does the acronym JSON stand for?", options: ["JavaScript Object Notation", "Java System Online Node", "JavaScript Open Network", "Joint Standard Object Name"], a: "JavaScript Object Notation" },
            { q: "What type of database is MongoDB?", options: ["NoSQL (document-oriented)", "Relational SQL", "Graph", "In-memory key-value"], a: "NoSQL (document-oriented)" },
            { q: "In modern JavaScript, which keyword declares a block-scoped non-reassignable variable?", options: ["const", "let", "var", "static"], a: "const" },
            { q: "Which secure protocol succeeds HTTP by encrypting traffic with TLS?", options: ["HTTPS", "SSH", "FTP", "DNSSEC"], a: "HTTPS" }
        ]
    },

    histoire: {
        easy: [
            { q: "In what year did the French Revolution begin?", options: ["1789", "1799", "1804", "1776"], a: "1789" },
            { q: "What is the largest and deepest ocean on Earth?", options: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"], a: "Pacific Ocean" },
            { q: "Which famous wall fell in 1989, marking the end of the Cold War?", options: ["The Berlin Wall", "The Great Wall of China", "Hadrian's Wall", "The Warsaw Wall"], a: "The Berlin Wall" },
            { q: "Which explorer reached the Americas in 1492?", options: ["Christopher Columbus", "Vasco da Gama", "Ferdinand Magellan", "Jacques Cartier"], a: "Christopher Columbus" },
            { q: "Which Asian country is nicknamed 'The Land of the Rising Sun'?", options: ["Japan", "China", "South Korea", "Vietnam"], a: "Japan" },
            { q: "What was the capital of the ancient Roman Empire?", options: ["Rome", "Athens", "Alexandria", "Constantinople"], a: "Rome" }
        ],
        medium: [
            { q: "What is the official capital city of Australia?", options: ["Canberra", "Sydney", "Melbourne", "Brisbane"], a: "Canberra" },
            { q: "What is the longest river flowing entirely within France?", options: ["The Loire", "The Seine", "The Rhône", "The Garonne"], a: "The Loire" },
            { q: "In which South American country is the citadel of Machu Picchu located?", options: ["Peru", "Mexico", "Bolivia", "Chile"], a: "Peru" },
            { q: "Which country has the largest land area in the world?", options: ["Russia", "Canada", "China", "United States"], a: "Russia" },
            { q: "What was France's currency before the introduction of the Euro?", options: ["The French Franc", "The Livre tournois", "The Florin", "The Écu"], a: "The French Franc" },
            { q: "Who was President of the United States for most of World War II?", options: ["Franklin D. Roosevelt", "Harry Truman", "Dwight Eisenhower", "Theodore Roosevelt"], a: "Franklin D. Roosevelt" }
        ],
        hard: [
            { q: "What is the smallest sovereign country in the world by land area?", options: ["Vatican City", "Monaco", "San Marino", "Liechtenstein"], a: "Vatican City" },
            { q: "Which famous British ocean liner sank in 1912 after hitting an iceberg?", options: ["RMS Titanic", "RMS Lusitania", "HMHS Britannic", "RMS Olympic"], a: "RMS Titanic" },
            { q: "What is the largest hot desert in the world?", options: ["The Sahara", "The Gobi Desert", "The Atacama Desert", "The Kalahari"], a: "The Sahara" },
            { q: "In what year was slavery permanently abolished in France under the Second Republic?", options: ["1848", "1794", "1802", "1865"], a: "1848" },
            { q: "Which French emperor was exiled to and died on the island of Saint Helena?", options: ["Napoleon I", "Napoleon III", "Louis-Philippe", "Charles X"], a: "Napoleon I" }
        ]
    },

    science: {
        easy: [
            { q: "Which planet in our solar system is closest to the Sun?", options: ["Mercury", "Venus", "Mars", "Neptune"], a: "Mercury" },
            { q: "What is the exact chemical formula for pure water?", options: ["H2O", "CO2", "NaCl", "O2"], a: "H2O" },
            { q: "Which vital organ pumps blood throughout the human body?", options: ["The heart", "The lungs", "The liver", "The kidneys"], a: "The heart" },
            { q: "What is the largest mammal living on Earth?", options: ["The blue whale", "The African elephant", "The sperm whale", "The whale shark"], a: "The blue whale" },
            { q: "Which universal force keeps us pulled toward the ground?", options: ["Gravity", "Magnetism", "Centrifugal force", "Inertia"], a: "Gravity" },
            { q: "How many legs does an adult spider have?", options: ["8", "6", "10", "12"], a: "8" }
        ],
        medium: [
            { q: "How many bones are in the average adult human skeleton?", options: ["206", "180", "245", "300"], a: "206" },
            { q: "Which gas makes up about 78% of Earth's atmosphere?", options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"], a: "Nitrogen" },
            { q: "Which legendary scientist formulated the theory of relativity?", options: ["Albert Einstein", "Isaac Newton", "Niels Bohr", "Galileo Galilei"], a: "Albert Einstein" },
            { q: "What is the approximate speed of light in a vacuum?", options: ["300,000 km/s", "150,000 km/s", "30,000 km/s", "1,000,000 km/s"], a: "300,000 km/s" },
            { q: "What is the largest organ by surface area and weight in the human body?", options: ["The skin", "The liver", "The intestine", "The brain"], a: "The skin" },
            { q: "Which metal, liquid at room temperature, was once used in thermometers?", options: ["Mercury", "Lead", "Zinc", "Tin"], a: "Mercury" }
        ],
        hard: [
            { q: "What is the lightest and most abundant chemical element in the universe?", options: ["Hydrogen", "Helium", "Carbon", "Oxygen"], a: "Hydrogen" },
            { q: "Which subatomic particle carries a negative electric charge?", options: ["The electron", "The proton", "The neutron", "The neutrino"], a: "The electron" },
            { q: "Which biological process lets plants convert sunlight into organic matter?", options: ["Photosynthesis", "Fermentation", "Mitosis", "Osmosis"], a: "Photosynthesis" },
            { q: "Which organelle is known as the powerhouse of the cell?", options: ["The mitochondrion", "The ribosome", "The Golgi apparatus", "The lysosome"], a: "The mitochondrion" },
            { q: "What is the standard unit of measurement for sound frequency?", options: ["Hertz (Hz)", "Decibel (dB)", "Watt (W)", "Pascal (Pa)"], a: "Hertz (Hz)" }
        ]
    },

    musique: {
        easy: [
            { q: "Which legendary singer is known worldwide as 'The King of Pop'?", options: ["Michael Jackson", "Prince", "Elvis Presley", "Freddie Mercury"], a: "Michael Jackson" },
            { q: "Which iconic British rock band wrote 'Bohemian Rhapsody'?", options: ["Queen", "The Beatles", "Led Zeppelin", "Pink Floyd"], a: "Queen" },
            { q: "How many strings does a standard classical guitar have?", options: ["6", "4", "7", "8"], a: "6" },
            { q: "Which music genre born in Jamaica was popularized globally by Bob Marley?", options: ["Reggae", "Ska", "Calypso", "Afrobeat"], a: "Reggae" },
            { q: "Which acoustic keyboard instrument traditionally has 88 keys?", options: ["The piano", "The organ", "The harpsichord", "The accordion"], a: "The piano" },
            { q: "Which famous rock band consisted of John, Paul, George, and Ringo?", options: ["The Beatles", "The Rolling Stones", "The Who", "The Doors"], a: "The Beatles" }
        ],
        medium: [
            { q: "Which composer became deaf while still writing his 9th Symphony?", options: ["Ludwig van Beethoven", "Wolfgang Amadeus Mozart", "Johann Sebastian Bach", "Frédéric Chopin"], a: "Ludwig van Beethoven" },
            { q: "Which legendary rock band wrote 'Stairway to Heaven'?", options: ["Led Zeppelin", "Deep Purple", "Black Sabbath", "The Eagles"], a: "Led Zeppelin" },
            { q: "Which three-valve brass wind instrument is iconic in jazz?", options: ["The trumpet", "The saxophone", "The clarinet", "The trombone"], a: "The trumpet" },
            { q: "Which country won the very first Eurovision Song Contest in 1956?", options: ["Switzerland", "France", "Italy", "Luxembourg"], a: "Switzerland" },
            { q: "Who sings the global hits 'Rocket Man' and 'Your Song'?", options: ["Elton John", "David Bowie", "Phil Collins", "Billy Joel"], a: "Elton John" },
            { q: "How many movements typically make up a classical symphony?", options: ["4", "3", "5", "2"], a: "4" }
        ],
        hard: [
            { q: "Who was the legendary Austrian conductor of the Berlin Philharmonic?", options: ["Herbert von Karajan", "Leonard Bernstein", "Arturo Toscanini", "Claudio Abbado"], a: "Herbert von Karajan" },
            { q: "Which bowed string instrument is slightly larger and deeper in pitch than the violin?", options: ["The viola", "The cello", "The double bass", "The mandolin"], a: "The viola" },
            { q: "Which British band released 'The Dark Side of the Moon' in 1973?", options: ["Pink Floyd", "Genesis", "King Crimson", "Yes"], a: "Pink Floyd" },
            { q: "In Italian musical terminology, what does 'Largo' mean?", options: ["Very slow and stately", "Fast and lively", "Soft and moderate", "Gradually speeding up"], a: "Very slow and stately" },
            { q: "Which virtuoso jazz trumpeter who sang 'What a Wonderful World' was nicknamed Satchmo?", options: ["Louis Armstrong", "Miles Davis", "Dizzy Gillespie", "Chet Baker"], a: "Louis Armstrong" }
        ]
    },

    culture: {
        easy: [
            { q: "Which famous French author wrote 'Les Misérables'?", options: ["Victor Hugo", "Émile Zola", "Gustave Flaubert", "Marcel Proust"], a: "Victor Hugo" },
            { q: "In ancient Greek mythology, which god ruled from the top of Mount Olympus?", options: ["Zeus", "Poseidon", "Hades", "Apollo"], a: "Zeus" },
            { q: "Which London detective living at 221B Baker Street was created by Arthur Conan Doyle?", options: ["Sherlock Holmes", "Hercule Poirot", "Arsène Lupin", "Philip Marlowe"], a: "Sherlock Holmes" },
            { q: "How many colors are traditionally listed in a rainbow?", options: ["7", "5", "8", "6"], a: "7" },
            { q: "What is the official currency of the United Kingdom?", options: ["Pound sterling", "Euro", "Dollar", "Krona"], a: "Pound sterling" },
            { q: "In which city can you see Leonardo da Vinci's 'Mona Lisa'?", options: ["Paris", "Rome", "Florence", "London"], a: "Paris" }
        ],
        medium: [
            { q: "How many letters are in the classical Greek alphabet, from Alpha to Omega?", options: ["24", "26", "22", "28"], a: "24" },
            { q: "Who wrote the dystopian surveillance novel '1984'?", options: ["George Orwell", "Aldous Huxley", "Ray Bradbury", "Philip K. Dick"], a: "George Orwell" },
            { q: "In which Shakespearean tragedy does a Danish prince ask 'To be, or not to be'?", options: ["Hamlet", "Macbeth", "Othello", "King Lear"], a: "Hamlet" },
            { q: "In which ancient civilization were the first Olympic Games held?", options: ["Greece", "Egypt", "Rome", "Persia"], a: "Greece" },
            { q: "Which Renaissance artist painted the ceiling of the Sistine Chapel?", options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Botticelli"], a: "Michelangelo" },
            { q: "Who sculpted the famous bronze statue 'The Thinker'?", options: ["Auguste Rodin", "Camille Claudel", "Antoine Bourdelle", "Donatello"], a: "Auguste Rodin" }
        ],
        hard: [
            { q: "Which mythological creature with a lion's body posed the riddle of morning, noon, and night?", options: ["The Sphinx", "The Chimera", "The Minotaur", "The Lernaean Hydra"], a: "The Sphinx" },
            { q: "Which ancient Greek philosopher was sentenced to drink hemlock in Athens in 399 BC?", options: ["Socrates", "Plato", "Aristotle", "Epicurus"], a: "Socrates" },
            { q: "Which Russian author wrote 'War and Peace' and 'Anna Karenina'?", options: ["Leo Tolstoy", "Fyodor Dostoevsky", "Anton Chekhov", "Alexander Pushkin"], a: "Leo Tolstoy" },
            { q: "In which northern Italian city is Shakespeare's 'Romeo and Juliet' set?", options: ["Verona", "Venice", "Florence", "Milan"], a: "Verona" },
            { q: "Which French classical playwright wrote 'The Misanthrope' and 'Tartuffe'?", options: ["Molière", "Jean Racine", "Pierre Corneille", "Beaumarchais"], a: "Molière" }
        ]
    },

    gastronomie: {
        easy: [
            { q: "Which country is Pizza Margherita originally from?", options: ["Italy", "Greece", "Spain", "France"], a: "Italy" },
            { q: "What is the main essential ingredient in traditional guacamole?", options: ["Avocado", "Tomato", "Cucumber", "Green pepper"], a: "Avocado" },
            { q: "Which alcoholic beverage is made exclusively from fermented grapes?", options: ["Wine", "Beer", "Cider", "Sake"], a: "Wine" },
            { q: "Which iconic Japanese dish pairs vinegared rice with raw fish?", options: ["Sushi", "Ramen", "Gyoza", "Tempura"], a: "Sushi" },
            { q: "Which orchard fruit is used as the base to make traditional cider?", options: ["Apple", "Pear", "Grape", "Cherry"], a: "Apple" },
            { q: "Which famous sauce is made from mayonnaise mixed with chopped herbs and capers?", options: ["Tartar sauce", "Béchamel", "Hollandaise", "Vinaigrette"], a: "Tartar sauce" }
        ],
        medium: [
            { q: "From which country does the croissant historically descend via the kipferl?", options: ["Austria", "France", "Germany", "Switzerland"], a: "Austria" },
            { q: "Which traditional Swiss cheese is famous for its large holes?", options: ["Emmental", "Gruyère", "Comté", "Appenzeller"], a: "Emmental" },
            { q: "Which vegetable makes people cry when sliced due to volatile sulfur compounds?", options: ["Onion", "Shallot", "Leek", "Garlic"], a: "Onion" },
            { q: "Which clear distilled spirit is iconic in Russia and Poland?", options: ["Vodka", "Gin", "Rum", "Tequila"], a: "Vodka" },
            { q: "Which prized gourmet mushroom is nicknamed the 'black diamond'?", options: ["Black truffle", "Porcini", "Morel", "Chanterelle"], a: "Black truffle" },
            { q: "Which grain is the traditional base for making Italian pasta?", options: ["Durum wheat", "Soft wheat", "Rye", "Spelt"], a: "Durum wheat" }
        ],
        hard: [
            { q: "Which precious spice harvested from crocus stigmas is the most expensive by weight?", options: ["Saffron", "Bourbon vanilla", "Cardamom", "Clove"], a: "Saffron" },
            { q: "From which Italian region does traditional Bolognese ragù originate?", options: ["Emilia-Romagna", "Tuscany", "Lombardy", "Piedmont"], a: "Emilia-Romagna" },
            { q: "Which classic Cuban cocktail combines white rum, fresh mint, lime, and soda water?", options: ["Mojito", "Daiquiri", "Piña Colada", "Caipirinha"], a: "Mojito" },
            { q: "What is the culinary term for cooking food sealed in a pouch at low temperature in water?", options: ["Sous vide", "Braising", "Poaching", "Confit"], a: "Sous vide" },
            { q: "Which South American bean with almond and vanilla notes is used in fine desserts?", options: ["Tonka bean", "Cocoa bean", "Nutmeg", "Star anise"], a: "Tonka bean" }
        ]
    }
};
