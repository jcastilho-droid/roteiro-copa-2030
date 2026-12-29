// Cidades, atrações, estádios, fontes e modelos de roteiro. Preços das atrações: referência de 2026, na moeda local, por adulto.
const FONTES={
bv:['The Better Vacation, Torre de Belém 2026','https://thebettervacation.com/pt/Lisboa/torre-de-belem/amp/'],
ek:['E-Konomista, castelos portugueses 2026','https://www.e-konomista.pt/castelos-portugueses-no-top.../'],
fv:['Fever, Torre dos Clérigos','https://feverup.com/porto/escapadinhas'],
tb:['Travel.com.br, o que fazer no Porto','https://travel.com.br/porto-portugal/o-que-fazer/'],
pr:['Museu do Prado, site oficial','https://www.museodelprado.es/en/visit/opening-times-and-prices'],
av:['Art Visit Guide, museus de Madri 2026','https://www.artvisitguide.com/madrid-museum-tickets-2026/'],
rs:['The Better Vacation, Reina Sofía 2026','https://thebettervacation.com/reina-sofia-museum-tickets/amp/'],
rm:['The Better Vacation, Tour Bernabéu 2026','https://thebettervacation.com/madrid/bernabeu-tour-official-website/amp/'],
bu:['Barcelona Urbana, preços de bilheteria 2026','https://barcelonaurbana.com/en/blog/barcelona-attractions-worth-it-guide'],
sp:['Sortir à Paris, preços fora da UE, jan. 2026','https://www.sortiraparis.com/en/news/in-paris/articles/339892-'],
px:['Pixidia, museus italianos, dez. 2026','https://pixidia.com/en/italian-museum-ticket-prices-2027/'],
va:['Museus do Vaticano, site oficial','https://www.museivaticani.va/content/museivaticani-mobile/en/organizza-visita/tariffe-e-biglietti.html'],
fa:['Finestre sull’Arte, Palácio Ducal 2026','https://www.finestresullarte.info/en/museums/venice-museum-tickets-rise-doge-s-palace-becomes-a-35-euro-bloodletting'],
ac:['ABC13, preços na Europa, jan. 2026','https://abc13.com/post/louvre-museum-paris-hikes-ticket-prices-most-european-tourists-what-know/18401055/'],
tl:['Art Visit Guide, Torre de Londres 2026','https://www.artvisitguide.com/tower-of-london-tickets-guide/'],
eu:['Art Visit Guide, museus europeus 2026','https://www.artvisitguide.com/european-museum-prices-2026/'],
le:['The Better Vacation, London Eye 2026','https://thebettervacation.com/london/london-eye-tickets/amp/']};
const CATS={i:'Imperdíveis',g:'Gratuitas',f:'Futebol',e:'Estádios',h:'História',m:'Museus',a:'Arquitetura',c:'Gastronomia',p:'Praias',n:'Natureza',v:'Mirantes',r:'Românticas',k:'Compras',o:'Vida noturna',b:'Bate-volta'};
// h: diária de quarto duplo privativo simples, referência 2026 em €; tx: taxa turística por pessoa/noite em €; T: máx/mín típica no início do verão (aprox.); q: noites sugeridas
const CIDADES={
lis:{n:'Lisboa',pais:'Portugal',fl:'🇵🇹',lo:-9.14,la:38.72,h:90,tx:4,T:[27,16],q:4,sede:1,x:0,cur:'EUR',d:'Miradouros, elétricos e pastel de nata à beira do Tejo.',b:'Arroios ou Anjos',come:'Prato do dia em tasca, bifana e pastel de nata'},
por:{n:'Porto',pais:'Portugal',fl:'🇵🇹',lo:-8.61,la:41.15,h:80,tx:3,T:[24,14],q:3,sede:1,x:0,cur:'EUR',d:'Pontes sobre o Douro, azulejos e vinho do Porto.',b:'Bolhão ou Trindade',come:'Francesinha dividida, tripas e mercado do Bolhão'},
mad:{n:'Madri',pais:'Espanha',fl:'🇪🇸',lo:-3.7,la:40.42,h:95,tx:0,T:[31,17],q:4,sede:1,x:0,cur:'EUR',d:'Grandes museus, parques e noites que terminam tarde.',b:'Embajadores ou Cuatro Caminos',come:'Menú del día no almoço e bocadillo de calamares'},
bar:{n:'Barcelona',pais:'Espanha',fl:'🇪🇸',lo:2.17,la:41.39,h:125,tx:6,T:[27,19],q:4,sede:1,x:0,cur:'EUR',d:'Gaudí, praia e bairros para andar sem pressa.',b:'Sants ou Poble-sec',come:'Menú del día, tapas em Poble-sec e mercado'},
par:{n:'Paris',pais:'França',fl:'🇫🇷',lo:2.35,la:48.86,h:135,tx:4,T:[24,14],q:4,x:0,cur:'EUR',d:'Torre, museus e passeios à beira do Sena.',b:'10º ou 11º arrondissement',come:'Sanduíche de padaria, crepe e piquenique no parque'},
lon:{n:'Londres',pais:'Reino Unido',fl:'🇬🇧',lo:-.13,la:51.5,h:150,tx:0,T:[22,13],q:4,x:0,cur:'GBP',d:'Realeza, museus gratuitos e pubs.',b:'Earl’s Court ou King’s Cross',come:'Lanche pronto de supermercado, Mercado Borough e bar'},
ams:{n:'Amsterdã',pais:'Holanda',fl:'🇳🇱',lo:4.9,la:52.37,h:145,tx:9,T:[21,12],q:3,x:0,cur:'EUR',d:'Canais, bicicletas e casas estreitas.',b:'De Pijp ou Oud-West',come:'Batata frita, stroopwafel e mercado Albert Cuyp'},
ber:{n:'Berlim',pais:'Alemanha',fl:'🇩🇪',lo:13.4,la:52.52,h:100,tx:4,T:[24,14],q:3,x:300,cur:'EUR',d:'História recente, arte de rua e vida noturna.',b:'Friedrichshain ou Kreuzberg',come:'Currywurst, döner e feiras de rua'},
pra:{n:'Praga',pais:'Tchéquia',fl:'🇨🇿',lo:14.42,la:50.08,h:85,tx:2,T:[24,13],q:3,x:300,cur:'CZK',d:'Castelo, pontes antigas e cerveja barata.',b:'Vinohrady ou Žižkov',come:'Menu de almoço em hospoda e goulash'},
vie:{n:'Viena',pais:'Áustria',fl:'🇦🇹',lo:16.37,la:48.21,h:110,tx:4,T:[26,16],q:3,x:300,cur:'EUR',d:'Palácios, música e cafés clássicos.',b:'Neubau ou Leopoldstadt',come:'Würstelstand, Naschmarkt e menu de almoço'},
bud:{n:'Budapeste',pais:'Hungria',fl:'🇭🇺',lo:19.04,la:47.5,h:80,tx:2,T:[27,16],q:3,x:300,cur:'HUF',d:'Banhos termais e o Danúbio iluminado.',b:'Erzsébetváros',come:'Lángos, goulash e Mercado Central'},
rom:{n:'Roma',pais:'Itália',fl:'🇮🇹',lo:12.5,la:41.9,h:120,tx:5,T:[29,17],q:4,x:0,cur:'EUR',d:'Império romano, praças e massa.',b:'Termini ou San Giovanni',come:'Pizza al taglio, supplì e trattoria em Trastevere'},
ven:{n:'Veneza',pais:'Itália',fl:'🇮🇹',lo:12.33,la:45.44,h:130,tx:3,T:[27,18],q:2,x:300,cur:'EUR',d:'Uma cidade sem carros, feita de canais.',b:'Cannaregio ou Mestre',come:'Cicchetti em bacaro e tramezzino'},
ate:{n:'Atenas',pais:'Grécia',fl:'🇬🇷',lo:23.73,la:37.98,h:90,tx:3,T:[32,22],q:3,x:300,cur:'EUR',d:'Templos antigos, sol e mesas na rua.',b:'Koukaki ou Monastiraki',come:'Souvlaki, spanakopita e taverna'},
sev:{n:'Sevilha',pais:'Espanha',fl:'🇪🇸',lo:-5.98,la:37.39,h:85,tx:0,T:[34,19],q:3,sede:1,hide:1,x:300,cur:'EUR',d:'Flamenco, laranjeiras e muito calor.',b:'Macarena ou Triana',come:'Tapas na Alameda e salmorejo'},
val:{n:'Valencia',pais:'Espanha',fl:'🇪🇸',lo:-.38,la:39.47,h:85,tx:0,T:[28,19],q:3,sede:2,hide:1,x:300,cur:'EUR',d:'Paella, praia e arquitetura futurista.',b:'Ruzafa',come:'Paella no almoço e horchata'},
bil:{n:'Bilbao',pais:'Espanha',fl:'🇪🇸',lo:-2.93,la:43.26,h:90,tx:0,T:[24,14],q:2,sede:1,hide:1,x:300,cur:'EUR',d:'Guggenheim e pintxos no Casco Viejo.',b:'Casco Viejo',come:'Pintxos na Plaza Nueva'},
zar:{n:'Zaragoza',pais:'Espanha',fl:'🇪🇸',lo:-.89,la:41.65,h:70,tx:0,T:[31,17],q:2,sede:1,hide:1,x:300,cur:'EUR',d:'Basílica do Pilar entre Madri e Barcelona.',b:'Centro',come:'Tapas em El Tubo'},
vig:{n:'Vigo',pais:'Espanha',fl:'🇪🇸',lo:-8.72,la:42.24,h:75,tx:0,T:[24,14],q:2,sede:2,hide:1,x:300,cur:'EUR',d:'Frutos do mar e as Ilhas Cíes.',b:'Casco Vello',come:'Frutos do mar no porto'},
lpa:{n:'Las Palmas',pais:'Espanha',fl:'🇪🇸',lo:-15.4,la:28.1,h:80,tx:0,T:[25,19],q:3,sede:1,hide:1,x:600,cur:'EUR',d:'Praia urbana nas Ilhas Canárias.',b:'Las Canteras',come:'Papas arrugadas com mojo'},
cas:{n:'Casablanca',pais:'Marrocos',fl:'🇲🇦',lo:-7.59,la:33.57,h:65,tx:2,T:[25,18],q:2,sede:1,hide:1,x:600,cur:'EUR',d:'Alternativa se o Brasil jogar no Marrocos.',b:'Centro ou Gauthier',come:'Tagine e padarias locais'}};
// id|nome|categorias|descrição|horas|preço|fonte|período m/t/n|dias fechados (0=dom)|reserva|lat,lon|site oficial|destaque|bate-volta destino:€ transporte por pessoa ida e volta
const BRUTO={
lis:`belem|Torre de Belém|iha|Fortaleza do século XVI à beira do Tejo|1|8|bv|m|1|1|38.6916,-9.2160|museusemonumentos.pt|1
jeronimos|Mosteiro dos Jerónimos|iha|Claustro manuelino e túmulo de Vasco da Gama|1.5|18||m|1|1|38.6979,-9.2068|museusemonumentos.pt|1
padrao|Padrão dos Descobrimentos|hv|Monumento aos navegadores com terraço|0.7|10||t|||38.6936,-9.2057|padraodosdescobrimentos.pt|
comercio|Praça do Comércio|iah|A grande praça aberta para o rio|0.5|0||t|||38.7075,-9.1364||1
sjorge|Castelo de São Jorge|ihv|Muralhas mouras com vista da cidade|1.5|17|ek|t||1|38.7139,-9.1335|castelodesaojorge.pt|1
alfama|Alfama|ihr|Bairro antigo de fado e ladeiras|2|0||t|||38.7118,-9.1300||1
bairroalto|Bairro Alto|oc|Bares pequenos e gente na rua|2|0||n|||38.7130,-9.1450||
justa|Elevador de Santa Justa|av|Elevador de ferro de 1902 no centro|0.5|6||t|||38.7121,-9.1394|carris.pt|
oceanario|Oceanário de Lisboa|in|Um dos maiores aquários da Europa|2|25||m||1|38.7635,-9.0937|oceanario.pt|
nacoes|Parque das Nações|na|Calçadão moderno à beira do rio|1.5|0||t|||38.7680,-9.0940||
luz|Estádio da Luz|fe|Casa do Benfica, com visita guiada e museu|1.5|20||m||1|38.7527,-9.1847|slbenfica.pt|
alvalade|Estádio José Alvalade|fe|Casa do Sporting, com visita guiada e museu|1.5|18||m||1|38.7612,-9.1608|sporting.pt|
monte|Miradouro da Senhora do Monte|vr|O pôr do sol mais alto de Lisboa|0.7|0||n|||38.7191,-9.1328||
pink|Rua Cor-de-Rosa|o|Rua pintada de rosa, cheia de bares|1.5|0||n|||38.7067,-9.1430||
pasteis|Pastéis de Belém|ic|A receita original, desde 1837|0.7|6||m|||38.6975,-9.2032|pasteisdebelem.pt|
sintra|Sintra, centro histórico|bha|Vila de palácios na serra|2|0||t|||38.7970,-9.3904||||sintra:5
pena|Palácio da Pena|iabr|Castelo colorido no alto da serra|2.5|20||m||1|38.7876,-9.3906|parquesdesintra.pt|||sintra:5
regaleira|Quinta da Regaleira|bnr|Jardins com grutas e o poço iniciático|2|15||t||1|38.7963,-9.3960|regaleira.pt|||sintra:5
cascais|Cascais|bp|Vila de praia a 40 min de trem|4|0||m|||38.6968,-9.4215||||cascais:5`,
por:`luisi|Ponte Dom Luís I|iav|Atravessar a pé pelo tabuleiro de cima|0.7|0||t|||41.1399,-8.6094||1
ribeira|Ribeira|ihr|Casas coloridas na beira do Douro|1.5|0||t|||41.1407,-8.6130||1
lello|Livraria Lello|ia|Livraria de 1906 com escadaria famosa|0.8|10||m||1|41.1469,-8.6149|livrarialello.pt|1
clerigos|Torre dos Clérigos|iv|225 degraus e a cidade inteira|1|10|fv|t|||41.1458,-8.6146|torredosclerigos.pt|
bento|Estação São Bento|ah|Vinte mil azulejos no saguão|0.4|0||m|||41.1456,-8.6103||1
se|Sé do Porto|ha|Catedral fortaleza com claustro|0.8|3||m|||41.1428,-8.6112||
bolsa|Palácio da Bolsa|ah|Visita guiada ao Salão Árabe|0.8|14|tb|t||1|41.1413,-8.6157|palaciodabolsa.com|
dragao|Estádio do Dragão|fe|Casa do FC Porto, com visita guiada e museu|1.5|20||m||1|41.1617,-8.5839|fcporto.pt|
morro|Jardim do Morro|vr|Gramado para ver o sol se pôr|0.8|0||n|||41.1376,-8.6087||1
gaia|Vila Nova de Gaia|c|Calçadão em frente ao Porto|1|0||t|||41.1374,-8.6130||
caves|Caves de vinho do Porto|icr|Visita com degustação|1.3|20||t||1|41.1368,-8.6150||
seis|Cruzeiro das seis pontes|ir|50 minutos pelo Douro|1|18||t|||41.1400,-8.6120||
cristal|Jardins do Palácio de Cristal|nv|Pavões e vista do rio|1|0||m|||41.1484,-8.6256||
bolhao|Mercado do Bolhão|ck|Mercado restaurado, bom para almoçar|1|0||m|0||41.1494,-8.6070||
guima|Guimarães|bh|Cidade medieval onde nasceu Portugal|6|0||m|||41.4425,-8.2918||||guimaraes:8`,
mad:`bernabeu|Santiago Bernabéu|ife|Visita ao estádio do Real Madrid|1.5|37|rm|m||1|40.4531,-3.6883|realmadrid.com|1
metro|Estádio Metropolitano|fe|Casa do Atlético, com museu|1.5|24||m||1|40.4362,-3.5995|atleticodemadrid.com|
granvia|Gran Vía|ika|A avenida mais famosa da cidade|1.5|0||n|||40.4203,-3.7058||1
retiro|Parque do Retiro|inr|Lago, sombra e Palácio de Cristal|1.5|0||t|||40.4153,-3.6845||1
real|Palácio Real|iha|O maior palácio real da Europa ocidental|1.5|18|av|m||1|40.4180,-3.7143|patrimonionacional.es|1
mayor|Plaza Mayor|ih|Praça porticada do século XVII|0.5|0||t|||40.4155,-3.7074||1
sol|Puerta del Sol|h|O quilômetro zero da Espanha|0.4|0||t|||40.4169,-3.7035||
miguel|Mercado de San Miguel|c|Tapas em mercado de ferro|1|15||n|||40.4154,-3.7090|mercadodesanmiguel.es|
prado|Museu do Prado|im|Velázquez e Goya. Grátis nas 2 últimas horas|2|15|pr|t||1|40.4138,-3.6921|museodelprado.es|
reina|Museu Reina Sofía|im|Guernica, de Picasso. Tem horário grátis|1.5|12|rs|t|2|1|40.4086,-3.6943|museoreinasofia.es|
debod|Templo de Debod|vrh|Templo egípcio e pôr do sol|0.8|0||n|||40.4240,-3.7178||1
espana|Plaza de España|n|Praça renovada no fim da Gran Vía|0.4|0||t|||40.4233,-3.7122||
almudena|Catedral de Almudena|ah|Em frente ao Palácio Real|0.6|0||m|||40.4157,-3.7145||
rastro|El Rastro|k|Feira de rua, só aos domingos|1.5|0||m|1,2,3,4,5,6||40.4087,-3.7074||
toledo|Toledo|bh|Cidade medieval das três culturas|7|0||m|||39.8628,-4.0273||||toledo:24
segovia|Segóvia|bh|Aqueduto romano e castelo|7|0||m|||40.9481,-4.1184||||segovia:22`,
bar:`sagrada|Sagrada Família|ia|A igreja de Gaudí, com áudio incluído|1.5|26|bu|m||1|41.4036,2.1744|sagradafamilia.org|1
guell|Parque Güell|iav|Terraço de mosaicos sobre a cidade|1.5|18|bu|t||1|41.4145,2.1527|parkguell.barcelona|1
batllo|Casa Batlló|ia|Fachada de dragão no Passeig de Gràcia|1.2|29|bu|t||1|41.3917,2.1649|casabatllo.es|
mila|Casa Milà|av|La Pedrera e seu telhado de guerreiros|1.2|25|bu|t||1|41.3954,2.1619|lapedrera.com|
campnou|Camp Nou|fe|Estádio em obras: ver por fora|0.6|0||m|||41.3809,2.1228|fcbarcelona.com|
barca|Museu do Barcelona|fm|Museu e mirante das obras|1.5|28|bu|m||1|41.3802,2.1200|fcbarcelona.com|
rambla|La Rambla|k|O calçadão clássico. Atenção aos furtos|0.8|0||t|||41.3809,2.1735||
gotico|Bairro Gótico|ihr|Ruelas medievais no centro|1.5|0||n|||41.3839,2.1763||1
barceloneta|Praia de Barceloneta|ipr|A praia mais perto do centro|2|0||t|||41.3785,2.1925||1
boqueria|Mercado de La Boqueria|c|Frutas, frutos do mar e tapas|0.8|0||m|0||41.3817,2.1716|boqueria.barcelona|
montjuic|Montjuïc|vn|Jardins, castelo e vista do porto|2.5|0||t|||41.3636,2.1586||
arco|Arco do Triunfo|a|Porta de tijolos da Exposição de 1888|0.4|0||t|||41.3911,2.1806||
ciutadella|Parque da Ciutadella|n|Lago, cascata e sombra|1|0||t|||41.3881,2.1870||
catedral|Catedral de Barcelona|ha|Gótica, com gansos no claustro|0.8|16||m||1|41.3840,2.1762|catedralbcn.org|
bunkers|Mirante dos Bunkers|vr|Vista de 360 graus|1|0||t|||41.4193,2.1617||
tibidabo|Tibidabo|vn|Parque de diversões no alto da serra|4|39||t|1,2||41.4225,2.1187|tibidabo.cat|
montserrat|Montserrat|bn|Mosteiro entre montanhas|7|0||m|||41.5933,1.8376||||montserrat:28`,
par:`eiffel|Torre Eiffel|iavr|Topo de elevador|2|36||n||1|48.8584,2.2945|toureiffel.paris|1
louvre|Museu do Louvre|im|Mona Lisa e muito mais|3|32|sp|m|2|1|48.8606,2.3376|louvre.fr|1
arcot|Arco do Triunfo|ihv|Terraço no centro da estrela|1|22||t||1|48.8738,2.2950|paris-arc-de-triomphe.fr|
champs|Champs-Élysées|k|A avenida das vitrines|1|0||t|||48.8698,2.3078||
montmartre|Montmartre|ir|Ladeiras, artistas e cafés|2|0||t|||48.8867,2.3431||1
sacre|Sacré-Cœur|iav|Basílica branca com vista de Paris|0.8|0||t|||48.8867,2.3430|sacre-coeur-montmartre.com|1
notre|Notre-Dame|iha|Reaberta em 2024. Entrada grátis|1|0||m||1|48.8530,2.3499|notredamedeparis.fr|1
versalhes|Palácio de Versalhes|ibha|Salão dos Espelhos e jardins|6|35|sp|m|1|1|48.8049,2.1204|chateauversailles.fr|||versalhes:9
sena|Rio Sena|ir|Passeio de barco de uma hora|1|18||n|||48.8600,2.2930||
disney|Disneyland Paris|b|Um dia de parque|10|110||m||1|48.8722,2.7758|disneylandparis.com|||disney:11
psg|Parc des Princes|fe|Visita ao estádio do PSG|1.5|28||m||1|48.8414,2.2530|psg.fr|
orsay|Museu de Orsay|im|Impressionistas em uma antiga estação|2|17||t|1|1|48.8600,2.3266|musee-orsay.fr|
luxembourg|Jardim de Luxemburgo|nr|Cadeiras verdes e fontes|1|0||t|||48.8462,2.3372||
troca|Trocadéro|vr|A melhor vista da torre|0.6|0||n|||48.8616,2.2886||`,
lon:`bigben|Big Ben e Parlamento|iha|O relógio mais famoso do mundo, por fora|0.7|0||t|||51.5007,-0.1246|parliament.uk|1
abbey|Abadia de Westminster|ih|Coroações desde 1066|1.5|31|eu|m|0|1|51.4993,-0.1273|westminster-abbey.org|
tower|Torre de Londres|ih|Joias da Coroa e guardas|2.5|37|tl|m||1|51.5081,-0.0759|hrp.org.uk|
towerb|Ponte da Torre|iav|Atravessar a pé de graça|0.6|0||t|||51.5055,-0.0754||1
british|Museu Britânico|im|Pedra de Roseta. Entrada grátis|2.5|0||m||1|51.5194,-0.1270|britishmuseum.org|1
eye|Roda-gigante de Londres|vr|A London Eye, às margens do Tâmisa|1|29|le|t||1|51.5033,-0.1196|londoneye.com|
bucking|Palácio de Buckingham|ih|Troca da guarda, por fora|1|0||m|||51.5014,-0.1419|rct.uk|1
natgal|Galeria Nacional|m|Van Gogh e Turner. Entrada grátis|2|0||t|||51.5089,-0.1283|nationalgallery.org.uk|
camden|Mercado de Camden|kc|Feira alternativa e comida de rua|1.5|0||t|||51.5415,-0.1466||
borough|Mercado Borough|c|O mercado mais gostoso da cidade|1|0||m|1||51.5055,-0.0910|boroughmarket.org.uk|
hyde|Hyde Park|n|Lago e gramado no centro|1|0||t|||51.5073,-0.1657||
wembley|Wembley|fe|Visita ao estádio da seleção inglesa|1.5|26||m||1|51.5560,-0.2796|wembleystadium.com|
soho|Soho e Covent Garden|ok|Teatros, bares e lojas|2|0||n|||51.5137,-0.1300||`,
ams:`canais|Passeio de barco pelos canais|ir|Uma hora pelo cinturão histórico|1|18||t|||52.3740,4.8970||1
vangogh|Museu Van Gogh|im|A maior coleção do pintor|2|25||m||1|52.3584,4.8811|vangoghmuseum.nl|
rijks|Rijksmuseum|im|Rembrandt e Vermeer|2.5|25||m||1|52.3600,4.8852|rijksmuseum.nl|
anne|Casa de Anne Frank|ih|O esconderijo do diário. Esgota cedo|1.3|16||t||1|52.3752,4.8840|annefrank.org|
jordaan|Jordaan|ir|Ruas de canal e cafés|1.5|0||t|||52.3745,4.8800||1
vondel|Vondelpark|n|O parque das bicicletas|1|0||t|||52.3580,4.8686||1
dam|Praça Dam|h|O coração da cidade|0.5|0||t|||52.3731,4.8926||
cuyp|Mercado Albert Cuyp|ck|Comida de rua e stroopwafel|1|0||m|0||52.3560,4.8950||
zaanse|Zaanse Schans|bh|Moinhos de vento de verdade|4|0||m|||52.4740,4.8169||||zaanse:9
arena|Johan Cruijff Arena|fe|Visita ao estádio do Ajax|1.3|25||m||1|52.3143,4.9419|johancruijffarena.nl|
nove|De Negen Straatjes|k|Nove ruas de lojinhas|1|0||t|||52.3700,4.8850||`,
ber:`brand|Portão de Brandemburgo|iha|O símbolo da reunificação|0.5|0||t|||52.5163,13.3777||1
reichstag|Reichstag|iav|Cúpula de vidro grátis, com cadastro|1.2|0||n||1|52.5186,13.3762|bundestag.de|1
eastside|Muro de Berlim|ih|O trecho pintado por artistas|1|0||t|||52.5050,13.4397||1
memorial|Memorial do Holocausto|h|Blocos de concreto e silêncio|0.8|0||m|||52.5139,13.3786|stiftung-denkmal.de|1
museus|Ilha dos Museus|m|Cinco museus em uma ilha|2.5|24||m|1|1|52.5169,13.4010|smb.museum|
tv|Torre de TV|v|A vista mais alta da Alemanha|1|28||t||1|52.5208,13.4094|tv-turm.de|
charlie|Checkpoint Charlie|h|A antiga fronteira|0.4|0||t|||52.5075,13.3904||
tier|Tiergarten|n|O grande parque central|1|0||t|||52.5145,13.3501||
kreuz|Kreuzberg|oc|Bares e comida turca|2|0||n|||52.4990,13.4030||
olymp|Estádio Olímpico|feh|O estádio de 1936 e da final de 2006|1.5|11||m|||52.5147,13.2395|olympiastadion.berlin|
muro|Memorial do Muro|h|Como era a divisão da cidade|1.2|0||m|1||52.5351,13.3903|berliner-mauer-gedenkstaette.de|`,
pra:`carlos|Ponte Carlos|ihr|Trinta estátuas sobre o Moldava|0.7|0||m|||50.0865,14.4114||1
castelo|Castelo de Praga|iha|Catedral, palácio e Rua Dourada|2.5|450||m||1|50.0909,14.4005|hrad.cz|1
velha|Praça da Cidade Velha|iha|Torres góticas e fachadas coloridas|1|0||t|||50.0875,14.4213||1
relogio|Relógio Astronômico|hv|Subida à torre da prefeitura|0.8|350||t|||50.0870,14.4207|prague.eu|
judeu|Bairro Judeu|h|Sinagogas e o antigo cemitério|2|600||m|6||50.0900,14.4180|jewishmuseum.cz|
lennon|Muro de Lennon|r|Grafite que muda todo dia|0.3|0||t|||50.0863,14.4068||
petrin|Colina Petřín|nvr|Jardins e torre com vista|1.5|250||t|||50.0834,14.3950||
letna|Letná|vo|Cerveja com vista das pontes|1.2|0||n|||50.0960,14.4200||1
vysehrad|Vyšehrad|hn|Fortaleza tranquila sobre o rio|1.5|0||t|||50.0644,14.4180|praha-vysehrad.cz|
danca|Casa Dançante|a|Prédio torto de Frank Gehry|0.3|0||t|||50.0755,14.4141||
cerveja|Rota de cervejarias|co|Tchecas clássicas no balcão|2|300||n|||50.0820,14.4170||`,
vie:`schon|Palácio de Schönbrunn|iha|O palácio de verão de Sissi|2.5|34||m||1|48.1845,16.3122|schoenbrunn.at|1
belve|Belvedere|im|O Beijo, de Klimt|1.5|19||t||1|48.1915,16.3809|belvedere.at|
hofburg|Hofburg|h|Museu Sissi e aposentos imperiais|1.5|20||m||1|48.2066,16.3657|hofburg-wien.at|
stephan|Catedral de Santo Estêvão|iha|Telhado de azulejos no centro|0.8|0||m|||48.2085,16.3731|stephanskirche.at|1
opera|Ópera de Viena|ar|Ingresso em pé custa pouco|3|15||n||1|48.2030,16.3690|wiener-staatsoper.at|
prater|Prater|r|Roda-gigante de 1897|1|15||n|||48.2166,16.3960|wienerriesenrad.com|
nasch|Naschmarkt|c|Mercado de comida ao ar livre|1|0||m|0||48.1985,16.3635||1
ring|Ringstrasse|a|Volta de bonde pelos palácios|1|3||t|||48.2050,16.3600||
khm|Museu de História da Arte|m|Bruegel e um café lindo|2|23||t|1|1|48.2038,16.3617|khm.at|
donau|Ilha do Danúbio|np|Praia de rio dos vienenses|2|0||t|||48.2280,16.4110||
hundert|Hundertwasserhaus|a|Prédio colorido sem linhas retas|0.4|0||t|||48.2074,16.3943||`,
bud:`parl|Parlamento|iha|Visita guiada ao salão da coroa|1|13000||m||1|47.5071,19.0457|parlament.hu|1
pesc|Bastião dos Pescadores|ivr|A melhor vista do Parlamento|1|0||t|||47.5022,19.0348|1||
buda|Castelo de Buda|ih|Pátios e jardins gratuitos|1.5|0||t|||47.4961,19.0396||1
szech|Banhos Széchenyi|ir|Águas termais ao ar livre|3|13000||t||1|47.5186,19.0819|szechenyifurdo.hu|
correntes|Ponte das Correntes|iav|Travessia a pé iluminada|0.4|0||n|||47.4990,19.0437||1
estevao|Basílica de Santo Estêvão|hav|Terraço sobre Peste|1|4500||t|||47.5009,19.0540|bazilika.biz|
ruin|Bares em ruínas|io|Bares em prédios abandonados|2|0||n|||47.4970,19.0634||
mercado|Mercado Central|ck|Lángos e páprica|1|0||m|0||47.4870,19.0587||
gellert|Colina Gellért|vn|Subida curta e vista enorme|1.2|0||n|||47.4866,19.0466||
sapatos|Sapatos no Danúbio|h|Memorial na margem do rio|0.3|0||t|||47.5040,19.0449||
margarida|Ilha Margarida|n|Parque no meio do Danúbio|1.5|0||t|||47.5270,19.0470||`,
rom:`coliseu|Coliseu|iha|Vale também para o Fórum|1.5|18|px|m||1|41.8902,12.4922|colosseo.it|1
forum|Fórum Romano e Palatino|ih|Incluído no ingresso do Coliseu|2|0||m|||41.8925,12.4853|colosseo.it|1
vaticano|Museus do Vaticano|im|Capela Sistina, com reserva|3|25|va|m|0|1|41.9065,12.4536|museivaticani.va|
pedro|Basílica de São Pedro|iha|Entrada grátis, com fila|1.2|0||t|||41.9022,12.4539|basilicasanpietro.va|1
trevi|Fontana di Trevi|ir|Da praça é grátis. Vá cedo ou bem tarde|0.4|0||n|||41.9009,12.4833||1
panteao|Panteão|ih|A cúpula de dois mil anos|0.7|5||t||1|41.8986,12.4769||
navona|Piazza Navona|ar|Fontes de Bernini|0.6|0||n|||41.8992,12.4731||
espanha|Praça de Espanha|k|A escadaria mais famosa|0.5|0||t|||41.9058,12.4823||
traste|Trastevere|icr|Jantar em ruas de pedra|2|0||n|||41.8890,12.4700||1
borghese|Villa Borghese|nr|O parque e seu lago|1.5|0||t|||41.9142,12.4854||
angelo|Castelo Sant’Angelo|hv|Fortaleza com vista do Vaticano|1.3|16||t|1|1|41.9031,12.4663||
olimpico|Estádio Olímpico|fe|Visita à casa de Roma e Lazio|1.5|25||m||1|41.9339,12.4547||`,
ven:`marcos|Praça São Marcos|iha|O salão da cidade|0.7|0||m|||45.4341,12.3388||1
basilica|Basílica de São Marcos|iha|Mosaicos dourados|1|10||m||1|45.4346,12.3397|basilicasanmarco.it|
doge|Palácio Ducal|ih|Salões e a Ponte dos Suspiros|2|35|fa|m||1|45.4337,12.3404|palazzoducale.visitmuve.it|
rialto|Ponte Rialto|iav|A ponte sobre o Grande Canal|0.4|0||t|||45.4380,12.3359||1
canal|Grande Canal de vaporetto|ir|Linha 1, de ponta a ponta|1|10||t|||45.4400,12.3300|actv.avmspa.it|1
burano|Burano|bir|Ilha de casas coloridas|4|0||t|||45.4854,12.4167||||burano:20
murano|Murano|k|Sopradores de vidro|1.5|0||m|||45.4583,12.3530||||burano:20
campanile|Campanário de São Marcos|v|Elevador até o topo|0.7|15||t|||45.4340,12.3390||
dorso|Dorsoduro|ro|Pôr do sol e cicchetti|1.5|0||n|||45.4310,12.3260||
gondola|Passeio de gôndola|r|30 min, preço dividido por dois|0.5|45||t|||45.4350,12.3370||
accademia|Galerias da Accademia|m|Mestres venezianos|1.5|15||t|1|1|45.4313,12.3282|gallerieaccademia.it|`,
ate:`acropole|Acrópole|ihv|Partenon. Vá na abertura|2|30|ac|m||1|37.9715,23.7257|hhticket.gr|1
macropole|Museu da Acrópole|im|As estátuas originais|1.5|20||t||1|37.9684,23.7285|theacropolismuseum.gr|
agora|Ágora Antiga|h|Onde Sócrates conversava|1.3|20||m|||37.9747,23.7220|hhticket.gr|
plaka|Plaka|ir|Ruas de buganvílias aos pés da Acrópole|1.5|0||t|||37.9725,23.7300||1
monas|Monastiraki|ko|Feira, bares e vista|1.5|0||n|||37.9762,23.7258||1
zeus|Templo de Zeus|h|Colunas gigantes|0.7|20||m|||37.9693,23.7331|hhticket.gr|
panat|Estádio Panatenaico|eh|Mármore dos Jogos de 1896|1|12||m|||37.9683,23.7411|panathenaicstadium.gr|
lica|Monte Licabeto|vr|O pôr do sol da cidade|1.3|0||n|||37.9819,23.7431||1
sintagma|Praça Sintagma|h|Troca da guarda|0.5|0||m|||37.9755,23.7348||
sunion|Cabo Súnion|bpr|Templo de Poseidon no mar|6|20||t|||37.6502,24.0246|||||sunion:16
glyfada|Praia de Glyfada|p|Praia da cidade, de bonde|3|0||t|||37.8630,23.7460||`};
const ATR={};
for(const c in BRUTO)for(const l of BRUTO[c].split('\n')){const v=l.split('|'),[la,lo]=v[10].split(',').map(Number),bv=v.slice(12).find(x=>/:/.test(x||''));
 ATR[v[0]]={id:v[0],c,n:v[1],k:v[2]+(+v[5]===0?'g':''),d:v[3],h:+v[4],p:+v[5],f:v[6],m:v[7],off:v[8]?v[8].split(',').map(Number):[],r:v[9]==='1',la,lo,w:/\./.test(v[11]||'')?v[11]:'',s:v[12]==='1'||v[11]==='1',bv:bv?{g:bv.split(':')[0],e:+bv.split(':')[1]}:null}}
