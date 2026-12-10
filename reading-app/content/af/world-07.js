RP.addWorld({
  world: 7,
  lang: "af",
  name: "Diep Rif",
  topic: "Oseane en wilde plekke",
  passages: [
    {
      id: "w07-a", doodle: "shell",
      title: "Die nag van die skilpad",
      genre: "story",
      paragraphs: [
        "Dit is al ná tien wanneer Zinhle en haar tante Nomsa oor die duine na die strand stap. Tante Nomsa is 'n seebioloog wat elke somer die skilpaaie aan die noordkus van KwaZulu-Natal tel. Vannag mag Zinhle vir die eerste keer saamgaan.",
        "\"Onthou, ons gaan vannag net waarneem,\" fluister haar tante. \"Ons raak aan niks en ons gebruik net die rooi flitslig, want 'n helder lig kan die skilpad versteur. As sy skrik, draai sy om en gaan terug see toe sonder om te lê.\"",
        "Hulle wag lank in die donker. Toe sien Zinhle 'n breë spoor in die nat sand, soos dié van 'n trekker. Aan die einde daarvan lê 'n karetseeskilpad met 'n dop byna 'n meter lank. Met haar agterste swempote grawe sy stadig 'n diep gat. Niemand het haar ooit geleer hoe nie; sy doen dit uit instink, net soos skilpaaie al miljoene jare lank doen.",
        "Een vir een val die wit eiers in die gat, rond soos tafeltennisballe. Tante Nomsa tel saggies: meer as honderd. \"Hoekom so baie?\" vra Zinhle. \"Omdat die kleintjies so kwesbaar is,\" antwoord haar tante. \"Krappe, voëls en visse vang hulle maklik. Uit duisend klein skilpadjies word miskien net een groot.\"",
        "Die skilpad bedek die nes met sand en begin terugkruip. Geleidelik, tree vir tree, kom sy nader aan die branders, totdat 'n golf haar optel en sy in die swart water verdwyn. Zinhle staan doodstil. Sy weet sy sal hierdie nag nooit vergeet nie."
      ],
      words: [
        {
          word: "waarneem",
          pos: "werkwoord",
          def: "om iets noukeurig dop te hou sodat jy meer daarvan leer",
          distractors: ["om iets vinnig weg te steek sodat niemand dit kry nie", "om iets op te tel en saam met jou huis toe te vat", "om iets hard uit te roep sodat almal dit kan hoor"],
          context: "\"Onthou, ons gaan vannag net waarneem,\" fluister haar tante.",
          gap: "Met 'n verkyker kan jy voëls van ver af ___ sonder om hulle te laat wegvlieg.",
          parts: "waar (sien, opmerk) + neem"
        },
        {
          word: "versteur",
          pos: "werkwoord",
          def: "om iemand of iets se rus of werk te onderbreek",
          distractors: ["om iemand of iets met sorg op te pas", "om iemand of iets van ver af te volg", "om iemand of iets kos en water te gee"],
          context: "\"Ons raak aan niks en ons gebruik net die rooi flitslig, want 'n helder lig kan die skilpad versteur.",
          gap: "Harde musiek laat in die nag kan die bure se slaap ___."
        },
        {
          word: "instink",
          pos: "selfstandige naamwoord",
          def: "iets wat 'n dier of mens vanself weet om te doen, sonder om dit te leer",
          distractors: ["iets wat 'n dier of mens eers ná jare se oefening regkry", "iets wat 'n dier of mens doen omdat iemand dit beveel", "iets wat 'n dier of mens vergeet wanneer hy oud word"],
          context: "Niemand het haar ooit geleer hoe nie; sy doen dit uit instink, net soos skilpaaie al miljoene jare lank doen.",
          gap: "'n Pasgebore kalfie soek uit ___ na sy ma se melk."
        },
        {
          word: "kwesbaar",
          pos: "byvoeglike naamwoord",
          def: "maklik om seer te maak of te beskadig",
          distractors: ["moeilik om te vang of vas te hou", "maklik om te sien of raak te loop", "moeilik om kwaad of bang te maak"],
          context: "\"Omdat die kleintjies so kwesbaar is,\" antwoord haar tante.",
          gap: "Sonder sy dop is 'n slak baie ___, want enige voël kan hom opeet.",
          parts: "kwes (seermaak) + -baar (wat kan gebeur)"
        },
        {
          word: "geleidelik",
          pos: "bywoord",
          def: "stadig, bietjie vir bietjie",
          distractors: ["skielik, alles op een slag", "raserig, met baie geluid", "selde, amper nooit nie"],
          context: "Geleidelik, tree vir tree, kom sy nader aan die branders, totdat 'n golf haar optel en sy in die swart water verdwyn.",
          gap: "Die water in die dam het ___ gesak terwyl die droogte maand ná maand aangehou het."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Wat doen tante Nomsa elke somer?",
          options: ["Sy tel die skilpaaie aan die noordkus", "Sy leer kinders in die see swem", "Sy vang vis vir die mark op die dorp", "Sy maak die strand en die duine skoon"],
          evidence: "Tante Nomsa is 'n seebioloog wat elke somer die skilpaaie aan die noordkus van KwaZulu-Natal tel.",
          explain: "Die eerste paragraaf sê dat tante Nomsa 'n seebioloog is wat elke somer die skilpaaie tel."
        },
        {
          read: 1, type: "literal",
          q: "Watter lig mag Zinhle en haar tante op die strand gebruik?",
          options: ["Net die rooi flitslig", "'n Helder wit kollig", "Die lig van 'n kampvuur", "Glad nie enige lig nie"],
          evidence: "\"Ons raak aan niks en ons gebruik net die rooi flitslig, want 'n helder lig kan die skilpad versteur.",
          explain: "Tante Nomsa sê hulle gebruik net die rooi flitslig, want 'n helder lig pla die skilpad."
        },
        {
          read: 1, type: "literal",
          q: "Hoeveel eiers tel tante Nomsa?",
          options: ["Meer as honderd", "Presies duisend", "Minder as twintig", "Omtrent vyftig"],
          evidence: "Tante Nomsa tel saggies: meer as honderd.",
          explain: "In die vierde paragraaf tel tante Nomsa meer as honderd eiers."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"bedek\" in die sin \"Die skilpad bedek die nes met sand\"?",
          options: ["Sy maak dit toe", "Sy grawe dit oop", "Sy soek daarna", "Sy breek dit af"],
          evidence: "Die skilpad bedek die nes met sand en begin terugkruip.",
          explain: "Die skilpad gooi sand oor die eiers sodat hulle toe en weggesteek is voordat sy vertrek."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom fluister tante Nomsa op die strand?",
          options: ["Sy wil nie 'n skilpad laat skrik nie", "Sy is bang vir die donker see", "Sy wil nie hê Zinhle moet hoor nie", "Sy is moeg ná die lang stap"],
          evidence: "As sy skrik, draai sy om en gaan terug see toe sonder om te lê.",
          explain: "'n Skilpad wat skrik, gaan terug see toe sonder om te lê, daarom bly tante Nomsa so stil as moontlik."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom is dit goed dat 'n skilpad so baie eiers lê?",
          options: ["Die meeste kleintjies word gevang voordat hulle groot is", "Die meeste eiers is te klein om uit te broei", "Die ma wil graag 'n groot familie by haar hou", "Die nes moet vol wees om warm te bly"],
          evidence: "Uit duisend klein skilpadjies word miskien net een groot.",
          explain: "Omdat so min kleintjies oorleef, moet daar baie eiers wees sodat ten minste 'n paar groot word."
        },
        {
          read: 2, type: "sequence",
          q: "Wat doen die skilpad net nadat sy haar eiers gelê het?",
          options: ["Sy bedek die nes met sand", "Sy grawe 'n diep gat", "Sy verdwyn in die water", "Sy kruip teen die duin uit"],
          evidence: "Die skilpad bedek die nes met sand en begin terugkruip.",
          explain: "Eers grawe sy die gat, dan lê sy die eiers, daarna bedek sy die nes en eers dan kruip sy terug see toe."
        },
        {
          read: 2, type: "literal",
          q: "Waarmee word die skilpad se spoor in die sand vergelyk?",
          options: ["Met die spoor van 'n trekker", "Met die spoor van 'n fiets", "Met die spoor van 'n groot hond", "Met die spoor van 'n bootjie"],
          evidence: "Toe sien Zinhle 'n breë spoor in die nat sand, soos dié van 'n trekker.",
          explain: "Die derde paragraaf sê die breë spoor lyk soos dié van 'n trekker."
        },
        {
          read: 3, type: "main",
          q: "Waaroor gaan hierdie storie hoofsaaklik?",
          options: ["'n Meisie sien hoe 'n seeskilpad haar eiers lê", "'n Meisie red 'n seeskilpad uit 'n ou visnet", "'n Bioloog leer 'n meisie hoe om snags te duik", "'n Tante en 'n meisie verdwaal in die duine"],
          evidence: "Vannag mag Zinhle vir die eerste keer saamgaan.",
          explain: "Die hele storie vertel van die nag toe Zinhle saam met haar tante kyk hoe 'n skilpad haar eiers lê."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom laat die skrywer tante Nomsa sê dat net een uit duisend skilpadjies groot word?",
          options: ["Om te wys hoe moeilik dit vir skilpaaie is om te oorleef", "Om te wys dat skilpaaie nie na hul eiers omsien nie", "Om die leser bang te maak vir krappe en voëls", "Om te wys dat tante Nomsa goed kan tel"],
          evidence: "\"Omdat die kleintjies so kwesbaar is,\" antwoord haar tante.",
          explain: "Die getal wys hoe maklik die kleintjies gevang word en hoe min van hulle dit maak."
        },
        {
          read: 3, type: "inference",
          q: "Hoe voel Zinhle aan die einde van die storie?",
          options: ["Vol verwondering oor wat sy gesien het", "Verveeld omdat hulle so lank gewag het", "Bang vir die swart water en die golwe", "Teleurgesteld dat die skilpad weg is"],
          evidence: "Sy weet sy sal hierdie nag nooit vergeet nie.",
          explain: "Sy staan doodstil en weet sy sal die nag nooit vergeet nie, wat wys hoe diep dit haar geraak het."
        },
        {
          read: 3, type: "inference",
          q: "Hoe weet die skilpad hoe om 'n nes te grawe?",
          options: ["Sy is met dié kennis gebore", "Sy het by ander skilpaaie afgekyk", "Sy het dit by tante Nomsa geleer", "Sy het dit jare lank geoefen"],
          evidence: "Niemand het haar ooit geleer hoe nie; sy doen dit uit instink, net soos skilpaaie al miljoene jare lank doen.",
          explain: "Niemand het haar geleer nie; sy weet vanself wat om te doen, dus is sy daarmee gebore."
        }
      ]
    },
    {
      id: "w07-b", doodle: "fish",
      title: "'n Stad onder die water",
      genre: "info",
      paragraphs: [
        "Van bo af lyk 'n koraalrif soos 'n kleurvolle rotstuin. Tog is koraal nie 'n rots of 'n plant nie. Elke stukkie koraal is gebou deur duisende klein diertjies wat poliepe genoem word. 'n Poliep is 'n sagte organisme, dikwels kleiner as jou vingernael, wat 'n harde kalkdoppie om hom bou. Oor honderde jare stapel hierdie doppies op mekaar en vorm 'n rif.",
        "Binne-in elke poliep woon piepklein alge. Die alge gebruik sonlig om kos te maak en deel dit met die poliep. In ruil daarvoor kry hulle 'n veilige blyplek. Die poliep is dus afhanklik van sy alge: daarsonder kry hy nie genoeg kos nie. Die alge gee ook aan koraal sy helder kleure.",
        "'n Rif is 'n ryk ekostelsel. Visse, krappe, seesterre en skilpaaie vind daar kos en skuiling, en elkeen het die ander op een of ander manier nodig. Hoewel riwwe net 'n klein deeltjie van die seebodem beslaan, is hulle die tuiste van ongeveer 'n kwart van alle soorte seelewe.",
        "Die grootste bedreiging vir koraal is seewater wat te warm word. Dan stoot die poliepe hul alge uit en die koraal word spierwit. Dit word verbleiking genoem. As die water gou weer afkoel, kan die alge terugkeer en die rif kan herstel. Bly dit te lank warm, verhonger die koraal en gaan dood. Daarom help alles wat ons doen om die see skoon en gesond te hou, ook om hierdie onderwaterstede te red."
      ],
      words: [
        {
          word: "organisme",
          pos: "selfstandige naamwoord",
          def: "enige lewende ding, soos 'n dier of 'n plant",
          distractors: ["enige harde ding, soos 'n klip of 'n skulp", "enige nat plek, soos 'n dam of 'n rivier", "enige ou gebou, soos 'n toring of 'n fort"],
          context: "'n Poliep is 'n sagte organisme, dikwels kleiner as jou vingernael, wat 'n harde kalkdoppie om hom bou.",
          gap: "Onder die mikroskoop het ons 'n piepklein ___ in die druppel damwater sien roer."
        },
        {
          word: "afhanklik",
          pos: "byvoeglike naamwoord",
          def: "nie in staat om sonder iets of iemand klaar te kom nie",
          distractors: ["nie bereid om iets met iemand te deel nie", "nie bang om iets nuuts te probeer nie", "nie seker waar iets of iemand is nie"],
          context: "Die poliep is dus afhanklik van sy alge: daarsonder kry hy nie genoeg kos nie.",
          gap: "'n Pasgebore baba is heeltemal ___ van die grootmense wat vir hom sorg.",
          parts: "afhang (nodig hê) + -lik"
        },
        {
          word: "ekostelsel",
          pos: "selfstandige naamwoord",
          def: "al die plante en diere van een plek wat saam leef en mekaar nodig het",
          distractors: ["al die masjiene van een fabriek wat saam werk en geraas maak", "al die strome van een rivier wat saam vloei en in die see uitloop", "al die huise van een dorp wat saam gebou en geverf is"],
          context: "'n Rif is 'n ryk ekostelsel.",
          gap: "As een soort dier uit 'n ___ verdwyn, kry al die ander diere en plante daar swaar.",
          parts: "eko- (omgewing, tuiste) + stelsel (dele wat saamwerk)"
        },
        {
          word: "bedreiging",
          pos: "selfstandige naamwoord",
          def: "iets wat skade of gevaar kan bring",
          distractors: ["iets wat hulp of troos kan bring", "iets wat baie geld kan kos", "iets wat lank kan aanhou"],
          context: "Die grootste bedreiging vir koraal is seewater wat te warm word.",
          gap: "Veldbrande is in die droë seisoen 'n groot ___ vir plase en wilde diere.",
          parts: "bedreig (in gevaar bring) + -ing"
        },
        {
          word: "herstel",
          pos: "werkwoord",
          def: "om weer gesond of heel te word",
          distractors: ["om al hoe swakker te word", "om van kleur te verander", "om na 'n ander plek te trek"],
          context: "As die water gou weer afkoel, kan die alge terugkeer en die rif kan herstel.",
          gap: "Die dokter sê my gebreekte arm sal binne ses weke heeltemal ___.",
          parts: "her- (weer) + stel (regmaak)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Wat is 'n poliep?",
          options: ["'n Klein, sagte diertjie wat koraal bou", "'n Soort alg wat van sonlig kos maak", "'n Harde rots wat op die seebodem lê", "'n Klein vissie wat op die rif woon"],
          evidence: "Elke stukkie koraal is gebou deur duisende klein diertjies wat poliepe genoem word.",
          explain: "Die eerste paragraaf sê dat koraal gebou word deur klein diertjies wat poliepe genoem word."
        },
        {
          read: 1, type: "literal",
          q: "Wat gee aan koraal sy helder kleure?",
          options: ["Die alge in die poliepe", "Die sonlig op die water", "Die visse wat daar swem", "Die kalk in die doppies"],
          evidence: "Die alge gee ook aan koraal sy helder kleure.",
          explain: "Die tweede paragraaf sê dat die alge aan koraal sy helder kleure gee."
        },
        {
          read: 1, type: "literal",
          q: "Wat word \"verbleiking\" genoem?",
          options: ["Wanneer koraal sy alge uitstoot en wit word", "Wanneer koraal 'n nuwe kalkdoppie bou", "Wanneer visse 'n rif vir altyd verlaat", "Wanneer alge van sonlig kos maak"],
          evidence: "Dan stoot die poliepe hul alge uit en die koraal word spierwit. Dit word verbleiking genoem.",
          explain: "Die teks sê die poliepe stoot hul alge uit, die koraal word spierwit, en dit word verbleiking genoem."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"skuiling\" in die sin \"Visse, krappe, seesterre en skilpaaie vind daar kos en skuiling\"?",
          options: ["'n Veilige plek om weg te kruip", "'n Groot hoeveelheid vars water", "'n Maat om saam mee te swem", "'n Warm kol in die sonlig"],
          evidence: "Visse, krappe, seesterre en skilpaaie vind daar kos en skuiling, en elkeen het die ander op een of ander manier nodig.",
          explain: "Diere het kos nodig en 'n plek waar hulle veilig is; \"skuiling\" is so 'n veilige wegkruipplek."
        },
        {
          read: 2, type: "inference",
          q: "Wat sal met 'n poliep gebeur as sy alge nooit terugkeer nie?",
          options: ["Hy sal van honger doodgaan", "Hy sal baie vinniger groei", "Hy sal 'n nuwe rif gaan soek", "Hy sal helderder kleure kry"],
          evidence: "Die poliep is dus afhanklik van sy alge: daarsonder kry hy nie genoeg kos nie.",
          explain: "Sonder sy alge kry die poliep nie genoeg kos nie, dus sal hy verhonger."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom is dit so belangrik dat warm seewater gou weer afkoel?",
          options: ["Koraal kan nie lank sonder sy alge leef nie", "Visse kan nie in warm water asemhaal nie", "Alge kan nie in koue water kos maak nie", "Kalkdoppies smelt in water wat warm bly"],
          evidence: "Bly dit te lank warm, verhonger die koraal en gaan dood.",
          explain: "As die water gou afkoel, kom die alge terug; bly dit te lank warm, verhonger die koraal."
        },
        {
          read: 2, type: "sequence",
          q: "Wat gebeur eerste wanneer die seewater te warm word?",
          options: ["Die poliepe stoot hul alge uit", "Die koraal verhonger en gaan dood", "Die alge keer na die rif terug", "Die rif begin stadig herstel"],
          evidence: "Dan stoot die poliepe hul alge uit en die koraal word spierwit.",
          explain: "Eers stoot die poliepe hul alge uit; daarna word die koraal wit, en eers later herstel of verhonger dit."
        },
        {
          read: 2, type: "literal",
          q: "Hoeveel van alle soorte seelewe het hul tuiste op koraalriwwe?",
          options: ["Ongeveer 'n kwart", "Ongeveer die helfte", "Byna almal", "Net 'n handjie vol"],
          evidence: "Hoewel riwwe net 'n klein deeltjie van die seebodem beslaan, is hulle die tuiste van ongeveer 'n kwart van alle soorte seelewe.",
          explain: "Die derde paragraaf sê riwwe is die tuiste van ongeveer 'n kwart van alle soorte seelewe."
        },
        {
          read: 3, type: "main",
          q: "Watter sin som die teks die beste op?",
          options: ["Koraalriwwe is lewende tuistes vol diere, maar warm water bedreig hulle", "Koraalriwwe is harde rotse wat deur sterk golwe gevorm word", "Alge is die gevaarlikste vyand van elke poliep op 'n rif", "Seevisse verkies warm water bo koue water om in te woon"],
          evidence: "Elke stukkie koraal is gebou deur duisende klein diertjies wat poliepe genoem word.",
          explain: "Die teks verduidelik hoe diertjies die rif bou, hoeveel lewe daar is, en hoe warm water dit in gevaar stel."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom noem die skrywer koraalriwwe \"onderwaterstede\"?",
          options: ["Om te wys hoeveel diere daar saam woon", "Om te wys dat mense die riwwe gebou het", "Om te wys dat riwwe baie raserig is", "Om te wys dat riwwe strate en ligte het"],
          evidence: "Visse, krappe, seesterre en skilpaaie vind daar kos en skuiling, en elkeen het die ander op een of ander manier nodig.",
          explain: "Soos in 'n stad woon baie verskillende inwoners op 'n rif saam en het mekaar nodig."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom kan ons sê dat die poliep en die alge mekaar help?",
          options: ["Die een gee kos en die ander gee 'n blyplek", "Die een gee lig en die ander gee water", "Albei bou saam aan die harde kalkdoppie", "Albei jaag saam die visse van die rif weg"],
          evidence: "In ruil daarvoor kry hulle 'n veilige blyplek.",
          explain: "Die alge maak kos en deel dit met die poliep, en in ruil kry hulle 'n veilige blyplek binne-in hom."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom sal 'n beskadigde rif lank neem om weer so groot te word?",
          options: ["Die doppies stapel baie stadig op mekaar", "Die poliepe werk net in die wintermaande", "Die visse eet die nuwe koraal dadelik op", "Die alge wil nie in 'n ou rif woon nie"],
          evidence: "Oor honderde jare stapel hierdie doppies op mekaar en vorm 'n rif.",
          explain: "Dit neem honderde jare vir die klein doppies om 'n rif te vorm, dus groei 'n rif baie stadig."
        }
      ]
    },
    {
      id: "w07-c", doodle: "bulb",
      title: "Lig in die donker dieptes",
      genre: "info",
      paragraphs: [
        "Sonlig dring net sowat tweehonderd meter diep in die see in. Daaronder word dit skemer, en dieper as 'n kilometer is dit pikdonker. Die water is yskoud, en die gewig van al die water daarbo druk swaar op alles. In sulke toestande sou 'n mens sonder beskerming nie 'n oomblik oorleef nie. Tog is daar oral in die diepsee lewe.",
        "Omdat daar geen sonlig is nie, kan plante nie daar groei nie, en kos is dus skaars. Baie diepseediere leef van stukkies dooie plante en diere wat stadig van bo af sink. Wetenskaplikes noem dit seesneeu. Ander diere jag, maar hulle moet soms weke lank wag voordat 'n prooi verbykom. Daarom het baie van hulle groot bekke en mae wat ver kan rek.",
        "Die merkwaardigste is dat baie diepseediere die vermoë het om self lig te maak. Stowwe in hul liggame meng en produseer 'n koue, blou of groen gloed. Die hengelvis laat 'n liggie soos aas voor sy bek hang om kleiner visse nader te lok. Party inkvisse en garnale spuit 'n wolk gloeiende vloeistof uit om 'n vyand te verwar terwyl hulle wegswem.",
        "Mense het nog net 'n klein deeltjie van die diepsee gesien. Om dit te verken, gebruik wetenskaplikes sterk duikbote en robotte met kameras wat die geweldige druk kan weerstaan. Dikwels kom hulle terug met beelde van diere wat niemand voorheen gesien het nie. Die grootste wilde plek op aarde lê dus nie op land nie, maar diep onder die golwe."
      ],
      words: [
        {
          word: "toestand",
          pos: "selfstandige naamwoord",
          def: "hoe dinge op 'n sekere plek of tyd is",
          distractors: ["hoe ver een plek van 'n ander af is", "hoe lank iets neem om klaar te kom", "hoe baie mense op een plek woon"],
          context: "In sulke toestande sou 'n mens sonder beskerming nie 'n oomblik oorleef nie.",
          gap: "Ná die swaar reën was die grondpad in so 'n slegte ___ dat geen motor daar kon ry nie."
        },
        {
          word: "skaars",
          pos: "byvoeglike naamwoord",
          def: "moeilik om te kry omdat daar min van is",
          distractors: ["maklik om te kry omdat daar baie van is", "moeilik om te dra omdat dit swaar is", "maklik om te breek omdat dit dun is"],
          context: "Omdat daar geen sonlig is nie, kan plante nie daar groei nie, en kos is dus skaars.",
          gap: "In die woestyn is water so ___ dat diere ver moet loop om te drink."
        },
        {
          word: "vermoë",
          pos: "selfstandige naamwoord",
          def: "die krag of vaardigheid om iets te kan doen",
          distractors: ["die vrees of angs om iets te probeer", "die reël of wet wat iets verbied", "die tyd of plek waar iets gebeur"],
          context: "Die merkwaardigste is dat baie diepseediere die vermoë het om self lig te maak.",
          gap: "'n Verkleurmannetjie het die ___ om sy kleur by sy omgewing aan te pas."
        },
        {
          word: "produseer",
          pos: "werkwoord",
          def: "om iets te maak of voort te bring",
          distractors: ["om iets te breek of weg te gooi", "om iets te tel of af te meet", "om iets te koop of te ruil"],
          context: "Stowwe in hul liggame meng en produseer 'n koue, blou of groen gloed.",
          gap: "Bye versamel nektar en ___ daarvan die heuning wat ons eet."
        },
        {
          word: "verken",
          pos: "werkwoord",
          def: "om 'n onbekende plek te ondersoek om meer daarvan te leer",
          distractors: ["om 'n onbekende plek te vermy omdat dit gevaarlik lyk", "om 'n bekende plek te verlaat om elders te gaan woon", "om 'n bekende plek skoon te maak en op te knap"],
          context: "Om dit te verken, gebruik wetenskaplikes sterk duikbote en robotte met kameras wat die geweldige druk kan weerstaan.",
          gap: "Met flitsligte en toue het die span die donker grot begin ___.",
          parts: "ver- + ken (leer ken)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Hoe diep dring sonlig in die see in?",
          options: ["Sowat tweehonderd meter", "Meer as 'n kilometer", "Net sowat tien meter", "Tot op die seebodem"],
          evidence: "Sonlig dring net sowat tweehonderd meter diep in die see in.",
          explain: "Die eerste sin sê sonlig dring net sowat tweehonderd meter diep in."
        },
        {
          read: 1, type: "literal",
          q: "Wat is \"seesneeu\"?",
          options: ["Stukkies dooie plante en diere wat afsink", "Ys wat in die winter op die see dryf", "Wit sand wat op die seebodem lê", "Skuim wat deur groot golwe gemaak word"],
          evidence: "Baie diepseediere leef van stukkies dooie plante en diere wat stadig van bo af sink.",
          explain: "Die stukkies dooie plante en diere wat stadig afsink, word deur wetenskaplikes seesneeu genoem."
        },
        {
          read: 1, type: "literal",
          q: "Hoe lok die hengelvis kleiner visse nader?",
          options: ["Met 'n liggie wat voor sy bek hang", "Met 'n wolk gloeiende vloeistof", "Met stukkies seesneeu as aas", "Met 'n harde geluid in die water"],
          evidence: "Die hengelvis laat 'n liggie soos aas voor sy bek hang om kleiner visse nader te lok.",
          explain: "Die derde paragraaf sê die hengelvis laat 'n liggie soos aas voor sy bek hang."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"pikdonker\" in die eerste paragraaf?",
          options: ["Heeltemal donker", "Effens donker", "Baie koud", "Baie diep"],
          evidence: "Daaronder word dit skemer, en dieper as 'n kilometer is dit pikdonker.",
          explain: "Eers word dit skemer en nog dieper is daar geen lig nie, dus beteken \"pikdonker\" heeltemal donker."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom is 'n groot bek en 'n maag wat kan rek nuttig vir 'n diepseejagter?",
          options: ["Hy kan enige prooi vang wat eindelik opdaag", "Hy kan vinniger as ander visse swem", "Hy kan meer lig in die donker maak", "Hy kan die koue water beter verdra"],
          evidence: "Ander diere jag, maar hulle moet soms weke lank wag voordat 'n prooi verbykom.",
          explain: "Omdat prooi so selde verbykom, moet die jagter elke kans gebruik, al is die prooi groot."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom moet duikbote vir die diepsee besonder sterk wees?",
          options: ["Die gewig van die water druk baie swaar op hulle", "Die groot visse daar byt gate in swak duikbote", "Die sterk sonlig maak swak duikbote te warm", "Die seesneeu vries aan swak duikbote vas"],
          evidence: "Die water is yskoud, en die gewig van al die water daarbo druk swaar op alles.",
          explain: "Diep onder druk die gewig van al die water swaar op alles, daarom moet 'n duikboot baie sterk wees."
        },
        {
          read: 2, type: "sequence",
          q: "Wat is die gevolg daarvan dat geen sonlig die diepsee bereik nie?",
          options: ["Plante groei nie daar nie en kos is min", "Die water word warm en baie sout", "Diere daar groei almal baie groot", "Duikbote kan glad nie daar kom nie"],
          evidence: "Omdat daar geen sonlig is nie, kan plante nie daar groei nie, en kos is dus skaars.",
          explain: "Sonder sonlig kan plante nie groei nie, en daarom is daar min kos in die diepsee."
        },
        {
          read: 2, type: "literal",
          q: "Watter kleur is die lig wat diepseediere maak?",
          options: ["Blou of groen", "Rooi of oranje", "Helder wit", "Geel of pienk"],
          evidence: "Stowwe in hul liggame meng en produseer 'n koue, blou of groen gloed.",
          explain: "Die teks sê die stowwe in hul liggame maak 'n koue, blou of groen gloed."
        },
        {
          read: 3, type: "main",
          q: "Wat is die hoofgedagte van die teks?",
          options: ["Die diepsee is 'n moeilike plek, maar diere leef daar op slim maniere", "Die diepsee is so koud en donker dat niks daar kan leef nie", "Die hengelvis is die gevaarlikste dier in die hele see", "Wetenskaplikes weet reeds alles van die diepsee"],
          evidence: "Tog is daar oral in die diepsee lewe.",
          explain: "Die teks beskryf hoe donker, koud en kosarm die diepsee is, en hoe diere tog daar regkom."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom sluit die skrywer af met die sin oor \"die grootste wilde plek op aarde\"?",
          options: ["Om te wys hoeveel van die diepsee nog onbekend is", "Om lesers te waarsku om nie in die see te swem nie", "Om te wys dat daar geen wilde plekke op land is nie", "Om te verduidelik hoe 'n duikboot gebou word"],
          evidence: "Mense het nog net 'n klein deeltjie van die diepsee gesien.",
          explain: "Die diepsee is reusagtig en mense het nog net 'n klein deeltjie gesien, dus is dit 'n ware wilde plek."
        },
        {
          read: 3, type: "inference",
          q: "Waarvoor gebruik party inkvisse en garnale hul lig?",
          options: ["Om van 'n vyand te ontsnap", "Om kleiner visse te lok", "Om hul pad huis toe te vind", "Om die water warm te maak"],
          evidence: "Party inkvisse en garnale spuit 'n wolk gloeiende vloeistof uit om 'n vyand te verwar terwyl hulle wegswem.",
          explain: "Die gloeiende wolk verwar die vyand, sodat die inkvis of garnaal kan wegswem."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom stuur wetenskaplikes dikwels robotte na die diepsee eerder as duikers?",
          options: ["Die koue en die druk is te gevaarlik vir mense", "Robotte kan beter as mense in die donker ruik", "Duikers maak die diepseediere te maklik bang", "Mense mag volgens die wet nie so diep duik nie"],
          evidence: "In sulke toestande sou 'n mens sonder beskerming nie 'n oomblik oorleef nie.",
          explain: "'n Mens kan nie sonder beskerming in die yskoue water en onder die swaar druk oorleef nie."
        }
      ]
    }
  ]
});
