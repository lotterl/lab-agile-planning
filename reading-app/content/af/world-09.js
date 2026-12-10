RP.addWorld({
  world: 9,
  lang: "af",
  name: "Sterrestasie",
  topic: "Wetenskap en die ruimte",
  passages: [
    {
      id: "w09-a", doodle: "star",
      title: "Die ster wat dowwer word",
      genre: "story",
      paragraphs: [
        "Die pad na Sutherland het eindeloos deur die Karoo gekronkel, maar Chanté het nie omgegee nie. Haar tannie Marlene is 'n sterrekundige by die sterrewag, en vannag mag Chanté vir die eerste keer saam met haar werk. Teen sononder het die wit koepels van die teleskope op die heuwel in die laaste lig geglim.",
        "In die beheerkamer was dit koud en stil. \"Ons gaan vannag na 'n ster kyk wat vreemd optree,\" het tannie Marlene verduidelik. \"Elke paar dae word dit effens dowwer en dan weer helderder. My hipotese is dat 'n planeet om die ster wentel en kort-kort 'n bietjie van die lig keer.\" Chanté het gefrons. \"Maar hoe weet Tannie dis nie maar net 'n wolk nie?\" Haar tannie het geglimlag. \"Goeie vraag. 'n Hipotese is net 'n verduideliking wat jy nog moet toets. Ons moet dus eers meet, en die metings moet akkuraat wees, sonder die kleinste fout, anders beteken dit niks.\"",
        "Ure lank het hulle die syfers op die skerm dopgehou. Elke paar minute het die teleskoop die ster se lig gemeet en 'n kolletjie op 'n grafiek getrek. Kort ná middernag het Chanté regop gesit. \"Kyk! Die lyn sak.\" Die daling was klein, skaars een persent. Vir 'n oomblik het sy gewonder of so 'n onbeduidende verandering, wat jy met die blote oog nooit sou sien nie, enigiets kon beteken. Tog het die lyn 'n uur later presies teruggeklim tot waar dit vroeër was.",
        "\"Beteken dit Tannie was reg?\" het sy opgewonde gevra. Tannie Marlene het haar kop geskud. \"Nog nie. Een nag se metings kan nie 'n hipotese bevestig nie. As dieselfde daling oor twaalf dae weer gebeur, en daarna weer, eers dan mag ons begin glo dis waar. In die wetenskap moet 'n verskynsel soos hierdie hom oor en oor herhaal voordat ons dit vertrou.\"",
        "Toe hulle teen dagbreek uitstap, het die Melkweg nog dof bo die koepels gehang. Chanté het na die duisende ligpuntjies opgekyk. Sy het besef dat daar by elkeen van hulle dalk 'n vraag wag, en dat geduld net so belangrik is as 'n groot teleskoop."
      ],
      words: [
        {
          word: "hipotese",
          pos: "selfstandige naamwoord",
          def: "'n moontlike verduideliking wat nog getoets moet word",
          distractors: ["'n bewese feit waaroor niemand meer twyfel nie", "'n toestel waarmee 'n mens ver sterre bekyk", "'n lys van metings wat klaar geneem is"],
          context: "My hipotese is dat 'n planeet om die ster wentel en kort-kort 'n bietjie van die lig keer.",
          gap: "Die leerders se ___ was dat plante vinniger groei as hulle musiek hoor, en hulle het dit toe getoets."
        },
        {
          word: "akkuraat",
          pos: "byvoeglike naamwoord",
          def: "heeltemal presies en sonder foute",
          distractors: ["vinnig gedoen en gou verby", "moeilik om te verstaan", "mooi om na te kyk"],
          context: "Ons moet dus eers meet, en die metings moet akkuraat wees, sonder die kleinste fout, anders beteken dit niks.",
          gap: "'n Horlosie wat elke dag vyf minute verloor, is nie ___ nie."
        },
        {
          word: "onbeduidend",
          pos: "byvoeglike naamwoord",
          def: "so klein dat dit skaars saak maak",
          distractors: ["so groot dat almal dit raaksien", "so vreemd dat niemand dit glo nie", "so gevaarlik dat mense wegbly"],
          context: "Vir 'n oomblik het sy gewonder of so 'n onbeduidende verandering, wat jy met die blote oog nooit sou sien nie, enigiets kon beteken.",
          gap: "Die skrapie op die motor was so ___ dat Pa dit nie eens laat regmaak het nie.",
          parts: "on- (nie) + beduidend (belangrik)"
        },
        {
          word: "bevestig",
          pos: "werkwoord",
          def: "om te wys dat iets beslis waar is",
          distractors: ["om te wys dat iets beslis vals is", "om iets vir die eerste keer te raai", "om iets vir ander mense weg te steek"],
          context: "Een nag se metings kan nie 'n hipotese bevestig nie.",
          gap: "Die tandarts se kantoor het gebel om my afspraak vir Dinsdag te ___.",
          parts: "be- + vestig (vas en seker maak)"
        },
        {
          word: "verskynsel",
          pos: "selfstandige naamwoord",
          def: "iets wat gebeur en wat 'n mens kan waarneem",
          distractors: ["iets wat net in stories bestaan", "'n toestel wat lig kan meet", "'n fout wat 'n wetenskaplike maak"],
          context: "In die wetenskap moet 'n verskynsel soos hierdie hom oor en oor herhaal voordat ons dit vertrou.",
          gap: "'n Reënboog is 'n pragtige ___ wat ontstaan wanneer sonlig deur reëndruppels skyn.",
          parts: "verskyn (sigbaar word) + -sel (iets wat)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Watter werk doen tannie Marlene?",
          options: ["Sy is 'n sterrekundige", "Sy is 'n toergids", "Sy is 'n onderwyser", "Sy is 'n vlieënier"],
          evidence: "Haar tannie Marlene is 'n sterrekundige by die sterrewag",
          explain: "Die eerste paragraaf sê tannie Marlene is 'n sterrekundige by die sterrewag."
        },
        {
          read: 1, type: "literal",
          q: "Wat gebeur elke paar dae met die ster se lig?",
          options: ["Dit word dowwer en dan weer helderder", "Dit verander van wit na rooi", "Dit verdwyn heeltemal vir 'n uur", "Dit begin al hoe vinniger flikker"],
          evidence: "Elke paar dae word dit effens dowwer en dan weer helderder.",
          explain: "Tannie Marlene sê die ster word elke paar dae effens dowwer en dan weer helderder."
        },
        {
          read: 1, type: "literal",
          q: "Hoe groot was die daling wat Chanté op die grafiek gesien het?",
          options: ["Skaars een persent", "Omtrent tien persent", "Presies twaalf persent", "Byna vyftig persent"],
          evidence: "Die daling was klein, skaars een persent.",
          explain: "Die derde paragraaf sê die daling was klein, skaars een persent."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"dopgehou\" in die sin \"Ure lank het hulle die syfers op die skerm dopgehou\"?",
          options: ["Aandagtig na iets gekyk", "Iets hardop voorgelees", "Iets vinnig uitgevee", "Iets in 'n boek neergeskryf"],
          evidence: "Ure lank het hulle die syfers op die skerm dopgehou.",
          explain: "Hulle het ure lank na die skerm gekyk om te sien of die lig verander, dus het hulle die syfers aandagtig bekyk."
        },
        {
          read: 2, type: "inference",
          q: "Wat wys Chanté se vraag oor die wolk?",
          options: ["Sy dink aan ander moontlike oorsake", "Sy is bang dat dit gaan reën", "Sy weet nie wat 'n planeet is nie", "Sy wil eintlik liewer gaan slaap"],
          evidence: "\"Maar hoe weet Tannie dis nie maar net 'n wolk nie?\"",
          explain: "Chanté vra of iets anders, soos 'n wolk, die lig kan keer; sy soek dus na ander moontlike oorsake."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom skud tannie Marlene haar kop wanneer Chanté vra of sy reg was?",
          options: ["Een nag se metings is nog te min bewys", "Sy weet reeds haar idee is verkeerd", "Die teleskoop het die lig verkeerd gemeet", "Chanté het die grafiek verkeerd gelees"],
          evidence: "Een nag se metings kan nie 'n hipotese bevestig nie.",
          explain: "Sy sê self dat een nag se metings nie genoeg is nie; die daling moet eers weer en weer gebeur."
        },
        {
          read: 2, type: "sequence",
          q: "Wat het gebeur nadat die lyn op die grafiek gesak het?",
          options: ["Dit het 'n uur later weer teruggeklim", "Dit het tot dagbreek bly sak", "Dit het van die skerm af verdwyn", "Dit het twaalf dae lank laag gebly"],
          evidence: "Tog het die lyn 'n uur later presies teruggeklim tot waar dit vroeër was.",
          explain: "Die teks sê die lyn het 'n uur later presies teruggeklim tot waar dit vroeër was."
        },
        {
          read: 2, type: "literal",
          q: "Hoe gereeld het die teleskoop die ster se lig gemeet?",
          options: ["Elke paar minute", "Elke paar ure", "Een keer per nag", "Elke twaalf dae"],
          evidence: "Elke paar minute het die teleskoop die ster se lig gemeet en 'n kolletjie op 'n grafiek getrek.",
          explain: "Die derde paragraaf sê die teleskoop het elke paar minute die lig gemeet."
        },
        {
          read: 3, type: "main",
          q: "Wat is die belangrikste gedagte van hierdie verhaal?",
          options: ["Wetenskap vra geduld en herhaalde bewyse", "Groot teleskope beantwoord elke vraag dadelik", "Die Karoo is die mooiste plek in die land", "Elke ster wat dowwer word, het 'n planeet"],
          evidence: "In die wetenskap moet 'n verskynsel soos hierdie hom oor en oor herhaal voordat ons dit vertrou.",
          explain: "Tannie Marlene wag vir herhaalde metings, en Chanté besef aan die einde hoe belangrik geduld is."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom laat die skrywer tannie Marlene \"Nog nie\" sê?",
          options: ["Om te wys hoe versigtig wetenskaplikes oordeel", "Om te wys dat sy teleurgesteld voel", "Om te wys dat sy Chanté nie vertrou nie", "Om te wys dat die werk haar verveel"],
          evidence: "As dieselfde daling oor twaalf dae weer gebeur, en daarna weer, eers dan mag ons begin glo dis waar.",
          explain: "Sy wil eers sien dat die daling weer gebeur; dit wys dat wetenskaplikes nie te gou besluit dat iets waar is nie."
        },
        {
          read: 3, type: "inference",
          q: "As tannie Marlene se hipotese reg is, wat veroorsaak die daling in die lig?",
          options: ["'n Planeet wat voor die ster verbybeweeg", "'n Wolk wat oor die sterrewag trek", "'n Teleskoop wat te koud geword het", "'n Ster wat besig is om uit te brand"],
          evidence: "My hipotese is dat 'n planeet om die ster wentel en kort-kort 'n bietjie van die lig keer.",
          explain: "Volgens haar hipotese keer 'n planeet wat om die ster wentel kort-kort 'n bietjie van die lig."
        },
        {
          read: 3, type: "inference",
          q: "Wat het Chanté teen dagbreek oor die wetenskap verstaan?",
          options: ["Geduld is net so nodig as goeie toerusting", "Net grootmense mag met teleskope werk", "Al die groot vrae is reeds beantwoord", "Teleskope is te duur om te gebruik"],
          evidence: "Sy het besef dat daar by elkeen van hulle dalk 'n vraag wag, en dat geduld net so belangrik is as 'n groot teleskoop.",
          explain: "Die laaste sin sê sy het besef geduld is net so belangrik as 'n groot teleskoop."
        }
      ]
    },
    {
      id: "w09-b", doodle: "rocket",
      title: "'n Huis wat om die aarde val",
      genre: "info",
      paragraphs: [
        "Sowat 400 kilometer bo ons koppe jaag 'n laboratorium omtrent so groot soos 'n sokkerveld om die aarde. Die Internasionale Ruimtestasie voltooi ongeveer elke 90 minute een wentelbaan, sodat die bemanning elke dag omtrent sestien keer die son sien opkom. Sedert November 2000 was daar nog nooit 'n dag waarop niemand aan boord gewoon het nie.",
        "Baie mense dink ruimtevaarders sweef omdat daar geen swaartekrag is nie. Dit is nie waar nie. Die stasie en alles daarin val eintlik heeltyd na die aarde toe, maar dit beweeg so vinnig sywaarts dat dit die grond nooit tref nie. Omdat mens en masjien ewe vinnig val, voel dit asof alles gewigloos is.",
        "Hierdie ongewone omstandighede, waarin niks gewig het nie, het vreemde gevolge vir die liggaam. Op aarde werk ons spiere en bene die hele dag teen swaartekrag, maar in die ruimte hoef hulle skaars iets te dra. Daarom verswak hulle vinnig, en sonder oefening verloor 'n ruimtevaarder elke maand 'n deel van sy beenmassa. Om dit teë te werk, is oefening noodsaaklik, want niemand kan daarsonder gesond bly nie. Elke bemanningslid oefen sowat twee uur per dag op toestelle wat hom met bande en vere vasgespan hou.",
        "Water is te swaar om gereeld van die aarde af aan te voer. Byna elke druppel word dus herwin, selfs sweet en urine, en gesuiwer totdat dit weer veilig is om te drink.",
        "Die eintlike doel van die stasie is egter navorsing. Wetenskaplikes bestudeer hoe plante, vlamme, medisyne en die menslike liggaam optree wanneer gewig wegval, en hierdie kennis word ook op aarde gebruik. Net so merkwaardig is die samewerking tussen die lande wat die stasie saam gebou het en dit steeds saam bedryf. Ruimte-agentskappe van die Verenigde State, Rusland, Europa, Japan en Kanada neem almal deel. Dit wys dat lande wat oor baie dinge verskil, steeds saam iets groots kan regkry."
      ],
      words: [
        {
          word: "omstandighede",
          pos: "selfstandige naamwoord",
          def: "die toestande waarin iets gebeur of iemand leef",
          distractors: ["die reëls wat almal moet gehoorsaam", "die mense wat saam aan iets werk", "die gereedskap wat vir 'n taak nodig is"],
          context: "Hierdie ongewone omstandighede, waarin niks gewig het nie, het vreemde gevolge vir die liggaam.",
          gap: "In moeilike ___, soos droogte en groot hitte, kan min gewasse oorleef."
        },
        {
          word: "verswak",
          pos: "werkwoord",
          def: "om minder sterk te word",
          distractors: ["om baie groter te word", "om vinniger te beweeg", "om skielik seer te word"],
          context: "Daarom verswak hulle vinnig, en sonder oefening verloor 'n ruimtevaarder elke maand 'n deel van sy beenmassa.",
          gap: "As jy weke lank in die bed moet lê, sal jou beenspiere ___.",
          parts: "ver- (word) + swak"
        },
        {
          word: "noodsaaklik",
          pos: "byvoeglike naamwoord",
          def: "so nodig dat jy nie daarsonder kan klaarkom nie",
          distractors: ["so duur dat min mense dit kan bekostig", "so maklik dat enigiemand dit kan doen", "so vervelig dat niemand dit wil doen nie"],
          context: "Om dit teë te werk, is oefening noodsaaklik, want niemand kan daarsonder gesond bly nie.",
          gap: "Skoon drinkwater is ___ vir elke mens se gesondheid.",
          parts: "nood (dringende behoefte) + saak + -lik"
        },
        {
          word: "navorsing",
          pos: "selfstandige naamwoord",
          def: "deeglike studie om nuwe kennis te vind",
          distractors: ["harde oefening om fiks te bly", "'n lang reis na 'n ver plek", "'n vergadering van baie lande"],
          context: "Die eintlike doel van die stasie is egter navorsing.",
          gap: "Die dokters doen ___ om 'n beter medisyne teen malaria te vind.",
          parts: "na + vors (soek) + -ing"
        },
        {
          word: "samewerking",
          pos: "selfstandige naamwoord",
          def: "wanneer mense of groepe saam aan een doel werk",
          distractors: ["wanneer mense of groepe teen mekaar meeding", "wanneer een persoon al die werk alleen doen", "wanneer niemand weet wat om te doen nie"],
          context: "Net so merkwaardig is die samewerking tussen die lande wat die stasie saam gebou het en dit steeds saam bedryf.",
          gap: "Danksy die ___ tussen die twee skole kon hulle een groot konsert hou.",
          parts: "same- (saam) + werk + -ing"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Hoe lank neem die ruimtestasie om een keer om die aarde te wentel?",
          options: ["Ongeveer 90 minute", "Ongeveer sestien uur", "Ongeveer twee uur", "Ongeveer een dag"],
          evidence: "Die Internasionale Ruimtestasie voltooi ongeveer elke 90 minute een wentelbaan",
          explain: "Die eerste paragraaf sê die stasie voltooi ongeveer elke 90 minute een wentelbaan."
        },
        {
          read: 1, type: "literal",
          q: "Hoe lank oefen elke bemanningslid per dag?",
          options: ["Sowat twee uur", "Sowat een uur", "Sowat 90 minute", "Sowat vier uur"],
          evidence: "Elke bemanningslid oefen sowat twee uur per dag",
          explain: "Die derde paragraaf sê elke bemanningslid oefen sowat twee uur per dag."
        },
        {
          read: 1, type: "literal",
          q: "Wat gebeur met die water aan boord van die stasie?",
          options: ["Byna alles word herwin en gesuiwer", "Dit word elke week van die aarde af gestuur", "Dit word ná een gebruik weggegooi", "Dit word buite in die ruimte opgevang"],
          evidence: "Byna elke druppel word dus herwin, selfs sweet en urine, en gesuiwer totdat dit weer veilig is om te drink.",
          explain: "Die vierde paragraaf sê byna elke druppel word herwin en gesuiwer."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"teë te werk\" in die sin \"Om dit teë te werk, is oefening noodsaaklik\"?",
          options: ["Om iets te keer of te verminder", "Om iets vinniger te laat gebeur", "Om iets noukeurig te meet", "Om iets vir ander te verduidelik"],
          evidence: "Daarom verswak hulle vinnig, en sonder oefening verloor 'n ruimtevaarder elke maand 'n deel van sy beenmassa.",
          explain: "Sonder oefening verswak die spiere en bene; oefening keer dit dus, en dit is wat \"teë werk\" beteken."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom tref die stasie nooit die grond nie, al val dit heeltyd?",
          options: ["Dit beweeg terselfdertyd baie vinnig sywaarts", "Daar is glad geen swaartekrag so hoog nie", "Enjins stoot dit die hele tyd boontoe", "Dit is te lig om ooit te kan val"],
          evidence: "maar dit beweeg so vinnig sywaarts dat dit die grond nooit tref nie",
          explain: "Die teks sê die stasie val wel, maar beweeg so vinnig sywaarts dat dit die grond nooit tref nie."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom moet ruimtevaarders vasgespan wees wanneer hulle oefen?",
          options: ["Anders sou hulle van die toestel af wegsweef", "Anders sou hulle te vinnig moeg word", "Die stasie skud te veel om regop te staan", "Die bande hou hulle warm in die koue"],
          evidence: "Omdat mens en masjien ewe vinnig val, voel dit asof alles gewigloos is.",
          explain: "Alles aan boord is gewigloos, dus sal 'n ruimtevaarder wegsweef as bande en vere hom nie op die toestel hou nie."
        },
        {
          read: 2, type: "sequence",
          q: "Wat is die gevolg wanneer spiere en bene skaars iets hoef te dra?",
          options: ["Hulle word vinnig swakker", "Hulle word stadig sterker", "Hulle word effens langer", "Hulle bly net soos altyd"],
          evidence: "maar in die ruimte hoef hulle skaars iets te dra",
          explain: "In die ruimte hoef spiere en bene skaars iets te dra, en die volgende sin sê hulle verswak daarom vinnig."
        },
        {
          read: 2, type: "literal",
          q: "Sedert wanneer woon daar elke dag mense aan boord?",
          options: ["Sedert November 2000", "Sedert November 1990", "Sedert Januarie 2000", "Sedert Januarie 2010"],
          evidence: "Sedert November 2000 was daar nog nooit 'n dag waarop niemand aan boord gewoon het nie.",
          explain: "Die eerste paragraaf sê daar was sedert November 2000 nog nooit 'n dag sonder mense aan boord nie."
        },
        {
          read: 3, type: "main",
          q: "Watter sin som die teks die beste op?",
          options: ["Op die stasie leef, werk en leer mense saam in vreemde toestande", "Die ruimtestasie is te gevaarlik vir mense om lank te bly", "Ruimtevaarders sweef omdat daar geen swaartekrag is nie", "Water is die grootste probleem vir elke ruimtevaarder"],
          evidence: "Die eintlike doel van die stasie is egter navorsing.",
          explain: "Die teks beskryf hoe mense aan boord leef, wat dit aan hul liggame doen, en hoe lande saam navorsing doen."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom begin die tweede paragraaf met wat \"baie mense dink\"?",
          options: ["Om 'n algemene misverstand reg te stel", "Om met oningeligte lesers te spot", "Om te wys dat wetenskaplikes verskil", "Om te bewys dat ruimtevaart gevaarlik is"],
          evidence: "Dit is nie waar nie.",
          explain: "Die skrywer noem eers die verkeerde idee, sê dan \"Dit is nie waar nie\" en gee die regte verduideliking."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom is dit die moeite werd om selfs sweet te herwin?",
          options: ["Dit is te moeilik om genoeg water aan te voer", "Herwinde water smaak beter as vars water", "Die bemanning drink baie meer as op aarde", "Daar is nêrens plek om afvalwater te stoor nie"],
          evidence: "Water is te swaar om gereeld van die aarde af aan te voer.",
          explain: "Water is te swaar om gereeld van die aarde af te bring, dus moet elke druppel weer gebruik word."
        },
        {
          read: 3, type: "inference",
          q: "Hoe voel die skrywer oor die manier waarop lande die stasie saam bedryf?",
          options: ["Die skrywer bewonder dit", "Die skrywer wantrou dit", "Die skrywer vind dit onbelangrik", "Die skrywer dink dit is te duur"],
          evidence: "Net so merkwaardig is die samewerking tussen die lande wat die stasie saam gebou het en dit steeds saam bedryf.",
          explain: "Die skrywer noem die samewerking \"merkwaardig\" en sê dit wys dat lande saam iets groots kan regkry."
        }
      ]
    },
    {
      id: "w09-c", doodle: "gear",
      title: "Mens of masjien: wie moet die ruimte verken?",
      genre: "info",
      paragraphs: [
        "Wie moet die ruimte verken: mense of masjiene? Dit klink na 'n eenvoudige vraag, maar wetenskaplikes stry al dekades daaroor. Wie die vraag eerlik wil beantwoord, moet albei kante sorgvuldig oorweeg voordat hy besluit.",
        "Robotte het duidelike sterk punte. 'n Robot hoef nie te eet, asem te haal of huis toe te kom nie, en daarom kos 'n sending sonder mense baie minder. Die ruimtetuig Voyager 1, wat in 1977 gelanseer is, stuur ná meer as veertig jaar steeds seine terug. Die Mars-wandelaar Curiosity het in 2012 geland en ry jare later nog rond. Geen mens kan so lank in sulke koue en straling uithou nie. Vir lang, gevaarlike reise is masjiene dus doeltreffend: hulle kry die werk gedoen sonder dat geld of lewens vermors word.",
        "Tog het robotte 'n ernstige beperking wat hulle baie stadiger maak as mense. 'n Radiosein neem tussen sowat drie en twee-en-twintig minute om Mars te bereik, afhangend van waar die twee planete is. 'n Wandelaar kan dus nie dadelik gehelp word wanneer hy vassit nie. Daarom ry hy so versigtig dat hy op een dag dikwels minder as honderd meter aflê. 'n Mens sou dieselfde afstand binne 'n minuut of twee stap.",
        "Mense is boonop beter toegerus vir die onverwagte. Die ruimte is onvoorspelbaar, want niemand weet vooraf wat agter die volgende rots wag nie, en 'n masjien doen net waarvoor hy gebou is. Tydens die laaste maansending in 1972 het die geoloog Harrison Schmitt skielik oranje grond raakgesien waarna niemand gesoek het nie. Hy het dadelik besluit om dit te versamel, en dit het later nuwe kennis oor die maan se vulkane opgelewer. So 'n vinnige besluit verg nuuskierigheid en oordeel.",
        "Uit die perspektief van iemand wat die begroting moet bestuur, lyk robotte na die verstandigste keuse; uit die perspektief van 'n geoloog in die veld is 'n mens onvervangbaar. Miskien is die beste antwoord dus nie die een of die ander nie. Robotte kan vooruit gaan om te verken en voor te berei, en mense kan volg waar hul oordeel werklik saak maak."
      ],
      words: [
        {
          word: "oorweeg",
          pos: "werkwoord",
          def: "om goed oor iets na te dink voordat jy besluit",
          distractors: ["om iets te doen sonder om te dink", "om iemand anders vir jou te laat kies", "om 'n besluit vir altyd uit te stel"],
          context: "Wie die vraag eerlik wil beantwoord, moet albei kante sorgvuldig oorweeg voordat hy besluit.",
          gap: "Voordat jy jou vakke kies, moet jy mooi ___ wat jy eendag wil word.",
          parts: "oor + weeg (weeg dit in jou gedagtes)"
        },
        {
          word: "doeltreffend",
          pos: "byvoeglike naamwoord",
          def: "wat goed werk sonder om iets te mors",
          distractors: ["wat mooi lyk maar gou breek", "wat baie kos en lank neem", "wat net een keer gebruik kan word"],
          context: "Vir lang, gevaarlike reise is masjiene dus doeltreffend: hulle kry die werk gedoen sonder dat geld of lewens vermors word.",
          gap: "Die nuwe besproeiingstelsel is ___, want dit gebruik min water en bereik elke plant.",
          parts: "doel + treffend (wat raak tref)"
        },
        {
          word: "beperking",
          pos: "selfstandige naamwoord",
          def: "iets wat keer dat jy alles kan doen wat jy wil",
          distractors: ["iets wat jou help om vinniger te werk", "iets wat jy as beloning ontvang", "iets wat jy vir ander mense leer"],
          context: "Tog het robotte 'n ernstige beperking wat hulle baie stadiger maak as mense.",
          gap: "Die grootste ___ van die ou foon is dat sy battery net twee uur hou.",
          parts: "beperk (binne grense hou) + -ing"
        },
        {
          word: "onvoorspelbaar",
          pos: "byvoeglike naamwoord",
          def: "onmoontlik om vooraf te weet wat gaan gebeur",
          distractors: ["maklik om vooraf te weet wat gaan gebeur", "te ver weg om ooit te bereik", "te donker om enigiets te sien"],
          context: "Die ruimte is onvoorspelbaar, want niemand weet vooraf wat agter die volgende rots wag nie, en 'n masjien doen net waarvoor hy gebou is.",
          gap: "Die weer in die berge is ___: die oggend kan sonnig wees en die middag kan dit hael.",
          parts: "on- (nie) + voorspel + -baar (kan)"
        },
        {
          word: "perspektief",
          pos: "selfstandige naamwoord",
          def: "die manier waarop iemand uit sy eie posisie na iets kyk",
          distractors: ["die bedrag geld wat iemand mag uitgee", "die afstand wat iemand op 'n dag aflê", "die besluit wat 'n groep saam neem"],
          context: "Uit die perspektief van iemand wat die begroting moet bestuur, lyk robotte na die verstandigste keuse; uit die perspektief van 'n geoloog in die veld is 'n mens onvervangbaar.",
          gap: "Uit 'n kleuter se ___ lyk 'n gewone tafel so hoog soos 'n huis."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "In watter jaar is Voyager 1 gelanseer?",
          options: ["In 1977", "In 1972", "In 2012", "In 1997"],
          evidence: "Die ruimtetuig Voyager 1, wat in 1977 gelanseer is, stuur ná meer as veertig jaar steeds seine terug.",
          explain: "Die tweede paragraaf sê Voyager 1 is in 1977 gelanseer."
        },
        {
          read: 1, type: "literal",
          q: "Hoe lank neem 'n radiosein om Mars te bereik?",
          options: ["Tussen sowat drie en twee-en-twintig minute", "Tussen sowat drie en twee-en-twintig sekondes", "Tussen sowat drie en twee-en-twintig uur", "Tussen sowat drie en twee-en-twintig dae"],
          evidence: "'n Radiosein neem tussen sowat drie en twee-en-twintig minute om Mars te bereik",
          explain: "Die derde paragraaf sê 'n radiosein neem tussen sowat drie en twee-en-twintig minute."
        },
        {
          read: 1, type: "literal",
          q: "Wat het Harrison Schmitt op die maan raakgesien?",
          options: ["Oranje grond", "Bevrore water", "Blink metaal", "Swart glas"],
          evidence: "het die geoloog Harrison Schmitt skielik oranje grond raakgesien waarna niemand gesoek het nie",
          explain: "Die vierde paragraaf sê Schmitt het skielik oranje grond raakgesien."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"onvervangbaar\" in die laaste paragraaf?",
          options: ["Niks anders kan sy plek inneem nie", "Enigiets kan maklik sy plek inneem", "Dit kos te veel om hom te stuur", "Niemand het hom meer nodig nie"],
          evidence: "uit die perspektief van 'n geoloog in die veld is 'n mens onvervangbaar",
          explain: "Vir 'n geoloog kan 'n robot nie die werk van 'n mens oorneem nie; niks kan dus die mens se plek inneem nie."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom kos 'n sending sonder mense minder?",
          options: ["'n Robot het nie kos of 'n terugreis nodig nie", "'n Robot word van goedkoper metaal gebou", "'n Robot reis baie vinniger as 'n mens", "'n Robot hoef nooit herstel te word nie"],
          evidence: "'n Robot hoef nie te eet, asem te haal of huis toe te kom nie, en daarom kos 'n sending sonder mense baie minder.",
          explain: "Die teks sê 'n robot hoef nie te eet, asem te haal of huis toe te kom nie, en daarom is die sending goedkoper."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom ry 'n Mars-wandelaar so versigtig?",
          options: ["Niemand kan hom dadelik help as hy vassit nie", "Sy wiele is te klein vir die los sand", "Hy moet die hele tyd foto's neem", "Sy battery hou net 'n paar minute"],
          evidence: "'n Wandelaar kan dus nie dadelik gehelp word wanneer hy vassit nie.",
          explain: "Seine neem minute om Mars te bereik, dus kan niemand dadelik help nie, en daarom ry die wandelaar versigtig."
        },
        {
          read: 2, type: "sequence",
          q: "Wat het gebeur nadat Schmitt die oranje grond versamel het?",
          options: ["Dit het nuwe kennis oor die maan se vulkane opgelewer", "Dit het op pad terug aarde toe verlore geraak", "Dit het gewys dat daar water op die maan is", "Dit het die laaste maansending laat misluk"],
          evidence: "Hy het dadelik besluit om dit te versamel, en dit het later nuwe kennis oor die maan se vulkane opgelewer.",
          explain: "Die teks sê die grond het later nuwe kennis oor die maan se vulkane opgelewer."
        },
        {
          read: 2, type: "literal",
          q: "Hoe ver ry 'n wandelaar dikwels op een dag?",
          options: ["Minder as honderd meter", "Meer as een kilometer", "Presies twee-en-twintig meter", "Omtrent veertig kilometer"],
          evidence: "Daarom ry hy so versigtig dat hy op een dag dikwels minder as honderd meter aflê.",
          explain: "Die derde paragraaf sê 'n wandelaar lê op een dag dikwels minder as honderd meter af."
        },
        {
          read: 3, type: "main",
          q: "Watter sin som die teks die beste op?",
          options: ["Robotte en mense het elk sterk punte en werk die beste saam", "Robotte is altyd beter as mense, want hulle is goedkoper", "Mense moet ophou om duur robotte ruimte toe te stuur", "Die ruimte is te gevaarlik om hoegenaamd te verken"],
          evidence: "Robotte kan vooruit gaan om te verken en voor te berei, en mense kan volg waar hul oordeel werklik saak maak.",
          explain: "Die teks weeg albei kante op en sluit af met die idee dat robotte en mense mekaar kan aanvul."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom vertel die skrywer van Harrison Schmitt en die oranje grond?",
          options: ["Om te wys hoe mense op die onverwagte kan reageer", "Om te wys hoe gevaarlik die maan vir mense is", "Om te wys dat robotte ook grond kan versamel", "Om te wys hoekom maansendings gestaak is"],
          evidence: "So 'n vinnige besluit verg nuuskierigheid en oordeel.",
          explain: "Die voorbeeld wys dat 'n mens iets onverwags kan raaksien en dadelik kan besluit, wat 'n masjien nie kan doen nie."
        },
        {
          read: 3, type: "inference",
          q: "Wat is die skrywer se eie gevolgtrekking oor die vraag?",
          options: ["Ons hoef nie tussen die twee te kies nie", "Ons moet net robotte ruimte toe stuur", "Ons moet net mense ruimte toe stuur", "Ons sal die antwoord nooit kan weet nie"],
          evidence: "Miskien is die beste antwoord dus nie die een of die ander nie.",
          explain: "Die skrywer sê die beste antwoord is nie die een of die ander nie: robotte gaan vooruit en mense volg."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom sou iemand wat die begroting bestuur, eerder robotte kies?",
          options: ["Hy let op koste, en robotte is goedkoper", "Hy hou nie van ruimtevaarders nie", "Hy weet robotte neem beter besluite", "Hy wil hê die sending moet gou klaarkry"],
          evidence: "en daarom kos 'n sending sonder mense baie minder",
          explain: "Iemand wat met geld werk, kyk na die koste, en die teks sê 'n sending sonder mense kos baie minder."
        }
      ]
    }
  ]
});
