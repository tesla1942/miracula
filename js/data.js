// ============================================================
// SACRED PRAYERS (LATIN & ARAMAIC TRANSLATIONS)
// ============================================================
const SACRED_TRANSLATIONS = {
  la: {
    name: "Latina",
    padre_nuestro: {
      title: "Pater Noster (Latín)",
      text: "Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum cotidianum da nobis hodie, et dimitte nobis debita nostra sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen."
    },
    ave_maria: {
      title: "Ave Maria (Latín)",
      text: "Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen."
    },
    gloria: {
      title: "Gloria Patri (Latín)",
      text: "Gloria Patri, et Filio, et Spiritui Sancto. Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen."
    }
  },
  arc: {
    name: "Arameo",
    padre_nuestro: {
      title: "Abun dbašmayo (Padre Nuestro en Arameo)",
      text: "Abun dbašmayo, netqadaš šmokh. Tithe malkuthokh. Nehwe sebyonokh aykano dbašmayo oph bar'o. Hab lan laḥmo dsunqonan yawmono. Wašbuq lan ḥawbayn wayḥtohayn aykano doph ḥnan šbaqn lḥayobayn. Wlo ta'lan lnesyuno elo paso lan men bišo. Metul ddilokh hi malkutho wḥaylo wtešbuḥto l'olam 'olmin. Amin."
    },
    ave_maria: {
      title: "Shlomlekh Maryam (Ave María en Arameo)",
      text: "Shlomlekh Maryam, malyath taybutho, Moran 'amekhi. Mbarakhto at benšé wambarakh hu phiro dkarsekhi Yešua'. Mart Maryam, emeh d-Aloho, sali ḥlopayn ḥatoyé hošo wabsho'ath mawtan. Amin."
    },
    gloria: {
      title: "Shubḥo l-Abo (Gloria en Arameo)",
      text: "Shubḥo l-Abo wal-Bro wal-Ruḥo d-Qudšo, men 'olam wadamo l-'olam 'olmin. Amin."
    }
  }
};

