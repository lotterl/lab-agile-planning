RP.addWorld({
  world: 6,
  name: "Workshop City",
  topic: "Inventions and how things work",
  passages: [
    {
      id: "w06-a", doodle: "gear",
      title: "The Clever Zip",
      genre: "info",
      paragraphs: [
        "You probably use a zip every day, on a jacket or a school bag. A zip is such an ordinary device, a tool made for one simple job, that most people never stop to wonder how it works. Yet it does what buttons and laces never could: it closes a long opening in a single quick movement.",
        "A zip has two rows of tiny teeth. Every tooth has a bump on top and a hollow underneath. The slider, the part you pull, hides a simple mechanism: shaped parts inside it that work together to guide the teeth. Its two channels form the letter Y. As the slider moves up, the channels push the two rows together, so that each bump slips into a hollow in the other row. The teeth lock like hooked fingers.",
        "Pulling the slider down has the opposite effect. A small wedge inside it pushes between the teeth and forces them to separate until the two rows are apart again.",
        "A zip can only function, or do its job properly, when every tooth is in good order. The teeth must be precise: each one exactly the same size and exactly the same distance from the next. If one tooth is bent or missing, the rows cannot lock there and the zip may split open. No wonder the zip, which seems so simple, took inventors many years to get right."
      ],
      words: [
        {
          word: "device",
          pos: "noun",
          def: "a tool or machine made to do a particular job",
          distractors: ["a problem that is very difficult to solve", "a piece of cloth used for making clothes", "a person whose job is to make new things"],
          context: "A zip is such an ordinary device, a tool made for one simple job, that most people never stop to wonder how it works.",
          gap: "A tin opener is a handy ___ that every kitchen should have."
        },
        {
          word: "mechanism",
          pos: "noun",
          def: "the parts inside something that work together to make it do its job",
          distractors: ["the written rules that explain how something should be used", "the strong outer cover that protects something from damage", "the person who is trained to fix something when it breaks"],
          context: "The slider, the part you pull, hides a simple mechanism: shaped parts inside it that work together to guide the teeth.",
          gap: "When Dad opened the back of the clock, we could see the ___ of tiny wheels turning inside."
        },
        {
          word: "separate",
          pos: "verb",
          def: "to move apart, or to make things move apart",
          distractors: ["to join together, or to make things join", "to become bigger, or to make things grow", "to stay still, or to make things stop"],
          context: "A small wedge inside it pushes between the teeth and forces them to separate until the two rows are apart again.",
          gap: "The teacher had to ___ the two friends because they kept talking in class."
        },
        {
          word: "function",
          pos: "verb",
          def: "to work in the correct way",
          distractors: ["to break into small pieces", "to look neat and tidy", "to move from place to place"],
          context: "A zip can only function, or do its job properly, when every tooth is in good order.",
          gap: "The radio will not ___ unless you put new batteries in it."
        },
        {
          word: "precise",
          pos: "adjective",
          def: "exactly right in every detail",
          distractors: ["nearly right but not quite", "very large and very heavy", "bright and easy to see"],
          context: "The teeth must be precise: each one exactly the same size and exactly the same distance from the next.",
          gap: "A chemist must be ___ when measuring medicine, because even a small mistake matters."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "What does every tooth of a zip have?",
          options: ["A bump on top and a hollow underneath", "A hook on each side and a hole in the middle", "A small wedge and a tiny channel", "A sharp point and a metal ring"],
          evidence: "Every tooth has a bump on top and a hollow underneath.",
          explain: "The second paragraph describes each tooth: a bump on top and a hollow underneath."
        },
        {
          read: 1, type: "literal",
          q: "What shape do the two channels inside the slider form?",
          options: ["The letter Y", "The letter V", "The letter X", "The letter T"],
          evidence: "Its two channels form the letter Y.",
          explain: "The text says the slider's two channels form the letter Y."
        },
        {
          read: 1, type: "literal",
          q: "What may happen if one tooth is bent or missing?",
          options: ["The zip may split open.", "The slider may fall off.", "The slider may get stuck.", "The zip may become stiff."],
          evidence: "If one tooth is bent or missing, the rows cannot lock there and the zip may split open.",
          explain: "The last paragraph says that with one bad tooth the rows cannot lock and the zip may split open."
        },
        {
          read: 1, type: "vocab",
          q: "The author calls a zip \"ordinary\". What does \"ordinary\" mean here?",
          options: ["common and not special", "old and nearly worn out", "clever and very new", "cheap and badly made"],
          evidence: "You probably use a zip every day, on a jacket or a school bag.",
          explain: "Zips are things we use every day on many objects, so \"ordinary\" means common and not special."
        },
        {
          read: 2, type: "inference",
          q: "What does the text suggest about closing a long opening with buttons?",
          options: ["It takes several slow, separate movements.", "It is quicker than closing it with a zip.", "It keeps the opening closed more tightly.", "It cannot be done on a jacket or a bag."],
          evidence: "it closes a long opening in a single quick movement",
          explain: "The zip did what buttons \"never could\" by closing in one quick movement, so buttons must need many slower ones."
        },
        {
          read: 2, type: "inference",
          q: "Why would a zip with teeth of slightly different sizes not work well?",
          options: ["The bumps would not fit properly into the hollows.", "The slider would move up and down too quickly.", "The two rows of teeth would become too heavy.", "The wedge in the slider would become blunt."],
          evidence: "each one exactly the same size and exactly the same distance from the next",
          explain: "The teeth lock because each bump fits a hollow, so teeth of the wrong size could not fit together."
        },
        {
          read: 2, type: "sequence",
          q: "As the slider moves up, which of these happens first?",
          options: ["The channels push the two rows of teeth together.", "The wedge forces the pairs of teeth apart.", "Each bump slips into the hollow of another tooth.", "The teeth lock like hooked fingers."],
          evidence: "As the slider moves up, the channels push the two rows together, so that each bump slips into a hollow in the other row.",
          explain: "First the channels push the rows together; only then can the bumps slip into the hollows and lock."
        },
        {
          read: 2, type: "literal",
          q: "Which part makes the teeth come apart when the slider is pulled down?",
          options: ["A small wedge inside the slider", "The two channels in the slider", "The hollow under every tooth", "The bump on top of every tooth"],
          evidence: "A small wedge inside it pushes between the teeth and forces them to separate",
          explain: "The third paragraph says a small wedge inside the slider pushes between the teeth."
        },
        {
          read: 3, type: "main",
          q: "Which sentence best sums up the text?",
          options: ["A slider joins and parts two rows of exactly made teeth.", "Zips are better than buttons and should replace them.", "Zips often break because their teeth are too small.", "The slider is the most expensive part of a zip."],
          evidence: "As the slider moves up, the channels push the two rows together",
          explain: "The text explains how the slider locks and unlocks the teeth, and why the teeth must be exactly made."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author end by saying that the zip took inventors many years to get right?",
          options: ["To show that a simple-looking thing can be hard to make", "To prove that inventors long ago worked too slowly", "To explain why zips cost more than buttons do", "To suggest that zips will soon be replaced"],
          evidence: "No wonder the zip, which seems so simple, took inventors many years to get right.",
          explain: "The ending contrasts how simple a zip seems with how long it took to make one that worked."
        },
        {
          read: 3, type: "inference",
          q: "A zip on a bag will not stay closed at one spot. According to the text, what is the most likely cause?",
          options: ["A tooth at that spot is bent or missing.", "The bag at that spot has faded in the sun.", "The slider was pulled up far too quickly.", "The zip is too long for a school bag."],
          evidence: "If one tooth is bent or missing, the rows cannot lock there",
          explain: "The text says that where a tooth is bent or missing, the rows cannot lock, so the zip opens at that spot."
        },
        {
          read: 3, type: "inference",
          q: "Why do most people \"never stop to wonder\" how a zip works?",
          options: ["Zips are so common that people hardly notice them.", "Zips are far too difficult for people to understand.", "Zips are always hidden on the inside of clothes.", "Most people would rather use buttons and laces."],
          evidence: "A zip is such an ordinary device, a tool made for one simple job, that most people never stop to wonder how it works.",
          explain: "The author says a zip is \"such an ordinary device\" that people do not think about it."
        }
      ]
    },
    {
      id: "w06-b", doodle: "wrench",
      title: "Nine Attempts",
      genre: "story",
      paragraphs: [
        "The tap outside Zinhle's classroom had dripped for months. She put a bucket under it one Friday, and by Monday it was full. \"All that water is wasted,\" she told her friend Yusuf. \"There must be a solution, some way to fix this.\" With the science fair three weeks away, she had found a problem worth solving.",
        "That night she drew her design on an old calendar, a careful plan with measurements. A funnel would catch the drips, a pipe would carry them away, and a large bottle would store the water for the school garden.",
        "She built it from a cooldrink bottle and old hosepipe. The first test was a failure. The system had a flaw: the pipe was almost level, so the water sat still inside it instead of flowing, and it spilled onto her shoes.",
        "Yusuf laughed, but kindly. \"So change it.\" Zinhle decided to modify the model, changing one part instead of starting again. She raised the funnel on two bricks so that the pipe sloped downhill. This time the water ran, but the joint leaked. She sealed it with tape. It leaked again. She tried glue, and then a rubber ring cut from a bicycle tube.",
        "It took nine attempts. \"Most people would have given up after three,\" said Mr Pillay, \"but you chose to persist until it worked.\" The garden's spinach had never looked greener."
      ],
      words: [
        {
          word: "solution",
          pos: "noun",
          def: "a way of fixing a problem",
          distractors: ["a reason for feeling upset", "a waste of something useful", "a prize won in a contest"],
          context: "There must be a solution, some way to fix this.",
          gap: "The bridge was closed, but the driver found a ___: he took the ferry instead.",
          parts: "solve + -tion (makes a noun)"
        },
        {
          word: "design",
          pos: "noun",
          def: "a drawing or plan that shows how something will be made",
          distractors: ["a tool that is used for cutting and joining things", "a test that shows whether something works or not", "a list of the things that somebody needs to buy"],
          context: "That night she drew her design on an old calendar, a careful plan with measurements.",
          gap: "The builder looked closely at the ___ for the new library before the first brick was laid."
        },
        {
          word: "flaw",
          pos: "noun",
          def: "a fault or weakness that stops something from working perfectly",
          distractors: ["a clever part that makes something work better than before", "a bright colour that makes something easy to see", "a strong base that keeps something standing up straight"],
          context: "The system had a flaw: the pipe was almost level, so the water sat still inside it instead of flowing, and it spilled onto her shoes.",
          gap: "The plan had one ___: nobody had checked whether the hall was free that day."
        },
        {
          word: "modify",
          pos: "verb",
          def: "to change something a little to make it better",
          distractors: ["to throw something away and start again", "to copy something exactly as it is", "to hide something so nobody can find it"],
          context: "Zinhle decided to modify the model, changing one part instead of starting again.",
          gap: "We had to ___ the recipe slightly because we had no eggs."
        },
        {
          word: "persist",
          pos: "verb",
          def: "to keep trying even when something is difficult",
          distractors: ["to give up as soon as something goes wrong", "to ask someone else to do a difficult job", "to finish something quickly and carelessly"],
          context: "\"Most people would have given up after three,\" said Mr Pillay, \"but you chose to persist until it worked.\"",
          gap: "If you ___ with your piano practice, the hard song will slowly become easy.",
          parts: "per- (through) + sist (stand)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "How long did it take for the bucket under the tap to fill?",
          options: ["From Friday to Monday", "A single school day", "Exactly three weeks", "Several months"],
          evidence: "She put a bucket under it one Friday, and by Monday it was full.",
          explain: "She put the bucket out on a Friday and it was full by Monday."
        },
        {
          read: 1, type: "literal",
          q: "What was the stored water going to be used for?",
          options: ["The school garden", "Washing hands", "Drinking at break", "Cleaning classrooms"],
          evidence: "a large bottle would store the water for the school garden",
          explain: "Her plan says the bottle would store the water for the school garden."
        },
        {
          read: 1, type: "literal",
          q: "What did Zinhle build her model from?",
          options: ["A cooldrink bottle and old hosepipe", "A plastic bucket and a watering can", "A metal pipe and a brand new tap", "An old calendar and some bricks"],
          evidence: "She built it from a cooldrink bottle and old hosepipe.",
          explain: "The third paragraph names the two things she used: a cooldrink bottle and old hosepipe."
        },
        {
          read: 1, type: "vocab",
          q: "\"The first test was a failure.\" What is a \"failure\"?",
          options: ["something that does not work as hoped", "something that works on the first try", "something that is finished very quickly", "something that costs too much money"],
          evidence: "The first test was a failure.",
          explain: "In the first test the water did not flow and spilled on her shoes, so the test did not work as she hoped."
        },
        {
          read: 2, type: "inference",
          q: "Why did raising the funnel on bricks get the water moving?",
          options: ["The pipe now sloped, so water could run down it.", "The bricks made the funnel much wider than before.", "The tap dripped more slowly from higher up.", "The bottle was now much closer to the garden."],
          evidence: "She raised the funnel on two bricks so that the pipe sloped downhill.",
          explain: "The water sat still when the pipe was level; once the pipe sloped downhill, the water could flow."
        },
        {
          read: 2, type: "inference",
          q: "What does \"Yusuf laughed, but kindly\" tell us about Yusuf?",
          options: ["He found it funny but still wanted her to succeed.", "He thought that her whole idea was foolish.", "He hoped to win the science fair himself.", "He was pleased that her first model had failed."],
          evidence: "Yusuf laughed, but kindly.",
          explain: "He laughs \"kindly\" and then tells her to change it, which shows he is on her side."
        },
        {
          read: 2, type: "sequence",
          q: "Which of these did Zinhle try last to stop the joint from leaking?",
          options: ["A rubber ring cut from a bicycle tube", "A layer of tape around the joint", "Some glue on the joint", "Two bricks under the funnel"],
          evidence: "She tried glue, and then a rubber ring cut from a bicycle tube.",
          explain: "She tried tape first, then glue, \"and then\" the rubber ring, so the ring came last."
        },
        {
          read: 2, type: "literal",
          q: "How many attempts did it take before the model worked?",
          options: ["Nine", "Three", "Seven", "Twelve"],
          evidence: "It took nine attempts.",
          explain: "The last paragraph says it took nine attempts; three is when Mr Pillay says most people would give up."
        },
        {
          read: 3, type: "main",
          q: "What is the main message of this story?",
          options: ["Solving a real problem takes many patient tries.", "School taps should be fixed by the teachers.", "Science fairs are too hard for most learners.", "Old bottles and pipes should be thrown away."],
          evidence: "It took nine attempts.",
          explain: "Zinhle's idea only worked because she kept improving it through nine attempts."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author end the story with the garden's spinach?",
          options: ["To show that her invention really helped the garden", "To show that Zinhle liked gardening more than science", "To explain how spinach should be grown at school", "To show that the dripping tap was finally repaired"],
          evidence: "The garden's spinach had never looked greener.",
          explain: "The green spinach shows that the saved water was reaching the garden, so her idea truly worked."
        },
        {
          read: 3, type: "inference",
          q: "Why did Zinhle think the dripping tap was \"a problem worth solving\"?",
          options: ["Fixing it would save water that could be used.", "It would be the easiest project to build.", "Yusuf had asked her to repair the tap.", "Mr Pillay had set it as homework."],
          evidence: "\"All that water is wasted,\" she told her friend Yusuf.",
          explain: "She was upset that a whole bucket of water was wasted, so saving it mattered to her."
        },
        {
          read: 3, type: "inference",
          q: "What did Mr Pillay admire most about Zinhle?",
          options: ["She kept working after many failures.", "She finished before everyone else.", "She drew a very neat plan.", "She worked without any help."],
          evidence: "\"Most people would have given up after three,\" said Mr Pillay, \"but you chose to persist until it worked.\"",
          explain: "Mr Pillay praises her for not giving up when most people would have."
        }
      ]
    },
    {
      id: "w06-c", doodle: "bulb",
      title: "Light from a Handle",
      genre: "info",
      paragraphs: [
        "Imagine a torch that never needs new batteries and never needs to be plugged into a wall. You simply turn a handle, and it gives light. A wind-up torch is small and portable, so it can be carried easily in a bag or a pocket.",
        "The energy comes from you. When you turn the handle, the movement of your arm is the torch's only source of power. Nothing else feeds it: no fuel, no sunlight and no wall socket.",
        "Inside the torch, the handle turns a set of gears, which make a magnet spin very fast next to a coil of copper wire. Whenever a magnet moves near a coil of wire, an electric current begins to flow in the wire. In this way the torch can generate its own electricity instead of taking it from somewhere else. In other words, it can convert movement energy into electrical energy, changing it from one form to another.",
        "The current then travels to a small rechargeable battery, which stores the energy until the switch is pressed. Finally, the electricity flows through a tiny bulb called an LED, which needs very little power to shine brightly.",
        "Ordinary batteries can go flat at the worst moment. A wind-up torch is more reliable, because it can be trusted to work whenever someone turns the handle. That makes it valuable to campers and families during a power cut."
      ],
      words: [
        {
          word: "portable",
          pos: "adjective",
          def: "easy to carry or move from place to place",
          distractors: ["hard to break, even when it is dropped", "cheap to buy in almost any shop", "able to work without making a noise"],
          context: "A wind-up torch is small and portable, so it can be carried easily in a bag or a pocket.",
          gap: "We took a ___ stove on the camping trip because it fits in a backpack.",
          parts: "port (carry) + -able (can be)"
        },
        {
          word: "source",
          pos: "noun",
          def: "the place or thing that something comes from",
          distractors: ["the amount of something that is left over", "the price that is paid to buy something", "the time at which something comes to an end"],
          context: "When you turn the handle, the movement of your arm is the torch's only source of power.",
          gap: "The river is the village's main ___ of water."
        },
        {
          word: "generate",
          pos: "verb",
          def: "to make or produce something, such as power",
          distractors: ["to save something so it can be used later", "to use something up until none is left", "to measure how much of something there is"],
          context: "In this way the torch can generate its own electricity instead of taking it from somewhere else.",
          gap: "Wind farms use huge turning blades to ___ power for nearby towns."
        },
        {
          word: "convert",
          pos: "verb",
          def: "to change something from one form into another",
          distractors: ["to keep something exactly the same as before", "to carry something from one place to another", "to break something into many small pieces"],
          context: "In other words, it can convert movement energy into electrical energy, changing it from one form to another.",
          gap: "The school plans to ___ the old storeroom into a computer lab.",
          parts: "con- (completely) + vert (turn)"
        },
        {
          word: "reliable",
          pos: "adjective",
          def: "able to be trusted to work well every time",
          distractors: ["likely to stop working without any warning", "able to shine more brightly than others", "costing less money than most other kinds"],
          context: "A wind-up torch is more reliable, because it can be trusted to work whenever someone turns the handle.",
          gap: "Mrs Dlamini's old car is very ___; it has never once broken down.",
          parts: "rely + -able (can be)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Where does a wind-up torch get its energy?",
          options: ["From the person turning the handle", "From a small tank of liquid fuel", "From sunlight falling on the torch", "From a socket in a nearby wall"],
          evidence: "The energy comes from you.",
          explain: "The second paragraph says the energy comes from you, through the movement of your arm."
        },
        {
          read: 1, type: "literal",
          q: "What do the gears make spin very fast?",
          options: ["A magnet", "A coil of copper wire", "The LED bulb", "The battery"],
          evidence: "which make a magnet spin very fast next to a coil of copper wire",
          explain: "The gears spin the magnet; the coil of wire stays next to it."
        },
        {
          read: 1, type: "literal",
          q: "What stores the energy until the switch is pressed?",
          options: ["A small rechargeable battery", "A coil of copper wire", "The set of turning gears", "The tiny bulb called an LED"],
          evidence: "The current then travels to a small rechargeable battery, which stores the energy until the switch is pressed.",
          explain: "The fourth paragraph says the rechargeable battery stores the energy until the switch is pressed."
        },
        {
          read: 1, type: "vocab",
          q: "\"Ordinary batteries can go flat at the worst moment.\" What does \"go flat\" mean here?",
          options: ["run out of power", "become thin and smooth", "fall onto the ground", "get too hot to hold"],
          evidence: "Ordinary batteries can go flat at the worst moment.",
          explain: "The next sentence says a wind-up torch can be trusted to work, so a \"flat\" battery is one with no power left."
        },
        {
          read: 2, type: "inference",
          q: "Why is an LED a good choice of bulb for this torch?",
          options: ["It gives bright light from a small amount of energy.", "It is the cheapest part of the torch to replace.", "It makes the handle of the torch easier to turn.", "It can store extra power to be used later on."],
          evidence: "which needs very little power to shine brightly",
          explain: "The torch only has the energy your arm makes, so a bulb that needs very little power is ideal."
        },
        {
          read: 2, type: "inference",
          q: "Why would this torch be especially useful during a power cut?",
          options: ["It does not depend on electricity from the wall.", "It shines more brightly than the lights of a house.", "It switches itself on when the room gets dark.", "It can power the other machines in a house."],
          evidence: "Nothing else feeds it: no fuel, no sunlight and no wall socket.",
          explain: "The torch needs no wall socket, so it still works when the electricity in the house is off."
        },
        {
          read: 2, type: "sequence",
          q: "In which order does the energy move through the torch?",
          options: ["Handle, gears, magnet and coil, battery, LED", "Handle, battery, gears, magnet and coil, LED", "Battery, handle, gears, LED, magnet and coil", "Gears, handle, LED, battery, magnet and coil"],
          evidence: "The current then travels to a small rechargeable battery, which stores the energy until the switch is pressed.",
          explain: "The handle turns the gears, the gears spin the magnet by the coil, the current goes to the battery, and finally to the LED."
        },
        {
          read: 2, type: "literal",
          q: "When does an electric current begin to flow in a coil of wire?",
          options: ["Whenever a magnet moves near the coil", "Whenever the switch is pressed down", "Whenever the battery is completely full", "Whenever the gears stop turning"],
          evidence: "Whenever a magnet moves near a coil of wire, an electric current begins to flow in the wire.",
          explain: "The third paragraph says a current begins to flow whenever a magnet moves near a coil of wire."
        },
        {
          read: 3, type: "main",
          q: "What is the main idea of this text?",
          options: ["A wind-up torch turns the movement of your arm into light.", "Wind-up torches cost less than ordinary torches do.", "Magnets are the most powerful kind of energy we have.", "Batteries are unsafe and should no longer be used."],
          evidence: "it can convert movement energy into electrical energy",
          explain: "Every paragraph explains a step in how turning the handle becomes electricity and then light."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author begin with the word \"Imagine\"?",
          options: ["To make readers curious about how such a torch works", "To persuade readers to stop using electricity at home", "To show readers that this kind of torch is not real", "To teach readers how ordinary batteries are made"],
          evidence: "Imagine a torch that never needs new batteries and never needs to be plugged into a wall.",
          explain: "The opening describes a surprising torch, which makes us want to read on and find out how it is possible."
        },
        {
          read: 3, type: "inference",
          q: "The torch's battery is empty and nobody turns the handle. What will happen?",
          options: ["It will give no light, as it has no other power.", "It will slowly charge itself from the air.", "It will use sunlight to make its power instead.", "It will shine dimly but will never go out."],
          evidence: "the movement of your arm is the torch's only source of power",
          explain: "Turning the handle is the torch's only source of power, so without it there is no electricity and no light."
        },
        {
          read: 3, type: "inference",
          q: "Why are gears needed between the handle and the magnet?",
          options: ["A hand turns slowly, but the magnet must spin fast.", "The gears store the electricity for later use.", "The gears stop the handle from breaking off.", "The gears keep the magnet cool as it spins."],
          evidence: "which make a magnet spin very fast next to a coil of copper wire",
          explain: "The text says the gears make the magnet spin very fast, much faster than a hand could turn it directly."
        }
      ]
    }
  ]
});
