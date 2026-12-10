RP.addWorld({
  world: 8,
  lang: "af",
  name: "Ou Koninkryk",
  topic: "Geskiedenis en merkwaardige mense",
  passages: [
    {
      id: "w08-a", doodle: "chat",
      title: "Geskiedenis op die stoep",
      genre: "story",
      paragraphs: [
        "Vir sy geskiedenisprojek moes Kagiso oor die verlede van sy eie dorp skryf. Hy het in die biblioteek gesoek, maar oor hul dorpie in die Noord-Kaap was daar net 'n halwe bladsy in 'n ou boek. \"Dan moet jy 'n ander bron soek,\" het juffrou Van Wyk gesê. \"Nie alle geskiedenis staan in boeke nie. Party daarvan sit nog op die stoep en drink tee.\"",
        "Kagiso het dadelik geweet van wie sy praat. Sy oumagrootjie, Ouma Lettie, was ses-en-negentig en het haar hele lewe lank op die dorp gewoon. Daardie Saterdag het hy met sy selfoon en 'n lys vrae langs haar gaan sit. \"Ouma, mag ek opneem wat Ouma vertel? Ek wil alles opteken, sodat dit nie verlore gaan nie.\"",
        "Ouma Lettie het vertel van die jaar toe die rivier so sterk afgekom het dat die brug weggespoel het, en van die eerste aand toe daar elektriese ligte in die hoofstraat gebrand het. \"Die hele dorp het uitgekom om te kyk,\" het sy gelag. \"Ons kinders het tot laat in die straat gespeel, want niemand wou gaan slaap nie.\"",
        "\"Maar Ouma, hoe weet ek of alles presies so gebeur het?\" het Kagiso versigtig gevra. Sy was glad nie kwaad nie. \"Dis 'n goeie vraag, my kind. 'n Mens se geheue is nie altyd betroubaar nie, want oor die jare raak dinge deurmekaar. Gaan vra vir oom Dawid ook, en kyk of daar ou foto's is. As drie mense dieselfde ding vertel, kan jy dit glo.\"",
        "Kagiso het presies dit gedoen. Oom Dawid het selfs 'n vergeelde foto van die stukkende brug gehad, met die datum agterop. Toe Kagiso sy projek inhandig, het hy op die laaste bladsy geskryf: \"Hierdie stories is 'n erfenis wat ons van die ou mense ontvang. Elke generasie moet dit vir die volgende een bewaar, anders verdwyn dit saam met die mense wat dit onthou.\""
      ],
      words: [
        {
          word: "bron",
          pos: "selfstandige naamwoord",
          def: "iets of iemand waar jy inligting kry",
          distractors: ["iets of iemand wat jou laat lag", "iets of iemand wat jou pad versper", "iets of iemand wat jy moet oppas"],
          context: "\"Dan moet jy 'n ander bron soek,\" het juffrou Van Wyk gesê.",
          gap: "Die joernalis wou nie sê wie haar ___ vir die nuusberig was nie."
        },
        {
          word: "opteken",
          pos: "werkwoord",
          def: "om iets neer te skryf of op te neem sodat dit bewaar bly",
          distractors: ["om iets uit te vee of weg te gooi sodat dit verdwyn", "om iets hardop te sing sodat almal dit kan hoor", "om iets na te maak sodat dit soos die regte een lyk"],
          context: "Ek wil alles opteken, sodat dit nie verlore gaan nie.",
          gap: "Die sekretaris moet elke besluit wat die vergadering neem, noukeurig ___.",
          parts: "op + teken (skryf)"
        },
        {
          word: "betroubaar",
          pos: "byvoeglike naamwoord",
          def: "iets of iemand waarop jy kan staatmaak",
          distractors: ["iets of iemand waarvoor jy moet betaal", "iets of iemand waaroor jy kan lag", "iets of iemand waarna jy moet soek"],
          context: "'n Mens se geheue is nie altyd betroubaar nie, want oor die jare raak dinge deurmekaar.",
          gap: "Ons ou bakkie is so ___ dat hy nog nooit langs die pad gaan staan het nie.",
          parts: "be- + trou (vertrou) + -baar (wat kan)"
        },
        {
          word: "erfenis",
          pos: "selfstandige naamwoord",
          def: "iets waardevols wat van ouer mense na jonger mense oorgedra word",
          distractors: ["iets nuuts wat jong mense vir ouer mense koop", "iets gevaarliks wat ouer mense vir kinders wegsteek", "iets vervelends wat jonger mense elke dag moet doen"],
          context: "\"Hierdie stories is 'n erfenis wat ons van die ou mense ontvang.",
          gap: "Die ou volksliedjies en resepte is deel van ons land se ___.",
          parts: "erf (ontvang van voorouers) + -enis"
        },
        {
          word: "generasie",
          pos: "selfstandige naamwoord",
          def: "al die mense wat omtrent dieselfde tyd gebore is",
          distractors: ["al die mense wat in dieselfde straat woon", "al die mense wat dieselfde werk doen", "al die mense wat dieselfde taal praat"],
          context: "Elke generasie moet dit vir die volgende een bewaar, anders verdwyn dit saam met die mense wat dit onthou.",
          gap: "My ouma se ___ het sonder selfone en rekenaars grootgeword."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Waaroor moes Kagiso vir sy projek skryf?",
          options: ["Die verlede van sy eie dorp", "Die lewe van 'n beroemde koning", "Die riviere van die Noord-Kaap", "Die boeke in die dorp se biblioteek"],
          evidence: "Vir sy geskiedenisprojek moes Kagiso oor die verlede van sy eie dorp skryf.",
          explain: "Die eerste sin sê hy moes oor die verlede van sy eie dorp skryf."
        },
        {
          read: 1, type: "literal",
          q: "Hoe oud was Ouma Lettie?",
          options: ["Ses-en-negentig", "Ses-en-tagtig", "Nege-en-sestig", "Honderd-en-ses"],
          evidence: "Sy oumagrootjie, Ouma Lettie, was ses-en-negentig en het haar hele lewe lank op die dorp gewoon.",
          explain: "Die tweede paragraaf sê Ouma Lettie was ses-en-negentig."
        },
        {
          read: 1, type: "literal",
          q: "Wat het die dorp se mense gedoen toe die straatligte die eerste keer gebrand het?",
          options: ["Hulle het almal uitgekom om te kyk", "Hulle het vroeg gaan slaap", "Hulle het 'n nuwe brug gebou", "Hulle het foto's daarvan geneem"],
          evidence: "\"Die hele dorp het uitgekom om te kyk,\" het sy gelag.",
          explain: "Ouma Lettie vertel dat die hele dorp uitgekom het om na die ligte te kyk."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"vergeelde\" in die frase \"'n vergeelde foto\"?",
          options: ["Geel geword van ouderdom", "Pas gister afgeneem", "In stukke geskeur", "Met helder kleure"],
          evidence: "Oom Dawid het selfs 'n vergeelde foto van die stukkende brug gehad, met die datum agterop.",
          explain: "Die foto is van lank gelede, en ou papier word mettertyd geel, dus beteken \"vergeelde\" geel van ouderdom."
        },
        {
          read: 2, type: "inference",
          q: "Wat het juffrou Van Wyk bedoel toe sy sê party geskiedenis \"sit nog op die stoep en drink tee\"?",
          options: ["Ou mense onthou dinge wat nie in boeke staan nie", "Ou boeke word gewoonlik op die stoep gebêre", "Leerders behoort hul projekte buite te skryf", "Die biblioteek bedien tee vir sy besoekers"],
          evidence: "Party daarvan sit nog op die stoep en drink tee.",
          explain: "Sy bedoel dat ou mense soos Ouma Lettie self die geskiedenis beleef het en dit kan vertel."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom was oom Dawid se foto so nuttig vir Kagiso?",
          options: ["Dit het bewys dat Ouma se storie oor die brug waar is", "Dit het gewys hoe Ouma Lettie as kind gelyk het", "Dit het die projek mooier en kleurvoller gemaak", "Dit het bewys dat oom Dawid die brug gebou het"],
          evidence: "Oom Dawid het selfs 'n vergeelde foto van die stukkende brug gehad, met die datum agterop.",
          explain: "Die foto van die stukkende brug, met 'n datum agterop, bevestig wat Ouma Lettie vertel het."
        },
        {
          read: 2, type: "sequence",
          q: "Waar het Kagiso heel eerste inligting oor sy dorp gesoek?",
          options: ["In die biblioteek", "By Ouma Lettie", "By oom Dawid", "By sy juffrou"],
          evidence: "Hy het in die biblioteek gesoek, maar oor hul dorpie in die Noord-Kaap was daar net 'n halwe bladsy in 'n ou boek.",
          explain: "Hy het eers in die biblioteek gesoek; daarna het hy met Ouma Lettie en toe met oom Dawid gepraat."
        },
        {
          read: 2, type: "literal",
          q: "Wat het gebeur die jaar toe die rivier so sterk afgekom het?",
          options: ["Die brug het weggespoel", "Die hoofstraat is gesluit", "Die ligte het uitgegaan", "Die dorp het verhuis"],
          evidence: "Ouma Lettie het vertel van die jaar toe die rivier so sterk afgekom het dat die brug weggespoel het",
          explain: "Ouma Lettie vertel dat die rivier so sterk afgekom het dat die brug weggespoel het."
        },
        {
          read: 3, type: "main",
          q: "Wat is die belangrikste boodskap van die storie?",
          options: ["Ou mense se herinneringe is geskiedenis wat ons moet bewaar", "Biblioteke het te min boeke oor klein dorpies", "Skoolprojekte is makliker as jy 'n selfoon het", "Ou brûe is gevaarlik wanneer 'n rivier afkom"],
          evidence: "Elke generasie moet dit vir die volgende een bewaar, anders verdwyn dit saam met die mense wat dit onthou.",
          explain: "Kagiso leer dat die ou mense se stories waardevol is en bewaar moet word voordat dit verdwyn."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom laat die skrywer Kagiso vra of alles \"presies so gebeur het\"?",
          options: ["Om te wys dat 'n goeie navorser sy inligting toets", "Om te wys dat Kagiso nie van sy ouma hou nie", "Om te wys dat Ouma Lettie graag stories opmaak", "Om te wys dat die juffrou die projek sal afkeur"],
          evidence: "As drie mense dieselfde ding vertel, kan jy dit glo.",
          explain: "Die vraag lei tot Ouma se raad om ander mense en foto's te gebruik om die stories te toets."
        },
        {
          read: 3, type: "inference",
          q: "Wat wys Ouma Lettie se antwoord op Kagiso se moeilike vraag oor haar?",
          options: ["Sy is wys en eerlik oor haar eie foute", "Sy is hartseer omdat hy haar nie glo nie", "Sy is haastig om die gesprek klaar te kry", "Sy is trots en wil altyd reg wees"],
          evidence: "Sy was glad nie kwaad nie.",
          explain: "Sy word nie kwaad nie, erken dat 'n mens se geheue kan fouteer, en gee hom goeie raad."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom wou Kagiso Ouma Lettie se stories dadelik opneem?",
          options: ["Hy wou keer dat die stories vergeet word", "Sy selfoon se battery was amper pap", "Ouma Lettie praat te sag om te hoor", "Sy juffrou wou dit self kom luister"],
          evidence: "Ek wil alles opteken, sodat dit nie verlore gaan nie.",
          explain: "Ouma is al baie oud, en as haar stories nie bewaar word nie, gaan dit verlore."
        }
      ]
    },
    {
      id: "w08-b", doodle: "crown",
      title: "Die koninkryk op die heuwel",
      genre: "info",
      paragraphs: [
        "In die noorde van Limpopo, naby die plek waar die Limpopo- en die Shasherivier bymekaarkom, staan 'n plat sandsteenheuwel met steil kranse. Ongeveer agthonderd jaar gelede was dit die hart van Mapungubwe, een van die eerste koninkryke in Suider-Afrika. Die beskawing wat daar ontstaan het, het sy eie heersers, vakmanne en handelaars gehad, en duisende mense het rondom die heuwel gewoon.",
        "Mapungubwe se welvaart het uit handel gekom. Die mense het goud en ivoor na die ooskus van Afrika gestuur, en daarvandaan het skepe dit oor die Indiese Oseaan geneem. In ruil het hulle glaskrale en fyn lap ontvang, en selfs stukkies Chinese porselein is later op die heuwel gevind. Hoe ryker die koninkryk geword het, hoe duideliker het die verskil tussen mense geword. Die koning en sy familie het bo-op die heuwel gewoon, afgesonder van die gewone mense onder. Waar jy gewoon het, het dus jou status gewys.",
        "Hoe weet ons dit alles? Die mense van Mapungubwe het niks neergeskryf nie. In die 1930's het navorsers egter grafte bo-op die heuwel gevind. Daarin was goue krale, armbande en die beroemde goue renoster, 'n beeldjie van dun goudplaat wat in 'n mens se hand kan pas. Elke artefak is soos 'n legkaartstukkie: uit sulke voorwerpe lei argeoloë af hoe mense lank gelede gewerk, handel gedryf en geleef het.",
        "Teen ongeveer 1300 was die heuwel verlate. Wetenskaplikes dink dat die klimaat koeler en droër geword het, sodat daar nie meer genoeg kos vir soveel mense en beeste was nie. Die koninkryk het in verval geraak, en die handel het noordwaarts geskuif na Groot-Zimbabwe. Vandag is Mapungubwe 'n wêrelderfenisterrein, en die goue renoster herinner ons daaraan dat Afrika se geskiedenis lank voor geskrewe boeke begin het."
      ],
      words: [
        {
          word: "beskawing",
          pos: "selfstandige naamwoord",
          def: "'n groot, goed georganiseerde samelewing met sy eie leiers en leefwyse",
          distractors: ["'n klein, afgeleë plaas met sy eie boorde en landerye", "'n lang, gevaarlike reis met skepe oor die oop see", "'n ou, vergete pad wat tussen twee riviere deurloop"],
          context: "Die beskawing wat daar ontstaan het, het sy eie heersers, vakmanne en handelaars gehad, en duisende mense het rondom die heuwel gewoon.",
          gap: "Die antieke Egiptiese ___ het piramides gebou en sy eie skrif gehad."
        },
        {
          word: "welvaart",
          pos: "selfstandige naamwoord",
          def: "'n toestand waarin mense ryk is en genoeg van alles het",
          distractors: ["'n toestand waarin mense arm is en honger ly", "'n toestand waarin mense siek is en moet rus", "'n toestand waarin mense kwaad is en baklei"],
          context: "Mapungubwe se welvaart het uit handel gekom.",
          gap: "Die ontdekking van diamante het groot ___ na die klein dorpie gebring.",
          parts: "wel (goed) + vaart (hoe dit gaan)"
        },
        {
          word: "status",
          pos: "selfstandige naamwoord",
          def: "hoe belangrik iemand in die oë van ander mense is",
          distractors: ["hoe oud iemand volgens sy geboortedatum is", "hoe ver iemand van sy werkplek af woon", "hoe vinnig iemand 'n nuwe taal kan leer"],
          context: "Waar jy gewoon het, het dus jou status gewys.",
          gap: "Lank gelede het 'n groot trop beeste aan 'n boer 'n hoë ___ in sy gemeenskap gegee."
        },
        {
          word: "artefak",
          pos: "selfstandige naamwoord",
          def: "'n voorwerp wat mense lank gelede gemaak het",
          distractors: ["'n verhaal wat mense lank gelede vertel het", "'n dier wat lank gelede uitgesterf het", "'n berg wat lank gelede gevorm is"],
          context: "Elke artefak is soos 'n legkaartstukkie: uit sulke voorwerpe lei argeoloë af hoe mense lank gelede gewerk, handel gedryf en geleef het.",
          gap: "Die museum bewaar elke ___, van kleipotte tot ysterbyle, agter glas."
        },
        {
          word: "verval",
          pos: "selfstandige naamwoord",
          def: "die stadige agteruitgang van iets wat eens sterk of mooi was",
          distractors: ["die vinnige groei van iets wat eens klein of swak was", "die groot fees vir iets wat pas klaar gebou is", "die streng reëls vir iets wat baie geld kos"],
          context: "Die koninkryk het in verval geraak, en die handel het noordwaarts geskuif na Groot-Zimbabwe.",
          gap: "Niemand het die ou plaashuis opgepas nie, en dit het stadig in ___ geraak.",
          parts: "ver- (weg, agteruit) + val"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Waar lê Mapungubwe?",
          options: ["In die noorde van Limpopo, naby twee riviere", "Aan die ooskus van Afrika, langs die see", "In die Noord-Kaap, naby 'n diamantmyn", "Binne die mure van Groot-Zimbabwe"],
          evidence: "In die noorde van Limpopo, naby die plek waar die Limpopo- en die Shasherivier bymekaarkom, staan 'n plat sandsteenheuwel met steil kranse.",
          explain: "Die eerste sin sê die heuwel staan in die noorde van Limpopo, waar twee riviere bymekaarkom."
        },
        {
          read: 1, type: "literal",
          q: "Wat het die mense van Mapungubwe na die ooskus gestuur?",
          options: ["Goud en ivoor", "Glaskrale en lap", "Porselein en sy", "Beeste en graan"],
          evidence: "Die mense het goud en ivoor na die ooskus van Afrika gestuur",
          explain: "Die tweede paragraaf sê hulle het goud en ivoor na die ooskus gestuur."
        },
        {
          read: 1, type: "literal",
          q: "Waarvan is die goue renoster gemaak?",
          options: ["Van dun goudplaat", "Van soliede klip", "Van gebakte klei", "Van glaskrale"],
          evidence: "Daarin was goue krale, armbande en die beroemde goue renoster, 'n beeldjie van dun goudplaat wat in 'n mens se hand kan pas.",
          explain: "Die teks beskryf die renoster as 'n beeldjie van dun goudplaat."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"afgesonder\" in die sin oor die koning en sy familie?",
          options: ["Apart gehou van ander", "Saam met almal", "Bang vir vreemdelinge", "Besig met harde werk"],
          evidence: "Die koning en sy familie het bo-op die heuwel gewoon, afgesonder van die gewone mense onder.",
          explain: "Die koning het bo gewoon en die gewone mense onder, dus was hy apart van hulle."
        },
        {
          read: 2, type: "inference",
          q: "Wat vertel die stukkies Chinese porselein ons van Mapungubwe?",
          options: ["Sy handel het tot in verre lande gestrek", "Sy mense het self porselein leer maak", "Sy koning is in China gebore en getoë", "Sy heuwel was vroeër deel van China"],
          evidence: "In ruil het hulle glaskrale en fyn lap ontvang, en selfs stukkies Chinese porselein is later op die heuwel gevind.",
          explain: "Porselein uit China wys dat goedere van baie ver af deur handel by Mapungubwe uitgekom het."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom is die voorwerpe uit die grafte so belangrik vir wat ons van Mapungubwe weet?",
          options: ["Daar is geen geskrewe verslae uit daardie tyd nie", "Die voorwerpe is meer werd as enige boek", "Die grafte is die enigste plek met goud in Limpopo", "Die navorsers kon nie die ou skrif lees nie"],
          evidence: "Die mense van Mapungubwe het niks neergeskryf nie.",
          explain: "Omdat die mense niks neergeskryf het nie, moet ons uit hul voorwerpe aflei hoe hulle geleef het."
        },
        {
          read: 2, type: "sequence",
          q: "Wat het volgens wetenskaplikes daartoe gelei dat die heuwel verlaat is?",
          options: ["Die klimaat het verander en kos het min geword", "Die goud in die grafte het opgeraak", "Die riviere het die heuwel oorstroom", "Die koning het na die ooskus getrek"],
          evidence: "Wetenskaplikes dink dat die klimaat koeler en droër geword het, sodat daar nie meer genoeg kos vir soveel mense en beeste was nie.",
          explain: "Die klimaat het koeler en droër geword, en daarom was daar nie meer genoeg kos nie."
        },
        {
          read: 2, type: "literal",
          q: "Wanneer het navorsers die grafte bo-op die heuwel gevind?",
          options: ["In die 1930's", "Teen ongeveer 1300", "Agthonderd jaar gelede", "In die 1830's"],
          evidence: "In die 1930's het navorsers egter grafte bo-op die heuwel gevind.",
          explain: "Die derde paragraaf sê navorsers het die grafte in die 1930's gevind."
        },
        {
          read: 3, type: "main",
          q: "Watter sin som die teks die beste op?",
          options: ["Mapungubwe was 'n ryk handelskoninkryk waarvan ons deur ou voorwerpe weet", "Mapungubwe was 'n klein dorpie wat deur Groot-Zimbabwe gebou is", "Die goue renoster is die duurste beeldjie in die hele wêreld", "Argeoloë verkies goue voorwerpe bo ou geskrewe boeke"],
          evidence: "Ongeveer agthonderd jaar gelede was dit die hart van Mapungubwe, een van die eerste koninkryke in Suider-Afrika.",
          explain: "Die teks vertel hoe die koninkryk ryk geword het, hoe ons daarvan weet en hoe dit geëindig het."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom vergelyk die skrywer 'n artefak met 'n legkaartstukkie?",
          options: ["Elke voorwerp wys net 'n deeltjie van die hele prentjie", "Elke voorwerp is in klein stukkies gebreek", "Elke voorwerp is vir kinders as speelding gemaak", "Elke voorwerp het presies dieselfde vorm en kleur"],
          evidence: "Elke artefak is soos 'n legkaartstukkie: uit sulke voorwerpe lei argeoloë af hoe mense lank gelede gewerk, handel gedryf en geleef het.",
          explain: "Een voorwerp vertel net 'n klein deeltjie; saam vorm die voorwerpe 'n prentjie van die verlede."
        },
        {
          read: 3, type: "inference",
          q: "Wat kan ons aflei oor die mense wat bo-op die heuwel begrawe is?",
          options: ["Hulle was waarskynlik lede van die koningshuis", "Hulle was waarskynlik handelaars uit China", "Hulle was waarskynlik arm beeswagters", "Hulle was waarskynlik navorsers uit die 1930's"],
          evidence: "Die koning en sy familie het bo-op die heuwel gewoon, afgesonder van die gewone mense onder.",
          explain: "Net die koning en sy familie het bo-op die heuwel gewoon, en die grafte daar was vol goud."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom het die verskil tussen mense in Mapungubwe al hoe duideliker geword?",
          options: ["Die rykdom uit handel het sommige mense belangriker gemaak", "Die droë klimaat het mense van mekaar weggedryf", "Die navorsers het die mense in groepe verdeel", "Die skepe het net sekere mense saamgeneem"],
          evidence: "Hoe ryker die koninkryk geword het, hoe duideliker het die verskil tussen mense geword.",
          explain: "Namate die koninkryk ryker geword het, het die heersers hulle al hoe meer van gewone mense onderskei."
        }
      ]
    },
    {
      id: "w08-c", doodle: "star",
      title: "Marie Curie gee nie moed op nie",
      genre: "info",
      paragraphs: [
        "Maria Sklodowska is in 1867 in Warskou, Pole, gebore. Sy was 'n uitblinker op skool, maar daar was 'n groot struikelblok op haar pad: in haar land is vroue destyds nie by die universiteit toegelaat nie. Maria het nie moed opgegee nie. Jare lank het sy as goewernante gewerk en elke sent gespaar, totdat sy in 1891 na Parys kon reis om daar fisika en wiskunde te studeer.",
        "In Parys het sy haar naam na Marie verander en met die wetenskaplike Pierre Curie getrou. Saam het hulle navorsing gedoen oor 'n geheimsinnige soort straling wat sekere gesteentes afgee. In 1898 het die Curies twee onbekende elemente ontdek: polonium en radium. Om dit te bewys, moes Marie egter 'n paar krummels suiwer radium uit tonne erts haal. Hul laboratorium was 'n koue, lekkende skuur. Vier jaar lank het sy groot potte kokende erts met 'n ysterstaaf geroer, en dit was net haar volharding wat haar deur daardie moeisame werk gedra het.",
        "Die erkenning het gou gevolg. In 1903 het Marie, Pierre en 'n kollega, Henri Becquerel, die Nobelprys vir Fisika ontvang. Marie was die eerste vrou wat dié prys gekry het. Ná Pierre se skielike dood in 1906 het sy sy pos as professor oorgeneem en alleen aangehou werk. In 1911 het sy 'n tweede Nobelprys gewen, dié keer vir Chemie. Niemand voor haar het die prys al in twee verskillende wetenskappe gewen nie.",
        "Marie Curie se bydrae tot die wetenskap was enorm, maar sy wou hê haar werk moes mense ook direk help. Tydens die Eerste Wêreldoorlog het sy klein vragmotors met X-straalmasjiene toegerus sodat dokters gewonde mense vinniger kon ondersoek. Later is radium gebruik om kanker te behandel. Destyds het niemand mooi verstaan hoe gevaarlik straling vir 'n mens se gesondheid is nie, en Marie het sonder beskerming gewerk. Sy is in 1934 oorlede. Haar lewe wys wat moontlik is wanneer nuuskierigheid en harde werk saamloop."
      ],
      words: [
        {
          word: "struikelblok",
          pos: "selfstandige naamwoord",
          def: "iets wat dit vir jou moeilik maak om jou doel te bereik",
          distractors: ["iets wat dit vir jou maklik maak om jou doel te bereik", "iets wat jy as prys kry wanneer jy jou doel bereik", "iets wat jy bêre totdat jy dit eendag nodig kry"],
          context: "Sy was 'n uitblinker op skool, maar daar was 'n groot struikelblok op haar pad: in haar land is vroue destyds nie by die universiteit toegelaat nie.",
          gap: "Die span se grootste ___ was dat hulle geen veld gehad het om op te oefen nie.",
          parts: "struikel (amper val) + blok"
        },
        {
          word: "navorsing",
          pos: "selfstandige naamwoord",
          def: "noukeurige ondersoek om nuwe feite oor iets uit te vind",
          distractors: ["vinnige raaiwerk om 'n vraag gou te beantwoord", "harde oefening om fikser en sterker te word", "lang vakansie om ná harde werk uit te rus"],
          context: "Saam het hulle navorsing gedoen oor 'n geheimsinnige soort straling wat sekere gesteentes afgee.",
          gap: "Wetenskaplikes doen jare lank ___ voordat 'n nuwe medisyne verkoop mag word.",
          parts: "navors (deeglik ondersoek) + -ing"
        },
        {
          word: "volharding",
          pos: "selfstandige naamwoord",
          def: "die wil om aan te hou, al is iets moeilik",
          distractors: ["die wens om op te hou, al is iets maklik", "die vrees om te begin, al is iets veilig", "die haas om klaar te kry, al is iets belangrik"],
          context: "Vier jaar lank het sy groot potte kokende erts met 'n ysterstaaf geroer, en dit was net haar volharding wat haar deur daardie moeisame werk gedra het.",
          gap: "Om 'n maraton klaar te maak, het jy meer ___ as spoed nodig.",
          parts: "volhard (aanhou) + -ing"
        },
        {
          word: "erkenning",
          pos: "selfstandige naamwoord",
          def: "lof of eer wat jy kry vir iets wat jy goed gedoen het",
          distractors: ["straf of boete wat jy kry vir iets wat jy verkeerd gedoen het", "hulp of raad wat jy kry voordat jy iets begin doen", "geld of kos wat jy kry omdat jy dit nodig het"],
          context: "Die erkenning het gou gevolg.",
          gap: "Die vrywilligers het by die prysuitdeling ___ gekry vir hul jare lange diens.",
          parts: "erken (raaksien en waardeer) + -ing"
        },
        {
          word: "bydrae",
          pos: "selfstandige naamwoord",
          def: "iets wat jy gee of doen om 'n groter saak te help",
          distractors: ["iets wat jy neem of hou om jouself te help", "iets wat jy sê of skryf om iemand te kritiseer", "iets wat jy koop of huur om meer plek te kry"],
          context: "Marie Curie se bydrae tot die wetenskap was enorm, maar sy wou hê haar werk moes mense ook direk help.",
          gap: "Elke leerder se ___, hoe klein ook al, het gehelp om die nuwe skoolbiblioteek te bou.",
          parts: "by + dra (iets bring)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Hoekom kon Maria nie in haar eie land verder studeer nie?",
          options: ["Vroue is nie by die universiteit toegelaat nie", "Daar was geen universiteit in Warskou nie", "Haar punte op skool was nie goed genoeg nie", "Haar ouers wou hê sy moes gaan werk"],
          evidence: "in haar land is vroue destyds nie by die universiteit toegelaat nie",
          explain: "Die eerste paragraaf sê vroue is destyds in haar land nie by die universiteit toegelaat nie."
        },
        {
          read: 1, type: "literal",
          q: "Watter twee elemente het die Curies in 1898 ontdek?",
          options: ["Polonium en radium", "Goud en silwer", "Yster en koper", "Radium en yster"],
          evidence: "In 1898 het die Curies twee onbekende elemente ontdek: polonium en radium.",
          explain: "Die tweede paragraaf noem die twee elemente: polonium en radium."
        },
        {
          read: 1, type: "literal",
          q: "In watter jaar het Marie haar tweede Nobelprys gewen?",
          options: ["In 1911", "In 1903", "In 1898", "In 1934"],
          evidence: "In 1911 het sy 'n tweede Nobelprys gewen, dié keer vir Chemie.",
          explain: "Die derde paragraaf sê sy het in 1911 'n tweede Nobelprys gewen."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"moeisame\" in die frase \"daardie moeisame werk\"?",
          options: ["Swaar en uitputtend", "Kort en maklik", "Geheim en verbode", "Vrolik en lekker"],
          evidence: "Vier jaar lank het sy groot potte kokende erts met 'n ysterstaaf geroer, en dit was net haar volharding wat haar deur daardie moeisame werk gedra het.",
          explain: "Om vier jaar lank groot potte kokende erts te roer, is swaar werk wat 'n mens uitput."
        },
        {
          read: 2, type: "inference",
          q: "Wat wys Maria se jare as goewernante oor haar?",
          options: ["Sy was vasbeslote om eendag te studeer", "Sy wou liewer met kinders as met boeke werk", "Sy het nie geweet wat om met haar lewe te doen nie", "Sy was bang om na 'n ander land te reis"],
          evidence: "Jare lank het sy as goewernante gewerk en elke sent gespaar, totdat sy in 1891 na Parys kon reis om daar fisika en wiskunde te studeer.",
          explain: "Sy het jare lank gewerk en elke sent gespaar net om te kon gaan studeer, wat wys hoe vasbeslote sy was."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom moes Marie tonne erts verwerk?",
          options: ["Daar is net 'n piepklein bietjie radium in erts", "Sy wou die erts aan ander wetenskaplikes verkoop", "Die skuur moes met die erts warm gehou word", "Pierre het die meeste van die erts laat mors"],
          evidence: "Om dit te bewys, moes Marie egter 'n paar krummels suiwer radium uit tonne erts haal.",
          explain: "Uit tonne erts kon sy net 'n paar krummels radium kry, dus is daar baie min radium in erts."
        },
        {
          read: 2, type: "sequence",
          q: "Watter een van hierdie gebeure het eerste plaasgevind?",
          options: ["Marie het na Parys gereis om te studeer", "Marie het die Nobelprys vir Fisika ontvang", "Marie het Pierre se pos as professor oorgeneem", "Marie het die Nobelprys vir Chemie gewen"],
          evidence: "Jare lank het sy as goewernante gewerk en elke sent gespaar, totdat sy in 1891 na Parys kon reis om daar fisika en wiskunde te studeer.",
          explain: "Sy het in 1891 na Parys gereis; die pryse en die professoraat het eers in 1903, 1906 en 1911 gevolg."
        },
        {
          read: 2, type: "literal",
          q: "Wat het Marie ná Pierre se dood gedoen?",
          options: ["Sy het sy pos as professor oorgeneem", "Sy het na Warskou teruggetrek", "Sy het opgehou om navorsing te doen", "Sy het weer as goewernante gaan werk"],
          evidence: "Ná Pierre se skielike dood in 1906 het sy sy pos as professor oorgeneem en alleen aangehou werk.",
          explain: "Die teks sê sy het sy pos as professor oorgeneem en alleen aangehou werk."
        },
        {
          read: 3, type: "main",
          q: "Wat is die hoofgedagte van die teks?",
          options: ["Marie Curie het ondanks groot hindernisse baie vir die wetenskap bereik", "Marie Curie het al haar ontdekkings aan haar man te danke gehad", "Marie Curie het die Nobelprys ingestel om vroue te help", "Marie Curie het haar lewe lank as goewernante in Pole gewerk"],
          evidence: "Niemand voor haar het die prys al in twee verskillende wetenskappe gewen nie.",
          explain: "Die teks wys hoe sy hindernis ná hindernis oorkom het en twee Nobelpryse gewen het."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom beskryf die skrywer die laboratorium as \"'n koue, lekkende skuur\"?",
          options: ["Om te wys onder watter moeilike omstandighede Marie gewerk het", "Om te wys dat die Curies slordige mense was", "Om te verduidelik hoekom radium koud gehou moet word", "Om te wys dat Parys 'n arm en vuil stad was"],
          evidence: "Hul laboratorium was 'n koue, lekkende skuur.",
          explain: "Die beskrywing laat ons sien hoe swaar haar werkplek was, en dus hoe sterk haar deursettingsvermoë was."
        },
        {
          read: 3, type: "inference",
          q: "Wat wys die vragmotors met X-straalmasjiene oor Marie Curie?",
          options: ["Sy wou haar kennis gebruik om mense te help", "Sy wou graag leer hoe om 'n vragmotor te bestuur", "Sy wou 'n derde Nobelprys probeer wen", "Sy wou ophou met haar werk in die laboratorium"],
          evidence: "Marie Curie se bydrae tot die wetenskap was enorm, maar sy wou hê haar werk moes mense ook direk help.",
          explain: "Sy wou hê haar werk moes mense direk help, en die X-straalmasjiene het dokters gehelp om gewondes te ondersoek."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom het Marie sonder beskerming met straling gewerk?",
          options: ["Die gevaar daarvan was toe nog nie goed bekend nie", "Sy het geglo beskerming is net vir swak mense", "Die skuur was te klein vir beskermende klere", "Pierre het al die beskermende klere gebruik"],
          evidence: "Destyds het niemand mooi verstaan hoe gevaarlik straling vir 'n mens se gesondheid is nie, en Marie het sonder beskerming gewerk.",
          explain: "Die teks sê niemand het destyds mooi verstaan hoe gevaarlik straling is nie."
        }
      ]
    }
  ]
});