// Capacidade aproximada, atual ou prevista após obras
const ESTADIOS=[['lis','Estádio da Luz','cerca de 68 mil','Benfica','Metrô Colégio Militar/Luz','luz'],['lis','Estádio José Alvalade','cerca de 52 mil','Sporting','Metrô Campo Grande','alvalade'],['por','Estádio do Dragão','cerca de 50 mil','FC Porto','Metrô Estádio do Dragão','dragao'],['mad','Santiago Bernabéu','cerca de 83 mil','Real Madrid','Metrô Santiago Bernabéu','bernabeu'],['mad','Metropolitano','cerca de 70 mil','Atlético de Madrid','Metrô Estadio Metropolitano','metro'],['bar','Camp Nou','cerca de 105 mil após a obra','Barcelona','Metrô Collblanc ou Palau Reial','campnou'],['bar','Estádio RCDE','cerca de 40 mil','Espanyol','Trem até Cornellà',''],['sev','La Cartuja','cerca de 70 mil após a obra','Seleção espanhola e finais','Ônibus a partir do centro',''],['bil','San Mamés','cerca de 53 mil','Athletic Bilbao','Metrô San Mamés',''],['zar','Nova Romareda','cerca de 43 mil, em obras','Real Zaragoza','Bonde Emperador Carlos V',''],['val','Nou Mestalla','cerca de 70 mil, em obras','Valencia','Metrô Beniferri',''],['vig','Balaídos','em ampliação','Celta','Ônibus a partir do centro',''],['lpa','Gran Canaria','cerca de 44 mil após a obra','Las Palmas','Ônibus a partir do centro',''],['cas','Hassan II','115 mil previstos, em obras','Seleção marroquina','Ainda em definição','']];
const TRECHOS={'lis-por':['Trem','3 h',35],'por-vig':['Trem','2 h 20',20],'lis-mad':['Voo','1 h 20',90],'por-mad':['Voo','1 h 15',85],'mad-bar':['Trem','2 h 45',70],'mad-sev':['Trem','2 h 45',65],'mad-zar':['Trem','1 h 20',40],'zar-bar':['Trem','1 h 40',45],'mad-val':['Trem','1 h 50',45],'val-bar':['Trem','3 h',40],'mad-bil':['Ônibus','4 h 30',40],'zar-bil':['Ônibus','4 h',30],'mad-vig':['Trem','4 h 30',55],'lis-sev':['Ônibus','7 h',40],'val-zar':['Ônibus','4 h 30',30],'lis-vig':['Trem','5 h 30',50],'lon-par':['Trem','2 h 20',90],'par-ams':['Trem','3 h 20',80],'lon-ams':['Trem','4 h',90],'ams-ber':['Trem','6 h',60],'ber-pra':['Trem','4 h 15',40],'pra-vie':['Trem','4 h',35],'vie-bud':['Trem','2 h 40',30],'rom-ven':['Trem','4 h',45],'bar-par':['Trem','6 h 45',80]};
// Modelos de viagem. s: cidade + noites, * = um jogo. pro/con: textos fixos; preço, tempo e compatibilidade são calculados na hora
const MODELOS=[
{id:'economica',img:'por',n:'Copa Econômica',s:'por3,lis4*,mad5*',d:'As três cidades mais baratas da Copa, com transporte curto e muita coisa grátis.',pro:['Diárias mais baixas da lista','Só duas trocas de cidade'],con:['Barcelona fica de fora']},
{id:'essencial',img:'lis',n:'Copa Ibérica Essencial',s:'lis4,mad5*,bar4*',d:'O clássico de Portugal e Espanha, com tempo de sobra nas três capitais do turismo ibérico.',pro:['Fácil de organizar','Trem rápido entre Madri e Barcelona'],con:['Não passa pelo Porto'],pri:1},
{id:'completa',img:'bar',n:'Copa Ibérica Completa',s:'lis3*,por3,mad4*,bar3*',d:'As quatro grandes sedes de Portugal e Espanha em uma viagem só, com três jogos.',pro:['Quatro cidades candidatas à Copa','Três jogos em 15 dias','Dois países, uma moeda'],con:['Três noites em quase toda cidade pede ritmo'],pri:1},
{id:'paris',img:'par',n:'Copa e Paris',s:'lis3,mad4*,bar4*,par4',d:'Jogos na Espanha e um final romântico em Paris.',pro:['Paris inteira para os dois no fim','Trem direto de Barcelona a Paris'],con:['Paris tem hotel e passeios caros'],pri:1},
{id:'londres',img:'lon',n:'Copa, Paris e Londres',s:'lis3,mad4*,bar4*,par4,lon4',d:'Copa mais as duas capitais mais famosas da Europa, ligadas por trem.',pro:['Museus grátis em Londres','Paris e Londres a 2 h 20 de trem'],con:['Londres exige outra moeda e autorização de entrada','Viagem longa']},
{id:'italia',img:'ven',n:'Copa e Itália',s:'lis3,mad4*,bar4*,ven2,rom4',d:'Depois dos jogos, canais em Veneza e império romano em Roma.',pro:['Comida e história do começo ao fim','Trem direto entre Veneza e Roma'],con:['Um voo a mais no meio da viagem','Roma e Veneza são quentes e cheias no verão']},
{id:'central',img:'pra',n:'Copa e Europa Central',s:'lis3,mad4*,bar3*,pra3,vie2,bud3',d:'Copa na Península e um giro por Praga, Viena e Budapeste, onde o dinheiro rende mais.',pro:['Seis cidades e cinco países','Praga e Budapeste são baratas no dia a dia'],con:['Muitas trocas de hotel','Três moedas diferentes']},
{id:'eurotrip',img:'rom',n:'Eurotrip de 20 dias',s:'lis3,mad4*,bar3*,par4,rom4',d:'Uma viagem mais longa, com Copa, Paris e Roma no mesmo roteiro.',pro:['Os ícones da Europa em 20 dias'],con:['Pede mais férias e mais dinheiro']},
{id:'calma',img:'mad',n:'Copa com menos deslocamentos',s:'mad6**,bar6*',d:'Só duas cidades, com tempo para viver cada uma e fazer bate-voltas.',pro:['Uma única troca de hotel','Noites de sobra para imprevistos'],con:['Um só país']},
{id:'turismo',img:'ams',n:'Copa e Turismo',s:'lis4*,mad3*,par4,ams3',d:'Metade Copa, metade passeio: dois jogos e depois Paris e os canais de Amsterdã.',pro:['Equilíbrio entre jogos e atrações','Trem de Paris a Amsterdã'],con:['Amsterdã tem taxa turística e hotel caros']}];
const TAREFAS=[[2027,'Definir a meta financeira','Dinheiro',1],[2027,'Começar a guardar dinheiro','Dinheiro',1],[2027,'Escolher os destinos favoritos','Roteiro'],[2027,'Verificar a validade dos passaportes','Documentos',1],[2027,'Acompanhar as sedes confirmadas pela FIFA','Copa'],[2028,'Revisar o orçamento com preços novos','Dinheiro'],[2028,'Tirar ou renovar passaportes','Documentos',1],[2028,'Pesquisar hospedagens e bairros','Reservas'],[2028,'Acompanhar o câmbio','Dinheiro'],[2028,'Definir o que é prioridade na viagem','Roteiro'],[2029,'Monitorar passagens','Reservas',1],[2029,'Acompanhar a venda de ingressos no site da FIFA','Copa',1],[2029,'Pesquisar reservas com cancelamento grátis','Reservas',1],[2029,'Revisar o roteiro depois do sorteio','Roteiro'],[2029,'Organizar documentos em uma pasta','Documentos'],[2030,'Confirmar os jogos e as cidades','Copa',1],[2030,'Fechar as hospedagens','Reservas',1],[2030,'Comprar trens e voos internos','Reservas'],[2030,'Contratar o seguro viagem','Reservas',1],[2030,'Comprar ingressos das atrações','Roteiro'],[2030,'Conferir requisitos de entrada na Europa','Documentos',1],[2030,'Arrumar as malas','Mala'],[2030,'Conferir todas as reservas','Reservas'],[2030,'Separar documentos impressos e no celular','Documentos']];
const PDFJS='jspdf.umd.min.js';
// id -> {src,alt,autor,licenca,fonte}. src pode ser um arquivo do repositório, como 'fotos/lis.jpg'.
// ids aceitos: cidades (lis), atrações (belem), estádios sem atração (est6), roteiros (m-paris), capa (capa) e entradas (e-roteiros, e-descobrir, e-zero, e-orcar).
// Vazio até haver fotos verificadas.
const FOTOS={};