const MIRACLES_DATA = [
  {
    id: 1, name: "Milagro de Lanciano", year: 750, century: "VIII",
    location: "Lanciano", country: "Italia", countryFlag: "🇮🇹",
    lat: 42.2301, lng: 14.3906,
    image: "img/miracle-lanciano.webp",
    gradient: "linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 50%, #4a2c6a 100%)",
    icon: "fa-church",
    videoUrl: "https://www.youtube.com/embed/videoseries?list=PLpTxcov2n4Ld2_a29Xo7NqK5hH9sZfL4p",
    videoSearch: "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Lanciano+documental",
    shortDesc: "La hostia se transformó en carne y el vino en sangre. Los análisis científicos confirmaron que se trata de tejido cardíaco humano del grupo AB.",
    fullDesc: "En el año 750 d.C., en la iglesia de San Francesco en Lanciano, un monje basilio que dudaba de la presencia real de Cristo en la Eucaristía celebraba la Santa Misa. En el momento de la consagración, la hostia se convirtió en un trozo de carne viva y el vino se transformó en sangre viva, que luego se coaguló en cinco grumos irregulares.\n\nEn 1970, los análisis fueron efectuados por el Prof. Odoardo Linoli, jefe del servicio de anatomía patológica del hospital de Arezzo. Los resultados fueron asombrosos: La carne es verdadera carne humana. La sangre es verdadera sangre humana. La carne es un corazón completo en su estructura esencial. La carne y la sangre tienen el mismo grupo sanguíneo: AB. En la sangre se encontraron proteínas en la misma proporción que en sangre fresca normal.",
    scientificEvidence: "Análisis del Prof. Odoardo Linoli (1970-71): Carne = miocardio. Sangre tipo AB. Proteínas como en sangre fresca. Validado por la OMS en 1973.",
    source: "Archivos de la Iglesia de San Francesco, Lanciano",
    tags: ["científicamente comprobado", "tejido cardíaco", "sangre AB"],
    likes: 1247,
    comments: [
      { id: 1, user: "María García", avatar: "MG", text: "Visité Lanciano en 2019. Es una experiencia que cambia la vida.", date: "2024-03-15", likes: 45 },
      { id: 2, user: "Carlos Mendoza", avatar: "CM", text: "Lo más impresionante es que la OMS validó los resultados. La fe y la ciencia no se contradicen.", date: "2024-05-22", likes: 32 }
    ]
  },
  {
    id: 2, name: "Milagro de Buenos Aires", year: 1996, century: "XX",
    location: "Buenos Aires", country: "Argentina", countryFlag: "🇦🇷",
    lat: -34.6037, lng: -58.3816,
    image: "img/miracle-buenosaires.webp",
    gradient: "linear-gradient(135deg, #0a1628 0%, #1b3a5c 50%, #2c5f8a 100%)",
    icon: "fa-flask",
    videoSearch: "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Buenos+Aires+Bergoglio",
    shortDesc: "Una hostia descartada se transformó en tejido muscular cardíaco humano. El Dr. Frederick Zugibe la identificó sin saber su origen.",
    fullDesc: "El 18 de agosto de 1996, en la parroquia de Santa María en Buenos Aires, una hostia consagrada descartada fue colocada en agua dentro del tabernáculo. El 26 de agosto, la hostia se había transformado en una sustancia sanguinolenta.\n\nEl entonces Arzobispo Jorge Mario Bergoglio (actual Papa Francisco) ordenó análisis científicos. En 1999, el Dr. Frederick Zugibe, célebre cardiólogo forense de Nueva York, determinó —sin conocer el origen de la muestra— que era tejido muscular del ventrículo izquierdo del corazón humano, con glóbulos blancos intactos indicando que el corazón estaba vivo.",
    scientificEvidence: "Dr. Frederick Zugibe (1999): Miocardio del ventrículo izquierdo. Glóbulos blancos intactos (corazón vivo). Signos de estrés severo.",
    source: "Archidiócesis de Buenos Aires — Investigación ordenada por Card. Bergoglio",
    tags: ["análisis forense", "Papa Francisco", "ventrículo izquierdo"],
    likes: 983,
    comments: [
      { id: 3, user: "Juan Pablo Rivas", avatar: "JR", text: "¡Increíble que el Papa Francisco fue quien ordenó la investigación!", date: "2024-01-10", likes: 28 }
    ]
  },
  {
    id: 3, name: "Milagro de Orvieto-Bolsena", year: 1263, century: "XIII",
    location: "Bolsena / Orvieto", country: "Italia", countryFlag: "🇮🇹",
    lat: 42.6441, lng: 11.9859,
    image: "img/miracle-bolsena.webp",
    gradient: "linear-gradient(135deg, #1a0f0a 0%, #4a2612 50%, #7a3d1a 100%)",
    icon: "fa-landmark",
    videoSearch: "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Bolsena+Orvieto",
    shortDesc: "La hostia sangró sobre el corporal durante la Misa. Este milagro originó la fiesta del Corpus Christi en toda la Iglesia.",
    fullDesc: "En 1263, un sacerdote bohemio llamado Pedro de Praga, que dudaba de la transustanciación, celebraba Misa en Bolsena. Durante la consagración, la hostia comenzó a sangrar sobre el corporal.\n\nEl Papa Urbano IV instituyó la Solemnidad del Corpus Christi para toda la Iglesia y encargó a Santo Tomás de Aquino la composición del oficio litúrgico. La Catedral de Orvieto fue construida específicamente para albergar el corporal ensangrentado.",
    scientificEvidence: "El corporal original con manchas de sangre se conserva en la Catedral de Orvieto, construida entre 1290 y 1607 para custodiar esta reliquia.",
    source: "Bula 'Transiturus de hoc mundo' del Papa Urbano IV (1264)",
    tags: ["Corpus Christi", "corporal ensangrentado", "Santo Tomás de Aquino"],
    likes: 876,
    comments: [
      { id: 4, user: "Ana Sofía Torres", avatar: "AT", text: "La Catedral de Orvieto es espectacular. No sabía que fue construida por este milagro.", date: "2024-04-18", likes: 19 }
    ]
  },
  {
    id: 4, name: "Milagro de Santarém", year: 1247, century: "XIII",
    location: "Santarém", country: "Portugal", countryFlag: "🇵🇹",
    lat: 39.2369, lng: -8.6868,
    image: "img/miracle-santarem.webp",
    gradient: "linear-gradient(135deg, #0a1a0f 0%, #1a3a2a 50%, #2a5a3a 100%)",
    icon: "fa-cross",
    videoSearch: "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Santarem+Portugal",
    shortDesc: "Una hostia robada comenzó a sangrar profusamente. La sangre se conserva líquida hasta hoy en la Iglesia del Milagro.",
    fullDesc: "En 1247, en Santarém, una mujer robó una hostia consagrada para entregarla a una hechicera. Mientras caminaba, la hostia comenzó a sangrar profusamente. Asustada, la guardó en un arcón de su dormitorio.\n\nDurante la noche, una luz brillante emanó del arcón. La sangre fue recogida en una ampolla de cera de abeja, donde se conserva líquida hasta el día de hoy, después de más de 7 siglos.",
    scientificEvidence: "La sangre se conserva líquida dentro de la ampolla desde 1247. Múltiples exámenes han verificado la autenticidad.",
    source: "Archivos de la Iglesia del Santo Milagro, Santarém",
    tags: ["sangre líquida", "peregrinación", "siglo XIII"],
    likes: 654,
    comments: []
  },
  {
    id: 5, name: "Milagro de Sokółka", year: 2008, century: "XXI",
    location: "Sokółka", country: "Polonia", countryFlag: "🇵🇱",
    lat: 53.4050, lng: 23.4989,
    image: "img/miracle-sokolka.webp",
    gradient: "linear-gradient(135deg, #0f0a1e 0%, #2a1a4a 50%, #3d2a6a 100%)",
    icon: "fa-microscope",
    videoSearch: "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Sokolka+Polonia",
    shortDesc: "Una hostia colocada en agua se transformó en tejido del miocardio humano, confirmado por dos patólogos independientes y publicado en revistas peer-reviewed.",
    fullDesc: "El 12 de octubre de 2008, en Sokółka (Polonia), una hostia que cayó al suelo fue colocada en agua. Una mancha roja apareció en la hostia, firmemente unida al pan.\n\nDos histopatólogas independientes de la Universidad de Białystok concluyeron que la muestra contenía fragmentos de miocardio entrelazados de manera inseparable con la estructura del pan, algo que ninguna mano humana podría fabricar. Los resultados fueron publicados en revistas científicas peer-reviewed.",
    scientificEvidence: "Prof. Sobaniec-Łotowska y Prof. Sulkowski (2009): Miocardio humano entrelazado con fibras de pan ázimo. Publicado en revista peer-reviewed. Imposible de fabricar artificialmente.",
    source: "Archidiócesis de Białystok — Curia Metropolitana",
    tags: ["peer-reviewed", "miocardio", "siglo XXI"],
    likes: 1102,
    comments: [
      { id: 5, user: "Piotr Kowalski", avatar: "PK", text: "Soy de Polonia y este milagro fue un evento enorme aquí.", date: "2024-02-28", likes: 37 },
      { id: 6, user: "Dr. Elena Ruiz", avatar: "ER", text: "Como médica, lo que más me impacta es que el tejido cardíaco está entrelazado con las fibras del pan.", date: "2024-06-01", likes: 56 }
    ]
  },
  {
    id: 6, name: "Milagro de Tixtla", year: 2006, century: "XXI",
    location: "Tixtla de Guerrero", country: "México", countryFlag: "🇲🇽",
    lat: 17.5667, lng: -99.3936,
    image: "img/miracle-tixtla.webp",
    gradient: "linear-gradient(135deg, #1a0a0a 0%, #3a1a1a 50%, #5a2a2a 100%)",
    icon: "fa-vial",
    videoSearch: "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Tixtla+Guerrero",
    shortDesc: "Una hostia emanó una sustancia rojiza. Los análisis revelaron sangre humana tipo AB con hemoglobina y glóbulos blancos vivos.",
    fullDesc: "El 21 de octubre de 2006, durante la Misa en Tixtla de Guerrero, una hostia comenzó a emanar una sustancia rojiza. Los análisis del Dr. Ricardo Castañón Gómez revelaron: sangre tipo AB (mismo grupo que Lanciano, Buenos Aires y la Sábana Santa), hemoglobina presente, glóbulos blancos vivos al momento del análisis, y ADN humano masculino.\n\nEl milagro fue reconocido oficialmente por la Diócesis de Chilpancingo-Chilapa.",
    scientificEvidence: "Dr. Ricardo Castañón: Sangre tipo AB. Glóbulos blancos vivos. ADN humano masculino. Mismo grupo sanguíneo que Lanciano y la Sábana Santa.",
    source: "Diócesis de Chilpancingo-Chilapa, México",
    tags: ["sangre tipo AB", "glóbulos vivos", "ADN humano"],
    likes: 789,
    comments: [
      { id: 7, user: "Padre Miguel Ángel", avatar: "PM", text: "Todos los milagros eucarísticos muestran sangre tipo AB, el mismo de la Sábana Santa. ¿Coincidencia?", date: "2024-07-12", likes: 42 }
    ]
  },
  {
    id: 7, name: "Milagro de Ámsterdam", year: 1345, century: "XIV",
    location: "Ámsterdam", country: "Países Bajos", countryFlag: "🇳🇱",
    lat: 52.3676, lng: 4.9041,
    image: "img/miracle-amsterdam.webp",
    gradient: "linear-gradient(135deg, #0a1520 0%, #1a3040 50%, #2a4a60 100%)",
    icon: "fa-fire",
    videoSearch: "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Amsterdam",
    shortDesc: "Una hostia sobrevivió intacta a un incendio. Originó la procesión silenciosa más antigua de Europa y la corona del escudo de Ámsterdam.",
    fullDesc: "En 1345, en Ámsterdam, una hostia fue encontrada intacta entre las cenizas de un fuego. La hostia regresó misteriosamente dos veces a la casa del enfermo.\n\nEste milagro convirtió a Ámsterdam en lugar de peregrinación. La procesión silenciosa ('Stille Omgang') se celebra desde 1881. La corona imperial del escudo de armas fue concedida por el emperador Maximiliano I en 1489.",
    scientificEvidence: "Documentación histórica extensiva. La Stille Omgang se celebra anualmente desde 1881. Corona imperial en el escudo de Ámsterdam otorgada en relación al milagro.",
    source: "Archivos históricos de la ciudad de Ámsterdam",
    tags: ["fuego", "procesión", "escudo de Ámsterdam"],
    likes: 543,
    comments: []
  },
  {
    id: 8, name: "Milagro de Legnica", year: 2013, century: "XXI",
    location: "Legnica", country: "Polonia", countryFlag: "🇵🇱",
    lat: 51.2070, lng: 16.1619,
    image: "img/miracle-legnica.webp",
    gradient: "linear-gradient(135deg, #0f1a0a 0%, #1a3a1a 50%, #2a5a2a 100%)",
    icon: "fa-dna",
    videoSearch: "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Legnica+Polonia",
    shortDesc: "Una hostia en agua desarrolló una mancha roja identificada como tejido del músculo cardíaco humano con signos de agonía.",
    fullDesc: "El 25 de diciembre de 2013, en Legnica (Polonia), una hostia colocada en agua desarrolló una mancha roja. El Departamento de Medicina Forense de Wrocław confirmó que contenía fragmentos de miocardio con alteraciones compatibles con agonía.\n\nEn 2016, el obispo Kiernikowski reconoció oficialmente el carácter sobrenatural del evento y ordenó la exposición de la reliquia para veneración.",
    scientificEvidence: "Medicina Forense de Wrocław (2014): Músculo estriado similar al miocardio. Alteraciones de agonía. Reconocido oficialmente en 2016.",
    source: "Diócesis de Legnica — Comunicado del Obispo Kiernikowski (2016)",
    tags: ["medicina forense", "músculo cardíaco", "reconocido oficialmente"],
    likes: 621,
    comments: [
      { id: 8, user: "Tomasz Nowak", avatar: "TN", text: "Es impactante que estos milagros sigan ocurriendo en el siglo XXI.", date: "2024-08-05", likes: 24 }
    ]
  }
,
  {
  "id": 9,
  "name": "Milagro de Daroca (Los Corporales)",
  "year": 1239,
  "century": "XIII",
  "location": "Daroca, Zaragoza",
  "country": "España",
  "countryFlag": "🇪🇸",
  "lat": 41.1158,
  "lng": -1.4164,
  "image": "img/miracle-daroca.webp",
  "gradient": "linear-gradient(135deg, #2b1100 0%, #4a2100 50%, #733700 100%)",
  "icon": "fa-shield-halved",
  "videoUrl": "https://www.youtube.com/embed/videoseries?list=PLpTxcov2n4Ld2_a29Xo7NqK5hH9sZfL4p",
  "videoSearch": "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Daroca",
  "shortDesc": "Durante la reconquista, seis hostias consagradas envueltas en un corporal sangraron milagrosamente al ser atacadas por tropas enemigas.",
  "fullDesc": "En 1239, durante la batalla del castillo de Chío en Teruel, las tropas cristianas se preparaban para la comunión. Un ataque sorpresa obligó al sacerdote don Mateo Martínez a envolver apresuradamente seis formas consagradas en los corporales y esconderlas entre unos peñascos.\n\nTras rechazar el ataque, al abrir los corporales encontraron que las seis hostias estaban empapadas en sangre fresca adheridas a la tela blanca. Los corporales con las manchas de sangre se conservan intactos en la Basílica de Santa María de Daroca.",
  "scientificFindings": [
    "Las manchas de sangre humana permanecen indelebles en el tejido de lino medieval tras casi 800 años.",
    "Análisis cromatográficos confirman la presencia de hemoglobina y componentes hemáticos auténticos.",
    "Venerado ininterrumpidamente desde el siglo XIII con múltiples bulas papales."
  ],
  "verified": true,
  "tags": [
    "medieval",
    "sangre",
    "España",
    "corporal"
  ]
},
  {
  "id": 10,
  "name": "Milagro de Siena",
  "year": 1730,
  "century": "XVIII",
  "location": "Siena, Toscana",
  "country": "Italia",
  "countryFlag": "🇮🇹",
  "lat": 43.3188,
  "lng": 11.3308,
  "image": "img/miracle-siena.webp",
  "gradient": "linear-gradient(135deg, #1b1a03 0%, #383404 50%, #5a5408 100%)",
  "icon": "fa-bread-slice",
  "videoUrl": "https://www.youtube.com/embed/videoseries?list=PLpTxcov2n4Ld2_a29Xo7NqK5hH9sZfL4p",
  "videoSearch": "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Siena",
  "shortDesc": "300 hostias consagradas robadas y recuperadas permanecen totalmente incorruptas, frescas y con olor a pan recién horneado desde 1730.",
  "fullDesc": "El 14 de agosto de 1730, ladrones profanaron la basílica de San Francisco en Siena y robaron el copón con las hostias consagradas. Tres días después, las formas aparecieron en la alcancía de limosnas de la iglesia de Santa María in Provenzano.\n\nDado que estaban polvorientas, los franciscanos decidieron no consumirlas y conservarlas selladas. Con el paso de décadas y siglos, mientras cualquier pan ácimo se pudre o apolilla en pocos meses, las hostias de Siena se mantienen absolutamente perfectas, frescas e incorruptas.",
  "scientificFindings": [
    "Comisiones científicas de 1914, 1922 y 1950 (encabezadas por químicos y biólogos) confirmaron que las partículas están intactas.",
    "No presentan moho, bacterias, parásitos ni degradación química de harina y almidón.",
    "La incorrupción perpetua de materia orgánica perecedera desafía todas las leyes físicas y biológicas conocidas."
  ],
  "verified": true,
  "tags": [
    "moderno",
    "incorruptas",
    "Italia",
    "Siena"
  ]
},
  {
  "id": 11,
  "name": "Milagro de Betania",
  "year": 1991,
  "century": "XX",
  "location": "Cúa, Miranda",
  "country": "Venezuela",
  "countryFlag": "🇻🇪",
  "lat": 10.1586,
  "lng": -66.8833,
  "image": "img/miracle-betania.webp",
  "gradient": "linear-gradient(135deg, #02231c 0%, #064034 50%, #0b6352 100%)",
  "icon": "fa-dove",
  "videoUrl": "https://www.youtube.com/embed/videoseries?list=PLpTxcov2n4Ld2_a29Xo7NqK5hH9sZfL4p",
  "videoSearch": "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Betania+Venezuela",
  "shortDesc": "Durante la Misa del 8 de diciembre de 1991, la hostia comenzó a sangrar espontáneamente en manos del sacerdote frente a los peregrinos.",
  "fullDesc": "En el Santuario de Betania (Venezuela), durante la misa de la Inmaculada Concepción celebrada por el padre Otty Ossa Aristizábal, al partir la hostia en dos partes, una de ellas empezó a brotar sangre viva en su centro, creando una aureola roja pulsante.\n\nEl obispo local monseñor Pío Bello Ricardo envió la muestra a laboratorios forenses en Caracas para su minucioso peritaje científico bajo estricta cadena de custodia.",
  "scientificFindings": [
    "Pruebas hematológicas en Caracas determinaron sangre humana viva del grupo AB (el mismo de Lanciano y Sábana Santa).",
    "El ADN analizado corresponde a un varón del Medio Oriente.",
    "El obispo diocesano declaró oficialmente el milagro eucarístico como auténtico en 1992."
  ],
  "verified": true,
  "tags": [
    "moderno",
    "sangre",
    "Venezuela",
    "América"
  ]
},
  {
  "id": 12,
  "name": "Milagro de Chirattakonam",
  "year": 2001,
  "century": "XXI",
  "location": "Chirattakonam, Kerala",
  "country": "India",
  "countryFlag": "🇮🇳",
  "lat": 8.5241,
  "lng": 76.9366,
  "image": "img/miracle-chirattakonam.webp",
  "gradient": "linear-gradient(135deg, #240a2b 0%, #3d1449 50%, #602373 100%)",
  "icon": "fa-sun",
  "videoUrl": "https://www.youtube.com/embed/videoseries?list=PLpTxcov2n4Ld2_a29Xo7NqK5hH9sZfL4p",
  "videoSearch": "https://www.youtube.com/results?search_query=Milagro+Eucaristico+de+Chirattakonam+India",
  "shortDesc": "En la hostia consagrada expuesta en la custodia apareció nítidamente el rostro coronado de espinas de Jesús sufriente.",
  "fullDesc": "El 28 de abril de 2001, en la iglesia de Santa María en Chirattakonam (India), el párroco fray Johnson Karoor expuso el Santísimo Sacramento para la adoración. Al cabo de unos momentos, notó tres manchas rojizas en la Sagrada Hostia.\n\nDías después, el 5 de mayo, las manchas se organizaron con precisión milimétrica formando el rostro sufriente de Cristo con su corona de espinas. Cientos de personas hicieron fila para contemplar el rostro grabado en la hostia.",
  "scientificFindings": [
    "El arzobispo Cyril Mar Baselice instituyó una comisión de investigación teológica y científica.",
    "La imagen no fue pintada ni manipulada artificialmente; está impresa en la propia sustancia del pan ácimo.",
    "Se conserva en la custodia y es centro de peregrinación eucarística internacional en Asia."
  ],
  "verified": true,
  "tags": [
    "moderno",
    "rostro",
    "India",
    "Asia",
    "siglo XXI"
  ]
}
];

