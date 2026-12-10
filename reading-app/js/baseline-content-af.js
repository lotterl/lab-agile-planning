/* Afrikaans Huistaal baseline assessment content. Kept separate from the program content so
   learners never meet a baseline text in a lesson. In every options list, options[0] is correct
   (the app shuffles). Item levels are first estimates and should be recalibrated with real data. */
(function (root) {
  'use strict';
  const RP = (root.RP = root.RP || {});
  const v = (level, word, sentence, right, a, b, c) => ({ level: level, word: word, sentence: sentence, options: [right, a, b, c] });

  RP.baselines = RP.baselines || {};
  RP.baselines.af = {
    vocab: [
      v(3, "bly", "Lerato was bly toe haar maat kom speel.", "gelukkig en tevrede", "moeg en vaak", "siek en swak", "koud en nat"),
      v(6, "vinnig", "Hardloop vinnig, anders mis ons die bus!", "baie gou", "baie stil", "baie laat", "baie mooi"),
      v(10, "piepklein", "Die piepklein mier loop oor die groot tafel.", "baie klein", "baie sterk", "baie stadig", "baie kwaai"),
      v(13, "fluister", "Ons fluister in die biblioteek sodat ons niemand pla nie.", "baie sag praat", "baie hard lag", "vinnig hardloop", "lekker slaap"),
      v(16, "pluk", "Ouma pluk ryp perskes van die boom in die tuin.", "van die plant afhaal", "in die grond plant", "met water natmaak", "in die pot kook"),
      v(20, "versigtig", "Dra die eiers versigtig, anders breek hulle.", "stadig en met sorg", "vinnig en met geraas", "vrolik en met gelag", "moeg en sonder lus"),
      v(23, "opmerk", "Sal Juffrou opmerk dat ek vandag nuwe skoene aanhet?", "sien en bewus word van", "vergeet en agterlaat", "teken en inkleur", "koop en wegbêre"),
      v(26, "nuuskierig", "Die katjie is nuuskierig en steek sy neus in elke boks en sak.", "wil graag alles weet", "wil graag alleen wees", "word baie gou kwaad", "is bang vir alles"),
      v(30, "reusagtig", "Die olifant lyk reusagtig langs die klein bokkie.", "uiters groot", "uiters oud", "baie raserig", "heeltemal mak"),
      v(33, "uitgeput", "Ná die fietsren van sestig kilometer was Anja so uitgeput dat sy dadelik aan die slaap geraak het.", "baie moeg", "baie opgewonde", "heeltemal verdwaal", "taamlik honger"),
      v(36, "huiwerig", "Pieter was huiwerig om die groot hond te streel en het eers 'n tree agtertoe gegee.", "onseker en nie gretig nie", "opgewonde en baie haastig", "trots en vol selfvertroue", "kwaad en erg ongeduldig"),
      v(40, "oeroud", "Die rotstekeninge in die grot is oeroud; mense het dit duisende jare gelede gemaak.", "geweldig oud", "baie kleurvol", "erg beskadig", "pas ontdek"),
      v(43, "skaars", "Ná die droogte was groente so skaars dat die winkel se rakke halfleeg gestaan het.", "min en moeilik om te kry", "goedkoop en maklik om te kry", "vars en lekker om te eet", "vrot en glad nie eetbaar nie"),
      v(46, "volop", "Ná die goeie reën was weiding volop en die skape het vet geword.", "in groot hoeveelhede beskikbaar", "moeilik om by uit te kom", "gevaarlik om te eet", "stadig om te groei"),
      v(50, "broos", "Die voëltjie se eierdop is so broos dat dit kraak as jy net daaraan raak.", "breekbaar en teer", "swaar en lomp", "helder en kleurvol", "glad en blink"),
      v(53, "vererger", "Om aan die muskietbyt te krap, sal die jeuk net vererger.", "slegter maak", "stadig laat ophou", "na ander versprei", "makliker sigbaar maak"),
      v(56, "behoedsaam", "Die bokkie het behoedsaam nader gekom en elke paar treë eers gestaan en luister.", "versigtig, om gevaar te vermy", "vinnig, vol selfvertroue", "lawaaierig, met swaar treë", "lusteloos, sonder belangstelling"),
      v(60, "onthul", "Die kunstenaar het die doek weggetrek om haar nuwe skildery te onthul.", "iets wat verborge was, wys", "iets wat stukkend is, regmaak", "iets wat klaar is, verkoop", "iets wat oud is, weggooi"),
      v(63, "beduidend", "Die verskil was beduidend: met die nuwe pad duur die rit nou 'n uur korter.", "groot genoeg om saak te maak", "te klein om raak te sien", "skielik en skrikwekkend", "oud en lankal vergete"),
      v(66, "aanpas", "Plante wat nie by die droër klimaat kan aanpas nie, sal mettertyd verdwyn.", "verander om by nuwe toestande te pas", "na 'n heeltemal nuwe plek verhuis", "baie groter word as voorheen", "meer water as ander plante opneem"),
      v(70, "onvermydelik", "Met so min oefening was dit onvermydelik dat die span sou verloor.", "kan nie voorkom word nie", "sal nooit weer gebeur nie", "gebeur net baie selde", "kom as 'n groot verrassing"),
      v(73, "uitvloeisel", "Een uitvloeisel van die besoedeling was dat die visse uit die dam verdwyn het.", "iets wat uit 'n gebeurtenis voortspruit", "die rede waarom iets gedoen word", "'n plan wat vooraf gemaak is", "'n reël wat oortree is"),
      v(76, "skepties", "Sy was skepties oor die advertensie wat belowe dat jy binne een week vlot Frans sal praat.", "vol twyfel of dit waar is", "vol vreugde oor die idee", "verward deur die woorde", "ontsteld oor die prys"),
      v(80, "dubbelsinnig", `Die boodskap was dubbelsinnig: "Wag vir my by die bank" kon die gebou in die dorp of die sitplek in die park beteken.`, "met meer as een moontlike betekenis", "in 'n baie groot haas geskryf", "te kort om beleefd te wees", "bedoel om 'n geheim te bly"),
      v(83, "nougeset", "Die boekhouer is so nougeset dat sy elke syfer twee keer nagaan.", "uiters noukeurig oor besonderhede", "vinnig om werk klaar te kry", "gou geïrriteerd deur ander mense", "nuut en onervare in die werk"),
      v(86, "pragmaties", "Die afrigter was pragmaties: sonder geld vir nuwe doelpale het hy self twee van ou pype gemaak.", "prakties; gerig op wat werk", "hoopvol; verwag die beste", "hardkoppig; weier om te verander", "geheimsinnig; verberg die waarheid"),
      v(90, "kortstondig", "Die blommeprag van Namakwaland is kortstondig; binne 'n paar weke is die veld weer kaal.", "duur net 'n kort rukkie", "is moeilik om te beskryf", "is net aan kenners bekend", "kom net op droë plekke voor"),
      v(93, "wispelturig", "Die weer aan die kus is wispelturig: die oggend skyn die son, en teen die middag reën dit.", "verander dikwels en onverwags", "bly maande lank presies dieselfde", "is kouer as op ander plekke", "word stadig maar seker warmer"),
      v(96, "ontwykend", "Sy antwoord was so ontwykend dat ons nie kon agterkom of hy die plan steun of nie.", "opsetlik vaag en onduidelik", "sterk ten gunste daarvan", "onbeskof en afwysend", "lank en vol besonderhede"),
      v(100, "gelate", "Toe die uitstappie vir die derde keer uitgestel word, het sy net gelate haar skouers opgetrek.", "met stil berusting, sonder protes", "met hewige woede en verset", "met skielike vreugde en verligting", "met diepe agterdog en wantroue")
    ],

    passages: [
      { band: 0, title: "Lientjie se hoed",
        paragraphs: ["Dit is warm. Lientjie soek haar hoed. Sy kyk op die stoel. Sy kyk agter die deur. Die hoed is nie daar nie.",
          `Toe roep Ouma: "Kyk in die tuin!" Die wind het die hoed in die boom gewaai. Pa haal dit af. Lientjie sit die hoed op en lag. Nou kan sy buite speel.`],
        questions: [
          { q: "Wat soek Lientjie?", options: ["haar hoed", "haar bal", "haar skoen", "haar boek"] },
          { q: "Waar kyk Lientjie eerste?", options: ["op die stoel", "agter die deur", "in die tuin", "onder die bed"] },
          { q: "Wie haal die hoed uit die boom?", options: ["Pa", "Ouma", "Lientjie", "die wind"] },
          { q: "Hoekom wil Lientjie haar hoed hê?", options: ["Dit is warm en sy wil buite speel.", "Dit reën en sy wil droog bly.", "Dit is koud en sy wil warm kry.", "Dit is laat en sy wil skool toe gaan."] }
        ] },
      { band: 1, title: "Die rooi vlieër",
        paragraphs: ["Themba en sy suster, Zinhle, bou in die wintervakansie 'n vlieër. Hulle gebruik dun stokkies, tou en 'n groot stuk rooi papier. Zinhle knip 'n lang stert uit ou lappe.",
          `Saterdag stap hulle na die oop veld langs die skool. Die eerste keer val die vlieër dadelik grond toe. Themba is teleurgesteld. "Die stert is te swaar," sê Zinhle. Sy knip die helfte daarvan af. Toe Themba weer hardloop, lig die wind die vlieër hoog bo die bome.`,
          `Die kinders hou die tou om die beurt vas. Eers toe die son begin sak, rol hulle die tou op. "Volgende keer maak ons twee," sê Themba, "dan kan ons resies hou."`],
        questions: [
          { q: "Wanneer bou die kinders die vlieër?", options: ["in die wintervakansie", "in die somervakansie", "op Themba se verjaardag", "een middag ná skool"] },
          { q: "Hoekom val die vlieër die eerste keer grond toe?", options: ["Die stert was te swaar.", "Die wind was te sterk.", "Die tou het gebreek.", "Die papier het geskeur."] },
          { q: "Hoe los Zinhle die probleem op?", options: ["Sy knip die helfte van die stert af.", "Sy bou 'n heeltemal nuwe vlieër.", "Sy bind 'n langer tou aan die vlieër.", "Sy hardloop vinniger as Themba."] },
          { q: "Hoe weet ons dat die kinders die middag geniet het?", options: ["Hulle het aangehou totdat die son begin sak.", "Hulle het die vlieër vir 'n maat gegee.", "Hulle het vroeg huis toe gestap.", "Hulle het die stert weer langer gemaak."] }
        ] },
      { band: 2, title: "Die voëls met die woonstelblok",
        paragraphs: ["In die droë Kalahari sien jy soms 'n boom wat lyk asof daar 'n hooimied in sy takke vasgeval het. Dit is die nes van versamelvoëls. Hierdie klein bruin voëltjies bou nie elkeen sy eie nes nie. Honderde van hulle woon saam in een reusagtige nes van droë gras.",
          "Die nes werk soos 'n woonstelblok. Aan die onderkant is daar baie ingange, en elke ingang lei na 'n aparte kamer waar 'n paartjie en hul kleintjies slaap. Die voëls werk dwarsdeur die jaar aan die nes. Hulle steek nuwe grashalms in en herstel stukke wat verweer het. Party neste word tientalle jare lank gebruik.",
          "Die dik grasdak is baie nuttig. In die Kalahari is die somerdae snikheet en die winternagte bitter koud. Binne-in die kamers bly dit bedags koeler en snags warmer as buite. So spaar die voëls energie en het hulle minder water nodig.",
          "Soms word 'n nes so swaar dat die tak waarop dit rus, afbreek. Dan begin die voëls eenvoudig van voor af bou."],
        questions: [
          { q: "Waarvan bou versamelvoëls hul nes?", options: ["van droë gras", "van nat modder", "van sagte vere", "van growwe boombas"] },
          { q: "Waar is die ingange van die nes?", options: ["aan die onderkant", "bo-op die dak", "teen die boomstam", "aan die sykante"] },
          { q: "Hoekom vergelyk die skrywer die nes met 'n woonstelblok?", options: ["Baie gesinne woon elkeen in sy eie kamer onder een dak.", "Die nes is net so hoog soos 'n gebou in die stad.", "Mense het die nes vir die voëls help bou.", "Die nes bly net een jaar lank op dieselfde plek."] },
          { q: "Hoe help die dik grasdak die voëls?", options: ["Dit beskerm hulle teen groot hitte en koue.", "Dit maak die nes ligter vir die tak.", "Dit steek die ingange vir ander diere weg.", "Dit vang reënwater op wat hulle kan drink."] }
        ] },
      { band: 3, title: "Die tee wat net op een plek groei",
        paragraphs: ["Oral in die wêreld drink mense rooibostee, maar die plant waarvan dit gemaak word, groei van nature net op een plek: in en om die Sederberge in die Wes-Kaap. Pogings om rooibos in ander lande te kweek, het tot dusver misluk. Die struik het blykbaar presies hierdie streek se sanderige, suur grond, warm, droë somers en koel, nat winters nodig.",
          "Lank voordat rooibos in winkels te koop was, het die Khoi- en San-mense van die omgewing reeds geweet hoe om dit te gebruik. Hulle het die naaldvormige blaartjies en dun takkies afgesny, dit fyn gekneus en in die son laat droog word. Boere volg vandag nog in wese dieselfde stappe, al doen masjiene nou die swaar werk.",
          `Die naam "rooibos" is eintlik misleidend, want die lewende plant is groen. Die rooibruin kleur ontstaan eers ná die oes. Die gekneusde blare word in hope gepak en natgemaak. Terwyl dit so lê, reageer stowwe in die blare met die suurstof in die lug, en die groen verander geleidelik in rooibruin. Terselfdertyd ontwikkel die soeterige geur waarvoor die tee bekend is. Daarna word alles dun oopgesprei om in die son droog te word.`,
          "Anders as gewone swart tee bevat rooibos geen kafeïen nie. Daarom kan selfs jong kinders dit saans drink sonder dat dit hulle wakker hou. Omdat die plant so kieskeurig is oor waar hy groei, is boere en wetenskaplikes bekommerd oor die toekoms: as die streek warmer en droër word, het rooibos nêrens anders heen om te gaan nie."],
        questions: [
          { q: "Waar groei rooibos van nature?", options: ["net in en om die Sederberge", "oral in Suid-Afrika", "in die meeste warm lande", "langs die hele Kaapse kus"] },
          { q: `Waarom noem die skrywer die naam "rooibos" misleidend?`, options: ["Die lewende plant is groen, nie rooi nie.", "Die tee word nie van 'n struik gemaak nie.", "Die plant groei nie in rooi grond nie.", "Die naam kom uit 'n ander land."] },
          { q: "Waarom is boere en wetenskaplikes bekommerd oor 'n warmer, droër klimaat?", options: ["Rooibos kan nie sommer op 'n ander plek gekweek word nie.", "Mense sal in warm weer baie minder tee wil drink.", "Die masjiene werk nie goed in groot hitte nie.", "Die tee sal dan kafeïen begin bevat."] },
          { q: "Watter sin som die hoofgedagte van die teks die beste op?", options: ["Rooibos is 'n besonderse plant wat net in een streek groei en steeds op die ou manier verwerk word.", "Rooibostee is gesonder as enige ander soort tee wat mense drink.", "Masjiene het die werk van rooibosboere baie makliker gemaak.", "Die Khoi- en San-mense het die eerste tee ter wêreld gemaak."] }
        ] },
      { band: 4, title: "Leer vandag, vergeet môre?",
        paragraphs: ["Byna elke leerder ken die gevoel: die aand voor 'n toets lees jy jou aantekeninge oor en oor totdat alles bekend lyk. Die volgende oggend onthou jy genoeg om deur te kom. 'n Week later is die meeste daarvan egter skoonveld. Dit is nie 'n teken van luiheid of 'n swak geheue nie. Dit is hoe die menslike brein gewoonlik werk.",
          "Die Duitse sielkundige Hermann Ebbinghaus het hierdie verskynsel reeds in die 1880's noukeurig ondersoek. Hy het lyste betekenislose lettergrepe uit sy kop geleer en daarna op vasgestelde tye getoets hoeveel hy nog onthou. Sy bevinding staan bekend as die vergeetkurwe. Ons vergeet die vinnigste kort nadat ons iets geleer het; daarna verloop die verlies al hoe stadiger.",
          "Ebbinghaus het ook iets hoopvols opgemerk. Elke keer wanneer hy dieselfde lys ná 'n tussenpose weer geleer het, het dit hom minder tyd gekos, en daarna het hy dit langer onthou. Latere navorsers het dit oor en oor bevestig: herhaling wat oor dae en weke versprei is, lewer beter resultate as dieselfde aantal ure wat in een nag ingeprop word.",
          "Waarom hou soveel leerders dan by die nagtelike maraton? Een rede is dat dit bedrieglik goed voel. Wanneer jy 'n bladsy vir die vyfde keer lees, herken jy elke sin, en herkenning lyk baie soos kennis. Dit is egter iets heel anders om die boek toe te maak en die werk sonder hulp te probeer onthou. Juis daardie moeisame poging om iets uit jou geheue te haal, is wat die herinnering versterk.",
          "Die praktiese gevolgtrekking is eenvoudig, al verg dit beplanning. Begin vroeër, werk korter en kom meer dikwels terug na dieselfde stof. Toets jouself in plaas daarvan om net weer te lees. Vier kort sessies op verskillende dae is gewoonlik meer werd as een lang sessie op een aand. Vergeet is dus nie die vyand van leer nie; dit is die rede waarom ons slim moet leer."],
        questions: [
          { q: "Wat het Ebbinghaus oor vergeet bevind?", options: ["Ons vergeet die vinnigste kort nadat ons iets geleer het.", "Ons vergeet elke dag ewe veel van wat ons geleer het.", "Ons begin eers ná 'n week iets van die werk vergeet.", "Ons vergeet net dinge wat vir ons geen betekenis het nie."] },
          { q: "Hoekom voel dit volgens die skrywer goed om 'n bladsy oor en oor te lees?", options: ["Jy herken die sinne en dink daarom dat jy die werk ken.", "Jy onthou die werk daarna maande lank sonder moeite.", "Jy kry die leerwerk baie vinniger klaar as andersins.", "Jy hoef dan nie meer jouself te toets nie."] },
          { q: "Watter leermetode sou die skrywer die sterkste aanbeveel?", options: ["Toets jouself kort-kort oor 'n paar dae sonder om in die boek te kyk.", "Lees jou aantekeninge die aand voor die toets vyf keer deur.", "Leer net een keer, maar 'n hele naweek lank sonder ophou.", "Lees die handboek elke aand hardop van voor tot agter deur."] },
          { q: "Wat is die skrywer se hoofdoel met hierdie teks?", options: ["om leerders te oortuig om hul leerwerk oor tyd te versprei en hulself te toets", "om die lewensverhaal van Hermann Ebbinghaus volledig te vertel", "om te bewys dat leerders deesdae swakker onthou as vroeër", "om te verduidelik hoekom toetse vir leerders onregverdig is"] }
        ] }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
