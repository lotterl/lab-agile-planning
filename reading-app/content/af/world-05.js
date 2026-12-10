RP.addWorld({
  world: 5,
  lang: "af",
  name: "Bergpas",
  topic: "Reise en ontdekking",
  passages: [
    {
      id: "w05-a", doodle: "drop",
      title: "Die waterval agter die draai",
      genre: "story",
      paragraphs: [
        "Lerato en haar neef Ruan wou al lank na die waterval bo in die berg stap. Op die kaart het die roete maklik gelyk: net een voetpad wat teen die berg uitklim. Ruan het gesê: \"Ons bestemming, die waterval, is skaars vier kilometer hiervandaan.\"",
        "Na 'n uur het die voetpad in twee verdeel. Lerato het by die vurk geaarsel, want sy was nie seker watter pad reg was nie. Die linkerpad was breed, maar die regterpad was met wit klippe gemerk. \"Die kaart wys klipstapels,\" het sy gesê. \"Ons hou regs.\"",
        "Die laaste stuk was die steilste. Ruan se bene het gebewe en hy het op 'n rots neergesak. \"Ek is so uitgeput dat ek nie verder kan nie,\" het hy gekla. \"Kom ons draai om.\" Maar Lerato was vasberade om die waterval te sien en wou nie nou opgee nie. Sy het vir hom water gegee. \"Hoor jy dit? Dis water wat val. Ons is amper daar.\"",
        "Tien minute later het hulle om 'n draai gestap. Voor hulle het die waterval soos 'n silwer gordyn oor die kranse gestort. \"Ek is bly jy het nie na my geluister nie,\" het Ruan gesê."
      ],
      words: [
        {
          word: "roete",
          pos: "selfstandige naamwoord",
          def: "die pad wat jy volg om by 'n plek uit te kom",
          distractors: ["die sak waarin jy jou kos en water dra", "die tyd wat jy neem om iewers te kom", "die plek waar jy stop om te rus"],
          context: "Op die kaart het die roete maklik gelyk: net een voetpad wat teen die berg uitklim.",
          gap: "Die bus ry elke oggend dieselfde ___ deur die dorp skool toe."
        },
        {
          word: "bestemming",
          pos: "selfstandige naamwoord",
          def: "die plek waarheen jy op pad is",
          distractors: ["die plek waar jy jou reis begin", "die rede hoekom jy op reis gaan", "die mense saam met wie jy reis"],
          context: "Ons bestemming, die waterval, is skaars vier kilometer hiervandaan.",
          gap: "Na twee dae op die trein het ons eindelik ons ___ bereik.",
          parts: "bestem (vir 'n doel bedoel) + -ing"
        },
        {
          word: "aarsel",
          pos: "werkwoord",
          def: "om te wag omdat jy nie seker is wat om te doen nie",
          distractors: ["om vinnig te besluit en dadelik te begin", "om hard te lag omdat iets snaaks is", "om terug te draai omdat jy moeg is"],
          context: "Lerato het by die vurk geaarsel, want sy was nie seker watter pad reg was nie.",
          gap: "Moenie ___ nie; spring net in die swembad!"
        },
        {
          word: "uitgeput",
          pos: "byvoeglike naamwoord",
          def: "so moeg dat jy geen krag meer oor het nie",
          distractors: ["so bly dat jy wil sing en dans", "so honger dat jou maag seer is", "so bang dat jy wil weghardloop"],
          context: "\"Ek is so uitgeput dat ek nie verder kan nie,\" het hy gekla.",
          gap: "Na die lang wedloop was die atlete so ___ dat hulle op die gras gaan lê het.",
          parts: "uit + geput (leeg geskep, soos water uit 'n put)"
        },
        {
          word: "vasberade",
          pos: "byvoeglike naamwoord",
          def: "seker dat jy iets gaan doen, al is dit moeilik",
          distractors: ["bang dat iets gaan skeefloop", "kwaad omdat iemand jou gepla het", "tevrede met wat jy reeds het"],
          context: "Maar Lerato was vasberade om die waterval te sien en wou nie nou opgee nie.",
          gap: "Thabo is ___ om vanjaar vir die eerste span te speel, daarom oefen hy elke dag.",
          parts: "vas (stewig) + berade (besluit)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Waarheen wou Lerato en Ruan stap?",
          options: ["Na die waterval bo in die berg", "Na 'n dam onder in die vallei", "Na 'n grot agter die klipstapels", "Na 'n uitkykpunt langs die see"],
          evidence: "Lerato en haar neef Ruan wou al lank na die waterval bo in die berg stap.",
          explain: "Die eerste sin sê dat hulle na die waterval bo in die berg wou stap."
        },
        {
          read: 1, type: "literal",
          q: "Hoe was die regterpad gemerk?",
          options: ["Met wit klippe", "Met rooi vlae", "Met houtpale", "Met geel verf"],
          evidence: "Die linkerpad was breed, maar die regterpad was met wit klippe gemerk.",
          explain: "Die tweede paragraaf sê die regterpad was met wit klippe gemerk."
        },
        {
          read: 1, type: "literal",
          q: "Wat het Lerato vir Ruan gegee toe hy op die rots gaan sit het?",
          options: ["Water", "Die kaart", "Haar rugsak", "'n Stuk brood"],
          evidence: "Sy het vir hom water gegee.",
          explain: "Die derde paragraaf sê: \"Sy het vir hom water gegee.\""
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"die vurk\" in die sin \"Lerato het by die vurk geaarsel\"?",
          options: ["Die plek waar die pad in twee verdeel", "Die hoogste punt van die berg", "Die gereedskap waarmee jy eet", "Die brug oor die rivier"],
          evidence: "Na 'n uur het die voetpad in twee verdeel.",
          explain: "Net voor hierdie sin lees ons dat die voetpad in twee verdeel het, so die vurk is die plek waar die pad skei."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom het Lerato besluit om regs te hou?",
          options: ["Die klippe het by die kaart se tekens gepas", "Die regterpad was breër en makliker", "Ruan het gesê hy ken daardie pad", "Die linkerpad was met takke toegemaak"],
          evidence: "\"Die kaart wys klipstapels,\" het sy gesê.",
          explain: "Die kaart wys klipstapels, en net die regterpad was met klippe gemerk, daarom het sy geweet dis die regte pad."
        },
        {
          read: 2, type: "inference",
          q: "Hoe het Lerato geweet dat hulle naby die waterval was?",
          options: ["Sy kon die water hoor val", "Sy kon die waterval al sien", "Die kaart het dit vir haar gewys", "Ander stappers het haar so vertel"],
          evidence: "Dis water wat val. Ons is amper daar.",
          explain: "Lerato vra of Ruan dit hoor en sê dis water wat val, so sy het die waterval gehoor voordat sy dit gesien het."
        },
        {
          read: 2, type: "sequence",
          q: "Wat het gebeur net voordat Ruan gesê het hulle moet omdraai?",
          options: ["Hy het op 'n rots neergesak", "Hulle het om 'n draai gestap", "Lerato het vir hom water gegee", "Hy het na die kaart gekyk"],
          evidence: "Ruan se bene het gebewe en hy het op 'n rots neergesak.",
          explain: "Eers het Ruan op die rots neergesak, toe het hy gekla en gesê hulle moet omdraai. Die water en die draai kom later."
        },
        {
          read: 2, type: "literal",
          q: "Hoe ver was die waterval volgens Ruan?",
          options: ["Skaars vier kilometer", "Meer as tien kilometer", "Omtrent een kilometer", "Presies ses kilometer"],
          evidence: "Ons bestemming, die waterval, is skaars vier kilometer hiervandaan.",
          explain: "Ruan sê aan die begin dat die waterval skaars vier kilometer ver is."
        },
        {
          read: 3, type: "main",
          q: "Watter sin som die storie die beste op?",
          options: ["Twee stappers bereik hul doel omdat een van hulle aanhou", "Twee stappers verdwaal omdat hul kaart verkeerd is", "Twee stappers leer hoe om 'n kaart te teken", "Twee stappers draai om omdat die pad te steil is"],
          evidence: "Maar Lerato was vasberade om die waterval te sien en wou nie nou opgee nie.",
          explain: "Ruan wou omdraai, maar omdat Lerato nie opgegee het nie, het hulle die waterval bereik."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom laat die skrywer Ruan aan die einde sê dat hy bly is Lerato het nie na hom geluister nie?",
          options: ["Om te wys dat dit die moeite werd was om aan te hou", "Om te wys dat Ruan nog steeds kwaad is vir Lerato", "Om te verduidelik hoe 'n waterval ontstaan", "Om te wys dat Lerato nooit na ander luister nie"],
          evidence: "\"Ek is bly jy het nie na my geluister nie,\" het Ruan gesê.",
          explain: "Ruan erken dat hy verkeerd was: as hulle omgedraai het, sou hulle die pragtige waterval gemis het."
        },
        {
          read: 3, type: "inference",
          q: "Wat sou waarskynlik gebeur het as Lerato gedoen het wat Ruan wou hê?",
          options: ["Hulle sou die waterval nooit gesien het nie", "Hulle sou vinniger by die waterval gekom het", "Hulle sou die linkerpad gekies het", "Hulle sou 'n nuwe kaart gekry het"],
          evidence: "\"Kom ons draai om.\"",
          explain: "Ruan wou omdraai. As hulle dit gedoen het, sou hulle teruggestap het sonder om die waterval te sien."
        },
        {
          read: 3, type: "inference",
          q: "Hoe het Ruan se gevoel oor die staptog verander?",
          options: ["Eers wou hy opgee, maar later was hy dankbaar", "Eers was hy opgewonde, maar later was hy kwaad", "Eers was hy bang, maar later was hy verveeld", "Eers was hy dankbaar, maar later wou hy opgee"],
          evidence: "Ek is bly jy het nie na my geluister nie",
          explain: "Op die steil stuk kla Ruan en wil hy omdraai, maar by die waterval sê hy dat hy bly is hulle het aangehou."
        }
      ]
    },
    {
      id: "w05-b", doodle: "mountain",
      title: "Die man wat paaie oor berge gebou het",
      genre: "info",
      paragraphs: [
        "Meer as honderd en vyftig jaar gelede was die hoë berge van die Kaap 'n groot hindernis wat reisigers se pad versper het. Boere wat hul produkte na die kus wou neem, moes dae lank met ossewaens om die berge ry.",
        "Thomas Bain het dit verander. Hy het in die 1800's meer as twintig bergpasse gebou. Voordat sy werkers begin grawe het, het hy elke pas eers op papier ontwerp en presies geteken waar die pad moes draai en klim.",
        "Sy bekendste pas is die Swartbergpas, wat die dorpe Oudtshoorn en Prins Albert met mekaar verbind. Die berghange daar is so steil dat die pad nie reguit boontoe kan loop nie. Dit kronkel heen en weer teen die berg uit. Langs die pad het die werkers mure gebou deur plat klippe sonder sement op mekaar te pak. Hierdie mure is so stewig dat hulle vandag nog staan.",
        "Die Swartbergpas is in 1888 geopen. Mense ry steeds daaroor en stop om oor die Karoo uit te kyk. So help een padbouer se werk reisigers nou nog om nuwe plekke te ontdek."
      ],
      words: [
        {
          word: "hindernis",
          pos: "selfstandige naamwoord",
          def: "iets wat in jou pad is en jou keer",
          distractors: ["iets wat jou help om vinniger te reis", "iets wat jy op 'n reis saamneem", "iets wat jou die regte pad wys"],
          context: "Meer as honderd en vyftig jaar gelede was die hoë berge van die Kaap 'n groot hindernis wat reisigers se pad versper het.",
          gap: "Die omgevalle boom was 'n ___ waarby geen motor kon verbykom nie.",
          parts: "hinder (in die pad wees) + -nis"
        },
        {
          word: "ontwerp",
          pos: "werkwoord",
          def: "om te beplan en te teken hoe iets gemaak moet word",
          distractors: ["om iets wat stukkend is weer heel te maak", "om iets op te tel en weg te dra", "om iets te koop wat klaar gemaak is"],
          context: "Voordat sy werkers begin grawe het, het hy elke pas eers op papier ontwerp en presies geteken waar die pad moes draai en klim.",
          gap: "My suster wil eendag klere ___ wat mense by troues kan dra."
        },
        {
          word: "verbind",
          pos: "werkwoord",
          def: "om twee plekke of dinge aan mekaar te koppel",
          distractors: ["om twee plekke of dinge van mekaar te skei", "om twee plekke of dinge met mekaar te vergelyk", "om twee plekke of dinge weg te steek"],
          context: "Sy bekendste pas is die Swartbergpas, wat die dorpe Oudtshoorn en Prins Albert met mekaar verbind.",
          gap: "'n Lang brug ___ die eiland met die vasteland.",
          parts: "ver- + bind (vasmaak)"
        },
        {
          word: "steil",
          pos: "byvoeglike naamwoord",
          def: "wat skerp opwaarts of afwaarts loop",
          distractors: ["wat plat en gelyk lê", "wat nat en glad is", "wat breed en reguit is"],
          context: "Die berghange daar is so steil dat die pad nie reguit boontoe kan loop nie.",
          gap: "Die heuwel was so ___ dat ons ons fietse boontoe moes stoot."
        },
        {
          word: "stewig",
          pos: "byvoeglike naamwoord",
          def: "sterk en goed gemaak, sodat dit nie maklik breek of omval nie",
          distractors: ["oud en verweer, sodat dit maklik uitmekaar val", "mooi en kleurvol, sodat almal daarna kyk", "lig en klein, sodat jy dit maklik kan dra"],
          context: "Hierdie mure is so stewig dat hulle vandag nog staan.",
          gap: "Maak seker die leer staan ___ voordat jy daarteen opklim."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Hoe het boere hul produkte na die kus geneem voordat daar passe was?",
          options: ["Met ossewaens om die berge", "Met treine deur die berge", "Met bote langs die riviere", "Te voet oor die berge"],
          evidence: "Boere wat hul produkte na die kus wou neem, moes dae lank met ossewaens om die berge ry.",
          explain: "Die eerste paragraaf sê die boere moes dae lank met ossewaens om die berge ry."
        },
        {
          read: 1, type: "literal",
          q: "Watter twee dorpe lê aan weerskante van die Swartbergpas?",
          options: ["Oudtshoorn en Prins Albert", "Oudtshoorn en Kaapstad", "Prins Albert en George", "Kaapstad en Prins Albert"],
          evidence: "Sy bekendste pas is die Swartbergpas, wat die dorpe Oudtshoorn en Prins Albert met mekaar verbind.",
          explain: "Die teks sê die Swartbergpas verbind Oudtshoorn en Prins Albert met mekaar."
        },
        {
          read: 1, type: "literal",
          q: "Wanneer is die Swartbergpas geopen?",
          options: ["In 1888", "In 1800", "In 1850", "In 1988"],
          evidence: "Die Swartbergpas is in 1888 geopen.",
          explain: "Die laaste paragraaf sê die pas is in 1888 geopen."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"kronkel\" in die sin \"Dit kronkel heen en weer teen die berg uit\"?",
          options: ["Loop met baie draaie", "Loop in 'n reguit lyn", "Hou skielik op", "Word al hoe breër"],
          evidence: "Dit kronkel heen en weer teen die berg uit.",
          explain: "Die woorde \"heen en weer\" wys dat die pad nie reguit loop nie, maar baie draaie maak."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom maak die pad oor die Swartberg so baie draaie?",
          options: ["Die berghange is te steil vir 'n reguit pad", "Die werkers wou die pad langer maak", "Die reisigers wou meer van die Karoo sien", "Die klippe het die werkers se pad versper"],
          evidence: "Die berghange daar is so steil dat die pad nie reguit boontoe kan loop nie.",
          explain: "Omdat die hange so steil is, kan die pad nie reguit boontoe loop nie en moet dit heen en weer draai."
        },
        {
          read: 2, type: "inference",
          q: "Wat kan ons aflei uit die feit dat die klipmure vandag nog staan?",
          options: ["Die werkers het die mure baie goed gebou", "Die mure is onlangs met sement herbou", "Niemand het ooit oor die pas gery nie", "Die mure is nooit regtig nodig gewees nie"],
          evidence: "Hierdie mure is so stewig dat hulle vandag nog staan.",
          explain: "Mure wat sonder sement gebou is en ná meer as honderd jaar nog staan, moet baie goed gebou wees."
        },
        {
          read: 2, type: "sequence",
          q: "Wat het Thomas Bain gedoen voordat sy werkers begin grawe het?",
          options: ["Hy het die pas op papier ontwerp", "Hy het die pas vir reisigers geopen", "Hy het mure langs die pad gebou", "Hy het oor die Karoo uitgekyk"],
          evidence: "Voordat sy werkers begin grawe het, het hy elke pas eers op papier ontwerp",
          explain: "Die teks sê hy het elke pas eers op papier ontwerp voordat die werkers begin grawe het."
        },
        {
          read: 2, type: "literal",
          q: "Hoe het die werkers die mure langs die pad gebou?",
          options: ["Hulle het plat klippe sonder sement gepak", "Hulle het bakstene met sement gemessel", "Hulle het boomstamme aan mekaar vasgebind", "Hulle het grond in hoë walle gestamp"],
          evidence: "Langs die pad het die werkers mure gebou deur plat klippe sonder sement op mekaar te pak.",
          explain: "Die derde paragraaf sê die werkers het plat klippe sonder sement op mekaar gepak."
        },
        {
          read: 3, type: "main",
          q: "Waaroor gaan hierdie teks hoofsaaklik?",
          options: ["Hoe Thomas Bain se passe reis makliker gemaak het", "Hoe boere lank gelede hul ossewaens gebou het", "Hoekom die Karoo 'n mooi plek is om te besoek", "Hoe klipmure sonder sement gebou word"],
          evidence: "Hy het in die 1800's meer as twintig bergpasse gebou.",
          explain: "Die hele teks vertel van Thomas Bain en die passe wat hy gebou het sodat mense oor die berge kon reis."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom begin die skrywer met die boere en hul ossewaens?",
          options: ["Om te wys hoe moeilik reis voor die passe was", "Om te wys dat boere nie van reis gehou het nie", "Om te verduidelik hoe 'n ossewa gebou word", "Om te wys dat osse sterker as perde is"],
          evidence: "Boere wat hul produkte na die kus wou neem, moes dae lank met ossewaens om die berge ry.",
          explain: "Die boere wat dae lank om die berge moes ry, wys vir die leser watter probleem die passe opgelos het."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom was die nuwe passe vir die boere belangrik?",
          options: ["Hulle kon vinniger by die kus uitkom", "Hulle kon meer ossewaens koop", "Hulle hoef nie meer te boer nie", "Hulle kon in die berge gaan woon"],
          evidence: "Boere wat hul produkte na die kus wou neem, moes dae lank met ossewaens om die berge ry.",
          explain: "Sonder passe moes die boere dae lank om die berge ry; met 'n pas oor die berg was die pad baie korter."
        },
        {
          read: 3, type: "inference",
          q: "Wat bedoel die skrywer met die laaste sin van die teks?",
          options: ["Mense gebruik Bain se passe vandag nog", "Bain bou vandag nog nuwe passe", "Reisigers moet self hul paaie bou", "Niemand weet meer wie Bain was nie"],
          evidence: "Mense ry steeds daaroor en stop om oor die Karoo uit te kyk.",
          explain: "Mense ry steeds oor die pas, so Bain se werk van lank gelede help reisigers nou nog."
        }
      ]
    },
    {
      id: "w05-c", doodle: "star",
      title: "Onder die berg",
      genre: "story",
      paragraphs: [
        "Die graad sewes het voor die ingang van die grot gestaan. \"Vandag gaan ons die grot verken en kyk wat onder die berg wegkruip,\" het die gids, mevrou Jacobs, gesê. Sipho het na die donker opening gekyk en gesluk. Hy het nie van nou plekke gehou nie.",
        "Binne was die lug koel en klam. Die eerste saal was ontsaglik, so groot dat die hele skool daarin sou pas. Mevrou Jacobs het met haar flits na lang klippunte gewys wat van die dak afhang. \"Elke druppel water los 'n bietjie kalk agter,\" het sy verduidelik. \"So groei die klip geleidelik, druppel vir druppel, oor duisende jare.\"",
        "Toe kom die tonnel. Dit was laag en smal, en Sipho se hart het vinnig geklop. Sy maat Zinhle het agter hom gefluister: \"Kyk noukeurig waar jy jou voete neersit, dan dink jy nie aan die mure nie.\" Hy het tree vir tree vorentoe geskuifel.",
        "Aan die ander kant het hy verstom bly staan, met sy mond effens oop. Die saal voor hom het geskitter asof iemand sterre teen die mure gestrooi het. \"Ek het amper buite gebly,\" het hy gesê. \"Dan sou ek dit nooit gesien het nie.\""
      ],
      words: [
        {
          word: "verken",
          pos: "werkwoord",
          def: "om deur 'n onbekende plek te gaan om te sien wat daar is",
          distractors: ["om 'n plek skoon te maak sodat mense daar kan bly", "om van 'n plek af weg te bly omdat dit gevaarlik is", "om 'n prentjie van 'n plek te teken sonder om daar te wees"],
          context: "\"Vandag gaan ons die grot verken en kyk wat onder die berg wegkruip,\" het die gids, mevrou Jacobs, gesê.",
          gap: "Op die eerste dag van die vakansie wou ons die hele eiland te voet ___."
        },
        {
          word: "ontsaglik",
          pos: "byvoeglike naamwoord",
          def: "geweldig groot",
          distractors: ["baie donker", "effens nat", "heeltemal leeg"],
          context: "Die eerste saal was ontsaglik, so groot dat die hele skool daarin sou pas.",
          gap: "Die walvis was so ___ dat ons boot langs hom soos 'n speelding gelyk het."
        },
        {
          word: "geleidelik",
          pos: "bywoord",
          def: "stadig, bietjie vir bietjie",
          distractors: ["skielik, alles op een slag", "hard, met 'n groot lawaai", "selde, net een keer per jaar"],
          context: "So groei die klip geleidelik, druppel vir druppel, oor duisende jare.",
          gap: "Die lug het ___ ligter geword soos die son agter die berge opgekom het."
        },
        {
          word: "noukeurig",
          pos: "bywoord",
          def: "baie versigtig, sodat jy niks miskyk nie",
          distractors: ["baie vinnig, sodat jy gou klaarkry", "baie hard, sodat almal jou kan hoor", "baie selde, sodat niemand dit agterkom nie"],
          context: "Kyk noukeurig waar jy jou voete neersit, dan dink jy nie aan die mure nie.",
          gap: "Lees die vraag ___ voordat jy jou antwoord neerskryf."
        },
        {
          word: "verstom",
          pos: "byvoeglike naamwoord",
          def: "so verbaas dat jy nie weet wat om te sê nie",
          distractors: ["so moeg dat jy dadelik aan die slaap raak", "so kwaad dat jy hard begin skree", "so verveeld dat jy aan iets anders dink"],
          context: "Aan die ander kant het hy verstom bly staan, met sy mond effens oop.",
          gap: "Die skare was ___ toe die jong meisie die moeilike sprong regkry.",
          parts: "ver- + stom (sonder woorde)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Waarvan het Sipho nie gehou nie?",
          options: ["Van nou plekke", "Van koue water", "Van lang busritte", "Van helder ligte"],
          evidence: "Hy het nie van nou plekke gehou nie.",
          explain: "Die eerste paragraaf sê Sipho het nie van nou plekke gehou nie."
        },
        {
          read: 1, type: "literal",
          q: "Hoe was die lug binne die grot?",
          options: ["Koel en klam", "Warm en droog", "Koud en winderig", "Warm en bedompig"],
          evidence: "Binne was die lug koel en klam.",
          explain: "Die tweede paragraaf begin met: \"Binne was die lug koel en klam.\""
        },
        {
          read: 1, type: "literal",
          q: "Waarna moes Sipho volgens Zinhle kyk?",
          options: ["Waar hy sy voete neersit", "Hoe naby die mure is", "Waar die gids se flits skyn", "Hoe hoog die dak is"],
          evidence: "Kyk noukeurig waar jy jou voete neersit, dan dink jy nie aan die mure nie.",
          explain: "Zinhle het gefluister dat hy moet kyk waar hy sy voete neersit."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"geskuifel\" in die sin \"Hy het tree vir tree vorentoe geskuifel\"?",
          options: ["Stadig met klein treetjies beweeg", "Vinnig vorentoe gehardloop", "Op een plek bly staan", "Hoog in die lug gespring"],
          evidence: "Hy het tree vir tree vorentoe geskuifel.",
          explain: "Die woorde \"tree vir tree\" wys dat Sipho stadig en versigtig beweeg het."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom het Sipho gesluk toe hy na die opening van die grot kyk?",
          options: ["Hy was bang om in te gaan", "Hy was dors na die lang busrit", "Hy wou nie na die gids luister nie", "Hy het iets in die donker sien roer"],
          evidence: "Hy het nie van nou plekke gehou nie.",
          explain: "Sipho hou nie van nou plekke nie, daarom het die donker opening van die grot hom bang gemaak."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom het Zinhle se raad Sipho in die tonnel gehelp?",
          options: ["Dit het sy gedagtes van die nou mure afgelei", "Dit het die tonnel breër laat lyk", "Dit het hom gewys waar die uitgang is", "Dit het die ander leerders laat stilbly"],
          evidence: "Kyk noukeurig waar jy jou voete neersit, dan dink jy nie aan die mure nie.",
          explain: "As Sipho op sy voete konsentreer, dink hy nie aan die nou mure wat hom bang maak nie."
        },
        {
          read: 2, type: "sequence",
          q: "Wat het Sipho gedoen net voordat hy die skitterende saal gesien het?",
          options: ["Hy het deur die lae, smal tonnel beweeg", "Hy het voor die ingang van die grot gestaan", "Hy het na die klippunte teen die dak gekyk", "Hy het met mevrou Jacobs se flits geskyn"],
          evidence: "Hy het tree vir tree vorentoe geskuifel.",
          explain: "Sipho het eers deur die tonnel geskuifel en toe aan die ander kant die skitterende saal gesien."
        },
        {
          read: 2, type: "literal",
          q: "Wat los elke druppel water volgens mevrou Jacobs agter?",
          options: ["'n Bietjie kalk", "'n Bietjie sand", "'n Bietjie sout", "'n Bietjie modder"],
          evidence: "Elke druppel water los 'n bietjie kalk agter",
          explain: "Mevrou Jacobs verduidelik dat elke druppel 'n bietjie kalk agterlaat."
        },
        {
          read: 3, type: "main",
          q: "Wat is die belangrikste boodskap van hierdie storie?",
          options: ["As jy jou vrees oorwin, kan jy wonderlike dinge ontdek", "As jy bang is, moet jy liewer buite bly en wag", "Grotte is te gevaarlik vir leerders om te besoek", "'n Gids weet altyd meer as die leerders"],
          evidence: "\"Dan sou ek dit nooit gesien het nie.\"",
          explain: "Sipho was bang, maar hy het tog ingegaan en iets pragtigs gesien wat hy andersins sou gemis het."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom sluit die skrywer mevrou Jacobs se verduideliking oor die druppels in?",
          options: ["Om te wys hoe die klippunte in die grot ontstaan", "Om te wys dat die grot besig is om te oorstroom", "Om Sipho nog banger vir die grot te maak", "Om te wys dat die gids nie van water hou nie"],
          evidence: "So groei die klip geleidelik, druppel vir druppel, oor duisende jare.",
          explain: "Die verduideliking leer die leser dat die klippunte baie stadig groei uit die kalk wat die druppels agterlaat."
        },
        {
          read: 3, type: "inference",
          q: "Wat bedoel Sipho wanneer hy sê: \"Ek het amper buite gebly\"?",
          options: ["Hy het daaraan gedink om nie in te gaan nie", "Hy het te laat by die grot aangekom", "Die gids wou hom nie laat ingaan nie", "Hy het sy kaartjie by die huis vergeet"],
          evidence: "Sipho het na die donker opening gekyk en gesluk.",
          explain: "Sipho was aan die begin so bang dat hy amper nie saam met die klas ingegaan het nie."
        },
        {
          read: 3, type: "inference",
          q: "Watter soort maat is Zinhle?",
          options: ["Een wat sien jy sukkel en jou stilletjies help", "Een wat lag wanneer ander mense bang is", "Een wat net aan haar eie pret dink", "Een wat altyd eerste wil wees"],
          evidence: "Sy maat Zinhle het agter hom gefluister",
          explain: "Zinhle fluister vir Sipho 'n nuttige raad, sodat sy hom help sonder dat die hele klas dit hoor."
        }
      ]
    }
  ]
});