// Eventos del Vaticano & Jubileo
const VATICAN_EVENTS_DATA = [
  {
    id: 1,
    badge: "HISTÓRICO",
    title: "Canonización de San Carlo Acutis y Pier Giorgio Frassati",
    date: "7 de Septiembre",
    location: "Plaza de San Pedro, Ciudad del Vaticano",
    desc: "El primer santo millennial gamer y programador es elevado a los altares junto a Pier Giorgio Frassati ante cientos de miles de jóvenes peregrinos.",
    icon: "fa-crown",
    linkText: "Ver cobertura Vaticano",
    linkUrl: "https://www.vaticannews.va/es.html"
  },
  {
    id: 2,
    badge: "MUNDIAL",
    title: "Jubileo de los Jóvenes (Encuentro Global)",
    date: "28 Julio – 3 Agosto",
    location: "Roma & Tor Vergata, Italia",
    desc: "El mega festival de juventud más grande del Año Santo: peregrinación de Puertas Santas, conciertos, vigilia y misa multitudinaria con más de 1 millón de jóvenes.",
    icon: "fa-users-rays",
    linkText: "Info e inscripciones",
    linkUrl: "https://www.iubilaeum2025.va/es.html"
  },
  {
    id: 3,
    badge: "DIGITAL",
    title: "Festival de Creadores Digitales e Influencers Católicos",
    date: "28 – 29 de Julio",
    location: "Roma, Italia",
    desc: "Encuentro internacional de creadores de contenido, streamers, podcasters y evangelizadores en TikTok e Instagram para conectar con la juventud de hoy.",
    icon: "fa-hashtag",
    linkText: "Detalles del Festival",
    linkUrl: "https://www.iubilaeum2025.va/es.html"
  },
  {
    id: 4,
    badge: "ADOLESCENTES",
    title: "Jubileo de los Adolescentes & Fiesta de la Esperanza",
    date: "25 – 27 de Abril",
    location: "Basílica de San Pedro, Roma",
    desc: "Música, testimonios juveniles y celebración del Domingo de la Divina Misericordia en el corazón de la cristiandad.",
    icon: "fa-fire-flame-curved",
    linkText: "Ver programa oficial",
    linkUrl: "https://www.iubilaeum2025.va/es.html"
  }
];

// Retos interactivos para jóvenes
const CHALLENGES_DATA = [
  {
    id: "quiz",
    title: "Quiz: ¿Cuánto sabes de Milagros?",
    desc: "¿Sabías qué grupo sanguíneo tienen los milagros de Lanciano y Buenos Aires? ¡Ponte a prueba!",
    badge: "NIVEL 1",
    actionText: "Hacer Quiz Rápido",
    icon: "fa-bolt"
  },
  {
    id: "random",
    title: "Descubre tu Milagro Aleatorio",
    desc: "¿Buscando inspiración para hoy? Deja que el algoritmo elija una historia impactante para ti.",
    badge: "SORPRESA",
    actionText: "Girar Ruleta Sagrada",
    icon: "fa-dice"
  },
  {
    id: "tour",
    title: "Peregrinación 3D en Mapa",
    desc: "Vuela por los 5 continentes con el piloto automático del mapa interactivo.",
    badge: "VIRTUAL",
    actionText: "Iniciar Vuelo",
    icon: "fa-jet-fighter"
  }
];

// Preguntas del Quiz
const QUIZ_QUESTIONS = [
  {
    question: "¿En qué milagro el Dr. Zugibe analizó tejido del corazón sin saber de dónde venía?",
    options: ["Milagro de Lanciano", "Milagro de Buenos Aires", "Milagro de Ámsterdam", "Milagro de Santarém"],
    correct: 1,
    explanation: "¡Correcto! En Buenos Aires (1996), el Papa Francisco (entonces Mons. Bergoglio) mandó a analizar la muestra a ciegas a Nueva York."
  },
  {
    question: "¿Qué tipo de sangre humana se ha identificado idénticamente en Lanciano, Tixtla y la Sábana Santa?",
    options: ["Tipo O Positivo", "Tipo A Negativo", "Tipo AB", "Tipo B Positivo"],
    correct: 2,
    explanation: "¡Exacto! El grupo sanguíneo común registrado científicamente en estos milagros es el tipo AB."
  },
  {
    question: "¿Por qué a San Carlo Acutis se le llama el primer santo millennial?",
    options: ["Porque nació en 1991, usaba internet y jugaba PlayStation", "Porque fue astronauta", "Porque inventó el primer smartphone", "Porque vivió en el año 1000"],
    correct: 0,
    explanation: "¡Así es! Carlo amaba los videojuegos como Pokémon y Halo, aprendió a programar y creó la primera base de datos web de milagros."
  }
];

const STATS_DATA = { totalMiracles: 163, countries: 44, centuries: 13, scientificallyVerified: 25 };

const HERO_QUOTES = [
  { text: "La Eucaristía es mi autopista al Cielo.", author: "San Carlo Acutis" },
  { text: "¡No tengan miedo! Abran de par en par las puertas a Cristo.", author: "San Juan Pablo II" },
  { text: "Reza, ten fe y no te preocupes. La preocupación es inútil, Dios es misericordioso.", author: "San Padre Pío de Pietrelcina" },
  { text: "La paz comienza con una sonrisa.", author: "Santa Teresa de Calcuta" },
  { text: "Para mí, la oración es un impulso del corazón, una simple mirada lanzada hacia el cielo.", author: "Santa Teresita del Niño Jesús" },
  { text: "Nos hiciste, Señor, para ti, y nuestro corazón está inquieto hasta que descanse en ti.", author: "San Agustín de Hipona" },
  { text: "Comienza haciendo lo necesario, luego lo que es posible y de pronto harás lo imposible.", author: "San Francisco de Asís" },
  { text: "La alegría, el estudio y la piedad: es el mejor programa para hacerte feliz.", author: "San Juan Bosco" },
  { text: "Jesús, en Ti confío.", author: "Santa Faustina Kowalska" },
  { text: "Para aquel que tiene fe, ninguna explicación es necesaria; para el que no tiene fe, ninguna es posible.", author: "Santo Tomás de Aquino" },
  { text: "Si Tú lo quieres, Jesús, yo también lo quiero.", author: "Beata Chiara Luce Badano" },
  { text: "Hacia la cima: cuanto más alto lleguemos, mejor escucharemos la voz de Cristo.", author: "Beato Pier Giorgio Frassati" },
  { text: "En todo amar y servir.", author: "San Ignacio de Loyola" },
  { text: "Solo Dios basta.", author: "Santa Teresa de Jesús" },
  { text: "Las estrellas también lloran, pero nunca pierden su luz.", author: "Mensaje de Esperanza para el Alma" }
];


