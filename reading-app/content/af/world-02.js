RP.addWorld({
  world: 2,
  lang: "af",
  name: "Rivieroewer",
  topic: "Diere en die buitelug naby ons",
  passages: [
    {
      id: "w02-a", doodle: "bird",
      title: "Die Voëltjie onder die Boom",
      genre: "story",
      paragraphs: [
        "Sipho sit in die tuin. Skielik hoor hy 'n sagte gepiep. Onder die boom lê 'n klein voëltjie. Dit het uit die nes geval. Die voëltjie bewe en lyk bang.",
        "Sipho wil dit optel, maar Oupa keer hom. \"Wag, sy ma is naby,\" fluister hy. Hulle gaan staan agter die muur en hou die voëltjie dop. Gou kom die ma aangevlieg. Sy voer haar kleintjie 'n wurm. Sipho is dankbaar dat Oupa so baie van voëls weet."
      ],
      words: [
        {
          word: "skielik",
          pos: "bywoord",
          def: "baie vinnig, sonder dat jy dit verwag",
          distractors: ["baie stadig, bietjie vir bietjie", "elke dag, op dieselfde tyd", "glad nie, nie eers een keer nie"],
          context: "Skielik hoor hy 'n sagte gepiep.",
          gap: "Die lig het ___ afgegaan, en ons het groot geskrik."
        },
        {
          word: "bewe",
          pos: "werkwoord",
          def: "om te bly skud omdat jy koud of bang is",
          distractors: ["om hard te sing omdat jy bly is", "om stil te lê omdat jy moeg is", "om vinnig te eet omdat jy honger is"],
          context: "Die voëltjie bewe en lyk bang.",
          gap: "My hande ___ wanneer ek voor die hele klas moet praat."
        },
        {
          word: "fluister",
          pos: "werkwoord",
          def: "om baie sag te praat",
          distractors: ["om baie hard te skree", "om baie vinnig te eet", "om baie lank te slaap"],
          context: "\"Wag, sy ma is naby,\" fluister hy.",
          gap: "In die biblioteek moet jy ___ sodat jy niemand pla nie."
        },
        {
          word: "voer",
          pos: "werkwoord",
          def: "om vir 'n dier kos te gee",
          distractors: ["om vir 'n dier 'n naam te gee", "om vir 'n dier 'n hok te bou", "om vir 'n dier 'n bad te gee"],
          context: "Sy voer haar kleintjie 'n wurm.",
          gap: "Elke oggend ___ Naledi die hoenders met mielies."
        },
        {
          word: "dankbaar",
          pos: "byvoeglike naamwoord",
          def: "bly oor iets goeds wat jy gekry het",
          distractors: ["kwaad oor iets wat jy moes weggee", "hartseer oor iets wat jy verloor het", "bang vir iets wat jy nie ken nie"],
          context: "Sipho is dankbaar dat Oupa so baie van voëls weet.",
          gap: "Die boere is ___ vir die reën na die lang, droë somer."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Waar sit Sipho aan die begin?",
          options: ["In die tuin", "Op die stoep", "By die rivier", "In die kombuis"],
          evidence: "Sipho sit in die tuin.",
          explain: "Die eerste sin sê Sipho sit in die tuin."
        },
        {
          read: 1, type: "literal",
          q: "Wat lê onder die boom?",
          options: ["'n Klein voëltjie", "'n Klein katjie", "'n Leë nes", "'n Lang wurm"],
          evidence: "Onder die boom lê 'n klein voëltjie.",
          explain: "Die teks sê onder die boom lê 'n klein voëltjie."
        },
        {
          read: 1, type: "literal",
          q: "Wat gee die ma vir haar kleintjie?",
          options: ["'n Wurm", "'n Saadjie", "'n Vlieg", "'n Krummel"],
          evidence: "Sy voer haar kleintjie 'n wurm.",
          explain: "Die teks sê die ma voer haar kleintjie 'n wurm."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"keer\" in \"maar Oupa keer hom\"?",
          options: ["Oupa sorg dat hy dit nie doen nie", "Oupa help hom om dit te doen", "Oupa lag oor wat hy doen", "Oupa sien nie wat hy doen nie"],
          evidence: "Sipho wil dit optel, maar Oupa keer hom.",
          explain: "Sipho wil die voëltjie optel, maar Oupa sê \"Wag\", so Oupa stop hom."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom keer Oupa vir Sipho?",
          options: ["Die voëltjie se ma sal self vir hom sorg", "Die voëltjie kan vir Sipho seermaak", "Oupa wil die voëltjie self optel", "Oupa hou glad nie van voëls nie"],
          evidence: "\"Wag, sy ma is naby,\" fluister hy.",
          explain: "Oupa weet die ma is naby en sal na haar kleintjie kom."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom gaan staan hulle agter die muur?",
          options: ["Sodat die ma nie vir hulle skrik nie", "Sodat hulle uit die wind kan kom", "Sodat hulle die nes kan regmaak", "Sodat Sipho 'n bietjie kan rus"],
          evidence: "Hulle gaan staan agter die muur en hou die voëltjie dop.",
          explain: "Hulle gaan uit die pad en kyk van ver af, sodat die ma veilig voel om nader te kom."
        },
        {
          read: 2, type: "sequence",
          q: "Wat gebeur net ná hulle agter die muur gaan staan?",
          options: ["Die ma kom aangevlieg", "Die voëltjie val uit die nes", "Sipho hoor 'n gepiep", "Oupa keer vir Sipho"],
          evidence: "Gou kom die ma aangevlieg.",
          explain: "Hulle gaan staan agter die muur, en gou daarna kom die ma aangevlieg."
        },
        {
          read: 2, type: "literal",
          q: "Hoe het die voëltjie onder die boom gekom?",
          options: ["Dit het uit die nes geval", "Sipho het dit daar gesit", "Die kat het dit daar gelos", "Dit het daarheen gestap"],
          evidence: "Dit het uit die nes geval.",
          explain: "Die teks sê die voëltjie het uit die nes geval."
        },
        {
          read: 3, type: "main",
          q: "Wat is die belangrikste ding wat Sipho leer?",
          options: ["Dit is soms beter om te wag en te kyk", "Voëls bou hulle neste te hoog", "Wurms is die beste kos vir voëls", "'n Tuin is 'n gevaarlike plek"],
          evidence: "Gou kom die ma aangevlieg.",
          explain: "Sipho wou die voëltjie optel, maar toe hulle wag, kom die ma self."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom laat die skrywer vir Oupa fluister?",
          options: ["Om te wys hulle moet stil wees", "Om te wys Oupa is kwaad", "Om te wys Oupa is siek", "Om te wys Sipho slaap al"],
          evidence: "\"Wag, sy ma is naby,\" fluister hy.",
          explain: "Oupa praat sag omdat die voëltjie en sy ma naby is en nie moet skrik nie."
        },
        {
          read: 3, type: "inference",
          q: "Hoe voel Sipho aan die einde oor sy oupa?",
          options: ["Hy is bly Oupa het hom gehelp", "Hy is kwaad dat Oupa hom gekeer het", "Hy is bang Oupa gaan met hom raas", "Hy is hartseer dat Oupa weggaan"],
          evidence: "Sipho is dankbaar dat Oupa so baie van voëls weet.",
          explain: "Sipho is dankbaar, so hy is bly oor wat Oupa geweet en gedoen het."
        },
        {
          read: 3, type: "inference",
          q: "Wat wys dat Oupa reg was?",
          options: ["Die ma kom gou na haar kleintjie", "Die voëltjie vlieg self terug", "Sipho tel die voëltjie op", "Die nes val uit die boom"],
          evidence: "Gou kom die ma aangevlieg.",
          explain: "Oupa het gesê die ma is naby, en sy kom gou aangevlieg."
        }
      ]
    },
    {
      id: "w02-b", doodle: "frog",
      title: "Paddas by die Water",
      genre: "info",
      paragraphs: [
        "Paddas woon graag naby water. 'n Padda se vel is glad en klam. Dit mag nie uitdroog nie. Daarom bly paddas in die skadu of in die water.",
        "In die lente lê die wyfie baie eiers in die water. Uit elke eier kom 'n paddavissie. Dit het 'n stert en swem soos 'n vis. Later groei daar vier pote, en die stert verdwyn stadig. Nou kan die jong padda op die oewer spring. Paddas vang goggas met hulle lang, klewerige tonge."
      ],
      words: [
        {
          word: "klam",
          pos: "byvoeglike naamwoord",
          def: "'n bietjie nat",
          distractors: ["heeltemal droog", "'n bietjie warm", "baie hard"],
          context: "'n Padda se vel is glad en klam.",
          gap: "Vroeg in die oggend is die gras nog ___ van die dou."
        },
        {
          word: "uitdroog",
          pos: "werkwoord",
          def: "om al die water te verloor en heeltemal droog te word",
          distractors: ["om baie water te drink en groter te word", "om in koue water te val en nat te word", "om stadig in diep water weg te sink"],
          context: "Dit mag nie uitdroog nie.",
          gap: "Sonder reën sal die plante in die tuin ___.",
          parts: "uit (heeltemal) + droog"
        },
        {
          word: "skadu",
          pos: "selfstandige naamwoord",
          def: "'n koel plek waar die son nie skyn nie",
          distractors: ["'n warm plek waar die son heeldag skyn", "'n nat plek waar die water diep is", "'n hoë plek waar die wind sterk waai"],
          context: "Daarom bly paddas in die skadu of in die water.",
          gap: "Dit is te warm in die son, so ons sit in die ___ van die boom."
        },
        {
          word: "verdwyn",
          pos: "werkwoord",
          def: "om weg te raak sodat jy dit nie meer sien nie",
          distractors: ["om groter te word sodat almal dit sien", "om nader te kom sodat jy dit kan vang", "om hard te word sodat dit nie breek nie"],
          context: "Later groei daar vier pote, en die stert verdwyn stadig.",
          gap: "Wanneer die son warm skyn, ___ die mis oor die dam."
        },
        {
          word: "oewer",
          pos: "selfstandige naamwoord",
          def: "die grond langs 'n rivier of dam",
          distractors: ["die water in die middel van 'n rivier", "die brug oor 'n rivier of dam", "die klippe onder in 'n rivier"],
          context: "Nou kan die jong padda op die oewer spring.",
          gap: "Die vissermanne sit op die ___ en gooi hulle lyne in die water."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Waar woon paddas graag?",
          options: ["Naby water", "Hoog in bome", "In droë sand", "Onder huise"],
          evidence: "Paddas woon graag naby water.",
          explain: "Die eerste sin sê paddas woon graag naby water."
        },
        {
          read: 1, type: "literal",
          q: "Wat kom uit elke eier?",
          options: ["'n Paddavissie", "'n Klein vis", "'n Gogga", "'n Groot padda"],
          evidence: "Uit elke eier kom 'n paddavissie.",
          explain: "Die teks sê uit elke eier kom 'n paddavissie."
        },
        {
          read: 1, type: "literal",
          q: "Waarmee vang paddas goggas?",
          options: ["Met hulle tonge", "Met hulle pote", "Met hulle sterte", "Met hulle tande"],
          evidence: "Paddas vang goggas met hulle lang, klewerige tonge.",
          explain: "Die laaste sin sê paddas vang goggas met hulle lang, klewerige tonge."
        },
        {
          read: 1, type: "vocab",
          q: "Wie is \"die wyfie\" in die teks?",
          options: ["Die vroulike padda", "Die manlike padda", "Die jongste padda", "Die grootste vis"],
          evidence: "In die lente lê die wyfie baie eiers in die water.",
          explain: "Die wyfie lê die eiers, so dit is die vroulike padda."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom bly paddas uit die warm son?",
          options: ["Die son kan hulle vel laat uitdroog", "Die son maak hulle oë seer", "Die son jaag al die goggas weg", "Die son maak hulle te vinnig"],
          evidence: "Dit mag nie uitdroog nie.",
          explain: "'n Padda se vel moet klam bly, en in die skadu of die water droog dit nie uit nie."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom kan 'n paddavissie nog nie op die oewer spring nie?",
          options: ["Dit het nog nie pote nie", "Dit is nog te swaar", "Dit is bang vir goggas", "Dit kan nog nie sien nie"],
          evidence: "Later groei daar vier pote, en die stert verdwyn stadig.",
          explain: "'n Paddavissie het eers net 'n stert. Die pote groei later, en dan kan dit spring."
        },
        {
          read: 2, type: "sequence",
          q: "Wat gebeur eerste?",
          options: ["Die wyfie lê eiers in die water", "Die paddavissie kry vier pote", "Die stert verdwyn stadig", "Die jong padda spring op die oewer"],
          evidence: "In die lente lê die wyfie baie eiers in die water.",
          explain: "Eers is daar eiers, dan paddavissies, dan pote, en laaste 'n jong padda op die oewer."
        },
        {
          read: 2, type: "literal",
          q: "Wanneer lê die wyfie haar eiers?",
          options: ["In die lente", "In die somer", "In die herfs", "In die winter"],
          evidence: "In die lente lê die wyfie baie eiers in die water.",
          explain: "Die teks sê die wyfie lê haar eiers in die lente."
        },
        {
          read: 3, type: "main",
          q: "Waaroor gaan die teks?",
          options: ["Hoe paddas leef en groot word", "Hoe visse in riviere swem", "Hoe goggas vir paddas wegkruip", "Hoe riviere in die lente vol word"],
          evidence: "Paddas woon graag naby water.",
          explain: "Die teks vertel waar paddas woon en hoe 'n eier 'n paddavissie en dan 'n padda word."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom sê die skrywer die paddavissie \"swem soos 'n vis\"?",
          options: ["Om te wys hoe 'n paddavissie beweeg", "Om te sê paddas eet graag vis", "Om te wys visse lê ook eiers", "Om te sê paddavissies is bang vir visse"],
          evidence: "Dit het 'n stert en swem soos 'n vis.",
          explain: "Die leser ken 'n vis, so die skrywer gebruik dit om te wys hoe 'n paddavissie swem."
        },
        {
          read: 3, type: "inference",
          q: "Hoe verskil 'n jong padda van 'n paddavissie?",
          options: ["Dit het pote en kan op land spring", "Dit het 'n baie langer stert", "Dit kan net in die water bly", "Dit kom uit 'n groter eier"],
          evidence: "Nou kan die jong padda op die oewer spring.",
          explain: "Die paddavissie swem met 'n stert, maar die jong padda het pote en spring op die oewer."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom is 'n rivier 'n goeie plek vir paddas?",
          options: ["Daar is water vir hulle vel en eiers", "Daar is geen ander diere nie", "Die water is altyd lekker warm", "Daar groei baie soet vrugte"],
          evidence: "In die lente lê die wyfie baie eiers in die water.",
          explain: "Paddas het water nodig om hulle vel klam te hou en om hulle eiers in te lê."
        }
      ]
    },
    {
      id: "w02-c", doodle: "paw",
      title: "Spore in die Modder",
      genre: "story",
      paragraphs: [
        "Vroeg een oggend stap Lena en haar pa langs die rivier. Lena merk iets in die nat modder op. \"Kyk, Pa, spore!\" roep sy. Die spore is klein en rond, met vyf tone.",
        "\"Dit is 'n otter s'n,\" sê Pa. Lena is nuuskierig, want sy wil die dier self sien. Hulle volg die spore tot by 'n groot klip. Daar sit hulle doodstil en wag geduldig. Na 'n lang ruk kom 'n bruin kop uit die water op. Die otter kyk na hulle en duik dan weer weg. Lena glimlag. Die wag was die moeite werd."
      ],
      words: [
        {
          word: "spoor",
          pos: "selfstandige naamwoord",
          def: "'n merk wat 'n voet of poot op die grond los",
          distractors: ["'n gat wat 'n dier in die grond grawe", "'n geluid wat 'n dier in die nag maak", "'n nes wat 'n dier van gras bou"],
          context: "Die spore is klein en rond, met vyf tone.",
          gap: "Elke nat poot los 'n ___ op die skoon vloer."
        },
        {
          word: "nuuskierig",
          pos: "byvoeglike naamwoord",
          def: "lus om meer oor iets uit te vind",
          distractors: ["bang om naby iets te kom", "te moeg om na iets te kyk", "kwaad omdat iets verkeerd is"],
          context: "Lena is nuuskierig, want sy wil die dier self sien.",
          gap: "Die katjie is ___ en ruik aan elke boks in die huis."
        },
        {
          word: "volg",
          pos: "werkwoord",
          def: "om agter iemand of iets aan te gaan",
          distractors: ["om voor iemand of iets weg te hardloop", "om langs iemand of iets te gaan sit", "om iemand of iets huis toe te dra"],
          context: "Hulle volg die spore tot by 'n groot klip.",
          gap: "Die eendjies ___ hulle ma oor die pad na die dam."
        },
        {
          word: "doodstil",
          pos: "bywoord",
          def: "heeltemal stil, sonder om te beweeg of te praat",
          distractors: ["heeltemal nat, van kop tot tone", "baie moeg, amper aan die slaap", "baie bly, met 'n groot glimlag"],
          context: "Daar sit hulle doodstil en wag geduldig.",
          gap: "Die kat sit ___ voor die gat en wag vir die muis.",
          parts: "dood (hier: heeltemal) + stil"
        },
        {
          word: "geduldig",
          pos: "bywoord",
          def: "rustig, sonder om haastig te raak terwyl jy wag",
          distractors: ["vinnig, sonder om een keer te rus", "hard, sonder om op te hou raas", "hartseer, sonder om te wil praat"],
          context: "Daar sit hulle doodstil en wag geduldig.",
          gap: "Die kinders staan ___ in die lang ry vir hulle kos.",
          parts: "geduld + -ig (vol daarvan)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Waar stap Lena en haar pa?",
          options: ["Langs die rivier", "Deur die dorp", "Oor die berg", "Op die strand"],
          evidence: "Vroeg een oggend stap Lena en haar pa langs die rivier.",
          explain: "Die eerste sin sê hulle stap langs die rivier."
        },
        {
          read: 1, type: "literal",
          q: "Hoeveel tone het die spore?",
          options: ["Vyf", "Twee", "Drie", "Vier"],
          evidence: "Die spore is klein en rond, met vyf tone.",
          explain: "Die teks sê die spore is klein en rond, met vyf tone."
        },
        {
          read: 1, type: "literal",
          q: "Watter dier se spore is dit?",
          options: ["'n Otter", "'n Hond", "'n Eend", "'n Kat"],
          evidence: "\"Dit is 'n otter s'n,\" sê Pa.",
          explain: "Pa sê die spore is 'n otter s'n."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"'n lang ruk\" in die storie?",
          options: ["Baie tyd", "'n Ver pad", "'n Harde geluid", "'n Groot golf"],
          evidence: "Na 'n lang ruk kom 'n bruin kop uit die water op.",
          explain: "Hulle sit en wag eers lank voor die otter uitkom, so \"'n lang ruk\" is baie tyd."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom sit Lena en haar pa doodstil?",
          options: ["Sodat die otter nie skrik en wegbly nie", "Sodat hulle ná die stap kan uitrus", "Sodat Pa 'n bietjie kan slaap", "Sodat hulle nie nat word nie"],
          evidence: "Daar sit hulle doodstil en wag geduldig.",
          explain: "Hulle wil die otter sien, en 'n dier kom nie maklik uit as mense raas en beweeg nie."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom kan Lena die spore so goed sien?",
          options: ["Die modder by die rivier is nat", "Die son skyn baie helder", "Die otter is groot en swaar", "Pa het die spore self gemaak"],
          evidence: "Lena merk iets in die nat modder op.",
          explain: "Die spore is in nat modder, en in nat modder los 'n poot 'n duidelike merk."
        },
        {
          read: 2, type: "sequence",
          q: "Wat doen hulle net ná hulle by die groot klip kom?",
          options: ["Hulle sit stil en wag", "Hulle sien die spore in die modder", "Hulle stap terug huis toe", "Hulle swem in die rivier"],
          evidence: "Daar sit hulle doodstil en wag geduldig.",
          explain: "Hulle volg die spore tot by die klip, en daar sit hulle doodstil en wag."
        },
        {
          read: 2, type: "literal",
          q: "Tot waar volg hulle die spore?",
          options: ["Tot by 'n groot klip", "Tot by 'n ou brug", "Tot by 'n hoë boom", "Tot by 'n klein huisie"],
          evidence: "Hulle volg die spore tot by 'n groot klip.",
          explain: "Die teks sê hulle volg die spore tot by 'n groot klip."
        },
        {
          read: 3, type: "main",
          q: "Watter titel pas ook goed by die storie?",
          options: ["Wag vir die Otter", "Lena Leer Swem", "Pa Vang 'n Vis", "Die Verlore Hond"],
          evidence: "Daar sit hulle doodstil en wag geduldig.",
          explain: "Die storie gaan oor hoe Lena en haar pa wag om 'n otter te sien."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom eindig die storie met \"Die wag was die moeite werd\"?",
          options: ["Om te wys geduld bring iets goeds", "Om te wys Lena was verveeld", "Om te wys die otter was gevaarlik", "Om te wys Pa was haastig"],
          evidence: "Die wag was die moeite werd.",
          explain: "Hulle het lank gewag, maar toe sien hulle die otter. Die geduld het iets goeds gebring."
        },
        {
          read: 3, type: "inference",
          q: "Hoe voel Lena nadat sy die otter gesien het?",
          options: ["Sy is bly en tevrede", "Sy is bang en wil weghardloop", "Sy is kwaad vir haar pa", "Sy is moeg en verveeld"],
          evidence: "Lena glimlag.",
          explain: "Lena glimlag, en dit wys sy is bly dat sy die otter gesien het."
        },
        {
          read: 3, type: "inference",
          q: "Wat wys dat die otter nie naby mense wil bly nie?",
          options: ["Dit kyk na hulle en duik weer weg", "Dit kom sit langs Lena op die klip", "Dit eet 'n vis uit Pa se hand", "Dit los spore in die nat modder"],
          evidence: "Die otter kyk na hulle en duik dan weer weg.",
          explain: "Die otter sien die mense en duik dadelik weer weg, so dit bly liewer ver van hulle af."
        }
      ]
    }
  ]
});
