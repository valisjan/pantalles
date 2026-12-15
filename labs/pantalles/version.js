export const PANTALLES_VERSION = '1.11.2';

export const PANTALLES_RELEASES = [
  {
    version: '1.11.2',
    date: '15 de desembre de 2026',
    changes: [
      'El trineu del Pare Noel porta quatre rens.',
      'La neu no cau tota igual: cristalls grossos i ràpids a prop, flocs mitjans i, al fons, punts petits i lents. Cada floc va a la seva velocitat.',
      'L’estrella de Betlem és més amunt, al cel, i ja no tapa «Actualització automàtica» al final del full.',
    ],
  },
  {
    version: '1.11.1',
    date: '14 de desembre de 2026',
    changes: [
      'Els Reis d’Orient caminen: entren per l’esquerra movent les potes i arriben fins al punt que toca aquell dia; s’hi queden uns 40 segons, s’esvaeixen i tornen a començar. Com més a prop del 6 de gener, més lluny arriben.',
      'El Pare Noel passa cada 45 segons.',
    ],
  },
  {
    version: '1.11.0',
    date: '14 de desembre de 2026',
    changes: [
      'El Pare Noel, amb el trineu i dos rens, travessa la pantalla sota la garlanda de tant en tant, fins al dia de Nadal.',
      'Els Reis d’Orient en camell caminen pel peu de la pantalla cap a l’estrella de Betlem: cada dia s’hi acosten una mica, com les figures del betlem, i hi arriben el 6 de gener.',
      'Són siluetes d’un sol color (blau marí al tema clar, daurades al fosc), mai vermelles ni verdes, i no capten cap toc. Al final del full queda espai perquè els Reis no tapin la darrera hora.',
    ],
  },
  {
    version: '1.10.2',
    date: '14 de desembre de 2026',
    changes: [
      'La neu i els llums de Nadal ja no s’aturen quan algú toca la pantalla o baixa pel full.',
    ],
  },
  {
    version: '1.10.1',
    date: '14 de desembre de 2026',
    changes: [
      'La decoració de Nadal es veu més: la garlanda de llums queda fixa a dalt de tot i no desapareix en baixar pel full, i la barra de les hores s’hi posa a sota.',
      'La neu cau per tota la pantalla, amb cristalls i flocs que es noten també en el tema clar; és lenta i una mica transparent perquè el full es llegeixi igual, i no capta cap toc.',
      'L’estrella daurada del logotip és més gran.',
    ],
  },
  {
    version: '1.10.0',
    date: '14 de desembre de 2026',
    changes: [
      'Decoració de Nadal, sola cada any de l’1 de desembre al 7 de gener: una garlanda de llums i neu suau a la capçalera, una estrella daurada i estels discrets al fons. Fa servir daurat, blanc i blau, mai vermell ni verd, i no va mai damunt de les hores.',
      'Els dies sense full (vacances, cap de setmana), la pantalla diu «Bon Nadal i bon any» (al gener, «Bon any») a sobre del rellotge.',
      'La neu i els llums s’aturen mentre algú toca la pantalla. Una pantalla concreta pot prescindir de la decoració afegint ?decoracio=cap a la seva adreça.',
    ],
  },
  {
    version: '1.9.1',
    date: '4 de novembre de 2026',
    changes: [
      'Fora el resum de dalt (sense cobrir, guàrdies i absències): la barra de les hores ja ho diu per a cada hora.',
      'A la tarda, quan es mostra el full de demà, ja no surt cap franja d’avís: ho diuen l’etiqueta del rellotge («Full de demà») i la data de la capçalera. Sota la capçalera només hi ha franges quan algú ha escrit un missatge.',
      'Cada absència és una targeta separada: es distingeix bé on acaba un docent i on comença el següent, i l’observació queda dins de la targeta del seu docent.',
    ],
  },
  {
    version: '1.9.0',
    date: '4 de novembre de 2026',
    changes: [
      'El color de cada hora diu si cal substituir algú: vermell si n’hi ha alguna per cobrir (encara sense ningú o ja assignada) i verd si no cal, encara que hi hagi absències (codocència, el grup torna amb el seu docent, absència en una guàrdia o guàrdia no realitzada). Ho diuen igual la barra, la insígnia i la capçalera de cada hora.',
      'Cada hora indica quantes absències i quantes substitucions té: «3 absències · 1 substitució» o «2 absències · cap substitució».',
      'Les guàrdies que encara no té ningú surten en vermell ple, i la franja de cada fila segueix el mateix criteri: vermella si algú substitueix, verda si no cal.',
      'L’avís general del dia que posa la cap d’estudis a Guàrdies surt a la barra fixa del full (no marxa en baixar per les hores) i, a les altres vistes, sota la capçalera.',
    ],
  },
  {
    version: '1.8.0',
    date: '25 d’octubre de 2026',
    changes: [
      'A partir de les 15:00, i el cap de setmana, el quiosc mostra el full del dia lectiu següent tan bon punt es publica, amb un avís que ho diu. «Avui» continua portant al d’avui.',
      'Els anuncis poden ser informatius, importants (ambre) o urgents (vermell). El text es centra, la lletra s’adapta a la llargada i, si són programats, diuen fins quan es veuen.',
      'Les hores acabades es continuen llegint bé: només la capçalera grisa indica que ja han passat.',
      'La barra explica què vol dir el color de cada hora: sense guàrdies, cobertes o en falten.',
    ],
  },
  {
    version: '1.7.0',
    date: '22 d’octubre de 2026',
    changes: [
      'La vista prèvia de la gestió mostra la pantalla amb la seva proporció real, vertical o horitzontal, tal com es veurà al televisor.',
      'Quan la barra de guàrdies per hora queda fixa a dalt, té un fons de banda a banda: el full ja no s’hi veu per sota.',
      'En els televisors apaïsats, els noms, els grups i les franges horàries són més grans per llegir-los de lluny.',
      'Al pati destaca el nom de qui hi ha a cada zona, i les zones ocupen tota l’amplada.',
      'Menys repeticions: el títol de cada hora és la seva franja horària, el nom de qui fa la guàrdia ja no porta la G i la barra mostra només el nombre de guàrdies.',
      'Quan no queda cap guàrdia sense cobrir, el resum ho diu: «totes cobertes».',
      'Un dia sense full publicat, la pantalla fa de rellotge, amb l’hora i la data ben grans.',
    ],
  },
  {
    version: '1.6.0',
    date: '22 d’octubre de 2026',
    changes: [
      'La barra de guàrdies per hora surt sempre a dalt, també a les pantalles verticals, igual que a la vista prèvia de la gestió: ja no baixa a mitja pantalla quan hi ha poques guàrdies.',
      'Cada hora indica en ambre quantes guàrdies queden sense cobrir, com al full de guàrdies.',
      'Les hores sense absències es mostren com una línia discreta perquè destaquin les que tenen feina.',
      'Les observacions de cada absència, de l’hora i del pati surten amb la seva etiqueta, sempre de la mateixa mida.',
      'En baixar pel full, la barra porta un rellotge; a dalt no es repeteix, perquè ja hi ha el de la capçalera.',
    ],
  },
  {
    version: '1.5.0',
    date: '28 de setembre de 2026',
    changes: [
      'Es distingeix qui es fa càrrec de cada grup: «Guàrdia» (amb la G), «Queden amb» quan hi ha codocència i «Alliberat/ada» quan el grup del docent és de sortida, cadascun amb el seu color.',
    ],
  },
  {
    version: '1.4.0',
    date: '28 de setembre de 2026',
    changes: [
      'El quiosc s’actualitza sol quan es publica una versió nova, sempre en un moment en què ningú no el toca.',
      'Recàrrega diària a les 6.30, abans de les classes, perquè els ordinadors antics funcionin àgils tot el dia.',
      'Mantenir premut el rellotge 3 segons recarrega la pantalla sense teclat.',
    ],
  },
  {
    version: '1.3.0',
    date: '28 de setembre de 2026',
    changes: [
      'Cada hora es distingeix d’un cop d’ull: número de l’hora destacat i franja horària a cada targeta i a la barra de guàrdies per hora.',
      'L’hora en curs mostra quants minuts en queden, amb una barra de progrés i un punt que batega.',
      'El professorat que cobreix una guàrdia apareix com a «Professorat de guàrdia», amb una G si és de guàrdia o «Alliberat/ada» si ho és per una sortida.',
      'Animacions suaus en canviar de dia o de vista, en aparèixer una absència nova i en actualitzar-se el resum.',
      'Les franges horàries es mostren sempre una sota l’altra i a tota l’amplada, en qualsevol pantalla.',
    ],
  },
  {
    version: '1.2.0',
    date: '28 de setembre de 2026',
    changes: [
      'Programació de vistes: sempre o en un moment concret (un dia, uns quants dies, unes hores o cada setmana), amb accessos ràpids per mostrar-la ara.',
      'Una vista programada pot ocupar tota la pantalla mentre dura o alternar-se amb les altres.',
      'Nova vista «Anunci»: text gran a pantalla completa per a avisos puntuals.',
      'Ús tàctil: mentre algú toca la pantalla no canvia de vista ni es desplaça sola; al cap de 90 s torna a l’estat normal.',
      'Selector de vistes a la pantalla i avís clar quan es mira un altre dia.',
      'En pantalles verticals, els controls tàctils queden a baix, a l’abast de la mà.',
    ],
  },
  {
    version: '1.1.0',
    date: '28 de setembre de 2026',
    changes: [
      'Nou disseny, amb la mateixa imatge, tipografia i colors que Guàrdies.',
      'Resum del dia: guàrdies sense cobrir, guàrdies, absències i grups fora.',
      'Cada cobertura mostra el seu estat: preassignació, queda amb el grup, torna al seu grup, no realitzada o sense cobrir.',
      'Les hores ja passades s’atenuen i, en pantalles apaïsades grans, el dia es mostra en dues columnes.',
      'La pantalla passa sola al dia següent a mitjanit.',
      'Menú d’aplicacions i accés directe al quiosc a la barra de gestió.',
    ],
  },
  {
    version: '1.0.0',
    date: '15 de setembre de 2026',
    changes: [
      'Primera versió independent de Pantalles.',
      'Desplegament propi sense deixar de compartir les dades de Guàrdies.',
      'Configuració més senzilla, amb les opcions agrupades per contingut, avís i aparença.',
      'Accés directe al quiosc i navegació entre les aplicacions del centre.',
    ],
  },
  {
    version: '0.9.0',
    date: '12–13 de setembre de 2026',
    changes: [
      'Primera versió de prova de les pantalles informatives.',
      'Vistes de Guàrdies, Google Drive i Canva.',
      'Reproducció automàtica i selecció d’una vista fixa.',
      'Controls tàctils de data i mida del text.',
    ],
  },
];