// Santos Canonizados y en Proceso de Canonización
const SAINTS_DATA = [
  // ---- CANONIZADOS (SANTOS) ----
  {
    name: "San Carlo Acutis",
    lifeMiracle: "Conversión de personas y serenidad sobrehumana ante el dolor: Ofreció sus sufrimientos por la Iglesia y el Papa prediciendo con exactitud el peso que tendría al morir.",
    canonizationMiracle: "Sanación instantánea en Brasil del niño Matheus Vianna (páncreas anular congénito) y de Valeria Valverde en 2022 (traumatismo craneal y coma irreversible).",
    dates: "1991 – 2006 · Italia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: true,
    image: "img/carlo-acutis.webp",
    icon: "fa-laptop-code",
    desc: "Programador, gamer y primer santo millennial. Catalogó los milagros eucarísticos del mundo.",
    tag: "Patrón de Internet"
  },
  {
    name: "San Pier Giorgio Frassati",
    lifeMiracle: "La 'sociedad de los tipos sospechosos': Caridad sobrenatural donde donaba sus propios abrigos y dinero en el invierno de Turín, obrando milagros de providencia secreta.",
    canonizationMiracle: "Curación milagrosa inexplicable de Domenico Sellan en 1933, quien sufría de tuberculosis extrapulmonar en la espina dorsal avanzada y sanó al instante.",
    dates: "1901 – 1925 · Italia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: true,
    image: "img/pier-giorgio.webp",
    icon: "fa-mountain",
    desc: "Deportista, alpinista y defensor de los pobres. Su lema: «Verso l'alto» — ¡Hacia lo alto!",
    tag: "Hombre de las Bienaventuranzas"
  },
  {
    name: "Santa Teresita del Niño Jesús",
    lifeMiracle: "Curación sobrenatural en su infancia ante la sonrisa de la estatua de la Virgen María ('La Virgen de la Sonrisa').",
    canonizationMiracle: "La prometida 'Lluvia de Rosas': Cientos de curaciones de tuberculosis y cáncer documentadas en Lisieux y alrededor del mundo entero.",
    dates: "1873 – 1897 · Francia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: true,
    image: "img/teresita.webp",
    icon: "fa-heart",
    desc: "Doctora de la Iglesia a los 24 años. Enseñó el «caminito» de amor y confianza en Dios.",
    tag: "Doctora de la Iglesia"
  },
  {
    name: "San Domingo Savio",
    lifeMiracle: "Don de profecía y visión sobrenatural: Vio en éxtasis el restablecimiento de la fe en Inglaterra y salvó a su madre enferma poniéndole un escapulario milagroso.",
    canonizationMiracle: "Sanación inexplicable de Albano Sant'Ambrogio en 1927, gravemente desahuciado por bronconeumonía bilateral e infección bacteriana masiva.",
    dates: "1842 – 1857 · Italia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: true,
    image: "img/domingo-savio.webp",
    icon: "fa-star",
    desc: "Alumno de San Juan Bosco. A los 15 años dijo: «Antes morir que pecar».",
    tag: "Santo Adolescente"
  },
  {
    name: "Santa Bernadette Soubirous",
    lifeMiracle: "Manantial milagroso de Lourdes: Al escarbar la tierra donde la Virgen le indicó, brotó la fuente que hasta hoy ha curado a miles de personas con más de 70 milagros médicos certificados.",
    canonizationMiracle: "Incorrupción total de su cuerpo: Fallecida en 1879, su cuerpo permanece absolutamente intacto, flexible y fresco en Nevers, Francia.",
    dates: "1844 – 1879 · Francia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: true,
    image: "img/bernadette.webp",
    icon: "fa-pray",
    desc: "La Virgen María se le apareció 18 veces en Lourdes. Su cuerpo permanece incorrupto.",
    tag: "Visionaria de Lourdes"
  },
  {
    name: "San Juan Diego",
    lifeMiracle: "El milagro del Tepeyac: Las rosas de Castilla frescas en pleno invierno desértico y la milagrosa estampación de la imagen de la Virgen de Guadalupe en su tilma de ayate de maguey.",
    canonizationMiracle: "Sanación de Juan José Barragán Silva en 1990: Joven de 20 años que cayó desde 10 metros fracturándose la bóveda craneal; sanó sin secuela neurológica tras el ruego de su madre a Juan Diego.",
    dates: "1474 – 1548 · México",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: false,
    image: "img/juan-diego.webp",
    icon: "fa-image",
    desc: "La Virgen de Guadalupe se le apareció y dejó su imagen milagrosamente impresa en su tilma.",
    tag: "La Tilma Milagrosa"
  },
  {
    name: "San José Sánchez del Río",
    lifeMiracle: "Valentía sobrenatural de mártir a los 14 años: Le arrancaron la piel de las plantas de los pies y caminó hacia el cementerio gritando: '¡Viva Cristo Rey y la Virgen de Guadalupe!'.",
    canonizationMiracle: "Sanación milagrosa de la bebé Ximena Guadalupe Magallón: Sufría de muerte cerebral en un 90%, meningitis y fallo multiorgánico; revivió plenamente desconectada del soporte vital.",
    dates: "1913 – 1928 · México",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: true,
    image: "img/jose-sanchez.webp",
    icon: "fa-cross",
    desc: "Mártir cristero a los 14 años. Murió gritando «¡Viva Cristo Rey!» antes de renunciar a su fe.",
    tag: "Mártir de 14 años"
  },
  {
    name: "Santa María Goretti",
    lifeMiracle: "El milagro supremo del perdón: Antes de expirar a los 11 años perdonó de corazón a su agresor Alessandro Serenelli deseando encontrarse con él en el Paraíso.",
    canonizationMiracle: "Aparición y conversión radical en prisión de su asesino (Alessandro vio lirios blancos en sueños), dedicando el resto de su vida como fraile capuchino humilde.",
    dates: "1890 – 1902 · Italia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: true,
    image: "img/maria-goretti.webp",
    icon: "fa-dove",
    desc: "Mártir de la pureza a los 11 años. Perdonó a su agresor en su lecho de muerte.",
    tag: "Mártir de la Pureza"
  },
  {
    name: "San Tarcisio",
    lifeMiracle: "Fuerza celestial de custodia: Con apenas 12 años protegió la Eucaristía de una turba pagana; sus atacantes no pudieron abrir sus manos ni hallar las hostias consagradas.",
    canonizationMiracle: "Mártir eucarístico universal inspirador de millones de jóvenes acólitos en la historia.",
    dates: "Siglo III · Roma",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: true,
    image: "img/tarcisio.webp",
    icon: "fa-bread-slice",
    desc: "Joven acólito que dio su vida protegiendo la Eucaristía para llevarla a los prisioneros.",
    tag: "Mártir de la Eucaristía"
  },
  {
    name: "San Juan Pablo II",
    lifeMiracle: "Supervivencia al atentado del 13 de mayo de 1981 en San Pedro: La bala desviada milagrosamente por 'una mano materna' de la Virgen de Fátima a milímetros de la arteria aorta.",
    canonizationMiracle: "Curación instantánea del Parkinson terminal de la monja Marie Simon-Pierre y del aneurisma cerebral terminal de Floribeth Mora en Costa Rica.",
    dates: "1920 – 2005 · Polonia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: false,
    image: "img/juan-pablo-ii.webp",
    icon: "fa-globe",
    desc: "Fundador de las Jornadas Mundiales de la Juventud. «¡No tengan miedo de abrir las puertas a Cristo!»",
    tag: "El Papa de los Jóvenes"
  },
  {
    name: "Santa Teresa de Calcuta",
    lifeMiracle: "Providencia asombrosa continua: Alimento diario para miles de desamparados en Calcuta donde ollas de arroz vacías se multiplicaban ante la llegada de camiones con donaciones anónimas.",
    canonizationMiracle: "Sanación milagrosa de Mónica Besra en India (tumor abdominal maligno incurable) y de Marcilio Haddad Andrino en Brasil (abscesos cerebrales e hidrocefalia terminal).",
    dates: "1910 – 1997 · India",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: false,
    image: "img/teresa-calcuta.webp",
    icon: "fa-hands-helping",
    desc: "Dedicó su vida a los más pobres entre los pobres y fundó las Misioneras de la Caridad.",
    tag: "Madre de los Pobres"
  },
  {
    name: "San Padre Pío de Pietrelcina",
    lifeMiracle: "Bilocación, lectura del alma en confesión y estigmas visibles de Cristo durante 50 años que emitían un perfume suave a flores celestiales.",
    canonizationMiracle: "Curación de Gemma Di Giorgi (nacida sin pupilas en los ojos que comenzó a ver) y sanación médica inexplicable de Matteo Pio Colella en 2000 (meningitis fulminante).",
    dates: "1887 – 1968 · Italia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: false,
    image: "img/padre-pio.webp",
    icon: "fa-church",
    desc: "Llevó los estigmas de Cristo durante 50 años. Pasaba hasta 16 horas diarias confesando.",
    tag: "Apóstol del Confesionario"
  },
  {
    name: "San Francisco de Asís",
    lifeMiracle: "Amansamiento del lobo feroz de Gubbio, comunión con las aves y recepción de los Estigmas de Cristo en el Monte Alvernia.",
    canonizationMiracle: "Más de 40 milagros certificados en su proceso canónico papal, incluyendo cojos sanados y ciegos que recobraron la vista.",
    dates: "1182 – 1226 · Italia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: true,
    image: "img/francisco-asis.webp",
    icon: "fa-leaf",
    desc: "Dejó las riquezas en su juventud para seguir el Evangelio con alegría y humildad.",
    tag: "El Poverello de Asís"
  },
  {
    name: "San Juan Bosco",
    lifeMiracle: "Multiplicación de panes, castañas y hostias consagradas ante cientos de niños huérfanos, y don profético sobre los sucesos del siglo XX.",
    canonizationMiracle: "Sanación instantánea de tuberculosis ósea incurable de Teresa Callegari en 1921 y curación de Provina Negro en 1929.",
    dates: "1815 – 1888 · Italia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: false,
    image: "img/juan-bosco.webp",
    icon: "fa-users",
    desc: "Fundador de los Salesianos. Dedicó toda su vida a rescatar y educar a jóvenes vulnerables.",
    tag: "Padre de la Juventud"
  },
  {
    name: "Santa Faustina Kowalska",
    lifeMiracle: "Aparición de Jesús de la Divina Misericordia y revelación de la Coronilla que detuvo castigos climáticos e intercedió por almas moribundas.",
    canonizationMiracle: "Curación milagrosa inexplicable de Maureen Digan (linfedema terminal en EE.UU.) y del sacerdote P. Ronald Pytel (insuficiencia cardíaca masiva).",
    dates: "1905 – 1938 · Polonia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: true,
    image: "img/faustina.webp",
    icon: "fa-sun",
    desc: "Recibió las revelaciones de la Divina Misericordia: «Jesús, en Ti confío».",
    tag: "Divina Misericordia"
  },
  {
    name: "San Maximiliano Kolbe",
    lifeMiracle: "Amor sobrenatural en Auschwitz: Se ofreció voluntariamente a morir en lugar de un padre de familia; sobrevivió dos semanas cantando salmos sin comer en el búnker del hambre.",
    canonizationMiracle: "Sanación médicamente inexplicable de Angela Testoni (gangrena en 1948) y de Francis Ranier (arterioesclerosis severa).",
    dates: "1894 – 1941 · Polonia",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: false,
    image: "img/kolbe.webp",
    icon: "fa-shield-heart",
    desc: "Entregó voluntariamente su vida en Auschwitz para salvar a un padre de familia.",
    tag: "Mártir de la Caridad"
  },
  {
    name: "Santa Kateri Tekakwitha",
    lifeMiracle: "Transformación facial milagrosa: Al expirar a los 24 años, todas las cicatrices profundas de viruela en su rostro se borraron dejándola resplandeciente y bella como un ángel.",
    canonizationMiracle: "Curación milagrosa del niño Jake Finkbonner en EE.UU. en 2006 (bacteria carnívora fascitis necrosante terminal en el rostro).",
    dates: "1656 – 1680 · EE.UU./Canadá",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: true,
    image: "img/kateri.webp",
    icon: "fa-feather",
    desc: "Primera santa indígena de América del Norte. Murió a los 24 años tras una vida de profunda oración.",
    tag: "Lirio de los Mohawks"
  },
  {
    name: "San Óscar Romero",
    lifeMiracle: "Voz profética y protección de los pobres: Valentía absoluta sabiendo que sería martirizado mientras consagraba el pan eucarístico en el altar.",
    canonizationMiracle: "Sanación milagrosa de Cecilia Flores de Rivas en El Salvador en 2015 (embarazada desahuciada con síndrome de HELLP y fallo multiorgánico).",
    dates: "1917 – 1980 · El Salvador",
    status: "canonized",
    statusLabel: "✨ Canonizado",
    youth: false,
    image: "img/oscar-romero.webp",
    icon: "fa-bullhorn",
    desc: "Arzobispo mártir asesinado mientras celebraba la Eucaristía por defender a los humildes.",
    tag: "Voz de los Sin Voz"
  },

  // ---- EN PROCESO / ESPERAN CANONIZACIÓN (BEATOS, VENERABLES, SIERVOS DE DIOS) ----
  {
    name: "Beato José Gregorio Hernández",
    lifeMiracle: "El médico de los pobres en Caracas: Diagnósticos médicos clarividentes, medicinas gratuitas y entrega de su propia comida a enfermos en epidemias.",
    canonizationMiracle: "Sanación milagrosa de la niña Yaxury Solórzano Ortega en Venezuela (disparo en la cabeza con pérdida de masa encefálica en 2017 sin secuelas).",
    dates: "1864 – 1919 · Venezuela",
    status: "pending",
    statusLabel: "🕊️ Beato · En Proceso",
    youth: false,
    image: "img/jose-gregorio.webp",
    icon: "fa-stethoscope",
    desc: "El «Médico de los Pobres». Atendía gratis a los enfermos humildes y unía la ciencia con la fe.",
    tag: "Médico de los Pobres"
  },
  {
    name: "Beata Chiara Luce Badano",
    lifeMiracle: "Alegría radiante en el dolor: Con cáncer óseo terminal rechazó la morfina diciendo: 'Quiero compartir el dolor con Jesús en la Cruz'; consolaba a los médicos que la atendían.",
    canonizationMiracle: "Sanación instantánea de un niño italiano de Trieste con meningitis fulminante bacteriana y fallo multiorgánico en 2004.",
    dates: "1971 – 1990 · Italia",
    status: "pending",
    statusLabel: "🕊️ Beata · En Proceso",
    youth: true,
    image: "img/chiara-badano.webp",
    icon: "fa-sun",
    desc: "Joven deportista que ofreció su enfermedad con una sonrisa hasta los 19 años: «Si Tú lo quieres, Jesús, yo también».",
    tag: "Luz para los Jóvenes"
  },
  {
    name: "Beata Sandra Sabattini",
    lifeMiracle: "La primera novia santa moderna: Vivió su noviazgo en absoluta pureza, dedicando cada fin de semana a rescatar drogadictos y personas discapacitadas.",
    canonizationMiracle: "Curación inexplicable de Stefano Vitali en 2007 (cáncer de intestino metastásico terminal con remisión total espontánea).",
    dates: "1961 – 1984 · Italia",
    status: "pending",
    statusLabel: "🕊️ Beata · En Proceso",
    youth: true,
    image: "img/sandra-sabattini.webp",
    icon: "fa-ring",
    desc: "Estudiante de medicina y primera novia beatificada. Ayudaba a jóvenes con adicciones.",
    tag: "Joven Universitaria"
  },
  {
    name: "Beata Laura Vicuña",
    lifeMiracle: "Ofrenda de la propia vida: A los 12 años ofreció a Dios su vida por la conversión y salvación de su madre en Argentina.",
    canonizationMiracle: "Sanación milagrosa de la religiosa Sor Ofelia del Carmen Lobos Arellano en 1958 (pulmones destruidos por tuberculosis sanados al instante).",
    dates: "1891 – 1904 · Chile / Argentina",
    status: "pending",
    statusLabel: "🕊️ Beata · En Proceso",
    youth: true,
    image: "img/laura-vicuna.webp",
    icon: "fa-seedling",
    desc: "Ofreció su joven vida a los 12 años por la conversión de su madre.",
    tag: "Beata Adolescente"
  },
  {
    name: "Beata Imelda Lambertini",
    lifeMiracle: "Éxtasis eucarístico a los 11 años: La Sagrada Hostia salió volando del copón y flotó suspendida sobre su cabeza resplandeciendo en luz celestial.",
    canonizationMiracle: "Patrona mundial de los niños de Primera Comunión y testigo de amor puro eucarístico.",
    dates: "1322 – 1333 · Italia",
    status: "pending",
    statusLabel: "🕊️ Beata · En Proceso",
    youth: true,
    image: "img/imelda.webp",
    icon: "fa-bread-slice",
    desc: "A los 11 años la Hostia consagrada descendió milagrosamente hasta ella. Patrona de la Primera Comunión.",
    tag: "Milagro de Comunión"
  },
  {
    name: "Beata Pauline Jaricot",
    lifeMiracle: "Fundadora de la Obra de la Propagación de la Fe y del Rosario Viviente que unió a millones de jóvenes en oración continua.",
    canonizationMiracle: "Sanación milagrosa de Mayline Tran en 2012 (niña de 3 años en muerte cerebral por asfixia reanimada plenamente tras una novena a Pauline).",
    dates: "1799 – 1862 · Francia",
    status: "pending",
    statusLabel: "🕊️ Beata · En Proceso",
    youth: true,
    image: "img/pauline-jaricot.webp",
    icon: "fa-globe-americas",
    desc: "A los 19 años fundó las Obras Misionales Pontificias y el Rosario Viviente.",
    tag: "Fundadora Misionera"
  },
  {
    name: "Sierva de Dios Chiara Corbella",
    lifeMiracle: "Madre heroica moderna: Pospuso el tratamiento agresivo de cáncer para que su hijo Francesco pudiera nacer sano y a término.",
    canonizationMiracle: "Fama de santidad internacional y numerosos testimonios de curaciones y consuelo en familias y matrimonios jóvenes.",
    dates: "1984 – 2012 · Italia",
    status: "pending",
    statusLabel: "🕊️ Sierva de Dios · En Proceso",
    youth: true,
    image: "img/chiara-corbella.webp",
    icon: "fa-baby",
    desc: "Joven madre de 28 años que pospuso su tratamiento contra el cáncer para salvar la vida de su hijo.",
    tag: "Testimonio de Amor"
  },
  {
    name: "Venerable Matteo Farina",
    lifeMiracle: "El infiltrador de Dios: Con tumor cerebral usó el deporte, la música y la amistad para llevar a todos sus compañeros al Sagrario con su sonrisa imborrable.",
    canonizationMiracle: "Causa de beatificación activa en el Vaticano con sanaciones documentadas por su intercesión.",
    dates: "1990 – 2009 · Italia",
    status: "pending",
    statusLabel: "🕊️ Venerable · En Proceso",
    youth: true,
    image: "img/matteo-farina.webp",
    icon: "fa-guitar",
    desc: "Joven músico de rock y estudiante que vivió su fe con alegría hasta los 18 años.",
    tag: "Músico y Joven"
  },
  {
    name: "Siervo de Dios Guido Schäffer",
    lifeMiracle: "El surfista de Dios: Médico y seminarista brasileño que evangelizaba sobre las olas y curaba a indigentes en las favelas de Río de Janeiro.",
    canonizationMiracle: "Declarado Venerable por el Papa Francisco en 2023; testimonios de sanaciones en deportistas y personas en riesgo social.",
    dates: "1974 – 2009 · Brasil",
    status: "pending",
    statusLabel: "🕊️ Siervo de Dios · En Proceso",
    youth: true,
    image: "img/guido-schaffer.webp",
    icon: "fa-water",
    desc: "Médico, surfista y seminarista que atendía gratis a personas en situación de calle en Río.",
    tag: "El Ángel Surfista"
  },
  {
    name: "Siervo de Dios Nicolás Black Elk",
    lifeMiracle: "Líder espiritual Lakota y catequista: Bautizó a más de 400 nativos norteamericanos y unió la espiritualidad sagrada indígena con la Eucaristía católica.",
    canonizationMiracle: "Causa de beatificación abierta en el Vaticano con gran devoción en las reservas nativas americanas.",
    dates: "1863 – 1950 · EE.UU.",
    status: "pending",
    statusLabel: "🕊️ Siervo de Dios · En Proceso",
    youth: false,
    image: "img/black-elk.webp",
    icon: "fa-feather-alt",
    desc: "Líder espiritual lakota que se convirtió en catequista y evangelizó a cientos de personas.",
    tag: "Catequista Lakota"
  }
];

