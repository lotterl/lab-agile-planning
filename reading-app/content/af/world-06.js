RP.addWorld({
  world: 6,
  lang: "af",
  name: "Werkswinkelstad",
  topic: "Uitvindings en hoe dinge werk",
  passages: [
    {
      id: "w06-a", doodle: "sun",
      title: "Die oond wat net sonskyn nodig het",
      genre: "story",
      paragraphs: [
        "Die wetenskapskou was oor twee weke, en Naledi en Stefan het nog niks gehad om te wys nie. \"Kom ons bou 'n oond wat sonder elektrisiteit werk,\" het Naledi voorgestel. \"Net met die son.\"",
        "Hulle het die binnekant van 'n kartondoos met blink foelie uitgevoer en 'n glasplaat bo-oor gesit. Die foelie moes die sonlig weerkaats sodat die strale teruggegooi word na die middel van die doos, waar 'n potjie water gestaan het. Na 'n uur het Stefan die termometer uitgehaal om te sien wat die resultaat van hul eerste toets was. Dit was teleurstellend: die water was skaars louwarm.",
        "\"Dit help nie om te raai nie,\" het Naledi gesê. \"Ons moet een ding op 'n slag verander en elke keer weer meet.\" Eers het hulle koerantpapier styf om die doos gepak sodat die hitte nie kon ontsnap nie. Toe moes hulle die deksel aanpas, want dit het plat gelê en moes eintlik skuins na die son toe staan.",
        "Met elke verandering het die temperatuur 'n bietjie hoër geklim. Teen die einde van die week was die oond so doeltreffend dat dit 'n eier binne 'n uur kon gaar maak.",
        "By die skou het 'n beoordelaar gevra hoekom hul idee belangrik is. \"Baie mense kook met hout of paraffien, en dit kos geld,\" het Stefan geantwoord. \"Ons oond is 'n goedkoop oplossing vir daardie probleem, want dit het net sonskyn nodig.\""
      ],
      words: [
        {
          word: "weerkaats",
          pos: "werkwoord",
          def: "om lig, hitte of klank terug te gooi",
          distractors: ["om lig, hitte of klank in te suig", "om lig, hitte of klank te meet", "om lig, hitte of klank weg te steek"],
          context: "Die foelie moes die sonlig weerkaats sodat die strale teruggegooi word na die middel van die doos, waar 'n potjie water gestaan het.",
          gap: "'n Spieël kan die lig van 'n flits teen die muur ___.",
          parts: "weer (terug) + kaats (bons)"
        },
        {
          word: "resultaat",
          pos: "selfstandige naamwoord",
          def: "wat jy uitvind of kry nadat jy iets gedoen of getoets het",
          distractors: ["wat jy beplan voordat jy met iets begin", "wat jy nodig het om iets mee te bou", "wat jy vir iemand vra wanneer jy vashaak"],
          context: "Na 'n uur het Stefan die termometer uitgehaal om te sien wat die resultaat van hul eerste toets was.",
          gap: "Die span het hard geoefen, en die ___ was 'n oorwinning van drie doele teen een."
        },
        {
          word: "aanpas",
          pos: "werkwoord",
          def: "om iets 'n bietjie te verander sodat dit beter werk of pas",
          distractors: ["om iets weg te gooi omdat dit nie werk nie", "om iets presies te los soos dit is", "om iets vir iemand anders te leen"],
          context: "Toe moes hulle die deksel aanpas, want dit het plat gelê en moes eintlik skuins na die son toe staan.",
          gap: "Die saal van die fiets is te hoog; ons sal dit vir jou moet ___.",
          parts: "aan + pas (reg sit)"
        },
        {
          word: "doeltreffend",
          pos: "byvoeglike naamwoord",
          def: "wat goed werk sonder om tyd of krag te mors",
          distractors: ["wat mooi lyk maar glad nie werk nie", "wat baie geld kos om te gebruik", "wat te swaar is om rond te dra"],
          context: "Teen die einde van die week was die oond so doeltreffend dat dit 'n eier binne 'n uur kon gaar maak.",
          gap: "Die nuwe gloeilamp is baie ___: dit gee meer lig, maar gebruik minder krag.",
          parts: "doel + treffend (wat raak tref)"
        },
        {
          word: "oplossing",
          pos: "selfstandige naamwoord",
          def: "'n manier om 'n probleem reg te maak",
          distractors: ["'n rede waarom 'n probleem ontstaan", "'n vraag oor 'n moeilike probleem", "'n persoon wat 'n probleem veroorsaak"],
          context: "\"Ons oond is 'n goedkoop oplossing vir daardie probleem, want dit het net sonskyn nodig.\"",
          gap: "Die water het elke dag gelek, totdat my pa 'n slim ___ bedink het.",
          parts: "oplos (regmaak) + -ing"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Watter soort oond wou Naledi en Stefan bou?",
          options: ["Een wat net met die son werk", "Een wat met paraffien werk", "Een wat met hout gestook word", "Een wat met batterye werk"],
          evidence: "\"Kom ons bou 'n oond wat sonder elektrisiteit werk,\" het Naledi voorgestel.",
          explain: "Naledi stel voor dat hulle 'n oond bou wat sonder elektrisiteit werk, net met die son."
        },
        {
          read: 1, type: "literal",
          q: "Waarmee het hulle die binnekant van die kartondoos uitgevoer?",
          options: ["Met blink foelie", "Met swart verf", "Met koerantpapier", "Met dik glas"],
          evidence: "Hulle het die binnekant van 'n kartondoos met blink foelie uitgevoer en 'n glasplaat bo-oor gesit.",
          explain: "Die tweede paragraaf sê hulle het die binnekant met blink foelie uitgevoer."
        },
        {
          read: 1, type: "literal",
          q: "Wat kon die oond teen die einde van die week doen?",
          options: ["'n Eier binne 'n uur gaar maak", "'n Pot water in 'n minuut laat kook", "'n Brood in tien minute bak", "'n Hele maaltyd warm hou"],
          evidence: "Teen die einde van die week was die oond so doeltreffend dat dit 'n eier binne 'n uur kon gaar maak",
          explain: "Die vierde paragraaf sê die oond kon 'n eier binne 'n uur gaar maak."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"louwarm\" in die sin \"die water was skaars louwarm\"?",
          options: ["Net effens warm", "Kokend warm", "Yskoud", "Vuil en troebel"],
          evidence: "Dit was teleurstellend: die water was skaars louwarm.",
          explain: "Die toets was teleurstellend, so die water het nie regtig warm geword nie; dit was net effens warm."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom wou Naledi net een ding op 'n slag verander?",
          options: ["Om te weet watter verandering die verskil maak", "Om seker te maak die werk duur 'n bietjie langer", "Om minder karton en foelie te gebruik", "Om Stefan elke keer te laat meet"],
          evidence: "\"Ons moet een ding op 'n slag verander en elke keer weer meet.\"",
          explain: "As jy een ding verander en dan weer meet, weet jy presies of daardie verandering gehelp het."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom moes die deksel skuins na die son toe staan?",
          options: ["Sodat meer sonlig in die doos kon val", "Sodat die water nie kon uitstort nie", "Sodat die doos makliker gedra kon word", "Sodat die wind die doos kon afkoel"],
          evidence: "Toe moes hulle die deksel aanpas, want dit het plat gelê en moes eintlik skuins na die son toe staan.",
          explain: "Die oond werk met sonlig, so 'n deksel wat na die son toe gedraai is, vang meer lig as een wat plat lê."
        },
        {
          read: 2, type: "sequence",
          q: "Wat het hulle eerste gedoen ná die teleurstellende toets?",
          options: ["Koerantpapier om die doos gepak", "Die deksel skuins laat staan", "'n Eier in die oond gesit", "Met die beoordelaar gepraat"],
          evidence: "Eers het hulle koerantpapier styf om die doos gepak sodat die hitte nie kon ontsnap nie.",
          explain: "Die woord \"Eers\" wys dat die koerantpapier die eerste verandering was; die deksel het daarna gekom."
        },
        {
          read: 2, type: "literal",
          q: "Hoekom het hulle koerantpapier om die doos gepak?",
          options: ["Sodat die hitte nie kon ontsnap nie", "Sodat die doos mooier kon lyk", "Sodat die sonlig weggehou word", "Sodat die doos swaarder kon wees"],
          evidence: "Eers het hulle koerantpapier styf om die doos gepak sodat die hitte nie kon ontsnap nie.",
          explain: "Die teks sê die koerantpapier is om die doos gepak sodat die hitte nie kon ontsnap nie."
        },
        {
          read: 3, type: "main",
          q: "Watter sin som die storie die beste op?",
          options: ["Twee leerders verbeter hul uitvinding stap vir stap", "Twee leerders wen 'n prys omdat hulle raai", "Twee leerders gee op toe hul toets misluk", "Twee leerders koop 'n oond vir die skou"],
          evidence: "Met elke verandering het die temperatuur 'n bietjie hoër geklim.",
          explain: "Die storie wys hoe Naledi en Stefan toets, verander en weer meet totdat hul oond goed werk."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom sluit die skrywer die beoordelaar se vraag in?",
          options: ["Om te wys waarvoor die oond in die regte lewe nuttig is", "Om te wys dat die beoordelaar nie van die oond hou nie", "Om te verduidelik hoe die oond gebou is", "Om te wys dat Stefan bang is vir die skou"],
          evidence: "By die skou het 'n beoordelaar gevra hoekom hul idee belangrik is.",
          explain: "Die vraag gee Stefan die kans om te verduidelik dat die oond mense kan help wat andersins vir brandstof moet betaal."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom is die sonoond goedkoop om te gebruik?",
          options: ["Sonskyn kos niks nie", "Karton is baie sterk", "Eiers is nie duur nie", "Die skou is gratis"],
          evidence: "Baie mense kook met hout of paraffien, en dit kos geld",
          explain: "Hout en paraffien kos geld, maar die sonoond het net sonskyn nodig, en daarvoor betaal jy nie."
        },
        {
          read: 3, type: "inference",
          q: "Wat wys Naledi se woorde \"Dit help nie om te raai nie\" oor haar?",
          options: ["Sy wil versigtig toets soos 'n wetenskaplike", "Sy is kwaad vir Stefan oor die toets", "Sy wil die hele projek laat vaar", "Sy dink die son skyn nie genoeg nie"],
          evidence: "\"Ons moet een ding op 'n slag verander en elke keer weer meet.\"",
          explain: "Naledi wil nie raai nie; sy wil verander en meet, en dit is hoe 'n wetenskaplike werk."
        }
      ]
    },
    {
      id: "w06-b", doodle: "bike",
      title: "Hoe 'n fiets jou krag gebruik",
      genre: "info",
      paragraphs: [
        "'n Fiets lyk eenvoudig, maar dit is 'n slim masjien. Wanneer jy trap, draai die pedale 'n groot tandrat voor. 'n Ketting dra hierdie beweging oor na 'n kleiner tandrat by die agterwiel, en die wiel begin draai.",
        "Die meeste fietse het verskeie ratte, sodat jy op enige pad gemaklik kan ry. In 'n lae rat draai die agterwiel min vir elke trap. Jy beweeg stadig, maar jy hoef nie hard te druk nie. Dit is ideaal vir 'n opdraand. In 'n hoë rat draai die wiel baie vir elke trap. Jy moet harder druk, maar op 'n gelyk pad bereik jy 'n hoë spoed.",
        "Wrywing is die krag wat beweging teëwerk wanneer twee dinge teen mekaar skuur. Hoe growwer die oppervlak van die pad en die bande is, hoe beter klou hulle aan mekaar. Sonder wrywing tussen die bande en die pad sou die wiele net op een plek tol. Remme gebruik ook wrywing: rubberblokkies druk teen die wiel en vertraag dit totdat die fiets stilstaan.",
        "Wrywing is egter nie altyd nuttig nie. In 'n droë ketting skuur die skakels teen mekaar, en dit mors energie, sodat jy harder moet trap om ewe ver te kom. Daarom moet 'n ketting gereeld geolie word.",
        "Die beginsel waarvolgens 'n fiets werk, het in meer as 'n eeu nie verander nie: 'n ketting en ratte dra die krag van jou bene na die wiel oor."
      ],
      words: [
        {
          word: "wrywing",
          pos: "selfstandige naamwoord",
          def: "die krag wat dinge rem wanneer hulle teen mekaar skuur",
          distractors: ["die krag wat dinge na die grond toe trek", "die krag wat dinge vinniger laat beweeg", "die krag wat dinge in die lug laat sweef"],
          context: "Wrywing is die krag wat beweging teëwerk wanneer twee dinge teen mekaar skuur.",
          gap: "Jou hande word warm as jy hulle teen mekaar vryf, want ___ maak hitte.",
          parts: "wryf (skuur) + -ing"
        },
        {
          word: "oppervlak",
          pos: "selfstandige naamwoord",
          def: "die buitenste laag of bokant van iets",
          distractors: ["die binneste deel of middel van iets", "die gewig of swaarte van iets", "die kleur of patroon van iets"],
          context: "Hoe growwer die oppervlak van die pad en die bande is, hoe beter klou hulle aan mekaar.",
          gap: "Die ___ van die dam was so glad soos 'n spieël.",
          parts: "op + vlak (plat kant)"
        },
        {
          word: "vertraag",
          pos: "werkwoord",
          def: "om iets stadiger te laat beweeg of gebeur",
          distractors: ["om iets vinniger te laat beweeg of gebeur", "om iets groter en sterker te maak", "om iets heeltemal te laat verdwyn"],
          context: "Remme gebruik ook wrywing: rubberblokkies druk teen die wiel en vertraag dit totdat die fiets stilstaan.",
          gap: "Die padwerke sal die verkeer na die stad vir 'n paar weke ___.",
          parts: "ver- + traag (stadig)"
        },
        {
          word: "energie",
          pos: "selfstandige naamwoord",
          def: "die krag wat nodig is om werk te doen of te beweeg",
          distractors: ["die tyd wat nodig is om iets klaar te maak", "die geld wat nodig is om iets te koop", "die plek wat nodig is om iets te bêre"],
          context: "In 'n droë ketting skuur die skakels teen mekaar, en dit mors energie, sodat jy harder moet trap om ewe ver te kom.",
          gap: "'n Goeie ontbyt gee jou die ___ om die hele oggend te konsentreer."
        },
        {
          word: "beginsel",
          pos: "selfstandige naamwoord",
          def: "die basiese idee of reël waarvolgens iets werk",
          distractors: ["die laaste stap wanneer iets klaar is", "die persoon wat iets eerste gemaak het", "die prys wat jy vir iets moet betaal"],
          context: "Die beginsel waarvolgens 'n fiets werk, het in meer as 'n eeu nie verander nie: 'n ketting en ratte dra die krag van jou bene na die wiel oor.",
          gap: "'n Wipplank en 'n skaal werk volgens dieselfde ___: twee kante wat mekaar balanseer."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Wat dra die beweging van die voorste tandrat na die agterwiel oor?",
          options: ["Die ketting", "Die remme", "Die bande", "Die saal"],
          evidence: "'n Ketting dra hierdie beweging oor na 'n kleiner tandrat by die agterwiel, en die wiel begin draai.",
          explain: "Die eerste paragraaf sê 'n ketting dra die beweging oor na die tandrat by die agterwiel."
        },
        {
          read: 1, type: "literal",
          q: "Watter rat is volgens die teks ideaal vir 'n opdraand?",
          options: ["'n Lae rat", "'n Hoë rat", "Enige rat", "Geen rat nie"],
          evidence: "Dit is ideaal vir 'n opdraand.",
          explain: "Die teks beskryf die lae rat en sê dan dat dit ideaal is vir 'n opdraand."
        },
        {
          read: 1, type: "literal",
          q: "Wat druk teen die wiel wanneer jy rem?",
          options: ["Rubberblokkies", "Die ketting", "Klein tandratte", "Die pedale"],
          evidence: "rubberblokkies druk teen die wiel en vertraag dit totdat die fiets stilstaan",
          explain: "Die derde paragraaf sê rubberblokkies druk teen die wiel."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"tol\" in die sin \"sou die wiele net op een plek tol\"?",
          options: ["In die rondte draai", "Stadig wegsak", "Hard teen iets stamp", "Skielik stilstaan"],
          evidence: "Sonder wrywing tussen die bande en die pad sou die wiele net op een plek tol.",
          explain: "As die bande nie aan die pad klou nie, draai die wiele in die rondte sonder dat die fiets vorentoe gaan."
        },
        {
          read: 2, type: "inference",
          q: "Jy wil so vinnig as moontlik op 'n gelyk pad ry. Watter rat kies jy?",
          options: ["'n Hoë rat, want die wiel draai baie vir elke trap", "'n Lae rat, want die wiel draai baie vir elke trap", "'n Hoë rat, want jy hoef nie hard te druk nie", "'n Lae rat, want jy moet harder druk"],
          evidence: "Jy moet harder druk, maar op 'n gelyk pad bereik jy 'n hoë spoed.",
          explain: "In 'n hoë rat draai die wiel baie vir elke trap, en daarom bereik jy op 'n gelyk pad 'n hoë spoed."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom kan 'n fietsryer nie sonder wrywing klaarkom nie?",
          options: ["Die bande en die remme het dit nodig om te werk", "Die ketting het dit nodig om glad te loop", "Die pedale het dit nodig om ligter te voel", "Die ratte het dit nodig om meer te word"],
          evidence: "Sonder wrywing tussen die bande en die pad sou die wiele net op een plek tol.",
          explain: "Sonder wrywing kan die bande nie aan die pad klou nie en kan die remme nie die wiel stadiger maak nie."
        },
        {
          read: 2, type: "sequence",
          q: "Wat gebeur direk nadat die pedale die groot tandrat laat draai?",
          options: ["Die ketting dra die beweging na agter oor", "Die rubberblokkies druk teen die wiel", "Die bande klou aan die pad vas", "Die fietsryer skakel na 'n hoër rat"],
          evidence: "'n Ketting dra hierdie beweging oor na 'n kleiner tandrat by die agterwiel, en die wiel begin draai.",
          explain: "Eers draai die pedale die groot tandrat, dan dra die ketting die beweging na die agterste tandrat oor, en dan draai die wiel."
        },
        {
          read: 2, type: "literal",
          q: "Wat gebeur in 'n lae rat vir elke trap wat jy gee?",
          options: ["Die agterwiel draai min", "Die agterwiel draai baie", "Die ketting word droog", "Die remme druk vas"],
          evidence: "In 'n lae rat draai die agterwiel min vir elke trap.",
          explain: "Die tweede paragraaf sê dat die agterwiel in 'n lae rat min draai vir elke trap."
        },
        {
          read: 3, type: "main",
          q: "Waaroor gaan hierdie teks hoofsaaklik?",
          options: ["Hoe ketting, ratte en wrywing 'n fiets laat werk", "Hoe jy 'n stukkende fiets self kan regmaak", "Hoekom fietse beter as motors is", "Wie die eerste fiets uitgevind het"],
          evidence: "'n Fiets lyk eenvoudig, maar dit is 'n slim masjien.",
          explain: "Die teks verduidelik hoe die ketting, die ratte en wrywing saamwerk sodat 'n fiets kan ry en stop."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom sê die skrywer in die eerste sin dat 'n fiets \"eenvoudig lyk\" maar \"'n slim masjien\" is?",
          options: ["Om die leser nuuskierig te maak oor hoe dit werk", "Om te wys dat fietse moeilik is om te ry", "Om te waarsku dat fietse gevaarlik is", "Om te wys dat fietse baie duur is"],
          evidence: "'n Fiets lyk eenvoudig, maar dit is 'n slim masjien.",
          explain: "Die sin laat die leser wonder wat so slim aan 'n fiets is, en die res van die teks verduidelik dit."
        },
        {
          read: 3, type: "inference",
          q: "Wat sal waarskynlik gebeur as jy jou fietsketting nooit olie nie?",
          options: ["Jy sal harder moet trap om ewe ver te kom", "Jou remme sal nie meer kan werk nie", "Jou bande sal nie meer aan die pad klou nie", "Jy sal nie meer van rat kan verander nie"],
          evidence: "In 'n droë ketting skuur die skakels teen mekaar, en dit mors energie, sodat jy harder moet trap om ewe ver te kom.",
          explain: "'n Droë ketting skuur en mors energie, en dan moet jy harder trap om dieselfde afstand te ry."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom sal 'n fietsryer nie heeldag in 'n lae rat wil ry nie?",
          options: ["Jy trap maklik, maar jy beweeg stadig", "Jy trap moeilik en beweeg ook stadig", "Jy beweeg vinnig, maar die ketting breek", "Jy beweeg vinnig, maar die remme faal"],
          evidence: "Jy beweeg stadig, maar jy hoef nie hard te druk nie.",
          explain: "In 'n lae rat is dit maklik om te trap, maar jy beweeg stadig, so op 'n gelyk pad sal jy tyd mors."
        }
      ]
    },
    {
      id: "w06-c", doodle: "book",
      title: "Die masjien wat boeke goedkoop gemaak het",
      genre: "info",
      paragraphs: [
        "Stel jou voor dat elke boek in jou skool met die hand geskryf is. Meer as vyfhonderd jaar gelede was dit in Europa werklik so. Om een boek te kopieer, het 'n skrywer maande lank met pen en ink gesit. Boeke was dus skaars en so duur dat net ryk mense dit kon bekostig.",
        "Omstreeks 1450 het Johannes Gutenberg, 'n Duitse goudsmid, 'n beter plan bedink. Hy het elke letter van die alfabet as 'n klein metaalblokkie gegiet. Die blokkies is in 'n raam gerangskik om 'n bladsy te vorm. Daarna het die drukker ink oor die letters gesmeer, 'n vel papier bo-op gelê en alles in 'n pers vasgedruk. Die hele proses, van die rangskik van die letters tot die druk van die bladsy, kon keer op keer herhaal word. Agterna is die blokkies uitmekaargehaal en vir 'n nuwe bladsy gebruik.",
        "Hierdie uitvinding het 'n belangrike gevolg gehad: boeke was nie meer skaars nie. Die tydsbesparing was beduidend, want 'n drukkery kon honderde eksemplare vervaardig in die tyd wat een skrywer vir 'n enkele boek nodig gehad het. Boeke het goedkoper geword, en al hoe meer mense het leer lees. Nuwe idees het vinnig van stad tot stad versprei.",
        "Vandag lees ons ook op skerms. Tog was Gutenberg se drukpers die eerste groot stap om kennis vir almal beskikbaar te maak, sodat nie net rykes dit kon kry nie."
      ],
      words: [
        {
          word: "proses",
          pos: "selfstandige naamwoord",
          def: "'n reeks stappe wat op mekaar volg om iets te maak of te doen",
          distractors: ["'n enkele stuk gereedskap waarmee jy iets regmaak", "'n groot gebou waarin baie mense saam werk", "'n kort brief wat jy vir iemand skryf"],
          context: "Die hele proses, van die rangskik van die letters tot die druk van die bladsy, kon keer op keer herhaal word.",
          gap: "Om brood te bak is 'n lang ___: jy moet meng, knie, wag en dan eers bak."
        },
        {
          word: "gevolg",
          pos: "selfstandige naamwoord",
          def: "iets wat gebeur omdat iets anders eers gebeur het",
          distractors: ["iets wat gebeur voordat enigiets anders begin", "iets wat jy beplan maar nooit doen nie", "iets wat jy vir iemand anders weggee"],
          context: "Hierdie uitvinding het 'n belangrike gevolg gehad: boeke was nie meer skaars nie.",
          gap: "Die oorstroming in die dorp was 'n ___ van die swaar reën in die berge."
        },
        {
          word: "beduidend",
          pos: "byvoeglike naamwoord",
          def: "groot of belangrik genoeg om 'n duidelike verskil te maak",
          distractors: ["so klein dat niemand dit ooit agterkom nie", "so moeilik dat niemand dit kan verstaan nie", "so oud dat niemand dit meer onthou nie"],
          context: "Die tydsbesparing was beduidend, want 'n drukkery kon honderde eksemplare vervaardig in die tyd wat een skrywer vir 'n enkele boek nodig gehad het.",
          gap: "Daar was 'n ___ verbetering in haar punte nadat sy elke middag begin oefen het.",
          parts: "be- + duid (wys, beteken) + -end"
        },
        {
          word: "vervaardig",
          pos: "werkwoord",
          def: "om iets te maak, gewoonlik baie daarvan en met masjiene",
          distractors: ["om iets te koop, gewoonlik teen 'n lae prys", "om iets weg te gooi wat nie meer werk nie", "om iets te soek wat lankal weggeraak het"],
          context: "Die tydsbesparing was beduidend, want 'n drukkery kon honderde eksemplare vervaardig in die tyd wat een skrywer vir 'n enkele boek nodig gehad het.",
          gap: "Hierdie fabriek kan elke dag duisend paar skoene ___."
        },
        {
          word: "beskikbaar",
          pos: "byvoeglike naamwoord",
          def: "wat daar is sodat mense dit kan kry of gebruik",
          distractors: ["wat weggesluit is sodat niemand dit kan kry nie", "wat stukkend is sodat niemand dit kan gebruik nie", "wat so duur is dat niemand dit wil hê nie"],
          context: "Tog was Gutenberg se drukpers die eerste groot stap om kennis vir almal beskikbaar te maak, sodat nie net rykes dit kon kry nie.",
          gap: "Die biblioteek se rekenaars is elke middag vir alle leerders ___.",
          parts: "beskik (iets hê om te gebruik) + -baar (wat kan)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Hoe is boeke in Europa gemaak voordat die drukpers uitgevind is?",
          options: ["Dit is met die hand geskryf", "Dit is op skerms getik", "Dit is in fabrieke gedruk", "Dit is in klip uitgekap"],
          evidence: "Om een boek te kopieer, het 'n skrywer maande lank met pen en ink gesit.",
          explain: "Die eerste paragraaf sê 'n skrywer moes maande lank met pen en ink sit om een boek te kopieer."
        },
        {
          read: 1, type: "literal",
          q: "Wat was Johannes Gutenberg se beroep?",
          options: ["Goudsmid", "Skrywer", "Onderwyser", "Boekverkoper"],
          evidence: "Omstreeks 1450 het Johannes Gutenberg, 'n Duitse goudsmid, 'n beter plan bedink.",
          explain: "Die teks noem Gutenberg \"'n Duitse goudsmid\"."
        },
        {
          read: 1, type: "literal",
          q: "Waarvan het Gutenberg sy letters gemaak?",
          options: ["Van metaal", "Van hout", "Van klei", "Van papier"],
          evidence: "Hy het elke letter van die alfabet as 'n klein metaalblokkie gegiet.",
          explain: "Die tweede paragraaf sê hy het elke letter as 'n klein metaalblokkie gegiet."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"bekostig\" in die sin \"so duur dat net ryk mense dit kon bekostig\"?",
          options: ["Genoeg geld hê om daarvoor te betaal", "Genoeg tyd hê om dit klaar te lees", "Genoeg plek hê om dit te bêre", "Genoeg krag hê om dit op te tel"],
          evidence: "Boeke was dus skaars en so duur dat net ryk mense dit kon bekostig.",
          explain: "Die boeke was duur, en net ryk mense het genoeg geld gehad om daarvoor te betaal."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom was dit slim om elke letter as 'n aparte blokkie te maak?",
          options: ["Dieselfde letters kon vir nuwe bladsye gebruik word", "Die letters kon makliker met die hand geskryf word", "Die blokkies het minder ink as 'n pen gebruik", "Die blokkies was mooier as geskrewe letters"],
          evidence: "Agterna is die blokkies uitmekaargehaal en vir 'n nuwe bladsy gebruik.",
          explain: "Omdat die letters los blokkies was, kon die drukker hulle uitmekaarhaal en weer vir 'n nuwe bladsy rangskik."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom het al hoe meer mense ná Gutenberg se uitvinding leer lees?",
          options: ["Meer mense kon nou boeke in die hande kry", "Skole het vir almal verpligtend geword", "Skrywers het korter boeke begin skryf", "Ryk mense het hul boeke weggegee"],
          evidence: "Boeke het goedkoper geword, en al hoe meer mense het leer lees.",
          explain: "Toe boeke goedkoper word, kon meer mense dit koop, en dan het hulle 'n rede en 'n kans gehad om te leer lees."
        },
        {
          read: 2, type: "sequence",
          q: "Wat het die drukker gedoen direk nadat hy ink oor die letters gesmeer het?",
          options: ["Hy het 'n vel papier bo-op gelê", "Hy het die blokkies uitmekaargehaal", "Hy het die letters van metaal gegiet", "Hy het die blokkies in 'n raam gerangskik"],
          evidence: "Daarna het die drukker ink oor die letters gesmeer, 'n vel papier bo-op gelê en alles in 'n pers vasgedruk.",
          explain: "Die sin gee die volgorde: ink smeer, papier bo-op lê en dan alles vasdruk."
        },
        {
          read: 2, type: "literal",
          q: "Omstreeks wanneer het Gutenberg sy plan bedink?",
          options: ["Omstreeks 1450", "Omstreeks 1250", "Omstreeks 1650", "Omstreeks 1850"],
          evidence: "Omstreeks 1450 het Johannes Gutenberg, 'n Duitse goudsmid, 'n beter plan bedink.",
          explain: "Die tweede paragraaf begin met \"Omstreeks 1450\"."
        },
        {
          read: 3, type: "main",
          q: "Wat is die hoofgedagte van hierdie teks?",
          options: ["Die drukpers het boeke en kennis by baie meer mense uitgebring", "Gutenberg was die rykste goudsmid in die hele Duitsland", "Boeke wat met die hand geskryf is, is mooier as gedrukte boeke", "Skerms het boeke vandag heeltemal onnodig gemaak"],
          evidence: "Tog was Gutenberg se drukpers die eerste groot stap om kennis vir almal beskikbaar te maak",
          explain: "Die teks verduidelik hoe die drukpers werk en wys dat boeke en kennis daardeur by baie meer mense uitgekom het."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom begin die skrywer met die woorde \"Stel jou voor\"?",
          options: ["Om die leser te laat voel hoe skaars boeke eens was", "Om die leser te leer hoe om netjies te skryf", "Om te wys dat skoolboeke te duur is", "Om die leser te vra om 'n boek te kopieer"],
          evidence: "Stel jou voor dat elke boek in jou skool met die hand geskryf is.",
          explain: "Deur die leser aan sy eie skool te laat dink, wys die skrywer hoe anders die wêreld sonder gedrukte boeke was."
        },
        {
          read: 3, type: "inference",
          q: "Wat kan ons aflei oor die meeste gewone mense voor 1450?",
          options: ["Hulle het selde of nooit 'n boek besit", "Hulle het elkeen 'n paar boeke besit", "Hulle het hul eie boeke gedruk", "Hulle het nie van boeke gehou nie"],
          evidence: "Boeke was dus skaars en so duur dat net ryk mense dit kon bekostig.",
          explain: "As net ryk mense boeke kon bekostig, het gewone mense byna nooit 'n boek van hul eie gehad nie."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom kon nuwe idees ná die uitvinding van die drukpers vinniger versprei?",
          options: ["Baie eksemplare kon na baie plekke gaan", "Mense het vinniger begin reis as vroeër", "Skrywers het vinniger leer skryf", "Idees is nie meer neergeskryf nie"],
          evidence: "Nuwe idees het vinnig van stad tot stad versprei.",
          explain: "'n Drukkery kon honderde eksemplare maak, so dieselfde idees kon gelyktydig mense in baie stede bereik."
        }
      ]
    }
  ]
});
