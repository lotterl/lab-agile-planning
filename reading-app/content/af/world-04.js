RP.addWorld({
  world: 4,
  lang: "af",
  name: "Stormkus",
  topic: "Weer en die natuur",
  passages: [
    {
      id: "w04-a", doodle: "mountain",
      title: "Mis op die berg",
      genre: "story",
      paragraphs: [
        "Vroegoggend het Anika en haar pa die voetpad teen die Drakensberg begin klim. Die lug was blou, en van die eerste rant af was die uitsig oor die vallei pragtig: hulle kon kilometers ver sien.",
        "Teen elfuur het Pa gaan staan. Swaar, grys wolke het agter die pieke begin saampak. \"Daardie wolke dreig om reën te bring,\" het hy gesê. \"Ons moet omdraai.\" Anika was teleurgesteld, want sy wou so graag die waterval sien.",
        "Hulle was skaars op pad terug toe die mis oor die berg rol. Binne minute het die pieke, die bome en selfs die pad voor hulle verdwyn. Anika kon net wit sien.",
        "\"Bly naby my,\" het Pa gesê. \"Die klippe is nat en glad.\" Behoedsaam, tree vir tree, het hulle die geverfde merkers op die rotse gevolg tot by die motor. Toe die eerste druppels val, het Anika geweet haar pa was reg. Die waterval sou vir 'n ander dag moet wag."
      ],
      words: [
        {
          word: "uitsig",
          pos: "selfstandige naamwoord",
          def: "alles wat jy van 'n sekere plek af kan sien",
          distractors: ["alles wat jy in 'n rugsak kan saamdra", "die pad wat jy teen 'n berg moet klim", "die tyd wat jy nodig het om te stap"],
          context: "Die lug was blou, en van die eerste rant af was die uitsig oor die vallei pragtig: hulle kon kilometers ver sien.",
          gap: "Van die boonste verdieping af het jy 'n wonderlike ___ oor die see.",
          parts: "uit + sig (sien)"
        },
        {
          word: "dreig",
          pos: "werkwoord",
          def: "om te lyk asof iets slegs binnekort gaan gebeur",
          distractors: ["om te belowe dat iets lekkers gaan gebeur", "om te vergeet dat iets reeds gebeur het", "om te keer dat iets ooit weer gebeur"],
          context: "\"Daardie wolke dreig om reën te bring,\" het hy gesê.",
          gap: "Die rivier is so vol dat dit ___ om die lae brug te oorstroom."
        },
        {
          word: "teleurgesteld",
          pos: "byvoeglike naamwoord",
          def: "hartseer omdat iets nie gebeur soos jy gehoop het nie",
          distractors: ["bly omdat iets beter gaan as wat jy gedink het", "bang omdat iets jou skielik laat skrik het", "trots omdat jy iets moeiliks reggekry het"],
          context: "Anika was teleurgesteld, want sy wou so graag die waterval sien.",
          gap: "Sipho was ___ toe die wedstryd weens die reën afgestel is."
        },
        {
          word: "verdwyn",
          pos: "werkwoord",
          def: "om weg te raak sodat niemand dit meer kan sien nie",
          distractors: ["om nader te kom sodat almal dit beter kan sien", "om groter te word sodat dit meer plek opneem", "om stil te staan sodat niks daaraan verander nie"],
          context: "Binne minute het die pieke, die bome en selfs die pad voor hulle verdwyn.",
          gap: "As jy suiker in warm tee roer, sal die korreltjies gou ___."
        },
        {
          word: "behoedsaam",
          pos: "bywoord",
          def: "baie versigtig, sodat niks verkeerd loop nie",
          distractors: ["baie vinnig, sodat jy eerste klaar is", "baie hard, sodat almal jou kan hoor", "baie lui, sodat ander die werk moet doen"],
          context: "Behoedsaam, tree vir tree, het hulle die geverfde merkers op die rotse gevolg tot by die motor.",
          gap: "Die verpleegster het die verband ___ van my seer knie afgehaal.",
          parts: "behoed (beskerm) + -saam"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Hoe het die weer gelyk toe Anika en haar pa begin klim het?",
          options: ["Die lug was blou", "Dit het saggies gereën", "Die berg was vol mis", "Die wind het sterk gewaai"],
          evidence: "Die lug was blou, en van die eerste rant af was die uitsig oor die vallei pragtig",
          explain: "Die eerste paragraaf sê die lug was blou toe hulle begin klim het."
        },
        {
          read: 1, type: "literal",
          q: "Wat wou Anika graag sien?",
          options: ["Die waterval", "Die arendnes", "Die ou grot", "Die bergmeer"],
          evidence: "Anika was teleurgesteld, want sy wou so graag die waterval sien.",
          explain: "Die teks sê sy wou so graag die waterval sien."
        },
        {
          read: 1, type: "literal",
          q: "Wat het hulle gevolg om by die motor uit te kom?",
          options: ["Geverfde merkers op die rotse", "Voetspore in die nat modder", "Die geluid van die waterval", "Ligte van die motor se lampe"],
          evidence: "het hulle die geverfde merkers op die rotse gevolg tot by die motor",
          explain: "Die laaste paragraaf sê hulle het die geverfde merkers op die rotse gevolg."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"saampak\" in die sin \"Swaar, grys wolke het agter die pieke begin saampak\"?",
          options: ["Bymekaarkom en al hoe digter word", "Uitmekaar dryf en stadig wegraak", "Van kleur verander en ligter word", "Vinnig oor die vallei wegwaai"],
          evidence: "Swaar, grys wolke het agter die pieke begin saampak.",
          explain: "Die wolke was swaar en grys en het reën gebring, dus het hulle bymekaargekom en digter geword."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom het Pa besluit om om te draai?",
          options: ["Hy het gesien dat slegte weer aan die kom was", "Hy was te moeg om nog verder te klim", "Hy het die pad na die waterval vergeet", "Hy het geweet Anika wou huis toe gaan"],
          evidence: "\"Daardie wolke dreig om reën te bring,\" het hy gesê.",
          explain: "Pa het die swaar wolke gesien en geweet dat dit kon reën, daarom wou hy omdraai."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom moes Anika naby haar pa bly?",
          options: ["In die mis kon sy maklik wegraak of gly", "Haar pa was bang om alleen te stap", "Sy het al die kos in haar rugsak gedra", "Die pad was te smal vir twee mense"],
          evidence: "Binne minute het die pieke, die bome en selfs die pad voor hulle verdwyn.",
          explain: "Hulle kon nie eens die pad sien nie en die klippe was glad, dus was dit veiliger om bymekaar te bly."
        },
        {
          read: 2, type: "sequence",
          q: "Wat het gebeur net nadat hulle begin terugstap het?",
          options: ["Die mis het oor die berg gerol", "Die eerste reëndruppels het geval", "Hulle het by die motor aangekom", "Pa het die grys wolke opgemerk"],
          evidence: "Hulle was skaars op pad terug toe die mis oor die berg rol.",
          explain: "Hulle was pas op pad terug toe die mis kom; die reën en die motor kom eers later."
        },
        {
          read: 2, type: "literal",
          q: "Hoe laat het Pa gaan staan en na die wolke gekyk?",
          options: ["Teen elfuur", "Teen sewe-uur", "Teen eenuur", "Teen drie-uur"],
          evidence: "Teen elfuur het Pa gaan staan.",
          explain: "Die tweede paragraaf begin met die woorde \"Teen elfuur\"."
        },
        {
          read: 3, type: "main",
          q: "Wat is die belangrikste les in hierdie storie?",
          options: ["Op 'n berg is dit wys om betyds vir slegte weer om te draai", "'n Mens moet nooit sonder 'n kaart gaan stap nie", "Watervalle is die mooiste ná 'n swaar reënbui", "Kinders stap vinniger as hul ouers teen 'n berg uit"],
          evidence: "Toe die eerste druppels val, het Anika geweet haar pa was reg.",
          explain: "Pa het betyds omgedraai, en toe die reën kom, het Anika besef dat dit die regte besluit was."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom beskryf die skrywer aan die begin die blou lug en die pragtige uitsig?",
          options: ["Om te wys hoe vinnig die weer op 'n berg kan verander", "Om te wys dat dit die hele dag sonnig gebly het", "Om te verduidelik hoekom Pa nie wou klim nie", "Om te wys dat Anika nie van die berg hou nie"],
          evidence: "Binne minute het die pieke, die bome en selfs die pad voor hulle verdwyn.",
          explain: "Die dag begin helder, maar binne minute is alles toe onder die mis: die weer het baie vinnig verander."
        },
        {
          read: 3, type: "inference",
          q: "Wat wys die storie vir ons oor Anika se pa?",
          options: ["Hy ken die berg en neem nie kanse nie", "Hy hou nie daarvan om te stap nie", "Hy raak maklik bang en verward", "Hy luister nooit na wat Anika wil hê nie"],
          evidence: "\"Bly naby my,\" het Pa gesê.",
          explain: "Pa sien die gevaar betyds, draai om en lei Anika kalm en veilig terug na die motor."
        },
        {
          read: 3, type: "inference",
          q: "Wat beteken die laaste sin, \"Die waterval sou vir 'n ander dag moet wag\"?",
          options: ["Hulle sal op 'n ander dag weer probeer", "Die waterval het in die reën opgedroog", "Anika wil nooit weer die berg klim nie", "Die waterval is te ver om ooit te bereik"],
          evidence: "Die waterval sou vir 'n ander dag moet wag.",
          explain: "Hulle kon nie vandag by die waterval kom nie, maar hulle kan op 'n ander dag weer gaan."
        }
      ]
    },
    {
      id: "w04-b", doodle: "cloud",
      title: "Die Kaapse Dokter",
      genre: "info",
      paragraphs: [
        "Elke somer waai daar 'n kragtige wind oor Kaapstad: die suidoostewind. Dit is so sterk dat dit takke van bome afbreek en mense se hoede wegwaai. Tog het Kapenaars lank gelede vir hierdie wind 'n vriendelike bynaam gegee. Hulle noem dit die Kaapse Dokter.",
        "Hoekom 'n dokter? Oor 'n groot stad hang daar dikwels besoedeling, soos rook en vuil lug van motors en fabrieke. Die suidoos waai hierdie vuil lug weg see toe, en daarna is die lug oor die stad weer skoon en helder. Vroeër het mense geglo dat die wind siektes ook wegwaai.",
        "Die wind bring nog iets mee. Dit stoot vogtige lug, wat baie waterdamp bevat, van die see af teen Tafelberg op. Bo-op die berg is dit kouer. Die waterdamp verander in fyn druppeltjies, en so ontstaan 'n dik, wit wolk wat oor die plat kruin hang. Dit lyk nes 'n doek op 'n tafel, en daarom praat almal van die berg se tafeldoek."
      ],
      words: [
        {
          word: "kragtig",
          pos: "byvoeglike naamwoord",
          def: "baie sterk",
          distractors: ["baie koud", "baie stil", "baie nat"],
          context: "Elke somer waai daar 'n kragtige wind oor Kaapstad: die suidoostewind.",
          gap: "Die trekker se enjin is ___ genoeg om 'n swaar vragmotor uit die modder te sleep.",
          parts: "krag + -ig (vol): vol krag"
        },
        {
          word: "bynaam",
          pos: "selfstandige naamwoord",
          def: "'n ekstra naam wat mense vir iemand of iets gee",
          distractors: ["'n lang storie wat mense oor iemand vertel", "'n kaart wat wys waar iets geleë is", "'n reël wat sê wat mense mag doen"],
          context: "Tog het Kapenaars lank gelede vir hierdie wind 'n vriendelike bynaam gegee.",
          gap: "Almal noem my boetie Vlooi; dit is sy ___ omdat hy so klein en rats is.",
          parts: "by- (ekstra) + naam"
        },
        {
          word: "besoedeling",
          pos: "selfstandige naamwoord",
          def: "vuil stowwe wat die lug, water of grond bederf",
          distractors: ["skoon water wat uit 'n fontein borrel", "koel wind wat saans van die see af waai", "digte mis wat soggens oor 'n vallei hang"],
          context: "Oor 'n groot stad hang daar dikwels besoedeling, soos rook en vuil lug van motors en fabrieke.",
          gap: "Plastiek en olie wat in riviere beland, is 'n ernstige vorm van ___."
        },
        {
          word: "vogtig",
          pos: "byvoeglike naamwoord",
          def: "effens nat; met water daarin",
          distractors: ["baie warm; amper kokend", "heeltemal droog; sonder water", "baie swaar; moeilik om te dra"],
          context: "Dit stoot vogtige lug, wat baie waterdamp bevat, van die see af teen Tafelberg op.",
          gap: "Vee die tafel met 'n ___ lap af, nie met 'n kurkdroë een nie.",
          parts: "vog (nattigheid) + -ig (vol)"
        },
        {
          word: "ontstaan",
          pos: "werkwoord",
          def: "om te begin bestaan",
          distractors: ["om heeltemal weg te raak", "om presies dieselfde te bly", "om vinnig kleiner te word"],
          context: "Die waterdamp verander in fyn druppeltjies, en so ontstaan 'n dik, wit wolk wat oor die plat kruin hang.",
          gap: "Wanneer dit reën terwyl die son skyn, kan daar 'n reënboog ___.",
          parts: "ont- (begin) + staan"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Wat is die Kaapse Dokter?",
          options: ["Die suidoostewind", "'n Berg naby die see", "'n Hospitaal in die stad", "'n Wolk bo-op Tafelberg"],
          evidence: "Elke somer waai daar 'n kragtige wind oor Kaapstad: die suidoostewind.",
          explain: "Die eerste paragraaf sê die suidoostewind se bynaam is die Kaapse Dokter."
        },
        {
          read: 1, type: "literal",
          q: "In watter seisoen waai hierdie wind oor Kaapstad?",
          options: ["In die somer", "In die winter", "In die herfs", "Reg deur die jaar"],
          evidence: "Elke somer waai daar 'n kragtige wind oor Kaapstad",
          explain: "Die teks begin met die woorde \"Elke somer waai daar 'n kragtige wind\"."
        },
        {
          read: 1, type: "literal",
          q: "Waarheen waai die wind die vuil lug?",
          options: ["See toe", "Na die berg se kruin", "Na die fabrieke toe", "Dieper die stad in"],
          evidence: "Die suidoos waai hierdie vuil lug weg see toe",
          explain: "Die tweede paragraaf sê die suidoos waai die vuil lug weg see toe."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"kruin\" in die laaste paragraaf?",
          options: ["Die boonste deel van 'n berg", "Die voet van 'n berg", "'n Diep kloof in 'n berg", "'n Pad wat teen 'n berg uitloop"],
          evidence: "Bo-op die berg is dit kouer.",
          explain: "Die wolk ontstaan bo-op die berg en hang oor die kruin, dus is die kruin die boonste deel."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom het mense die wind 'n \"dokter\" genoem?",
          options: ["Dit laat die stad se lug skoner en gesonder", "Dit waai net naby die stad se hospitale", "Dit is so sag dat siek mense beter slaap", "Dit bring reën wat die plante laat groei"],
          evidence: "Die suidoos waai hierdie vuil lug weg see toe, en daarna is die lug oor die stad weer skoon en helder.",
          explain: "Soos 'n dokter mense gesond maak, maak die wind die stad se lug weer skoon."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom sê die skrywer die bynaam is \"vriendelik\"?",
          options: ["Die naam klink gaaf, al is die wind self wild", "Die wind is altyd sag en baie aangenaam", "Die dokters van Kaapstad het die naam gekies", "Die naam is deur kinders by 'n skool uitgedink"],
          evidence: "Dit is so sterk dat dit takke van bome afbreek en mense se hoede wegwaai.",
          explain: "Die wind breek takke af en waai hoede weg, en tog het dit 'n gawe naam gekry."
        },
        {
          read: 2, type: "sequence",
          q: "Wat gebeur met die waterdamp wanneer die lug bo-op die koue berg kom?",
          options: ["Dit verander in fyn druppeltjies", "Dit waai as rook see toe", "Dit val dadelik as hael", "Dit word warm en droog"],
          evidence: "Die waterdamp verander in fyn druppeltjies",
          explain: "Bo-op die berg is dit kouer, en daar verander die waterdamp in fyn druppeltjies wat 'n wolk vorm."
        },
        {
          read: 2, type: "literal",
          q: "Waar kom die besoedeling oor 'n groot stad vandaan?",
          options: ["Van motors en fabrieke", "Van die see en die strande", "Van wolke bo-op die berg", "Van bome se gebreekte takke"],
          evidence: "soos rook en vuil lug van motors en fabrieke",
          explain: "Die teks noem rook en vuil lug van motors en fabrieke."
        },
        {
          read: 3, type: "main",
          q: "Waaroor gaan hierdie teks hoofsaaklik?",
          options: ["Wat die suidoostewind in Kaapstad doen", "Hoe 'n mens veilig teen Tafelberg uitklim", "Hoekom fabrieke die lug vuil maak", "Hoe dokters lank gelede mense gehelp het"],
          evidence: "Elke somer waai daar 'n kragtige wind oor Kaapstad: die suidoostewind.",
          explain: "Elke paragraaf vertel iets oor die suidoostewind: sy krag, sy bynaam en die tafeldoek."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom begin die tweede paragraaf met die vraag \"Hoekom 'n dokter?\"",
          options: ["Om die leser nuuskierig te maak oor die verduideliking", "Om te wys dat die skrywer self nie die antwoord ken nie", "Om die leser te vra om 'n dokter te gaan sien", "Om te wys dat die bynaam eintlik verkeerd is"],
          evidence: "Hoekom 'n dokter?",
          explain: "Die vraag laat die leser wonder, en die res van die paragraaf gee dan die antwoord."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom noem mense die wolk op Tafelberg 'n \"tafeldoek\"?",
          options: ["Die wolk lê oor die plat berg soos 'n doek oor 'n tafel", "Die wolk is van dieselfde materiaal as 'n doek", "Die mense van Kaapstad eet graag buite op die berg", "Die wolk hou die berg droog wanneer dit reën"],
          evidence: "Dit lyk nes 'n doek op 'n tafel, en daarom praat almal van die berg se tafeldoek.",
          explain: "Tafelberg is plat soos 'n tafel, en die wit wolk hang daaroor soos 'n doek."
        },
        {
          read: 3, type: "inference",
          q: "Wat sal 'n mens waarskynlik op 'n somerdag sonder suidoostewind in die stad opmerk?",
          options: ["Die lug oor die stad is vuiler", "Die lug oor die stad is kouer", "Daar is meer wolke op die berg", "Die see is baie rowwer as gewoonlik"],
          evidence: "Oor 'n groot stad hang daar dikwels besoedeling, soos rook en vuil lug van motors en fabrieke.",
          explain: "Dit is die wind wat die vuil lug wegwaai; sonder die wind bly die besoedeling oor die stad hang."
        }
      ]
    },
    {
      id: "w04-c", doodle: "tree",
      title: "Die boom wat water bêre",
      genre: "info",
      paragraphs: [
        "In die warm noorde van Limpopo staan daar reusagtige bome met dik, grys stamme. Dit is kremetartbome. In die winter is hulle kaal, en dan lyk die takke soos wortels wat in die lug steek. Daarom sê mense soms dat die boom onderstebo staan.",
        "Die kremetart is goed toegerus vir droogte, wanneer dit maande lank nie reën nie. Wanneer dit wel reën, suig die boom baie water op en bêre dit in sy sagte, sponsagtige stam. Dié voorraad water hou die boom aan die lewe totdat dit weer reën. Omdat blare water verloor, laat val die boom ook sy blare in die droë seisoen.",
        "Baie diere is van die kremetart afhanklik. Vlermuise drink snags nektar uit die groot wit blomme, bobbejane eet die vrugte, en voëls maak nes in die takke. 'n Kremetart groei stadig, maar kan meer as duisend jaar oud word. So 'n boom het dus al honderde droë jare oorleef."
      ],
      words: [
        {
          word: "reusagtig",
          pos: "byvoeglike naamwoord",
          def: "baie, baie groot",
          distractors: ["baie, baie oud", "baie, baie droog", "baie, baie skaars"],
          context: "In die warm noorde van Limpopo staan daar reusagtige bome met dik, grys stamme.",
          gap: "Die blouwalvis is 'n ___ dier wat langer as twee busse kan word.",
          parts: "reus + -agtig (soos): soos 'n reus"
        },
        {
          word: "droogte",
          pos: "selfstandige naamwoord",
          def: "'n lang tyd waarin dit nie reën nie",
          distractors: ["'n kort tyd waarin dit baie hard reën", "'n koue nag waarin die grond wit van die ryp is", "'n sterk wind wat stof en sand opwaai"],
          context: "Die kremetart is goed toegerus vir droogte, wanneer dit maande lank nie reën nie.",
          gap: "Ná twee jaar se ___ was die dam leeg en die veld bruin en dor.",
          parts: "droog + -te"
        },
        {
          word: "voorraad",
          pos: "selfstandige naamwoord",
          def: "iets wat jy bêre om later te gebruik",
          distractors: ["iets wat jy weggooi omdat dit oud is", "iets wat jy by 'n buurman gaan leen", "iets wat jy verloor en weer moet soek"],
          context: "Dié voorraad water hou die boom aan die lewe totdat dit weer reën.",
          gap: "Voor die lang staptog het ons 'n ___ kos en water in ons rugsakke gepak."
        },
        {
          word: "afhanklik",
          pos: "byvoeglike naamwoord",
          def: "wat iemand of iets anders nodig het om te kan lewe",
          distractors: ["wat alles heeltemal alleen kan regkry", "wat baie ver van ander af woon", "wat sterker as al die ander is"],
          context: "Baie diere is van die kremetart afhanklik.",
          gap: "'n Pasgebore lammetjie is heeltemal van sy ma se melk ___.",
          parts: "af + hang + -lik: wat van iets anders afhang"
        },
        {
          word: "oorleef",
          pos: "werkwoord",
          def: "om aan die lewe te bly in 'n moeilike tyd",
          distractors: ["om vinniger as al die ander te groei", "om na 'n beter plek toe te trek", "om kos vir die winter weg te steek"],
          context: "So 'n boom het dus al honderde droë jare oorleef.",
          gap: "Sonder water kan 'n mens net 'n paar dae ___.",
          parts: "oor- (verby) + leef"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Waar groei die kremetartbome waarvan die teks vertel?",
          options: ["In die noorde van Limpopo", "Aan die kus van die Wes-Kaap", "Hoog in die Drakensberge", "In die suide van die Vrystaat"],
          evidence: "In die warm noorde van Limpopo staan daar reusagtige bome met dik, grys stamme.",
          explain: "Die eerste sin sê die bome staan in die warm noorde van Limpopo."
        },
        {
          read: 1, type: "literal",
          q: "Waar bêre die kremetart sy water?",
          options: ["In sy stam", "In sy blare", "In sy vrugte", "In sy blomme"],
          evidence: "suig die boom baie water op en bêre dit in sy sagte, sponsagtige stam",
          explain: "Die tweede paragraaf sê die boom bêre die water in sy sagte, sponsagtige stam."
        },
        {
          read: 1, type: "literal",
          q: "Watter diere drink snags nektar uit die blomme?",
          options: ["Vlermuise", "Bobbejane", "Voëls", "Bye"],
          evidence: "Vlermuise drink snags nektar uit die groot wit blomme",
          explain: "Die teks sê vlermuise drink snags nektar uit die groot wit blomme."
        },
        {
          read: 1, type: "vocab",
          q: "Wat beteken \"kaal\" in die sin \"In die winter is hulle kaal\"?",
          options: ["Sonder blare", "Sonder wortels", "Vol vrugte", "Vol voëlneste"],
          evidence: "In die winter is hulle kaal, en dan lyk die takke soos wortels wat in die lug steek.",
          explain: "Die boom laat val sy blare in die droë seisoen, en dan sien 'n mens net die kaal takke."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom help dit die boom om sy blare te laat val?",
          options: ["Die boom verloor dan minder water", "Die boom kry dan meer sonlig", "Die boom groei dan baie vinniger", "Die boom lok dan meer voëls"],
          evidence: "Omdat blare water verloor, laat val die boom ook sy blare in die droë seisoen.",
          explain: "Blare verloor water, dus spaar die boom water wanneer hy sonder blare staan."
        },
        {
          read: 2, type: "inference",
          q: "Hoekom sê mense die boom staan \"onderstebo\"?",
          options: ["Sy kaal takke lyk soos wortels in die lug", "Sy wortels groei regtig bo die grond", "Sy vrugte hang aan die onderkant van die stam", "Sy stam is dunner onder as bo"],
          evidence: "In die winter is hulle kaal, en dan lyk die takke soos wortels wat in die lug steek.",
          explain: "Die kaal takke lyk soos wortels, en dit laat die boom lyk asof hy op sy kop staan."
        },
        {
          read: 2, type: "sequence",
          q: "Wat doen die boom eerste wanneer dit reën?",
          options: ["Hy suig baie water op", "Hy laat val al sy blare", "Hy bêre water in sy stam", "Hy gebruik sy voorraad water"],
          evidence: "Wanneer dit wel reën, suig die boom baie water op en bêre dit in sy sagte, sponsagtige stam.",
          explain: "Die boom suig eers die water op, bêre dit dan in sy stam en gebruik dit later in die droë tyd."
        },
        {
          read: 2, type: "literal",
          q: "Hoe oud kan 'n kremetart word?",
          options: ["Meer as duisend jaar", "Omtrent vyftig jaar", "Net minder as honderd jaar", "Presies tweehonderd jaar"],
          evidence: "'n Kremetart groei stadig, maar kan meer as duisend jaar oud word.",
          explain: "Die laaste paragraaf sê 'n kremetart kan meer as duisend jaar oud word."
        },
        {
          read: 3, type: "main",
          q: "Wat is die hoofgedagte van hierdie teks?",
          options: ["Die kremetart het slim maniere om droë tye deur te kom", "Die kremetart is die mooiste boom in Suid-Afrika", "Vlermuise en bobbejane is gevaarlik vir bome", "Limpopo kry elke jaar minder en minder reën"],
          evidence: "Die kremetart is goed toegerus vir droogte, wanneer dit maande lank nie reën nie.",
          explain: "Die teks verduidelik hoe die boom water bêre en sy blare laat val om droogte deur te kom."
        },
        {
          read: 3, type: "purpose",
          q: "Hoekom het die skrywer die laaste paragraaf oor die diere ingesluit?",
          options: ["Om te wys dat die boom vir ander lewende dinge belangrik is", "Om te wys dat diere die boom se water steel", "Om te verduidelik hoe vlermuise in die donker sien", "Om lesers te waarsku om weg te bly van bobbejane"],
          evidence: "Baie diere is van die kremetart afhanklik.",
          explain: "Die paragraaf wys dat vlermuise, bobbejane en voëls kos en blyplek by die boom kry."
        },
        {
          read: 3, type: "inference",
          q: "Wat sou waarskynlik gebeur as 'n kremetart nie water in sy stam kon bêre nie?",
          options: ["Hy sou in die lang droë tyd doodgaan", "Hy sou sy blare regdeur die jaar hou", "Hy sou baie vinniger begin groei", "Hy sou meer vrugte vir die bobbejane dra"],
          evidence: "Dié voorraad water hou die boom aan die lewe totdat dit weer reën.",
          explain: "Dit is die voorraad water wat die boom aan die lewe hou; daarsonder sou hy nie die droë maande oorleef nie."
        },
        {
          read: 3, type: "inference",
          q: "Hoekom sê die skrywer dat 'n ou kremetart \"honderde droë jare\" oorleef het?",
          options: ["Die boom word baie oud en beleef dus baie droë tye", "Die boom groei net in jare wanneer dit nie reën nie", "Dit het honderde jare laas in Limpopo gereën", "Die boom het honderde jare sonder blare gestaan"],
          evidence: "'n Kremetart groei stadig, maar kan meer as duisend jaar oud word.",
          explain: "'n Boom wat meer as duisend jaar leef, moes in daardie tyd baie droë jare deurkom."
        }
      ]
    }
  ]
});