// Velas Virtuales Iniciales para el Altar de Oración
const INITIAL_CANDLES = [
  { id: 1, author: "Camila M.", prayer: "Por mi salud mental y para superar los ataques de ansiedad en la universidad.", date: "Hoy", prayers: 42 },
  { id: 2, type: "rosary", author: "Mateo R.", prayer: "Por la recuperación de mi mamá y para que nuestra familia no pierda la esperanza.", date: "Hoy", prayers: 89 },
  { id: 3, author: "Anónimo", prayer: "«Las estrellas también lloran, pero nunca pierden su luz». Por todos los jóvenes con depresión.", date: "Ayer", prayers: 156 },
  { id: 4, type: "rosary", author: "Sofía G.", prayer: "Para que Dios ilumine mi vocación y encuentre mi verdadero camino.", date: "Ayer", prayers: 34 },
  { id: 5, author: "Lucas B.", prayer: "Agradeciendo a Dios por darme fuerzas para superar una adicción.", date: "Hace 2 días", prayers: 112 },
  { id: 6, type: "rosary", author: "Valentina P.", prayer: "Por la paz en mi hogar y por mis hermanos que están lejos de Dios.", date: "Hace 3 días", prayers: 67 }
];

// Datos del Test Interactivo: "¿Qué Santo se Parece a Ti?"
const SAINT_QUIZ_DATA = [
  {
    question: "¿Qué actividad te apasiona más en tu tiempo libre?",
    options: [
      { text: "Videojuegos, programar, redes sociales o crear contenido digital", saint: "San Carlo Acutis" },
      { text: "Hacer deporte, ir al gimnasio, montañismo o naturaleza", saint: "San Pier Giorgio Frassati" },
      { text: "Escuchar o tocar música, tocar guitarra o artes creativas", saint: "Venerable Matteo Farina" },
      { text: "Playa, surfear o actividades de servicio a los demás", saint: "Siervo de Dios Guido Schäffer" }
    ]
  },
  {
    question: "¿Cómo reaccionas cuando pasas por un momento difícil o doloroso?",
    options: [
      { text: "Sonrío a pesar de todo y ofrezco mi dolor por una causa noble", saint: "Beata Chiara Luce Badano" },
      { text: "Me mantengo firme, no me rindo y defiendo mis valores con valentía", saint: "San José Sánchez del Río" },
      { text: "Busco la belleza y la paz en los pequeños detalles cotidianos", saint: "Santa Teresita del Niño Jesús" },
      { text: "Uso mi creatividad e ingenio para buscar una solución", saint: "San Carlo Acutis" }
    ]
  },
  {
    question: "¿Cuál es tu mayor anhelo o sueño en la vida?",
    options: [
      { text: "Ayudar a que muchas personas encuentren el sentido de su vida y a Dios", saint: "San Carlo Acutis" },
      { text: "Transformar la sociedad y ser una voz de justicia para los necesitados", saint: "San Pier Giorgio Frassati" },
      { text: "Cuidar a los enfermos, salvar vidas y vivir con alegría auténtica", saint: "Siervo de Dios Guido Schäffer" },
      { text: "Demostrar que la fe es compatible con ser joven, disfrutar y amar la vida", saint: "Beata Chiara Luce Badano" }
    ]
  }
];

