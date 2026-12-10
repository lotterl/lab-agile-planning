RP.addWorld({
  world: 7,
  name: "Deep Reef",
  topic: "Oceans and wild places",
  passages: [
    {
      id: "w07-a", doodle: "shell",
      title: "More Than a Puddle",
      genre: "story",
      paragraphs: [
        "The tide was far out when Ayanda's class reached the rocky shore near Kenton-on-Sea. Their guide, Mr Jacobs, pointed to the pools left behind among the rocks. 'Each pool is a small habitat,' he said, 'a home that gives animals everything they need: water, food and places to hide.'",
        "Ayanda wanted to pick everything up, but Mr Jacobs shook his head. 'Many of these animals are fragile, and a sea star's tiny feet can tear if you pull it off its rock. Today we use our eyes, not our hands.' So Ayanda knelt beside a pool, kept still and observed it for ten minutes, writing down each thing she saw. At first the pool looked empty. Then a small crab crept sideways from under a stone. A cautious little fish darted out, looked around, and shot back into the weed, as if it did not trust her shadow.",
        "'Why do they hide so much?' she asked. 'Low tide is a difficult time,' said Mr Jacobs. 'When the sea pulls back, these animals are exposed: nothing covers them, so the hot sun can dry them out and hungry birds can see them. Hiding keeps them cool, wet and safe until the water returns.' He showed her a sea anemone that had pulled in its arms and closed like a fist to hold in water.",
        "When the class packed up, waves were already washing over the lowest rocks. Ayanda had counted eleven different kinds of animals in a pool no bigger than a bath. 'I thought it was just a puddle,' she said. Mr Jacobs laughed. 'Most people do. That is why they walk right past.'"
      ],
      words: [
        {
          word: "habitat",
          pos: "noun",
          def: "the natural home of an animal or plant",
          distractors: ["the food that an animal or plant needs", "a group of animals that travel together", "the time of day when the sea is low"],
          context: "'Each pool is a small habitat,' he said, 'a home that gives animals everything they need: water, food and places to hide.'",
          gap: "A cool, damp forest floor is the natural ___ of many frogs."
        },
        {
          word: "fragile",
          pos: "adjective",
          def: "easily broken or harmed",
          distractors: ["very hard to find", "bright and colourful", "quick to swim away"],
          context: "Many of these animals are fragile, and a sea star's tiny feet can tear if you pull it off its rock.",
          gap: "Wrap the glasses in paper because they are ___ and break easily."
        },
        {
          word: "observe",
          pos: "verb",
          def: "to watch something carefully to learn about it",
          distractors: ["to pick something up and carry it away", "to draw a quick picture of something", "to count something as fast as you can"],
          context: "So Ayanda knelt beside a pool, kept still and observed it for ten minutes, writing down each thing she saw.",
          gap: "The scientist sat quietly to ___ how the birds built their nest.",
          parts: "ob- (towards) + serve (watch, keep)"
        },
        {
          word: "cautious",
          pos: "adjective",
          def: "careful to stay away from danger",
          distractors: ["hungry and looking for food", "brave enough to try anything", "too tired to move very far"],
          context: "A cautious little fish darted out, looked around, and shot back into the weed, as if it did not trust her shadow.",
          gap: "Be ___ when you cross the wet floor so that you do not slip.",
          parts: "caution (care) + -ous (full of)"
        },
        {
          word: "expose",
          pos: "verb",
          def: "to leave something uncovered and unprotected",
          distractors: ["to wash something until it is clean", "to move something to a deeper place", "to make something cooler and wetter"],
          context: "When the sea pulls back, these animals are exposed: nothing covers them, so the hot sun can dry them out and hungry birds can see them.",
          gap: "If you take off your hat, you will ___ your head to the hot sun.",
          parts: "ex- (out) + pose (put)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Where did Ayanda's class go?",
          options: ["To a rocky shore near Kenton-on-Sea", "To a sandy beach near Durban", "To a river mouth near Knysna", "To a fish museum in Kenton-on-Sea"],
          evidence: "The tide was far out when Ayanda's class reached the rocky shore near Kenton-on-Sea.",
          explain: "The first sentence tells us the class reached the rocky shore near Kenton-on-Sea."
        },
        {
          read: 1, type: "literal",
          q: "What rule did Mr Jacobs give the class?",
          options: ["Look at the animals but do not touch them", "Touch the animals but do not move them", "Stay away from the edge of the pools", "Write down only the animals they know"],
          evidence: "Today we use our eyes, not our hands.",
          explain: "Mr Jacobs said they must use their eyes, not their hands, which means looking without touching."
        },
        {
          read: 1, type: "literal",
          q: "How many different kinds of animals did Ayanda count?",
          options: ["Eleven", "Ten", "Seven", "Twelve"],
          evidence: "Ayanda had counted eleven different kinds of animals in a pool no bigger than a bath.",
          explain: "The last paragraph says she counted eleven kinds; ten is the number of minutes she watched."
        },
        {
          read: 1, type: "vocab",
          q: "The fish 'darted out' of the weed. What does 'darted' mean here?",
          options: ["Moved suddenly and quickly", "Floated slowly and lazily", "Jumped high above the water", "Dug down into the sand"],
          evidence: "A cautious little fish darted out, looked around, and shot back into the weed",
          explain: "The fish looked around and then 'shot back', so its movements were sudden and quick."
        },
        {
          read: 2, type: "inference",
          q: "Why did the pool look empty at first?",
          options: ["The animals were hiding out of sight", "The animals had all left with the tide", "The water was too dirty to see through", "Ayanda was looking at the wrong pool"],
          evidence: "Then a small crab crept sideways from under a stone.",
          explain: "The crab came out from under a stone only after Ayanda kept still, so the animals had been there all along, hiding."
        },
        {
          read: 2, type: "inference",
          q: "Why did the little fish shoot back into the weed?",
          options: ["It was not sure that Ayanda's shadow was safe", "It had found some food hidden in the weed", "It was being chased by the small crab", "It wanted to get out of the cold water"],
          evidence: "as if it did not trust her shadow",
          explain: "The text says the fish acted as if it did not trust her shadow, so it went back to hide."
        },
        {
          read: 2, type: "sequence",
          q: "Which of these happened first?",
          options: ["A small crab crept out from under a stone", "Mr Jacobs showed Ayanda a sea anemone", "Small waves washed over the lowest rocks", "Ayanda asked why the animals hide so much"],
          evidence: "At first the pool looked empty. Then a small crab crept sideways from under a stone.",
          explain: "The crab appears in the second paragraph, before Ayanda's question, the sea anemone and the returning waves."
        },
        {
          read: 2, type: "literal",
          q: "Why had the sea anemone closed like a fist?",
          options: ["To hold in water", "To catch a small fish", "To hide from the crab", "To keep itself warm"],
          evidence: "He showed her a sea anemone that had pulled in its arms and closed like a fist to hold in water.",
          explain: "The sentence says the anemone closed up 'to hold in water'."
        },
        {
          read: 3, type: "main",
          q: "Which sentence best sums up the story?",
          options: ["By watching patiently, Ayanda finds a rock pool is full of life", "Ayanda learns the names of eleven different sea animals", "Mr Jacobs warns the class that the sea shore is not safe", "A class collects sea animals to take back to school"],
          evidence: "Ayanda had counted eleven different kinds of animals in a pool no bigger than a bath.",
          explain: "The story is about how much life Ayanda discovers in one small pool once she keeps still and watches."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author end with Mr Jacobs saying, 'That is why they walk right past'?",
          options: ["To show that people miss a lot when they do not look closely", "To show that most people are afraid of rock pools", "To explain why the class had to leave so quickly", "To warn readers not to walk on slippery rocks"],
          evidence: "'I thought it was just a puddle,' she said.",
          explain: "Ayanda also thought the pool was just a puddle, so the ending shows that people who do not look carefully miss what is there."
        },
        {
          read: 3, type: "inference",
          q: "How did Ayanda's thinking change during the visit?",
          options: ["She began to see the pool as a busy home, not a puddle", "She decided that sea animals are too boring to watch", "She stopped being afraid of crabs and small fish", "She realised that she wanted to become a guide"],
          evidence: "'I thought it was just a puddle,' she said.",
          explain: "'I thought' shows her old idea has changed now that she has counted eleven kinds of animals living there."
        },
        {
          read: 3, type: "inference",
          q: "Why are the rock pool animals safer once the tide comes back in?",
          options: ["The water covers them, keeping them wet and hidden", "The waves carry them far out to the deep sea", "The birds are frightened away by the waves", "The water becomes too cold for other animals"],
          evidence: "nothing covers them, so the hot sun can dry them out and hungry birds can see them",
          explain: "At low tide nothing covers the animals, so when the water returns it protects them from the sun and from being seen."
        }
      ]
    },
    {
      id: "w07-b", doodle: "fish",
      title: "Builders of the Reef",
      genre: "info",
      paragraphs: [
        "From a boat, a coral reef can look like a garden of coloured rock. In fact, it is alive. A reef is built by coral polyps, soft animals often smaller than a fingernail. Each polyp is a living organism with a mouth and a ring of tiny arms for catching food.",
        "A polyp does not live alone but in a colony, a group of thousands of polyps joined together. Each polyp uses minerals from sea water to make a hard cup of limestone around its soft body. When polyps die, their cups remain and new polyps build on top. In this way the reef grows gradually: many corals add only a centimetre or two in a year. Over thousands of years, these thin layers become a huge structure of stone, with walls, caves and tunnels.",
        "Corals cannot do this alone. Tiny plant-like living things called algae live inside the polyps. Like plants, the algae use sunlight to make food, which they share with the coral. In return, the coral gives them a safe place to live. This partnership is essential: without the algae, most reef corals would not get enough food to keep building.",
        "Reefs cover only a tiny part of the sea floor, yet about a quarter of all kinds of sea animals depend on them for food or shelter. So warming seas worry scientists. When the water stays too warm for too long, corals push out their algae and turn white. This is called bleaching. A bleached coral is not dead, but it is hungry and weak. If the water cools in time, the algae can return and the coral can recover."
      ],
      words: [
        {
          word: "organism",
          pos: "noun",
          def: "a single living thing",
          distractors: ["a hard piece of rock", "a part of the sea floor", "a kind of sea water"],
          context: "Each polyp is a living organism with a mouth and a ring of tiny arms for catching food.",
          gap: "A tree, a beetle and a person are each a living ___."
        },
        {
          word: "colony",
          pos: "noun",
          def: "a large group of the same animals living together",
          distractors: ["a hard cup that protects a soft animal", "a deep hole in the floor of the sea", "a long trip that animals make each year"],
          context: "A polyp does not live alone but in a colony, a group of thousands of polyps joined together.",
          gap: "A ___ of ants lived together under the paving stone."
        },
        {
          word: "gradual",
          pos: "adjective",
          def: "happening slowly, a little at a time",
          distractors: ["happening suddenly, all at once", "happening only in warm places", "happening deep under the water"],
          context: "In this way the reef grows gradually: many corals add only a centimetre or two in a year.",
          gap: "The change was ___, so nobody noticed it happening from day to day."
        },
        {
          word: "structure",
          pos: "noun",
          def: "something large that has been built from many parts",
          distractors: ["something small that lives inside an animal", "something soft that floats in the sea", "something bright that gives off light"],
          context: "Over thousands of years, these thin layers become a huge structure of stone, with walls, caves and tunnels.",
          gap: "The bridge is a strong steel ___ that took two years to build.",
          parts: "struct (build) + -ure (noun ending)"
        },
        {
          word: "essential",
          pos: "adjective",
          def: "so important that you cannot do without it",
          distractors: ["so small that you can hardly see it", "so unusual that few people know it", "so risky that it should be avoided"],
          context: "This partnership is essential: without the algae, most reef corals would not get enough food to keep building.",
          gap: "Clean water is ___ for every person, plant and animal."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "What are coral polyps?",
          options: ["Small, soft animals", "Small, coloured rocks", "Tiny sea plants", "Pieces of limestone"],
          evidence: "A reef is built by coral polyps, soft animals often smaller than a fingernail.",
          explain: "The text calls coral polyps 'soft animals' that are often smaller than a fingernail."
        },
        {
          read: 1, type: "literal",
          q: "What does each polyp make around its body?",
          options: ["A hard cup of limestone", "A soft ring of algae", "A thin layer of sand", "A small cave of rock"],
          evidence: "to make a hard cup of limestone around its soft body",
          explain: "The second paragraph says each polyp makes a hard cup of limestone around its soft body."
        },
        {
          read: 1, type: "literal",
          q: "What happens to corals when the water stays too warm for too long?",
          options: ["They push out their algae and turn white", "They grow faster and turn bright red", "They break into pieces and float away", "They close their mouths and stop moving"],
          evidence: "When the water stays too warm for too long, corals push out their algae and turn white.",
          explain: "The last paragraph explains that corals push out their algae and turn white, which is called bleaching."
        },
        {
          read: 1, type: "vocab",
          q: "The text describes a 'partnership' between corals and algae. What is a partnership?",
          options: ["Two sides working together and helping each other", "Two sides fighting over the same food", "One side hiding from the other side", "One side taking everything from the other"],
          evidence: "In return, the coral gives them a safe place to live.",
          explain: "The algae share food and 'in return' the coral gives them a home, so each side helps the other."
        },
        {
          read: 2, type: "inference",
          q: "Why would reef corals struggle to grow in deep, dark water?",
          options: ["Their algae need sunlight to make food", "Their limestone cups would be too heavy", "Deep water has no minerals in it", "Deep water is far too warm for them"],
          evidence: "Like plants, the algae use sunlight to make food, which they share with the coral.",
          explain: "The algae need sunlight to make the food they share, so without light the coral would not get enough food."
        },
        {
          read: 2, type: "inference",
          q: "What can you work out about a reef that is many metres thick?",
          options: ["It must be extremely old", "It must be growing quickly", "It must be in cold water", "It must have very few polyps"],
          evidence: "many corals add only a centimetre or two in a year",
          explain: "If corals add only a centimetre or two a year, a reef many metres thick must have taken a very long time to grow."
        },
        {
          read: 2, type: "sequence",
          q: "What happens after polyps die?",
          options: ["Their cups stay, and new polyps build on top", "Their cups melt back into the sea water", "The algae carry the cups to a new place", "The whole colony turns white and weak"],
          evidence: "When polyps die, their cups remain and new polyps build on top.",
          explain: "The text says the cups remain and new polyps build on top of them, which is how the reef grows."
        },
        {
          read: 2, type: "literal",
          q: "What does the coral give the algae?",
          options: ["A safe place to live", "Minerals from the sea", "Sunlight to make food", "A hard cup of limestone"],
          evidence: "In return, the coral gives them a safe place to live.",
          explain: "The third paragraph says that in return for food, the coral gives the algae a safe place to live."
        },
        {
          read: 3, type: "main",
          q: "What is the main idea of this text?",
          options: ["Reefs are slowly built by tiny animals that depend on algae", "Coral reefs are the most colourful places in the sea", "Scientists have found a way to stop corals bleaching", "Algae are more important than any other sea plant"],
          evidence: "A reef is built by coral polyps, soft animals often smaller than a fingernail.",
          explain: "The whole text explains how tiny polyps, helped by algae, slowly build a reef and what happens when that help is lost."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author tell us that about a quarter of all kinds of sea animals depend on reefs?",
          options: ["To show that reefs matter far more than their size suggests", "To show that reefs are too crowded for most animals", "To explain why corals grow so slowly each year", "To prove that reefs cover most of the sea floor"],
          evidence: "Reefs cover only a tiny part of the sea floor, yet about a quarter of all kinds of sea animals depend on them for food or shelter.",
          explain: "The word 'yet' sets the small size of reefs against the many animals that need them, showing how important they are."
        },
        {
          read: 3, type: "inference",
          q: "Why is a bleached coral 'hungry'?",
          options: ["It has lost the algae that share food with it", "Its mouth has been closed by the warm water", "Other sea animals have eaten all its food", "It can no longer take minerals from the sea"],
          evidence: "without the algae, most reef corals would not get enough food to keep building",
          explain: "Bleaching means the coral has pushed out its algae, and without them it does not get enough food."
        },
        {
          read: 3, type: "inference",
          q: "What would most help a bleached coral to recover?",
          options: ["The water becoming cooler again soon", "The water staying warm for longer", "More sea animals coming to shelter there", "New limestone cups forming on top"],
          evidence: "If the water cools in time, the algae can return and the coral can recover.",
          explain: "The text says that if the water cools in time, the algae can return and the coral can recover."
        }
      ]
    },
    {
      id: "w07-c", doodle: "wave",
      title: "The Sardine Run",
      genre: "info",
      paragraphs: [
        "Most winters, between May and July, something astonishing happens off the east coast of South Africa. Millions of sardines, small silver fish, leave the cold waters in the south and swim north towards KwaZulu-Natal. Their shoals can be several kilometres long, and from the air they look like dark clouds moving under the waves. This yearly migration is known as the sardine run.",
        "Sardines prefer cool water. In winter, a narrow band of cool water forms close to the shore, and the fish follow it north like a road. Because the band is so narrow, the sardines are squeezed together between the beach and the warm current further out.",
        "So much food in one place does not go unnoticed. Predators arrive from every direction: dolphins, sharks, seals, whales and seabirds called Cape gannets. The dolphins are the cleverest hunters. Instead of each chasing fish alone, they cooperate: together they circle part of a shoal and push it towards the surface until the sardines form a tight, spinning ball. Then every hunter can feed. Gannets fold back their wings and dive from high above, entering the water like arrows.",
        "In a good year the fish are so abundant that some wash onto the beaches, and people wade in with buckets and nets. In other years, hardly any sardines appear near the shore. The sardine run is a natural phenomenon that scientists still do not fully understand. They are not certain why the fish make this risky journey, and they cannot yet say exactly when or where the shoals will arrive. For a few weeks, though, this coast becomes one of the busiest places in the ocean."
      ],
      words: [
        {
          word: "migration",
          pos: "noun",
          def: "a journey that animals make from one place to another, often every year",
          distractors: ["a place where animals hide from the cold, often under the ground", "a large group of fish that swim closely together, often near the shore", "a way that animals hunt for their food, often in a team"],
          context: "This yearly migration is known as the sardine run.",
          gap: "The long ___ of the swallows takes them from Europe to South Africa.",
          parts: "migrate (move to a new place) + -tion (noun ending)"
        },
        {
          word: "predator",
          pos: "noun",
          def: "an animal that hunts other animals for food",
          distractors: ["an animal that lives only in cool water", "an animal that travels in a large group", "an animal that feeds only on sea plants"],
          context: "Predators arrive from every direction: dolphins, sharks, seals, whales and seabirds called Cape gannets.",
          gap: "A mouse must always watch for a ___ such as an owl."
        },
        {
          word: "cooperate",
          pos: "verb",
          def: "to work together to get something done",
          distractors: ["to swim away as fast as possible", "to wait quietly until others leave", "to try to do better than the others"],
          context: "Instead of each chasing fish alone, they cooperate: together they circle part of a shoal and push it towards the surface until the sardines form a tight, spinning ball.",
          gap: "If we ___, we can clean the whole classroom in ten minutes.",
          parts: "co- (together) + operate (work)"
        },
        {
          word: "abundant",
          pos: "adjective",
          def: "found in very large numbers",
          distractors: ["found only in deep water", "very hard to catch or hold", "much smaller than usual"],
          context: "In a good year the fish are so abundant that some wash onto the beaches, and people wade in with buckets and nets.",
          gap: "After the good rains, grass was ___ and the cattle grew fat."
        },
        {
          word: "phenomenon",
          pos: "noun",
          def: "something unusual or interesting that happens in the world",
          distractors: ["something dangerous that people have made", "something that scientists have fully explained", "something small that nobody has ever seen"],
          context: "The sardine run is a natural phenomenon that scientists still do not fully understand.",
          gap: "A rainbow is a beautiful natural ___ caused by sunlight and rain."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "When does the sardine run usually happen?",
          options: ["Between May and July", "Between July and October", "Between January and March", "Between November and January"],
          evidence: "Most winters, between May and July, something astonishing happens off the east coast of South Africa.",
          explain: "The first sentence says it happens most winters, between May and July."
        },
        {
          read: 1, type: "literal",
          q: "In which direction do the sardines swim?",
          options: ["North, towards KwaZulu-Natal", "South, towards colder water", "West, around the Cape", "East, far out to sea"],
          evidence: "leave the cold waters in the south and swim north towards KwaZulu-Natal",
          explain: "The text says the sardines leave the south and swim north towards KwaZulu-Natal."
        },
        {
          read: 1, type: "literal",
          q: "How do Cape gannets catch sardines?",
          options: ["They dive into the water from high above", "They circle the shoal and push it upwards", "They wade in from the beach with the people", "They wait on the sand for fish to wash up"],
          evidence: "Gannets fold back their wings and dive from high above, entering the water like arrows.",
          explain: "The text says gannets fold back their wings and dive from high above."
        },
        {
          read: 1, type: "vocab",
          q: "The first sentence says 'something astonishing happens'. What does 'astonishing' mean?",
          options: ["Very surprising", "Very dangerous", "Very ordinary", "Very quiet"],
          evidence: "Their shoals can be several kilometres long, and from the air they look like dark clouds moving under the waves.",
          explain: "Shoals several kilometres long that look like dark clouds are an amazing, surprising sight."
        },
        {
          read: 2, type: "inference",
          q: "What would probably happen in a winter when the water near the shore stayed warm?",
          options: ["Few sardines would come close to the shore", "More sardines than usual would wash onto beaches", "The sardines would swim north more quickly", "The dolphins would stop working as a team"],
          evidence: "Sardines prefer cool water.",
          explain: "Sardines follow the band of cool water, so without it they would be unlikely to come close to the shore."
        },
        {
          read: 2, type: "inference",
          q: "Why does pushing the sardines into a tight ball help the hunters?",
          options: ["The fish are packed together and easy to reach", "The fish become too tired to swim at all", "The fish are pushed onto the nearest beach", "The fish are hidden from the other hunters"],
          evidence: "push it towards the surface until the sardines form a tight, spinning ball",
          explain: "A tight ball near the surface keeps many fish in one small space, and the next sentence says every hunter can then feed."
        },
        {
          read: 2, type: "sequence",
          q: "What do the dolphins do first when they hunt together?",
          options: ["They circle part of a shoal", "They dive from high above", "They push the ball to the beach", "They wait for the gannets to arrive"],
          evidence: "together they circle part of a shoal and push it towards the surface",
          explain: "The dolphins first circle part of a shoal, and then push it towards the surface."
        },
        {
          read: 2, type: "literal",
          q: "What squeezes the sardines together near the beach?",
          options: ["The band of cool water is very narrow", "The dolphins chase them towards the sand", "The waves are too strong further out", "The people block their way with nets"],
          evidence: "Because the band is so narrow, the sardines are squeezed together between the beach and the warm current further out.",
          explain: "The text says the sardines are squeezed together because the band of cool water is so narrow."
        },
        {
          read: 3, type: "main",
          q: "Which sentence best sums up the text?",
          options: ["A huge yearly movement of sardines draws many hunters and still puzzles scientists", "Dolphins are the cleverest of all the animals that live in the sea", "People in KwaZulu-Natal catch sardines with buckets and nets every winter", "Scientists now know exactly why sardines swim north each winter"],
          evidence: "The sardine run is a natural phenomenon that scientists still do not fully understand.",
          explain: "The text describes the yearly sardine run, the hunters it attracts and the questions scientists still have about it."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author say the shoals 'look like dark clouds moving under the waves'?",
          options: ["To help the reader picture how enormous the shoals are", "To explain that the sea is stormy during winter", "To show that sardines are darker than other fish", "To warn the reader that the shoals are dangerous"],
          evidence: "Their shoals can be several kilometres long, and from the air they look like dark clouds moving under the waves.",
          explain: "Comparing the shoals to clouds helps us imagine something several kilometres long moving through the sea."
        },
        {
          read: 3, type: "inference",
          q: "Why does the author call the dolphins 'the cleverest hunters'?",
          options: ["They work as a team to gather the fish", "They swim faster than the sharks and seals", "They arrive before any of the other hunters", "They can dive deeper than the gannets can"],
          evidence: "Instead of each chasing fish alone, they cooperate",
          explain: "The dolphins do not hunt alone; they work together to gather the sardines into a ball, which shows planning."
        },
        {
          read: 3, type: "inference",
          q: "What does the last paragraph suggest about the sardine run?",
          options: ["It is hard to predict from one year to the next", "It is slowly getting smaller every single year", "It happens in exactly the same way every year", "It is no longer of much interest to scientists"],
          evidence: "they cannot yet say exactly when or where the shoals will arrive",
          explain: "Some years are good and others are not, and scientists cannot say when or where the shoals will arrive, so it is hard to predict."
        }
      ]
    }
  ]
});
