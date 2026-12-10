RP.addWorld({
  world: 3,
  lang: "af",
  name: "Markdorp",
  topic: "Skool, vriende en die gemeenskap",
  passages: [
    {
      id: "w03-a", doodle: "ball",
      title: "Die seun op die bankie",
      genre: "story",
      paragraphs: [
        "Op Maandag was daar 'n nuwe seun in die klas. Sy naam was Ruben, en hy kom van Upington. Tydens pouse het hy stoksielalleen op die bankie by die kraan gesit.",
        "Thandi was huiwerig om met hom te praat. Sê nou hy wil nie gesels nie? Tog het sy onthou hoe eensaam sy verlede jaar was, toe sy niemand hier geken het nie.",
        "Sy het haar moed bymekaargeskraap en langs hom gaan sit. \"Wil jy saam met ons sokker speel?\" het sy gevra. Ruben het verbaas opgekyk, asof hy nie sy ore kon glo nie.",
        "Die res van die pouse het hulle gespeel en gelag. Toe die klok lui, het Ruben gesê: \"Dankie dat jy my genooi het.\" Thandi het besef dat een klein vraag 'n groot verskil kan maak."
      ],
      words: [
        {
          word: "huiwerig",
          pos: "byvoeglike naamwoord",
          def: "onseker en nie lus om dadelik iets te doen nie",
          distractors: ["opgewonde en haastig om iets te begin doen", "kwaad omdat iets verkeerd geloop het", "moeg ná 'n lang dag se harde werk"],
          context: "Thandi was huiwerig om met hom te praat.",
          gap: "Die kat was ___ om oor die nat gras te loop."
        },
        {
          word: "eensaam",
          pos: "byvoeglike naamwoord",
          def: "hartseer omdat jy alleen is",
          distractors: ["bly omdat jy baie maats het", "moeg omdat jy min geslaap het", "bang omdat dit donker is"],
          context: "Tog het sy onthou hoe eensaam sy verlede jaar was, toe sy niemand hier geken het nie.",
          gap: "Oupa voel ___ vandat sy buurman na 'n ander dorp getrek het.",
          parts: "een (alleen) + -saam"
        },
        {
          word: "verbaas",
          pos: "byvoeglike naamwoord",
          def: "verras deur iets wat jy nie verwag het nie",
          distractors: ["kwaad oor iets wat iemand gesê het", "moeg van iets wat baie lank geduur het", "seker van iets wat jy baie goed ken"],
          context: "Ruben het verbaas opgekyk, asof hy nie sy ore kon glo nie.",
          gap: "Ek was ___ toe ek hoor ons kry die hele week geen huiswerk nie."
        },
        {
          word: "nooi",
          pos: "werkwoord",
          def: "om iemand te vra om saam te kom of saam te doen",
          distractors: ["om iemand te sê om dadelik weg te gaan", "om iemand te help om iets swaars te dra", "om iemand te wys waar hy iets kan kry"],
          context: "Toe die klok lui, het Ruben gesê: \"Dankie dat jy my genooi het.\"",
          gap: "Ek gaan my hele klas na my verjaardagpartytjie ___."
        },
        {
          word: "besef",
          pos: "werkwoord",
          def: "om skielik iets te verstaan of te weet",
          distractors: ["om iets heeltemal te vergeet", "om iets hardop te vra", "om iets stilletjies weg te steek"],
          context: "Thandi het besef dat een klein vraag 'n groot verskil kan maak.",
          gap: "Eers by die huis het ek ___ dat my trui nog op die sportveld lê."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Van watter dorp af het Ruben gekom?",
          options: ["Upington", "Kimberley", "Springbok", "Kuruman"],
          evidence: "Sy naam was Ruben, en hy kom van Upington.",
          explain: "Die eerste paragraaf sê dat Ruben van Upington kom."
        },
        {
          read: 1, type: "literal",
          q: "Waar het Ruben tydens pouse gesit?",
          options: ["Op die bankie by die kraan", "Onder die boom by die hek", "Op die trappe voor die klas", "Langs die sokkerveld se pale"],
          evidence: "Tydens pouse het hy stoksielalleen op die bankie by die kraan gesit.",
          explain: "Die teks sê hy het op die bankie by die kraan gesit."
        },
        {
          read: 1, type: "literal",
          q: "Wat het Thandi vir Ruben gevra?",
          options: ["Of hy saam sokker wil speel", "Of hy haar toebroodjie wil hê", "Of hy haar met huiswerk kan help", "Of hy van die nuwe skool hou"],
          evidence: "\"Wil jy saam met ons sokker speel?\" het sy gevra.",
          explain: "Thandi het gevra: \"Wil jy saam met ons sokker speel?\""
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"stoksielalleen\" in die eerste paragraaf?",
          options: ["Heeltemal alleen", "Baie moeg", "Effens siek", "Sonder kos"],
          evidence: "Tydens pouse het hy stoksielalleen op die bankie by die kraan gesit.",
          explain: "Ruben was nuut en het niemand geken nie, dus het hy heeltemal alleen gesit."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom het Thandi tog besluit om met Ruben te praat?",
          options: ["Sy het geweet hoe dit voel om alleen te wees", "Die juffrou het haar gevra om dit te doen", "Haar span het nog 'n speler nodig gehad", "Haar maats het haar daartoe uitgedaag"],
          evidence: "Tog het sy onthou hoe eensaam sy verlede jaar was",
          explain: "Thandi het onthou hoe eensaam sy self was, en daarom wou sy Ruben help."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom het Ruben verbaas opgekyk?",
          options: ["Hy het nie verwag dat iemand hom sou vra nie", "Hy het nie geweet hoe 'n mens sokker speel nie", "Hy het gedink dat die pouse al verby was", "Hy het Thandi lank gelede in Upington geken"],
          evidence: "Ruben het verbaas opgekyk, asof hy nie sy ore kon glo nie.",
          explain: "Hy kon skaars glo wat hy hoor, dus het hy nie so 'n vraag verwag nie."
        },
        {
          read: 2, type: "sequence",
          q: "Wat het Thandi gedoen net voordat sy haar vraag gevra het?",
          options: ["Sy het langs Ruben gaan sit", "Sy het saam met Ruben gelag", "Sy het vir Ruben dankie gesê", "Sy het saam met Ruben gespeel"],
          evidence: "Sy het haar moed bymekaargeskraap en langs hom gaan sit.",
          explain: "Sy het eers langs hom gaan sit en toe haar vraag gevra; die speel en lag het later gekom."
        },
        {
          read: 2, type: "literal",
          q: "Wanneer het Ruben vir Thandi dankie gesê?",
          options: ["Toe die klok lui", "Voor die skool begin het", "In die middel van die speletjie", "Toe sy langs hom gaan sit het"],
          evidence: "Toe die klok lui, het Ruben gesê: \"Dankie dat jy my genooi het.\"",
          explain: "Die laaste paragraaf sê hy het dankie gesê toe die klok lui."
        },
        {
          read: 3, type: "main",
          q: "Wat is die belangrikste boodskap van hierdie storie?",
          options: ["'n Klein vriendelike daad kan baie beteken", "Nuwe leerders moet self hul maats soek", "Sokker is die lekkerste speletjie vir pouse", "Dit is beter om altyd in een dorp te bly"],
          evidence: "Thandi het besef dat een klein vraag 'n groot verskil kan maak.",
          explain: "Die laaste sin sê dit: een klein vraag het vir Ruben 'n groot verskil gemaak."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom vertel die skrywer dat Thandi verlede jaar self niemand geken het nie?",
          options: ["Om te wys hoekom sy verstaan hoe Ruben voel", "Om te wys dat sy nie van haar skool hou nie", "Om te verduidelik hoekom sy so goed sokker speel", "Om te wys dat sy en Ruben ou vriende is"],
          evidence: "Tog het sy onthou hoe eensaam sy verlede jaar was, toe sy niemand hier geken het nie.",
          explain: "Omdat Thandi self eensaam was, verstaan sy hoe Ruben voel en wil sy hom help."
        },
        {
          read: 3, type: "inference",
          q: "Hoe het Ruben aan die einde van die pouse gevoel?",
          options: ["Dankbaar en gelukkig", "Kwaad en moeg", "Skaam en bang", "Verveeld en honger"],
          evidence: "Toe die klok lui, het Ruben gesê: \"Dankie dat jy my genooi het.\"",
          explain: "Hy het gespeel en gelag en toe dankie gesê, dus was hy dankbaar en gelukkig."
        },
        {
          read: 3, type: "inference",
          q: "Wat wys die woorde \"Sy het haar moed bymekaargeskraap\" vir ons?",
          options: ["Dit was vir Thandi nie maklik om te gaan praat nie", "Thandi was kwaad omdat Ruben alleen gesit het", "Thandi was haastig om te gaan sokker speel", "Thandi het vergeet wat sy vir Ruben wou sê"],
          evidence: "Thandi was huiwerig om met hom te praat.",
          explain: "Thandi was huiwerig, dus moes sy eers moed kry voordat sy met hom kon praat."
        }
      ]
    },
    {
      id: "w03-b", doodle: "basket",
      title: "'n Tuin vir almal",
      genre: "info",
      paragraphs: [
        "In baie dorpe is daar 'n gemeenskapstuin. Dit is 'n stuk grond waar bure saam groente plant. Die hele gemeenskap, dus al die mense wat in die omgewing woon, mag help.",
        "Die werk word deur vrywilligers gedoen. 'n Vrywilliger is iemand wat help sonder om daarvoor betaal te word. Party spit die grond om, en ander plant saad of trek onkruid uit. Kinders gooi dikwels die plante nat.",
        "Wanneer die groente ryp is, oes die tuiniers dit. Hulle pluk die spinasie en boontjies en trek die wortels uit die grond. Daarna verdeel hulle die kos, sodat elke gesin 'n deel kry. Wat oorbly, gaan na 'n sopkombuis.",
        "So 'n tuin lewer meer as kos. Bure leer mekaar ken, en almal is trots op wat hulle saam gekweek het."
      ],
      words: [
        {
          word: "gemeenskap",
          pos: "selfstandige naamwoord",
          def: "al die mense wat in dieselfde omgewing woon",
          distractors: ["al die plante wat in dieselfde tuin groei", "al die winkels wat in dieselfde straat staan", "al die kinders wat in dieselfde klas sit"],
          context: "Die hele gemeenskap, dus al die mense wat in die omgewing woon, mag help.",
          gap: "Ons hele ___ het saamgestaan om die park naby ons huis skoon te maak."
        },
        {
          word: "vrywilliger",
          pos: "selfstandige naamwoord",
          def: "iemand wat help sonder om betaal te word",
          distractors: ["iemand wat groente op die mark verkoop", "iemand wat ander mense se werk nagaan", "iemand wat elke dag laat by die werk kom"],
          context: "'n Vrywilliger is iemand wat help sonder om daarvoor betaal te word.",
          gap: "Die dierehawe soek 'n ___ wat Saterdae verniet die honde wil kom was.",
          parts: "vry + wil + -er (persoon): iemand wat uit vrye wil help"
        },
        {
          word: "oes",
          pos: "werkwoord",
          def: "om ryp groente of vrugte van die land af te haal",
          distractors: ["om saad in klam grond te plant", "om onkruid tussen plante uit te trek", "om jong plantjies elke dag nat te gooi"],
          context: "Wanneer die groente ryp is, oes die tuiniers dit.",
          gap: "In die herfs ___ die boer sy mielies met 'n groot masjien."
        },
        {
          word: "verdeel",
          pos: "werkwoord",
          def: "om iets in dele te sny of te skei sodat elkeen iets kry",
          distractors: ["om iets weg te steek sodat niemand dit kry nie", "om iets op te eet voordat die ander kom", "om iets vir baie geld aan ander te verkoop"],
          context: "Daarna verdeel hulle die kos, sodat elke gesin 'n deel kry.",
          gap: "Ma sal die koek ___ sodat ons al vyf 'n stukkie kan eet.",
          parts: "ver- + deel (stuk)"
        },
        {
          word: "kweek",
          pos: "werkwoord",
          def: "om plante te laat groei en hulle te versorg",
          distractors: ["om plante in die winkel te gaan koop", "om plante af te sny en weg te gooi", "om plante te tel en neer te skryf"],
          context: "Bure leer mekaar ken, en almal is trots op wat hulle saam gekweek het.",
          gap: "Ouma wil vanjaar tamaties in haar agterplaas ___."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Wat is 'n gemeenskapstuin?",
          options: ["Grond waar bure saam groente plant", "'n Winkel waar bure groente koop", "'n Park waar kinders smiddae speel", "'n Plaas wat aan een boer behoort"],
          evidence: "Dit is 'n stuk grond waar bure saam groente plant.",
          explain: "Die eerste paragraaf sê dit is 'n stuk grond waar bure saam groente plant."
        },
        {
          read: 1, type: "literal",
          q: "Waarmee help kinders dikwels in die tuin?",
          options: ["Om die plante nat te gooi", "Om die grond om te spit", "Om die kos te verkoop", "Om die heining te bou"],
          evidence: "Kinders gooi dikwels die plante nat.",
          explain: "Die teks sê kinders gooi dikwels die plante nat."
        },
        {
          read: 1, type: "literal",
          q: "Waarheen gaan die kos wat oorbly?",
          options: ["Na 'n sopkombuis", "Na 'n groot winkel", "Na die vullisdrom", "Na 'n ander stad"],
          evidence: "Wat oorbly, gaan na 'n sopkombuis.",
          explain: "Die derde paragraaf sê dat die kos wat oorbly na 'n sopkombuis gaan."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"ryp\" in die sin \"Wanneer die groente ryp is\"?",
          options: ["Gereed om gepluk en geëet te word", "Te klein om al gepluk te word", "Vol stof en modder van die tuin", "Oud en glad nie meer lekker nie"],
          evidence: "Wanneer die groente ryp is, oes die tuiniers dit.",
          explain: "Die tuiniers pluk die groente eers wanneer dit ryp is, dus is dit dan gereed om te eet."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom werk die mense in die tuin sonder betaling?",
          options: ["Hulle wil mekaar help en kry self ook kos", "Hulle moet dit doen om skoolpunte te kry", "Hulle het nie 'n ander plek om te bly nie", "Hulle wil die grond later duur verkoop"],
          evidence: "Daarna verdeel hulle die kos, sodat elke gesin 'n deel kry.",
          explain: "Die helpers word nie betaal nie, maar elke gesin kry 'n deel van die kos."
        },
        {
          read: 2, type: "inference",
          q: "Wat wys die sin oor die sopkombuis vir ons?",
          options: ["Die tuin help ook mense buite die tuin", "Die tuiniers hou nie van groente nie", "Daar groei te min kos in die tuin", "Die sopkombuis besit die hele tuin"],
          evidence: "Wat oorbly, gaan na 'n sopkombuis.",
          explain: "Die kos wat oorbly word weggegee, dus kry ander mense ook iets uit die tuin."
        },
        {
          read: 2, type: "sequence",
          q: "Wat doen die tuiniers net nadat hulle die groente geoes het?",
          options: ["Hulle verdeel die kos", "Hulle spit die grond om", "Hulle plant die saad", "Hulle gooi die plante nat"],
          evidence: "Daarna verdeel hulle die kos, sodat elke gesin 'n deel kry.",
          explain: "Eers word die groente gepluk, en daarna verdeel die tuiniers die kos."
        },
        {
          read: 2, type: "literal",
          q: "Watter groente trek die tuiniers uit die grond?",
          options: ["Wortels", "Spinasie", "Boontjies", "Tamaties"],
          evidence: "Hulle pluk die spinasie en boontjies en trek die wortels uit die grond.",
          explain: "Die spinasie en boontjies word gepluk, maar die wortels word uit die grond getrek."
        },
        {
          read: 3, type: "main",
          q: "Waaroor gaan hierdie teks hoofsaaklik?",
          options: ["Hoe bure saam 'n tuin bewerk en die kos deel", "Hoe 'n mens die beste spinasie kan plant", "Hoekom groente gesonder is as lekkergoed", "Hoe 'n sopkombuis elke dag kos maak"],
          evidence: "Dit is 'n stuk grond waar bure saam groente plant.",
          explain: "Die hele teks verduidelik hoe mense saam in die tuin werk en die kos verdeel."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom het die skrywer die laaste paragraaf bygevoeg?",
          options: ["Om te wys dat die tuin mense ook nader aan mekaar bring", "Om te wys dat tuinwerk te swaar is vir kinders", "Om te verduidelik hoe 'n mens wortels kook", "Om te vertel hoeveel die groente by die mark kos"],
          evidence: "Bure leer mekaar ken, en almal is trots op wat hulle saam gekweek het.",
          explain: "Die laaste paragraaf wys dat die tuin nie net kos gee nie: bure leer mekaar ook ken."
        },
        {
          read: 3, type: "inference",
          q: "Wat bedoel die skrywer met \"So 'n tuin lewer meer as kos\"?",
          options: ["Die tuin bring ook vriendskap en trots", "Die tuin lewer te veel groente op", "Die tuin kos baie geld om aan te lê", "Die tuin het ook blomme en vrugtebome"],
          evidence: "Bure leer mekaar ken, en almal is trots op wat hulle saam gekweek het.",
          explain: "Die volgende sin verduidelik dit: bure leer mekaar ken en is trots op hul werk."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom is daar baie helpers nodig in so 'n tuin?",
          options: ["Daar is baie verskillende take om te doen", "Net een mens mag op 'n slag daar werk", "Die groente word baie vinnig sleg", "Die tuin is net een dag per jaar oop"],
          evidence: "Party spit die grond om, en ander plant saad of trek onkruid uit.",
          explain: "Daar moet gespit, geplant, onkruid uitgetrek en natgegooi word, en dit is baie werk."
        }
      ]
    },
    {
      id: "w03-c", doodle: "pot",
      title: "Pannekoek op markdag",
      genre: "story",
      paragraphs: [
        "Graad 6B wou geld insamel vir nuwe boeke. \"Kom ons hou 'n markdag,\" was Sipho se voorstel. Die klas was dadelik entoesiasties, en almal het opgewonde begin planne maak.",
        "Lerato en Mia sou pannekoek bak, maar hulle kon nie oor die prys saamstem nie. \"Tien rand,\" het Mia gesê. \"Dis te duur,\" het Lerato gestry. Juffrou Botha het gesê hulle moet eers uitwerk wat die meel, eiers en melk kos.",
        "Die meisies het gereken en op sewe rand besluit. Op markdag was hul tafel die besigste. Teen tweede pouse was elke pannekoek verkoop.",
        "Toe die klas die geld tel en hul koste aftrek, was die wins meer as agthonderd rand. \"Julle het uitstekend gewerk,\" het Juffrou gesê. Lerato het vir Mia geknipoog. Hul stryery was lankal vergete."
      ],
      words: [
        {
          word: "insamel",
          pos: "werkwoord",
          def: "om geld of goed by baie mense bymekaar te kry",
          distractors: ["om geld of goed aan baie mense uit te deel", "om geld of goed iewers veilig weg te steek", "om geld of goed op die pad te verloor"],
          context: "Graad 6B wou geld insamel vir nuwe boeke.",
          gap: "Ons skool wil ou komberse ___ vir die dierehawe.",
          parts: "in + samel (bymekaarmaak)"
        },
        {
          word: "voorstel",
          pos: "selfstandige naamwoord",
          def: "'n plan of idee wat jy vir ander mense gee",
          distractors: ["'n fout wat jy in jou werk maak", "'n reël wat almal moet gehoorsaam", "'n antwoord wat heeltemal verkeerd is"],
          context: "\"Kom ons hou 'n markdag,\" was Sipho se voorstel.",
          gap: "Pa se ___ was dat ons Sondag by die dam gaan piekniek hou."
        },
        {
          word: "entoesiasties",
          pos: "byvoeglike naamwoord",
          def: "baie opgewonde en gretig oor iets",
          distractors: ["baie moeg en vaak ná iets", "baie bang en senuweeagtig oor iets", "baie kwaad en ongeduldig oor iets"],
          context: "Die klas was dadelik entoesiasties, en almal het opgewonde begin planne maak.",
          gap: "My boetie is so ___ oor swem dat hy elke dag vra wanneer ons weer gaan."
        },
        {
          word: "wins",
          pos: "selfstandige naamwoord",
          def: "die geld wat oorbly nadat jy jou koste betaal het",
          distractors: ["die geld wat jy by iemand anders leen", "die geld wat jy elke maand moet betaal", "die geld wat jy op pad skool toe verloor"],
          context: "Toe die klas die geld tel en hul koste aftrek, was die wins meer as agthonderd rand.",
          gap: "Ons het vyftig rand aan lemoene bestee en tagtig rand se sap verkoop, dus was ons ___ dertig rand."
        },
        {
          word: "uitstekend",
          pos: "bywoord",
          def: "baie, baie goed",
          distractors: ["baie, baie stadig", "glad nie goed nie", "net-net goed genoeg"],
          context: "\"Julle het uitstekend gewerk,\" het Juffrou gesê.",
          gap: "Zinhle het so ___ gesing dat die hele saal vir haar opgestaan het."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Waarvoor wou graad 6B geld insamel?",
          options: ["Vir nuwe boeke", "Vir 'n uitstappie", "Vir nuwe sokkerballe", "Vir 'n klaspartytjie"],
          evidence: "Graad 6B wou geld insamel vir nuwe boeke.",
          explain: "Die eerste sin sê hulle wou geld insamel vir nuwe boeke."
        },
        {
          read: 1, type: "literal",
          q: "Wat sou Lerato en Mia vir die markdag maak?",
          options: ["Pannekoek", "Vetkoek", "Koeksisters", "Springmielies"],
          evidence: "Lerato en Mia sou pannekoek bak",
          explain: "Die tweede paragraaf sê Lerato en Mia sou pannekoek bak."
        },
        {
          read: 1, type: "literal",
          q: "Op watter prys het die meisies besluit?",
          options: ["Sewe rand", "Tien rand", "Vyf rand", "Agt rand"],
          evidence: "Die meisies het gereken en op sewe rand besluit.",
          explain: "Nadat hulle gereken het, het die meisies op sewe rand besluit."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"gestry\" in die tweede paragraaf?",
          options: ["Gesê dat sy nie saamstem nie", "Gelag oor wat haar maat sê", "Gevra of sy kan help bak", "Gefluister sodat niemand hoor nie"],
          evidence: "Lerato en Mia sou pannekoek bak, maar hulle kon nie oor die prys saamstem nie.",
          explain: "Die meisies kon nie saamstem nie, en Lerato het gesê Mia se prys is te duur."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom moes die meisies eers uitwerk wat die meel, eiers en melk kos?",
          options: ["Om 'n regverdige prys te kan kies", "Om te sien wie die beste kan reken", "Om te weet hoe lank hulle moet bak", "Om die geld vir Juffrou terug te gee"],
          evidence: "Die meisies het gereken en op sewe rand besluit.",
          explain: "Eers toe hulle geweet het wat alles kos, kon hulle op 'n goeie prys besluit."
        },
        {
          read: 2, type: "inference",
          q: "Hoe weet ons dat sewe rand 'n goeie prys was?",
          options: ["Al die pannekoeke is verkoop", "Mia was steeds kwaad daaroor", "Niemand het by hul tafel gekoop nie", "Juffrou Botha het die prys gekies"],
          evidence: "Teen tweede pouse was elke pannekoek verkoop.",
          explain: "Hul tafel was die besigste en elke pannekoek is verkoop, dus was die prys reg."
        },
        {
          read: 2, type: "sequence",
          q: "Wat het eerste gebeur?",
          options: ["Sipho het 'n markdag voorgestel", "Die meisies het op 'n prys besluit", "Die klas het die geld getel", "Elke pannekoek is verkoop"],
          evidence: "\"Kom ons hou 'n markdag,\" was Sipho se voorstel.",
          explain: "Sipho se voorstel kom heel eerste; daarna volg die prys, die verkope en die tel van die geld."
        },
        {
          read: 2, type: "literal",
          q: "Hoeveel wins het die klas gemaak?",
          options: ["Meer as agthonderd rand", "Net minder as sewe rand", "Presies tien rand", "Byna tweehonderd rand"],
          evidence: "was die wins meer as agthonderd rand",
          explain: "Die laaste paragraaf sê die wins was meer as agthonderd rand."
        },
        {
          read: 3, type: "main",
          q: "Watter titel sou ook goed by hierdie storie pas?",
          options: ["Saam maak ons 'n plan", "Die dag toe niemand iets koop nie", "Hoe om pannekoek te bak", "Sipho se nuwe boek"],
          evidence: "Die meisies het gereken en op sewe rand besluit.",
          explain: "Die storie wys hoe die klas en die twee meisies saam planne maak en sukses behaal."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom vertel die skrywer van die meisies se stryery oor die prys?",
          options: ["Om te wys hoe 'n mens 'n verskil kan oplos", "Om te wys dat Mia altyd verkeerd is", "Om te wys dat pannekoek te duur is", "Om te wys dat juffrouens streng is"],
          evidence: "Juffrou Botha het gesê hulle moet eers uitwerk wat die meel, eiers en melk kos.",
          explain: "Die meisies het verskil, maar deur te reken het hulle saam 'n oplossing gekry."
        },
        {
          read: 3, type: "inference",
          q: "Wat wys Lerato se knipoog aan die einde?",
          options: ["Sy en Mia is weer goeie maats", "Sy het stof in haar oog gekry", "Sy is nog kwaad oor die prys", "Sy wil nie hê Juffrou moet sien nie"],
          evidence: "Hul stryery was lankal vergete.",
          explain: "Die stryery was vergete, dus wys die knipoog dat die twee weer maats is."
        },
        {
          read: 3, type: "inference",
          q: "Hoe het Juffrou Botha oor die klas se werk gevoel?",
          options: ["Sy was trots en tevrede", "Sy was moeg en ongeduldig", "Sy was verbaas en kwaad", "Sy was hartseer en stil"],
          evidence: "\"Julle het uitstekend gewerk,\" het Juffrou gesê.",
          explain: "Juffrou het die klas geprys, en dit wys dat sy trots en tevrede was."
        }
      ]
    }
  ]
});