// ============================================================
// EL CAMINO DE JESUCRISTO: VIDA, CRUCIFIXIÓN Y LEGADO
// ============================================================
// ============================================================
// EL CAMINO DE JESUCRISTO (10 ETAPAS HISTÓRICAS Y SACRAS)
// ============================================================
const JESUS_JOURNEY_DATA = [
  {
    id: "miracles",
    step: "1. Obras y Milagros",
    tabLabel: "Milagros de Amor",
    icon: "fa-hands-holding-heart",
    title: "Sanando el Dolor Humano",
    subtitle: "Durante 3 años caminó entre los marginados secando lágrimas y devolviendo la vida",
    image: "img/jesus-miracles.webp",
    verse: "«Los ciegos ven, los cojos andan, los leprosos son limpiados, los sordos oyen, los muertos son resucitados y a los pobres se les anuncia el Evangelio.» — Lucas 7:22",
    description: "Jesús no vino a juzgar al mundo, sino a rescatarlo. Tocó a los leprosos que nadie quería tocar, devolvió la vista a quienes vivían en tinieblas, multiplicó los panes para quienes tenían hambre y calmó tempestades violentas con solo su palabra. Cada milagro fue una caricia de Dios para recordarnos que nadie en este mundo está solo ni olvidado.",
    legacy: "🕊️ Lo que nos dejó: La certeza de que tu dolor no es indiferente a Dios. Cuando sufres, lloras o estás enfermo, Él está más cerca que nunca para sostenerte."
  },
  {
    id: "sermon",
    step: "2. Su Enseñanza",
    tabLabel: "El Sermón de la Montaña",
    icon: "fa-mountain-sun",
    title: "Las Bienaventuranzas del Reino",
    subtitle: "La revolución de amor más profunda de la historia humana",
    image: "img/jesus-sermon.webp",
    verse: "«Bienaventurados los que lloran, porque ellos recibirán consolación... Bienaventurados los de limpio corazón, porque ellos verán a Dios.» — Mateo 5",
    description: "Jesús transformó para siempre la lógica humana. Mientras el mundo premiaba el dinero, la fuerza y la apariencia, Jesús declaró dichosos a los humildes, a los compasivos, a los perseguidos por la justicia y a quienes buscan la paz. Nos enseñó el perdón incondicional (perdonar 70 veces 7) y nos regaló la oración del Padre Nuestro.",
    legacy: "✨ Lo que nos dejó: Una brújula eterna: amar sin condiciones, no guardar rencor, perdonar de corazón y vivir con un alma libre de odio y amargura."
  },
  {
    id: "transfiguration",
    step: "3. La Gloria Celestial",
    tabLabel: "La Transfiguración",
    icon: "fa-sun",
    title: "El Rostro Divino en el Monte Tabor",
    subtitle: "La gloria eterna que espera a quienes confían en Dios",
    image: "img/jesus-transfiguration.webp",
    verse: "«Y se transfiguró delante de ellos, y resplandeció su rostro como el sol, y sus vestidos se hicieron blancos como la luz.» — Mateo 17:2",
    description: "Subiendo al monte con Pedro, Santiago y Juan, Jesús les reveló por un instante su gloria divina increada. Junto a Moisés y Elías, la voz del Padre resonó desde la nube luminosa: «Este es mi Hijo amado, en quien tengo complacencia; a Él oíd». Les mostró que la Cruz no es el final de la historia, sino el umbral de una luz que jamás se apaga.",
    legacy: "⭐ Lo que nos dejó: La promesa de que la belleza de Dios disipará toda oscuridad terrenal. Quien sigue a Cristo participará de su misma gloria celestial."
  },
  {
    id: "washing",
    step: "4. Humildad y Servicio",
    tabLabel: "El Lavatorio de Pies",
    icon: "fa-hand-holding-droplet",
    title: "El Rey que se arrodilló a Servir",
    subtitle: "«Si yo, el Señor y el Maestro, he lavado vuestros pies, vosotros también debéis lavaros los pies los unos a los otros»",
    image: "img/jesus-washing-feet.webp",
    verse: "«Pues si yo, el Señor y el Maestro, he lavado vuestros pies, vosotros también debéis lavaros los pies unos a otros. Porque ejemplo os he dado.» — Juan 13:14-15",
    description: "Antes de cenar, Jesús tomó una toalla, echó agua en un lebrillo y se arrodilló a lavar los pies polvorientos de sus doce apóstoles, incluso los de Judas Iscariote sabiendo que lo traicionaría. El Creador del universo nos enseñó que la verdadera grandeza en este mundo no está en mandar ni en presumir poder, sino en agacharse para levantar y servir al prójimo con ternura.",
    legacy: "💧 Lo que nos dejó: El mandamiento de la humildad sincera. Servir con amor cura el orgullo y abre de par en par las puertas del cielo."
  },
  {
    id: "supper",
    step: "5. El Mayor Regalo",
    tabLabel: "La Última Cena",
    icon: "fa-bread-slice",
    title: "La Institución de la Eucaristía",
    subtitle: "Dios decide quedarse para siempre en un pedazo de pan consagrado",
    image: "img/jesus-last-supper.webp",
    verse: "«Tomad, comed; esto es mi cuerpo... Esta es mi sangre del nuevo pacto... Haced esto en memoria mía.» — Mateo 26:26 / Lucas 22:19",
    description: "Sabiendo que su hora se acercaba y que sería entregado, Jesús no huyó: nos dejó el don más sublime del universo: su Presencia Real en la Sagrada Eucaristía. Cada milagro eucarístico catalogado por San Carlo Acutis (como Lanciano y Buenos Aires) es la prueba científica viva de esta noche santa.",
    legacy: "🥖 Lo que nos dejó: El alimento que da vida eterna. No estamos huérfanos: Jesús está verdaderamente vivo esperándote en cada Sagrario del mundo."
  },
  {
    id: "gethsemane",
    step: "6. La Agonía del Alma",
    tabLabel: "Getsemaní y la Oración",
    icon: "fa-cloud-moon",
    title: "Sudor de Sangre en el Huerto",
    subtitle: "«Padre mío, si es posible, pase de mí esta copa; pero no sea como yo quiero, sino como tú»",
    image: "img/jesus-gethsemane.webp",
    verse: "«Y estando en agonía, oraba más intensamente; y era su sudor como grandes gotas de sangre que caían hasta la tierra.» — Lucas 22:44",
    description: "En la oscuridad del huerto de los Olivos, Jesús experimentó la soledad absoluta, el peso del pecado de la humanidad y el miedo a la tortura inminente. Sudó gotas de sangre (hematidrosis médica real). En su mayor angustia, no se rebeló: se arrodilló y se abandonó enteramente en las manos del Padre.",
    legacy: "🌿 Lo que nos dejó: El refugio para tus noches más oscuras. Cuando sientas que no puedes más y la angustia te ahogue, Jesús sabe exactamente lo que sientes porque Él ya estuvo allí."
  },
  {
    id: "three-crosses",
    step: "7. Los Tres del Calvario",
    tabLabel: "Las Tres Cruces y Dimas",
    icon: "fa-arrows-split-up-and-left",
    title: "Jesús entre los Dos Ladrones",
    subtitle: "«Hoy mismo estarás conmigo en el Paraíso»",
    image: "img/jesus-three-crosses.webp",
    verse: "«Jesús le dijo: De cierto te digo que hoy estarás conmigo en el paraíso.» — Lucas 23:43",
    description: "En el Gólgota alzaron tres cruces. A la izquierda Gestas se burlaba; a la derecha Dimas (el Buen Ladrón), reconociendo sus faltas, miró a Jesús y le suplicó: «Acuérdate de mí cuando vengas en tu reino». Con solo una mirada arrepentida al borde de la muerte, Jesús le regaló la vida eterna al instante.",
    legacy: "🔑 Lo que nos dejó: Nunca es tarde para Dios. No importa cuán lejos te hayas ido ni los errores que hayas cometido: si te vuelves a Cristo con un corazón sincero, su misericordia te rescata al segundo."
  },
  {
    id: "cross",
    step: "8. La Entrega Total",
    tabLabel: "La Muerte en la Cruz",
    icon: "fa-cross",
    title: "«Consumado Es»: El Sacrificio de Amor",
    subtitle: "«Nadie tiene mayor amor que este: que uno ponga la vida por sus amigos»",
    image: "img/jesus-cross.webp",
    verse: "«Padre, perdónalos, porque no saben lo que hacen... Padre, en tus manos encomiendo mi espíritu.» — Lucas 23:34, 46",
    description: "Clavado de pies y manos al madero durante tres horas agonizantes, hasta su último suspiro fue para perdonar: perdonó a sus verdugos, nos entregó a la Virgen María como Madre nuestra («Ahí tienes a tu Madre») y expiró diciendo: «Todo está cumplido». Entregó su vida voluntariamente para pagar la deuda que nosotros no podíamos pagar.",
    legacy: "✝️ Lo que nos dejó: El perdón total de tus culpas. Tu vida tiene un valor infinito porque Dios mismo derramó hasta la última gota de su sangre por ti."
  },
  {
    id: "entombment",
    step: "9. El Santo Sepulcro",
    tabLabel: "El Santo Sepulcro",
    icon: "fa-monument",
    title: "La Piedra Sellada y la Espera",
    subtitle: "El silencio sagrado del Sábado Santo",
    image: "img/jesus-entombment.webp",
    verse: "«Y envolviéndolo en una sábana limpia, lo puso en su sepulcro nuevo, que había labrado en la peña; y rodando una gran piedra, se fue.» — Mateo 27:59-60",
    description: "José de Arimatea y Nicodemo bajaron el cuerpo destrozado de la Cruz, lo ungieron con mirra y áloes y lo envolvieron en el lienzo de lino sagrado (la Sábana Santa conservada en Turín). Rodaron una inmensa piedra sellada custodiada por soldados romanos. Parecía la derrota definitiva del bien, pero en el silencio de la tierra, la luz se preparaba para estallar.",
    legacy: "🕯️ Lo que nos dejó: La fe en las esperas. Aunque hoy parezca que todo está sepultado y sin solución, Dios está obrando en secreto el milagro más grande."
  },
  {
    id: "resurrection",
    step: "10. La Victoria Eterna",
    tabLabel: "La Resurrección y Victoria",
    icon: "fa-sun",
    title: "¡Ha Resucitado! La Tumba está Vacía",
    subtitle: "La muerte fue derrotada para siempre",
    image: "img/jesus-resurrection.webp",
    verse: "«¿Por qué buscáis entre los muertos al que vive? No está aquí, ¡ha resucitado!» — Lucas 24:5-6",
    description: "Al amanecer del tercer día la pesada piedra rodó. Jesús resucitó victorioso con su cuerpo glorioso. Su Resurrección confirma que Él es el Dios de la Vida y que el sufrimiento humano terrenal no es un callejón sin salida, sino el preludio a la felicidad eterna junto a Él.",
    legacy: "🌅 Lo que nos dejó: La victoria final sobre el miedo, la muerte y el dolor. «Yo estoy con vosotros todos los días hasta el fin del mundo». ¡Cristo vive!"
  }
];

