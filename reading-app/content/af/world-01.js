RP.addWorld({
  world: 1,
  lang: "af",
  name: "Sonsopdorp",
  topic: "Huis, familie en die alledaagse lewe",
  passages: [
    {
      id: "w01-a", doodle: "pot",
      title: "Sop op 'n Koue Aand",
      genre: "story",
      paragraphs: [
        "Dit is 'n koue aand. Pa maak sop in die groot pot. Thabo help hom. Hy skil die wortels versigtig met 'n mes.",
        "Die sop kook stadig. Dit ruik heerlik, en Thabo is honger. Ouma kom by die deur in. Sy is moeg en koud. Thabo skep vir haar 'n bord sop. Ouma proe dit en glimlag. \"Dit is die lekkerste sop,\" sê sy. Thabo voel trots op sy werk."
      ],
      words: [
        {
          word: "skil",
          pos: "werkwoord",
          def: "om die buitenste lagie van groente of vrugte af te sny",
          distractors: ["om groente of vrugte in koue water te was", "om groente of vrugte in 'n mandjie te pak", "om groente of vrugte by die winkel te koop"],
          context: "Hy skil die wortels versigtig met 'n mes.",
          gap: "Ma moet eers die aartappels ___ voor sy hulle kook."
        },
        {
          word: "versigtig",
          pos: "bywoord",
          def: "met sorg, sodat niks verkeerd loop nie",
          distractors: ["baie vinnig, sonder om te kyk", "baie hard, met groot geraas", "heeltemal alleen, sonder hulp"],
          context: "Hy skil die wortels versigtig met 'n mes.",
          gap: "Dra die glase ___ sodat hulle nie breek nie."
        },
        {
          word: "heerlik",
          pos: "byvoeglike naamwoord",
          def: "baie lekker",
          distractors: ["baie warm", "baie sleg", "baie oud"],
          context: "Dit ruik heerlik, en Thabo is honger.",
          gap: "Die vars brood uit die oond smaak ___."
        },
        {
          word: "proe",
          pos: "werkwoord",
          def: "om 'n bietjie kos in jou mond te sit om te weet hoe dit smaak",
          distractors: ["om 'n bietjie kos in 'n pot te sit om dit warm te maak", "om 'n bietjie kos in 'n bord te sit om dit weg te gee", "om 'n bietjie kos in 'n sak te sit om dit skool toe te vat"],
          context: "Ouma proe dit en glimlag.",
          gap: "Wil jy die koek ___ voor ons dit vir die gaste gee?"
        },
        {
          word: "trots",
          pos: "byvoeglike naamwoord",
          def: "bly oor iets goeds wat jy gedoen het",
          distractors: ["hartseer oor iets wat jy verloor het", "bang vir iets wat kan gebeur", "kwaad oor iets wat iemand gesê het"],
          context: "Thabo voel trots op sy werk.",
          gap: "Lerato is ___ op die mooi prent wat sy geteken het."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Wat maak Pa in die groot pot?",
          options: ["Sop", "Pap", "Tee", "Brood"],
          evidence: "Pa maak sop in die groot pot.",
          explain: "Die tweede sin sê Pa maak sop in die groot pot."
        },
        {
          read: 1, type: "literal",
          q: "Wie help vir Pa?",
          options: ["Thabo", "Ouma", "Ma", "'n Buurman"],
          evidence: "Thabo help hom.",
          explain: "Die teks sê \"Thabo help hom\", en \"hom\" is Pa."
        },
        {
          read: 1, type: "literal",
          q: "Wat skil Thabo?",
          options: ["Die wortels", "Die aartappels", "Die uie", "Die appels"],
          evidence: "Hy skil die wortels versigtig met 'n mes.",
          explain: "Die teks sê hy skil die wortels."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"skep\" in \"Thabo skep vir haar 'n bord sop\"?",
          options: ["Hy sit sop in die bord", "Hy was die bord skoon", "Hy eet al die sop op", "Hy gooi die sop weg"],
          evidence: "Thabo skep vir haar 'n bord sop.",
          explain: "Thabo gee vir Ouma sop, so hy sit die sop uit die pot in haar bord."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom skep Thabo vir Ouma sop?",
          options: ["Hy sien sy is koud en moeg", "Hy wil nie self sop eet nie", "Pa sê hy moet die pot leeg maak", "Ouma het die sop self gemaak"],
          evidence: "Sy is moeg en koud.",
          explain: "Ouma is moeg en koud, en Thabo wil haar met 'n bord sop help."
        },
        {
          read: 2, type: "inference",
          q: "Hoe weet ons Ouma hou van die sop?",
          options: ["Sy glimlag toe sy dit proe", "Sy eet drie borde sop", "Sy vra hoe Pa dit maak", "Sy vat die pot huis toe"],
          evidence: "Ouma proe dit en glimlag.",
          explain: "Ouma glimlag toe sy die sop proe en sê dit is die lekkerste sop."
        },
        {
          read: 2, type: "sequence",
          q: "Wat gebeur eerste?",
          options: ["Thabo skil die wortels", "Ouma kom by die deur in", "Thabo skep die sop", "Ouma proe die sop"],
          evidence: "Hy skil die wortels versigtig met 'n mes.",
          explain: "Thabo skil eers die wortels. Daarna kom Ouma in, kry sop en proe dit."
        },
        {
          read: 2, type: "literal",
          q: "Waarmee skil Thabo die wortels?",
          options: ["Met 'n mes", "Met 'n lepel", "Met 'n vurk", "Met 'n skêr"],
          evidence: "Hy skil die wortels versigtig met 'n mes.",
          explain: "Die teks sê hy skil die wortels met 'n mes."
        },
        {
          read: 3, type: "main",
          q: "Watter titel pas ook goed by die storie?",
          options: ["Thabo Help in die Kombuis", "Ouma Koop 'n Nuwe Pot", "'n Warm Dag by die See", "Pa Plant Wortels"],
          evidence: "Thabo help hom.",
          explain: "Die storie gaan oor hoe Thabo help om sop te maak en dit vir Ouma gee."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom vertel die skrywer dat Ouma glimlag?",
          options: ["Om te wys sy hou van die sop", "Om te wys die sop is te warm", "Om te wys sy wil huis toe gaan", "Om te wys sy is kwaad vir Pa"],
          evidence: "Ouma proe dit en glimlag.",
          explain: "'n Mens glimlag as jy bly is, so die glimlag wys Ouma hou van die sop."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom voel Thabo trots?",
          options: ["Ouma hou van die sop wat hy help maak het", "Pa gee vir hom geld vir sy werk", "Hy het die grootste bord sop gekry", "Hy het die swaar pot alleen gedra"],
          evidence: "\"Dit is die lekkerste sop,\" sê sy.",
          explain: "Ouma sê dit is die lekkerste sop, en Thabo het gehelp om dit te maak."
        },
        {
          read: 3, type: "inference",
          q: "Watter soort mens is Thabo?",
          options: ["Hy help graag ander mense", "Hy is lui en stadig", "Hy is bang vir sy ouma", "Hy hou nie van kos nie"],
          evidence: "Thabo skep vir haar 'n bord sop.",
          explain: "Thabo help vir Pa en skep vir Ouma sop, so hy help graag."
        }
      ]
    },
    {
      id: "w01-b", doodle: "sun",
      title: "Wasgoed op die Draad",
      genre: "info",
      paragraphs: [
        "Baie gesinne was hulle klere op 'n Saterdag. Eers week hulle die vuil klere in seepwater. Dan spoel hulle die seep met skoon water uit.",
        "Daarna hang hulle die nat klere op die wasgoeddraad. Die son en die wind maak die klere droog. Pennetjies hou die klere vas, sodat hulle nie afwaai nie. Vou die droë klere netjies op en pak hulle in die kas."
      ],
      words: [
        {
          word: "gesin",
          pos: "selfstandige naamwoord",
          def: "die mense van een huis, soos ouers en kinders",
          distractors: ["die kinders van een klas in 'n skool", "die mense wat in een winkel werk", "die spelers van een sokkerspan"],
          context: "Baie gesinne was hulle klere op 'n Saterdag.",
          gap: "Daar is vyf mense in ons ___: Ma, Pa en drie kinders."
        },
        {
          word: "week",
          pos: "werkwoord",
          def: "om iets 'n ruk lank in water te laat lê",
          distractors: ["om iets 'n ruk lank in die son te laat hang", "om iets met 'n warm yster glad te maak", "om iets diep in 'n kas weg te pak"],
          context: "Eers week hulle die vuil klere in seepwater.",
          gap: "Ouma laat die droë bone oornag in water ___."
        },
        {
          word: "spoel",
          pos: "werkwoord",
          def: "om seep of vuil met skoon water weg te was",
          distractors: ["om seep of vuil met 'n droë lap af te vee", "om iets met baie seep vol skuim te maak", "om iets met 'n borsel en verf mooi te maak"],
          context: "Dan spoel hulle die seep met skoon water uit.",
          gap: "Borsel eers jou tande en ___ dan jou mond met water."
        },
        {
          word: "vou",
          pos: "werkwoord",
          def: "om iets plat om te buig sodat dit kleiner is",
          distractors: ["om iets in twee stukke te skeur", "om iets aan 'n draad op te hang", "om iets diep onder water te druk"],
          context: "Vou die droë klere netjies op en pak hulle in die kas.",
          gap: "Jy moet die brief twee keer ___ sodat dit in die koevert pas."
        },
        {
          word: "netjies",
          pos: "bywoord",
          def: "mooi en in orde, nie deurmekaar nie",
          distractors: ["vinnig en sonder om te dink", "nat en vol modder", "hard en met baie geraas"],
          context: "Vou die droë klere netjies op en pak hulle in die kas.",
          gap: "Sipho skryf so ___ dat almal sy werk maklik kan lees."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Op watter dag was baie gesinne hulle klere?",
          options: ["Op 'n Saterdag", "Op 'n Maandag", "Op 'n Woensdag", "Op 'n Sondag"],
          evidence: "Baie gesinne was hulle klere op 'n Saterdag.",
          explain: "Die eerste sin sê baie gesinne was hulle klere op 'n Saterdag."
        },
        {
          read: 1, type: "literal",
          q: "Waar hang hulle die nat klere op?",
          options: ["Op die wasgoeddraad", "Oor die stoele", "In die kas", "Voor die stoof"],
          evidence: "Daarna hang hulle die nat klere op die wasgoeddraad.",
          explain: "Die teks sê hulle hang die nat klere op die wasgoeddraad."
        },
        {
          read: 1, type: "literal",
          q: "Wat maak die klere droog?",
          options: ["Die son en die wind", "Die seep en die water", "Die kas en die pennetjies", "Die reën en die mis"],
          evidence: "Die son en die wind maak die klere droog.",
          explain: "Die teks sê die son en die wind maak die klere droog."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken dit as klere \"afwaai\"?",
          options: ["Die wind waai hulle van die draad af", "Die son maak hulle te warm", "Die water maak hulle weer nat", "Die seep maak hulle skoon"],
          evidence: "Pennetjies hou die klere vas, sodat hulle nie afwaai nie.",
          explain: "Die pennetjies hou die klere vas. Sonder pennetjies waai die wind die klere van die draad af."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom is 'n dag met son en wind goed vir wasdag?",
          options: ["Die klere word dan droog", "Die klere word vanself skoon", "Die seep werk dan beter", "Die water is dan warmer"],
          evidence: "Die son en die wind maak die klere droog.",
          explain: "Die son en die wind maak die klere droog, en daarom is so 'n dag goed vir wasdag."
        },
        {
          read: 2, type: "inference",
          q: "Wat sal gebeur as jy die klere nie uitspoel nie?",
          options: ["Daar sal seep in die klere bly", "Die klere sal nie nat word nie", "Die klere sal van die draad afwaai", "Die pennetjies sal breek"],
          evidence: "Dan spoel hulle die seep met skoon water uit.",
          explain: "Die skoon water spoel die seep uit. Sonder dit bly die seep in die klere."
        },
        {
          read: 2, type: "sequence",
          q: "Wat doen hulle net ná die klere in die seepwater geweek het?",
          options: ["Hulle spoel die seep uit", "Hulle pak die klere in die kas", "Hulle vou die klere op", "Hulle hang die klere op"],
          evidence: "Dan spoel hulle die seep met skoon water uit.",
          explain: "Eers week hulle die klere, en dan spoel hulle die seep uit."
        },
        {
          read: 2, type: "literal",
          q: "Waarin week hulle die vuil klere?",
          options: ["In seepwater", "In reënwater", "In seewater", "In warm tee"],
          evidence: "Eers week hulle die vuil klere in seepwater.",
          explain: "Die teks sê hulle week die vuil klere in seepwater."
        },
        {
          read: 3, type: "main",
          q: "Waaroor gaan die teks?",
          options: ["Hoe om klere te was en droog te maak", "Hoe om nuwe klere te koop", "Hoe om 'n kas te bou", "Hoe die wind begin waai"],
          evidence: "Baie gesinne was hulle klere op 'n Saterdag.",
          explain: "Die teks vertel stap vir stap hoe klere gewas, droog gemaak en weggepak word."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom gebruik die skrywer woorde soos \"eers\", \"dan\" en \"daarna\"?",
          options: ["Om te wys watter stap eerste kom", "Om die teks langer te maak", "Om te wys wasdag is moeilik", "Om die leser te laat lag"],
          evidence: "Eers week hulle die vuil klere in seepwater.",
          explain: "Hierdie woorde wys die volgorde: wat jy eerste doen en wat daarna kom."
        },
        {
          read: 3, type: "inference",
          q: "Op watter dag het jy die pennetjies die nodigste?",
          options: ["Op 'n dag met baie wind", "Op 'n dag sonder wind", "Op 'n baie koue dag", "Op 'n baie stil dag"],
          evidence: "Pennetjies hou die klere vas, sodat hulle nie afwaai nie.",
          explain: "Pennetjies keer dat die klere afwaai, en dit gebeur wanneer die wind sterk waai."
        },
        {
          read: 3, type: "inference",
          q: "Wanneer is die werk van wasdag heeltemal klaar?",
          options: ["Wanneer die klere in die kas is", "Wanneer die klere in die seepwater lê", "Wanneer die klere op die draad hang", "Wanneer die seep uitgespoel is"],
          evidence: "Vou die droë klere netjies op en pak hulle in die kas.",
          explain: "Die laaste stap is om die droë klere op te vou en in die kas te pak."
        }
      ]
    },
    {
      id: "w01-c", doodle: "house",
      title: "Waar Is die Sleutel?",
      genre: "story",
      paragraphs: [
        "Zinhle kom van die skool af. Sy soek die huissleutel in haar tas, maar dit is weg. Zinhle is bekommerd, want sy kan nie in die huis kom nie.",
        "Tannie Miriam, die buurvrou, sien haar. \"Kom wag by my,\" nooi sy. Hulle drink saam tee. Toe onthou Zinhle iets. Die sleutel is in haar baadjie se sak! Sy lag verlig en sê dankie vir tannie Miriam."
      ],
      words: [
        {
          word: "bekommerd",
          pos: "byvoeglike naamwoord",
          def: "bang dat iets sleg kan gebeur",
          distractors: ["bly dat iets goeds gebeur het", "seker dat alles reg is", "moeg na 'n lang dag"],
          context: "Zinhle is bekommerd, want sy kan nie in die huis kom nie.",
          gap: "Pa is ___ omdat my broer laat is en nie bel nie."
        },
        {
          word: "buurvrou",
          pos: "selfstandige naamwoord",
          def: "'n vrou wat langs jou woon",
          distractors: ["'n vrou wat by jou skool werk", "'n vrou wat jou ma se suster is", "'n vrou wat in 'n winkel werk"],
          context: "Tannie Miriam, die buurvrou, sien haar.",
          gap: "Ons ___ gee ons kat kos wanneer ons weg is.",
          parts: "buur (iemand wat langs jou woon) + vrou"
        },
        {
          word: "nooi",
          pos: "werkwoord",
          def: "om iemand te vra om by jou te kom kuier",
          distractors: ["om iemand te vra om weg te gaan", "om iemand te help om iets te dra", "om iemand te wys waar iets is"],
          context: "\"Kom wag by my,\" nooi sy.",
          gap: "Ek wil al my maats na my partytjie ___."
        },
        {
          word: "onthou",
          pos: "werkwoord",
          def: "om iets in jou kop te hou en nie te vergeet nie",
          distractors: ["om iets in jou hand te hou en nie te los nie", "om iets te verloor en nie weer te kry nie", "om iets te hoor en dit nie te glo nie"],
          context: "Toe onthou Zinhle iets.",
          gap: "Ek kan nie ___ waar ek my skoene gelos het nie."
        },
        {
          word: "verlig",
          pos: "byvoeglike naamwoord",
          def: "bly omdat 'n probleem verby is",
          distractors: ["kwaad omdat iets gebreek het", "hartseer omdat iemand weg is", "bang omdat dit donker is"],
          context: "Sy lag verlig en sê dankie vir tannie Miriam.",
          gap: "Ma was ___ toe die hond weer by die hek opdaag."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Wat soek Zinhle in haar tas?",
          options: ["Die huissleutel", "Haar foon", "Haar boek", "Haar kosblik"],
          evidence: "Sy soek die huissleutel in haar tas, maar dit is weg.",
          explain: "Die teks sê sy soek die huissleutel in haar tas."
        },
        {
          read: 1, type: "literal",
          q: "Wie sien vir Zinhle?",
          options: ["Tannie Miriam", "Haar ma", "Haar onderwyser", "Haar broer"],
          evidence: "Tannie Miriam, die buurvrou, sien haar.",
          explain: "Die teks sê tannie Miriam, die buurvrou, sien haar."
        },
        {
          read: 1, type: "literal",
          q: "Wat drink Zinhle en tannie Miriam saam?",
          options: ["Tee", "Melk", "Sap", "Water"],
          evidence: "Hulle drink saam tee.",
          explain: "Die teks sê hulle drink saam tee."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"dit is weg\" in die storie?",
          options: ["Sy kan dit nie kry nie", "Dit is baie swaar", "Dit is stukkend", "Dit is te groot"],
          evidence: "Sy soek die huissleutel in haar tas, maar dit is weg.",
          explain: "Zinhle soek die sleutel, maar sy kry dit nie in haar tas nie."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom kan Zinhle nie in die huis kom nie?",
          options: ["Sy kan nie die sleutel kry nie", "Die deur is stukkend", "Sy is by die verkeerde huis", "Haar tas is te swaar"],
          evidence: "Sy soek die huissleutel in haar tas, maar dit is weg.",
          explain: "Sonder die sleutel kan Zinhle nie die deur oopmaak nie."
        },
        {
          read: 2, type: "inference",
          q: "Watter soort mens is tannie Miriam?",
          options: ["Sy is vriendelik en help graag", "Sy is kwaai en haastig", "Sy is skaam en baie stil", "Sy is lui en altyd moeg"],
          evidence: "\"Kom wag by my,\" nooi sy.",
          explain: "Tannie Miriam nooi vir Zinhle om by haar te wag, so sy is vriendelik."
        },
        {
          read: 2, type: "sequence",
          q: "Wat gebeur laaste in die storie?",
          options: ["Zinhle sê dankie vir tannie Miriam", "Zinhle soek in haar tas", "Tannie Miriam sien vir Zinhle", "Hulle drink saam tee"],
          evidence: "Sy lag verlig en sê dankie vir tannie Miriam.",
          explain: "Die laaste sin van die storie sê Zinhle sê dankie vir tannie Miriam."
        },
        {
          read: 2, type: "literal",
          q: "Waar is die sleutel?",
          options: ["In haar baadjie se sak", "Onder in haar tas", "Onder die mat", "By die skool"],
          evidence: "Die sleutel is in haar baadjie se sak!",
          explain: "Die teks sê die sleutel is in haar baadjie se sak."
        },
        {
          read: 3, type: "main",
          q: "Waaroor gaan die storie?",
          options: ["'n Meisie kry haar sleutel weer", "'n Meisie verloor haar tas", "'n Meisie leer om tee te maak", "'n Meisie trek na 'n nuwe huis"],
          evidence: "Die sleutel is in haar baadjie se sak!",
          explain: "Zinhle dink haar sleutel is weg, maar later kry sy dit in haar sak."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom skryf die skrywer \"Sy lag verlig\"?",
          options: ["Om te wys Zinhle se probleem is verby", "Om te wys die tee is te warm", "Om te wys tannie Miriam is snaaks", "Om te wys Zinhle is baie moeg"],
          evidence: "Sy lag verlig en sê dankie vir tannie Miriam.",
          explain: "Zinhle het die sleutel gekry, so sy hoef nie meer bekommerd te wees nie."
        },
        {
          read: 3, type: "inference",
          q: "Was die sleutel regtig verlore?",
          options: ["Nee, dit was heeltyd by Zinhle", "Ja, iemand het dit gevat", "Ja, dit het by die skool gebly", "Nee, tannie Miriam het dit gehad"],
          evidence: "Die sleutel is in haar baadjie se sak!",
          explain: "Die sleutel was in Zinhle se eie baadjie, so dit was heeltyd by haar."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom sê Zinhle dankie vir tannie Miriam?",
          options: ["Tannie Miriam was goed vir haar", "Tannie Miriam het die sleutel gekry", "Tannie Miriam het die deur oopgemaak", "Tannie Miriam het haar skool toe gevat"],
          evidence: "\"Kom wag by my,\" nooi sy.",
          explain: "Tannie Miriam het vir Zinhle genooi om by haar te wag en vir haar tee gegee."
        }
      ]
    }
  ]
});