const TESTIMONIALS_DATA = [
  {
    id: "matheus-brazil",
    image: "img/witness-matheus.webp",
    person: "Matheus Vianna",
    age: "4 años (al momento del milagro)",
    country: "Brasil",
    flag: "🇧🇷",
    saint: "Milagro de Canonización de San Carlo Acutis",
    category: "Sanación Médica Inexplicable",
    title: "Sanación instantánea de malformación de páncreas incurable",
    date: "12 de Octubre de 2013 · Campo Grande, Brasil",
    summary: "Nació con un páncreas anular severo que le provocaba vómitos constantes e incapacidad de alimentarse con sólidos. Su vida corría grave peligro y la cirugía era de altísimo riesgo. Al tocar una reliquia bendecida de Carlo Acutis y orar con su madre, dijo con alegría: 'Mamá, ya no vomito más, quiero comer'. Las tomografías posteriores en el hospital mostraron que su páncreas se había reconstruido de manera anatómica perfecta.",
    quote: "«El consejo médico del Vaticano constató la curación completa, inmediata y sin explicación científica posible de una anomalía congénita irreversible.»",
    doctorValidation: "Ratificado por unanimidad por la Junta Médica del Dicasterio para las Causas de los Santos (Vaticano).",
    badge: "Milagro Oficial de Canonización"
  },
  {
    id: "valeria-costarica",
    image: "img/witness-valeria.webp",
    person: "Valeria Valverde",
    age: "21 años (Estudiante)",
    country: "Costa Rica / Italia",
    flag: "🇨🇷",
    saint: "Segundo Milagro de San Carlo Acutis",
    category: "Trauma Cerebral Severo",
    title: "Despertar de coma crítico y hemorragia cerebral sin secuelas",
    date: "Julio de 2022 · Florencia y Asís, Italia",
    summary: "Sufrió una caída catastrófica en bicicleta que le provocó traumatismo craneoencefálico extremo con hemorragia masiva. Los neurocirujanos de Florencia le daban casi nulas probabilidades de supervivencia. Su madre, Liliana, viajó en peregrinación a Asís y dejó una carta de súplica en la tumba de Carlo Acutis. Ese mismo día Valeria comenzó a respirar espontáneamente; a las pocas semanas fue dada de alta caminando y sin ninguna secuela neurológica.",
    quote: "«Entró prácticamente desahuciada y hoy estudia, ríe y vive con plenitud. La ciencia médica no tiene respuesta para una recuperación de tal magnitud.»",
    doctorValidation: "Aprobado por el Papa Francisco y peritos médicos de la Santa Sede en mayo de 2024.",
    badge: "Milagro Ratificado por el Vaticano"
  },
  {
    id: "dr-zugibe-buenosaires",
    image: "img/witness-zugibe.webp",
    person: "Dr. Frederick Zugibe",
    age: "Cardiólogo Forense Jefe de Columbia University",
    country: "Estados Unidos / Argentina",
    flag: "🇦🇷",
    saint: "Milagro Eucarístico de Buenos Aires",
    category: "Evidencia Científica Forense",
    title: "«El corazón humano vivo que latía dentro de una hostia»",
    date: "1999 – 2005 · Buenos Aires y Nueva York",
    summary: "Sin informarle el origen de la muestra, se le entregó un fragmento de una hostia consagrada que había sangrado en Buenos Aires en 1996. El célebre patólogo forense certificó: 'Esta muestra es tejido del ventrículo izquierdo del corazón humano. Contiene células vivas y glóbulos blancos que estaban infiltrando activamente el tejido. Esto significa que el corazón latía y sufría un trauma inmenso en el momento de la extracción'.",
    quote: "«¿Cómo puede un pedazo de pan convertirse en tejido cardíaco con glóbulos blancos vivos que solo sobreviven minutos fuera del cuerpo? La ciencia no puede explicar este misterio divino.»",
    doctorValidation: "Peritaje forense certificado con estudios de ADN humano en Nueva York y San Francisco.",
    badge: "Estudio Científico Forense"
  },
  {
    id: "chiara-badano-testimonio",
    image: "img/witness-alessio.webp",
    person: "Familia de Alessio",
    age: "Joven de 18 años",
    country: "Italia",
    flag: "🇮🇹",
    saint: "Intercesión de Beata Chiara Luce Badano",
    category: "Sanación Inexplicable",
    title: "Superación milagrosa de shock séptico y meningitis terminal",
    date: "2019 · Sassello, Italia",
    summary: "Ingresó en la UCI con fallo multiorgánico debido a una infección fulminante con menos del 5% de probabilidades de salir con vida. Sus compañeros de instituto organizaron una cadena de oración y colocaron una imagen de Chiara Badano con su célebre frase: 'Si tú lo quieres, Jesús, yo también lo quiero'. En menos de 48 horas todos los órganos vitales recuperaron su función plena sin requerir diálisis ni intervención quirúrgica.",
    quote: "«Fue una resurrección médica ante nuestros propios ojos. Los jóvenes descubrieron la fuerza inquebrantable de la fe compartida.»",
    doctorValidation: "Informe clínico y alta médica hospitalaria sin lesiones residuales.",
    badge: "Gracia Extraordinaria Documentada"
  },
  {
    id: "consuelo-padrepio",
    image: "img/witness-consuelo.webp",
    person: "Consuelo Morales",
    age: "Madre de familia",
    country: "España",
    flag: "🇪🇸",
    saint: "Intercesión de San Pío de Pietrelcina",
    category: "Remisión Oncológica Completa",
    title: "Desaparición total de leucemia mieloide agresiva",
    date: "Octubre de 2020 · Madrid, España",
    summary: "Tras varias rondas fallidas de quimioterapia intensiva para combatir una leucemia avanzada, los médicos comunicaron a su familia que no existían más alternativas de tratamiento. Acudieron en oración pidiendo la intercesión del Padre Pío y de San Carlo Acutis ante el Sagrario. Dos semanas después, una nueva biopsia de médula ósea reveló cero blastos cancerígenos; la remisión ha sido completa y duradera.",
    quote: "«Los hematólogos no pudieron dar crédito y repitieron el estudio tres veces: la médula estaba absolutamente sana y regenerada.»",
    doctorValidation: "Historial oncológico archivado con certificación de remisión total espontánea.",
    badge: "Sanación Médica Verificada"
  },
  {
  "id": "floribeth-costarica",
  "image": "img/witness-floribeth.webp",
  "person": "Floribeth Mora Díaz",
  "age": "50 años",
  "country": "Costa Rica",
  "flag": "🇨🇷",
  "saint": "Milagro de Canonización de San Juan Pablo II",
  "category": "Sanación Médica Inexplicable",
  "title": "Sanación instantánea de aneurisma cerebral inoperable",
  "date": "1 de Mayo de 2011 · Cartago, Costa Rica",
  "summary": "Diagnosticada con un aneurisma fusiforme terminal en la arteria cerebral media derecha con pronóstico de un mes de vida. Al escuchar la transmisión de la beatificación de Juan Pablo II, oró con fervor ante su foto. Sintió una paz inmensa y escuchó en su corazón: 'Levántate, no tengas miedo'. Al acudir al hospital, los neurocirujanos comprobaron con estupor que el aneurisma había desaparecido por completo sin dejar rastro ni cicatriz.",
  "quote": "«Los médicos me daban días de vida. Hoy no solo vivo, sino que viajo por el mundo dando testimonio de que para Dios no hay imposibles.»",
  "doctorValidation": "Dictamen unánime de los peritos médicos del Vaticano: curación total, instantánea y duradera sin explicación científica.",
  "badge": "Milagro Oficial de Canonización"
},
  {
  "id": "lucas-fatima",
  "image": "img/witness-lucas.webp",
  "person": "Lucas Batista",
  "age": "5 años (al momento del milagro)",
  "country": "Brasil",
  "flag": "🇧🇷",
  "saint": "Milagro de Canonización de los Pastorcitos de Fátima",
  "category": "Traumatismo Craneal Severo",
  "title": "Sobrevivió a caída de 7 metros con pérdida de masa encefálica",
  "date": "Marzo de 2013 · Paraná, Brasil",
  "summary": "Cayó accidentalmente desde una ventana a 7 metros de altura, sufriendo fractura craneal múltiple y pérdida de masa encefálica con coma profundo e infarto cerebral. Sus padres y una comunidad de carmelitas rezaron a los beatos Francisco y Jacinta Marto. A los pocos días el niño despertó lúcido, se levantó de la cama y fue dado de alta sin ninguna deficiencia motora, cognitiva o visual.",
  "quote": "«Los especialistas dijeron que si sobrevivía quedaría en estado vegetativo o con parálisis total. Lucas juega, corre y estudia como cualquier niño sano.»",
  "doctorValidation": "Aprobado por el Colegio de Médicos de la Consulta Médica del Vaticano.",
  "badge": "Milagro de los Pastorcitos de Fátima"
},
  {
  "id": "dr-castanon-investigador",
  "image": "img/witness-castanon.webp",
  "person": "Dr. Ricardo Castañón Gómez",
  "age": "Doctor en Psicología Clínica y Neuropsicología",
  "country": "Bolivia / Internacional",
  "flag": "🇧🇴",
  "saint": "Testigo Científico de Milagros Eucarísticos",
  "category": "Conversión y Ciencia",
  "title": "De ateo a creyente tras analizar hostias sangrantes en laboratorios",
  "date": "1999 – Presente",
  "summary": "Científico antes agnóstico que fue contratado por el entonces cardenal Bergoglio (Papa Francisco) para liderar las investigaciones de laboratorio a ciegas sobre las hostias que sangraron en Buenos Aires y Tixtla. Envió las muestras a genetistas de Australia, Estados Unidos e Italia sin revelar su procedencia. Todos concluyeron que era miocardio humano vivo de un hombre torturado.",
  "quote": "«Yo no creía en milagros. Fue la ciencia de laboratorio, los microscopios y el ADN los que me obligaron a arrodillarme ante el misterio de la Eucaristía.»",
  "doctorValidation": "Autor de conferencias internacionales y libros sobre la neuropsicología de los fenómenos místicos y milagros eucarísticos.",
  "badge": "Científico y Testigo de Fe"
}
];

// ============================================================
// VERSÍCULOS BÍBLICOS DIARIOS (UN VERSÍCULO INSPIRADOR CADA DÍA)
// ============================================================
const DAILY_VERSES = [
  {
    day: 1,
    quote: "«Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque el Señor tu Dios estará contigo dondequiera que vayas.»",
    reference: "Josué 1:9",
    theme: "Valentía y Fortaleza"
  },
  {
    day: 2,
    quote: "«Todo lo puedo en Cristo que me fortalece.»",
    reference: "Filipenses 4:13",
    theme: "Esperanza Invencible"
  },
  {
    day: 3,
    quote: "«Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.»",
    reference: "Mateo 11:28",
    theme: "Paz y Descanso"
  },
  {
    day: 4,
    quote: "«Porque yo sé los planes que tengo para vosotros, planes de bienestar y no de calamidad, para daros un futuro y una esperanza.»",
    reference: "Jeremías 29:11",
    theme: "Propósito y Futuro"
  },
  {
    day: 5,
    quote: "«El Señor es mi pastor, nada me faltará. En lugares de delicados pastos me hará descansar; junto a aguas de reposo me pastoreará.»",
    reference: "Salmo 23:1-2",
    theme: "El Buen Pastor"
  },
  {
    day: 6,
    quote: "«No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré.»",
    reference: "Isaías 41:10",
    theme: "Protección Divina"
  },
  {
    day: 7,
    quote: "«La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.»",
    reference: "Juan 14:27",
    theme: "Paz Sobrenatural"
  },
  {
    day: 8,
    quote: "«El amor es paciente, es bondadoso. El amor no tiene envidia; el amor no es jactancioso, no se envanece... Todo lo sufre, todo lo cree, todo lo espera.»",
    reference: "1 Corintios 13:4, 7",
    theme: "Amor Verdadero"
  },
  {
    day: 9,
    quote: "«Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá.»",
    reference: "Mateo 7:7",
    theme: "Poder de la Oración"
  },
  {
    day: 10,
    quote: "«Lámpara es a mis pies tu palabra, y lumbrera a mi camino.»",
    reference: "Salmo 119:105",
    theme: "Luz en la Oscuridad"
  },
  {
    day: 11,
    quote: "«Los que esperan en el Señor renovarán sus fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.»",
    reference: "Isaías 40:31",
    theme: "Fuerzas Nuevas"
  },
  {
    day: 12,
    quote: "«Yo soy el pan de vida; el que a mí viene, nunca tendrá hambre; y el que en mí cree, no tendrá sed jamás.»",
    reference: "Juan 6:35",
    theme: "El Pan de Vida"
  },
  {
    day: 13,
    quote: "«Echando toda vuestra ansiedad sobre Él, porque Él tiene cuidado de vosotros.»",
    reference: "1 Pedro 5:7",
    theme: "Vencer la Ansiedad"
  },
  {
    day: 14,
    quote: "«El Señor es mi luz y mi salvación; ¿de quién temeré? El Señor es la fortaleza de mi vida; ¿de quién he de atemorizarme?»",
    reference: "Salmo 27:1",
    theme: "Seguridad y Fe"
  },
  {
    day: 15,
    quote: "«Ninguno tenga en poco tu juventud, sino sé ejemplo de los creyentes en palabra, conducta, amor, espíritu, fe y pureza.»",
    reference: "1 Timoteo 4:12",
    theme: "Luz para los Jóvenes"
  },
  {
    day: 16,
    quote: "«Clama a mí, y yo te responderé, y te enseñaré cosas grandes y ocultas que tú no conoces.»",
    reference: "Jeremías 33:3",
    theme: "Dios Escucha"
  },
  {
    day: 17,
    quote: "«Mas a todos los que le recibieron, a los que creen en su nombre, les dio potestad de ser hechos hijos de Dios.»",
    reference: "Juan 1:12",
    theme: "Hijos de Dios"
  },
  {
    day: 18,
    quote: "«Bienaventurados los limpios de corazón, porque ellos verán a Dios.»",
    reference: "Mateo 5:8",
    theme: "Pureza de Corazón"
  },
  {
    day: 19,
    quote: "«Porque donde están dos o tres congregados en mi nombre, allí estoy yo en medio de ellos.»",
    reference: "Mateo 18:20",
    theme: "Comunidad y Oración"
  },
  {
    day: 20,
    quote: "«Si Dios es por nosotros, ¿quién contra nosotros?»",
    reference: "Romanos 8:31",
    theme: "Victoria en Cristo"
  },
  {
    day: 21,
    quote: "«Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias.»",
    reference: "Filipenses 4:6",
    theme: "Confianza Serena"
  },
  {
    day: 22,
    quote: "«Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí.»",
    reference: "Juan 14:6",
    theme: "El Camino Seguro"
  },
  {
    day: 23,
    quote: "«El Señor te bendiga, y te guarde; el Señor haga resplandecer su rostro sobre ti, y tenga de ti misericordia.»",
    reference: "Números 6:24-25",
    theme: "Bendición Divina"
  },
  {
    day: 24,
    quote: "«Ciertamente el bien y la misericordia me seguirán todos los días de mi vida, y en la casa del Señor moraré por largos días.»",
    reference: "Salmo 23:6",
    theme: "Misericordia Eterna"
  },
  {
    day: 25,
    quote: "«He aquí, yo estoy a la puerta y llamo; si alguno oye mi voz y abre la puerta, entraré a él, y cenaré con él, y él conmigo.»",
    reference: "Apocalipsis 3:20",
    theme: "Encuentro Personal"
  },
  {
    day: 26,
    quote: "«Sobre toda cosa guardada, guarda tu corazón; porque de él mana la vida.»",
    reference: "Proverbios 4:23",
    theme: "Guardar el Alma"
  },
  {
    day: 27,
    quote: "«Nadie tiene mayor amor que este, que uno ponga su vida por sus amigos.»",
    reference: "Juan 15:13",
    theme: "Amor Sacrificial"
  },
  {
    day: 28,
    quote: "«El Señor está cerca de los quebrantados de corazón, y salva a los de espíritu abatido.»",
    reference: "Salmo 34:18",
    theme: "Consuelo en el Dolor"
  },
  {
    day: 29,
    quote: "«Vosotros sois la luz del mundo; una ciudad asentada sobre un monte no se puede esconder.»",
    reference: "Mateo 5:14",
    theme: "Brilla en el Mundo"
  },
  {
    day: 30,
    quote: "«Porque con gozo saldréis, y en paz seréis vueltos; los montes y los collados levantarán canción delante de vosotros.»",
    reference: "Isaías 55:12",
    theme: "Alegría y Gozo"
  },
  {
    day: 31,
    quote: "«He aquí que yo estoy con vosotros todos los días, hasta el fin del mundo. Amén.»",
    reference: "Mateo 28:20",
    theme: "Presencia Perpetua"
  }
];

// ============================================================
// SANTO ROSARIO INTERACTIVO (MISTERIOS POR DÍA)
// ============================================================
const ROSARY_MYSTERIES = {
  gozosos: {
    name: "Misterios Gozosos",
    days: "Lunes y Sábado",
    description: "La Encarnación del Hijo de Dios y los primeros años de Jesús",
    mysteries: [
      { num: 1, title: "La Anunciación del Ángel a María", fruit: "Humildad", quote: "«He aquí la esclava del Señor; hágase en mí según tu palabra.» — Lucas 1:38" },
      { num: 2, title: "La Visitación de María a Santa Isabel", fruit: "Caridad y Servicio", quote: "«¡Bendita tú entre las mujeres y bendito el fruto de tu vientre!» — Lucas 1:42" },
      { num: 3, title: "El Nacimiento de Jesús en Belén", fruit: "Desprendimiento", quote: "«Y dio a luz a su hijo primogénito, y lo envolvió en pañales y lo acostó en un pesebre.» — Lucas 2:7" },
      { num: 4, title: "La Presentación del Niño Jesús en el Templo", fruit: "Pureza y Obediencia", quote: "«Luz para revelación a los gentiles y gloria de tu pueblo Israel.» — Lucas 2:32" },
      { num: 5, title: "El Niño Jesús Perdido y Hallado en el Templo", fruit: "Buscar siempre a Dios", quote: "«¿No sabíais que en los asuntos de mi Padre me es necesario estar?» — Lucas 2:49" }
    ]
  },
  luminosos: {
    name: "Misterios Luminosos",
    days: "Jueves",
    description: "La Vida Pública y Revelación de Jesucristo",
    mysteries: [
      { num: 1, title: "El Bautismo de Jesús en el Jordán", fruit: "Apertura al Espíritu Santo", quote: "«Este es mi Hijo amado, en quien tengo complacencia.» — Mateo 3:17" },
      { num: 2, title: "La Autorrevelación en las Bodas de Caná", fruit: "Confianza en María", quote: "«Haced todo lo que Él os diga.» — Juan 2:5" },
      { num: 3, title: "El Anuncio del Reino de Dios y la Conversión", fruit: "Arrepentimiento sincero", quote: "«El tiempo se ha cumplido y el reino de Dios se ha acercado; convertíos y creed.» — Marcos 1:15" },
      { num: 4, title: "La Transfiguración en el Monte Tabor", fruit: "Deseo de santidad", quote: "«Y resplandeció su rostro como el sol, y sus vestidos se hicieron blancos.» — Mateo 17:2" },
      { num: 5, title: "La Institución de la Sagrada Eucaristía", fruit: "Amor ardiente al Santísimo", quote: "«Tomad, comed; esto es mi cuerpo... Haced esto en memoria mía.» — Mateo 26:26" }
    ]
  },
  dolorosos: {
    name: "Misterios Dolorosos",
    days: "Martes y Viernes",
    description: "La Pasión, Entrega y Muerte redentora de Cristo",
    mysteries: [
      { num: 1, title: "La Oración y Agonía en Getsemaní", fruit: "Dolor por los pecados", quote: "«Padre, si quieres, pasa de mí esta copa; pero no se haga mi voluntad, sino la tuya.» — Lucas 22:42" },
      { num: 2, title: "La Flagelación del Señor en la Columna", fruit: "Mortificación de los sentidos", quote: "«Él fue herido por nuestras rebeliones, molido por nuestros pecados.» — Isaías 53:5" },
      { num: 3, title: "La Coronación de Espinas", fruit: "Humildad frente a las burlas", quote: "«Y pusieron sobre su cabeza una corona tejida de espinas, y una caña en su mano derecha.» — Mateo 27:29" },
      { num: 4, title: "Jesús con la Cruz a Cuestas al Calvario", fruit: "Paciencia en las cruces diarias", quote: "«Y cargando su cruz, salió al lugar llamado de la Calavera.» — Juan 19:17" },
      { num: 5, title: "La Crucifixión y Muerte de Nuestro Señor", fruit: "Perdón y amor sacrificial", quote: "«Padre, en tus manos encomiendo mi espíritu.» — Lucas 23:46" }
    ]
  },
  gloriosos: {
    name: "Misterios Gloriosos",
    days: "Miércoles y Domingo",
    description: "La Victoria sobre la muerte y la Gloria del Cielo",
    mysteries: [
      { num: 1, title: "La Triunfante Resurrección de Jesús", fruit: "Fe viva y esperanza", quote: "«No está aquí, porque ha resucitado, como dijo.» — Mateo 28:6" },
      { num: 2, title: "La Ascensión del Señor a los Cielos", fruit: "Anhelo del Paraíso", quote: "«Fue alzado, y le recibió una nube que le ocultó de sus ojos.» — Hechos 1:9" },
      { num: 3, title: "La Venida del Espíritu Santo en Pentecostés", fruit: "Celo apostólico y amor", quote: "«Y se les aparecieron lenguas repartidas, como de fuego.» — Hechos 2:3" },
      { num: 4, title: "La Asunción de la Virgen María en cuerpo y alma", fruit: "Gracia de una santa muerte", quote: "«¡Quién es esta que sube del desierto, apoyada sobre su amado!» — Cantar 8:5" },
      { num: 5, title: "La Coronación de María como Reina del Universo", fruit: "Confianza filial en la Madre", quote: "«Una gran señal apareció en el cielo: una mujer vestida del sol, con la luna debajo de sus pies.» — Apocalipsis 12:1" }
    ]
  }
};

// ============================================================
// CONSEJO DEL CIELO / CARTA DE LOS SANTOS PARA HOY
// ============================================================
const HEAVEN_LETTERS_DATA = [
  {
    saint: "San Carlo Acutis",
    topic: "Cuando sientas que eres una copia o no encajas",
    avatar: "img/carlo-acutis.webp",
    counsel: "«No busques la aprobación vacía de las redes sociales. Dios no te creó para ser una fotocopia de nadie; te pensó como una obra maestra irrepetible. Apaga el ruido del teléfono 10 minutos, ve al Sagrario y habla con Jesús cara a cara. Él es el único que nunca te decepcionará.»",
    badge: "Para Jóvenes Auténticos",
    verse: "Salmo 139:14"
  },
  {
    saint: "San Padre Pío",
    topic: "Cuando la ansiedad o el futuro te quiten la paz",
    avatar: "img/padre-pio.webp",
    counsel: "«Hijo mío, reza, ten fe y no te preocupes. La angustia no soluciona el mañana y arruina la paz de hoy. Pon tus estudios, tus problemas y tu familia en el Corazón de Jesús, y camina tranquilo. La mano de Dios te sostiene con más fuerza de lo que imaginas.»",
    badge: "Paz en la Ansiedad",
    verse: "1 Pedro 5:7"
  },
  {
    saint: "Beata Chiara Luce Badano",
    topic: "Cuando las cosas no salgan como planeabas o sientas dolor",
    avatar: "img/chiara-badano.webp",
    counsel: "«A veces los planes se rompen y la cruz pesa. En esos momentos no preguntes '¿por qué a mí?', sino mira a Jesús y dile con una sonrisa: 'Si tú lo quieres, Jesús, yo también lo quiero'. Verás cómo el dolor se convierte en una luz radiante que nadie puede apagar.»",
    badge: "Fuerza en la Dificultad",
    verse: "Romanos 8:28"
  },
  {
    saint: "San Juan Bosco",
    topic: "Para cuando sientas tristeza o desánimo",
    avatar: "img/juan-bosco.webp",
    counsel: "«¡Alégrate! El demonio le teme a la gente alegre. No dejes que la tristeza se instale en tu corazón. Haz el bien, sonríe a tus amigos, cumple tus deberes con entusiasmo y recuerda: para ser santo no necesitas caras largas, necesitas amar mucho.»",
    badge: "Alegría Salesiana",
    verse: "Filipenses 4:4"
  },
  {
    saint: "San Pier Giorgio Frassati",
    topic: "Para vencer la flojera y vivir una vida con propósito",
    avatar: "img/pier-giorgio.webp",
    counsel: "«¡Hacia lo alto! No te conformes con vegetar o pasar los días en la pereza. Sube a la montaña, defiende a los débiles, vive una fe valiente que no se avergüence de Cristo en el colegio ni en la universidad. ¡Vivir sin fe no es vivir, es arrastrar la vida!»",
    badge: "Hacia lo Alto",
    verse: "Colosenses 3:2"
  },
  {
    saint: "Santa Teresa de Calcuta",
    topic: "Cuando creas que lo que haces es muy poco",
    avatar: "img/teresa-calcuta.webp",
    counsel: "«A veces sentimos que lo que hacemos es tan solo una gota en el mar, pero el mar sería menos si le faltara esa gota. Sonríele a quien está triste en tu casa, di una palabra amable hoy, ayuda sin esperar aplausos. El amor se mide en los detalles pequeños.»",
    badge: "Amor en lo Cotidiano",
    verse: "Mateo 25:40"
  }
];
