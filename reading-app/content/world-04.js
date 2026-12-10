RP.addWorld({
  world: 4,
  name: "Storm Coast",
  topic: "Weather and nature",
  passages: [
    {
      id: "w04-a", doodle: "cloud",
      title: "The Wind Changes",
      genre: "story",
      paragraphs: [
        "Lwazi and his grandfather were mending fishing nets on the beach when the wind suddenly changed. Far out over the sea, a wall of dark cloud began to approach the coast.",
        "\"That storm will be here within the hour,\" said Grandfather quietly. \"We must pull the boat higher up the sand.\" Lwazi felt anxious, for he had never seen the sky turn that colour, and his hands shook as he gripped the rope.",
        "Together they dragged the boat above the high-water mark and tied it down. Then the rain arrived. A fierce wind threw sand against their legs and tore at their jackets, so they ran to find shelter in the old stone boathouse.",
        "Inside, they listened to the waves crashing. Gradually, the noise grew softer, until a thin line of sunlight appeared under the door. Grandfather smiled. \"The sea always tells you what is coming,\" he said, \"if you learn to watch it.\""
      ],
      words: [
        {
          word: "approach",
          pos: "verb",
          def: "to come closer to something",
          distractors: ["to move far away from something", "to stay in exactly the same place", "to fall down on top of something"],
          context: "Far out over the sea, a wall of dark cloud began to approach the coast.",
          gap: "The dog started to bark when it saw a stranger ___ the gate."
        },
        {
          word: "anxious",
          pos: "adjective",
          def: "worried that something bad may happen",
          distractors: ["excited that something fun may happen", "sure that everything will be fine", "sleepy after a long day of work"],
          context: "Lwazi felt anxious, for he had never seen the sky turn that colour, and his hands shook as he gripped the rope.",
          gap: "Mom was ___ when my brother was two hours late and did not phone."
        },
        {
          word: "fierce",
          pos: "adjective",
          def: "very strong and wild",
          distractors: ["very soft and gentle", "very slow and quiet", "very warm and pleasant"],
          context: "A fierce wind threw sand against their legs and tore at their jackets, so they ran to find shelter in the old stone boathouse.",
          gap: "The ___ heat of the fire made everyone step back."
        },
        {
          word: "shelter",
          pos: "noun",
          def: "a place that keeps you safe from bad weather or danger",
          distractors: ["a place where you can buy fresh fish", "a tool that is used to fix a boat", "a path that leads down to the beach"],
          context: "A fierce wind threw sand against their legs and tore at their jackets, so they ran to find shelter in the old stone boathouse.",
          gap: "When the hail started, the hikers took ___ under a big rock."
        },
        {
          word: "gradually",
          pos: "adverb",
          def: "slowly, a little at a time",
          distractors: ["suddenly, all at once", "loudly, with a lot of noise", "never, not even once"],
          context: "Gradually, the noise grew softer, until a thin line of sunlight appeared under the door.",
          gap: "The ice in my glass melted ___ as the afternoon grew warmer.",
          parts: "gradual (step by step) + -ly (in this way)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "What were Lwazi and his grandfather doing when the wind changed?",
          options: ["Mending fishing nets", "Painting the boat", "Catching fish at sea", "Building a boathouse"],
          evidence: "Lwazi and his grandfather were mending fishing nets on the beach when the wind suddenly changed.",
          explain: "The first sentence says they were mending fishing nets on the beach."
        },
        {
          read: 1, type: "literal",
          q: "What did Grandfather say they must do with the boat?",
          options: ["Pull it higher up the sand", "Push it out into the sea", "Turn it over to keep it dry", "Carry it into the boathouse"],
          evidence: "\"We must pull the boat higher up the sand.\"",
          explain: "Grandfather said, \"We must pull the boat higher up the sand.\""
        },
        {
          read: 1, type: "literal",
          q: "Where did they go when the rain and wind arrived?",
          options: ["Into the old stone boathouse", "Under the upturned boat", "Back to Grandfather's house", "Behind some rocks on the beach"],
          evidence: "so they ran to find shelter in the old stone boathouse",
          explain: "The third paragraph says they ran to the old stone boathouse."
        },
        {
          read: 1, type: "vocab",
          q: "What does \"gripped\" mean in the sentence \"his hands shook as he gripped the rope\"?",
          options: ["Held tightly", "Let go of", "Looked at", "Cut through"],
          evidence: "Together they dragged the boat above the high-water mark and tied it down.",
          explain: "Lwazi needed the rope to help drag the boat, so he must have held it tightly."
        },
        {
          read: 2, type: "inference",
          q: "Why did Lwazi's hands shake?",
          options: ["He was afraid of the coming storm", "The rope was too heavy for him", "He was tired from mending nets", "His grandfather had shouted at him"],
          evidence: "Lwazi felt anxious, for he had never seen the sky turn that colour, and his hands shook as he gripped the rope.",
          explain: "Lwazi felt anxious because he had never seen the sky that colour, so his hands shook from fear."
        },
        {
          read: 2, type: "inference",
          q: "Why did they drag the boat above the high-water mark?",
          options: ["So the storm waves could not carry it away", "So that it would dry faster in the sun", "So other fishermen could not use it", "So they could mend its nets more easily"],
          evidence: "Together they dragged the boat above the high-water mark and tied it down.",
          explain: "A storm was coming, so they moved the boat higher than the sea would reach and tied it down to keep it safe."
        },
        {
          read: 2, type: "sequence",
          q: "Which of these happened first?",
          options: ["They tied the boat down", "The rain arrived", "They ran to the boathouse", "Sunlight appeared under the door"],
          evidence: "Together they dragged the boat above the high-water mark and tied it down.",
          explain: "They tied the boat down, then the rain arrived, then they ran to the boathouse, and the sunlight came last."
        },
        {
          read: 2, type: "literal",
          q: "What did they see under the door when the storm was ending?",
          options: ["A thin line of sunlight", "A stream of rainwater", "A pile of blown sand", "A piece of fishing net"],
          evidence: "Gradually, the noise grew softer, until a thin line of sunlight appeared under the door.",
          explain: "The last paragraph says a thin line of sunlight appeared under the door."
        },
        {
          read: 3, type: "main",
          q: "Which title would also fit this story well?",
          options: ["Reading the Signs of the Sea", "The Day the Boat Was Lost", "A Sunny Morning on the Beach", "How to Mend a Fishing Net"],
          evidence: "\"The sea always tells you what is coming,\" he said, \"if you learn to watch it.\"",
          explain: "The story is about seeing the storm coming and getting ready, which Grandfather sums up in his last words."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author end the story with Grandfather's words about the sea?",
          options: ["To show the lesson that Lwazi can learn from the day", "To show that Grandfather is afraid of the sea", "To explain how the boathouse was built long ago", "To tell the reader that storms never end"],
          evidence: "\"The sea always tells you what is coming,\" he said, \"if you learn to watch it.\"",
          explain: "Grandfather's words give the lesson of the story: if you watch the sea carefully, you can be ready."
        },
        {
          read: 3, type: "inference",
          q: "How is Grandfather different from Lwazi in this story?",
          options: ["He stays calm because he knows the sea well", "He is more frightened of the storm than Lwazi", "He does not notice that a storm is coming", "He wants to stay outside in the rain"],
          evidence: "\"That storm will be here within the hour,\" said Grandfather quietly.",
          explain: "Grandfather speaks quietly and knows exactly what to do, while Lwazi is anxious and shaking."
        },
        {
          read: 3, type: "inference",
          q: "What does the thin line of sunlight under the door show?",
          options: ["The storm has passed", "The night has just begun", "The boathouse is on fire", "The door has been broken"],
          evidence: "Gradually, the noise grew softer, until a thin line of sunlight appeared under the door.",
          explain: "The noise grew softer and then the sun came out, which shows that the storm had passed."
        }
      ]
    },
    {
      id: "w04-b", doodle: "bolt",
      title: "Thunder and Lightning",
      genre: "info",
      paragraphs: [
        "On hot summer afternoons, thunderstorms often occur on the Highveld of South Africa. The morning may be clear, but by late afternoon tall, dark clouds have filled the sky.",
        "A thunderstorm begins when warm, damp air rises quickly. High up, the air cools and forms a towering cloud. Inside the cloud, tiny pieces of ice bump against each other and build up electricity. When enough has built up, the cloud will release it as a giant spark. That spark is lightning. It heats the air so fast that the air makes a loud boom, which we call thunder.",
        "Light travels faster than sound, so you see the flash before you hear the thunder. Weather scientists can often predict storms before they arrive. A severe storm can bring strong winds, hail and dangerous lightning, so go indoors when you hear thunder. Avoid open fields and tall trees, because lightning often strikes tall objects."
      ],
      words: [
        {
          word: "occur",
          pos: "verb",
          def: "to happen",
          distractors: ["to end", "to hide", "to break"],
          context: "On hot summer afternoons, thunderstorms often occur on the Highveld of South Africa.",
          gap: "Accidents can ___ when people run on a wet floor."
        },
        {
          word: "release",
          pos: "verb",
          def: "to let something go",
          distractors: ["to hold something tightly", "to look for something lost", "to make something bigger"],
          context: "When enough has built up, the cloud will release it as a giant spark.",
          gap: "Open your hands slowly and ___ the butterfly into the garden."
        },
        {
          word: "predict",
          pos: "verb",
          def: "to say what will happen before it happens",
          distractors: ["to remember what happened long ago", "to stop something from happening", "to watch something while it happens"],
          context: "Weather scientists can often predict storms before they arrive.",
          gap: "Nobody can ___ which team will win the final next week.",
          parts: "pre- (before) + dict (say)"
        },
        {
          word: "severe",
          pos: "adjective",
          def: "very bad or very strong",
          distractors: ["very small or very weak", "very short or very quick", "very pretty or very bright"],
          context: "A severe storm can bring strong winds, hail and dangerous lightning, so go indoors when you hear thunder.",
          gap: "The drought was so ___ that the dam dried up completely."
        },
        {
          word: "avoid",
          pos: "verb",
          def: "to stay away from something",
          distractors: ["to run towards something", "to look closely at something", "to take good care of something"],
          context: "Avoid open fields and tall trees, because lightning often strikes tall objects.",
          gap: "Cyclists should ___ the busy main road and use the quiet path."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "When do thunderstorms often happen on the Highveld?",
          options: ["On hot summer afternoons", "On cold winter mornings", "On cool autumn evenings", "On windy spring nights"],
          evidence: "On hot summer afternoons, thunderstorms often occur on the Highveld of South Africa.",
          explain: "The first sentence says thunderstorms often happen on hot summer afternoons."
        },
        {
          read: 1, type: "literal",
          q: "According to the text, what is lightning?",
          options: ["A giant spark of electricity", "A beam of light from the sun", "A piece of ice that is burning", "A very fast and hot wind"],
          evidence: "When enough has built up, the cloud will release it as a giant spark.",
          explain: "The text says the cloud lets the electricity go as a giant spark, and that spark is lightning."
        },
        {
          read: 1, type: "literal",
          q: "What should you do when you hear thunder?",
          options: ["Go indoors", "Stand under a tree", "Run across a field", "Watch from the roof"],
          evidence: "so go indoors when you hear thunder",
          explain: "The last paragraph tells you to go indoors when you hear thunder."
        },
        {
          read: 1, type: "vocab",
          q: "What does \"towering\" mean in the phrase \"a towering cloud\"?",
          options: ["Very tall", "Very thin", "Very white", "Very slow"],
          evidence: "The morning may be clear, but by late afternoon tall, dark clouds have filled the sky.",
          explain: "The storm clouds are described as tall, and a tower is a tall building, so \"towering\" means very tall."
        },
        {
          read: 2, type: "inference",
          q: "Why is it dangerous to stand under a tall tree in a thunderstorm?",
          options: ["Lightning is likely to strike the tree", "The tree will make the thunder louder", "The tree will stop you seeing the flash", "Rain falls harder under a tall tree"],
          evidence: "Avoid open fields and tall trees, because lightning often strikes tall objects.",
          explain: "Lightning often strikes tall objects, so a tall tree is a likely place for it to hit."
        },
        {
          read: 2, type: "inference",
          q: "A boy sees a flash and hears the boom a few seconds later. What explains this?",
          options: ["Light reaches him faster than sound does", "The thunder started after the lightning ended", "The cloud made two different sparks", "His ears work more slowly than his eyes"],
          evidence: "Light travels faster than sound, so you see the flash before you hear the thunder.",
          explain: "Light travels faster than sound, so the flash reaches you before the sound of the thunder."
        },
        {
          read: 2, type: "sequence",
          q: "What happens just after warm, damp air rises and cools?",
          options: ["It forms a towering cloud", "It makes a loud boom", "It turns into a giant spark", "It falls as strong wind"],
          evidence: "High up, the air cools and forms a towering cloud.",
          explain: "The text says the air rises, cools and then forms a towering cloud."
        },
        {
          read: 2, type: "literal",
          q: "What builds up electricity inside the cloud?",
          options: ["Tiny pieces of ice bumping together", "Warm air mixing with cold rain", "Sunlight shining through the cloud", "Strong winds blowing from the sea"],
          evidence: "Inside the cloud, tiny pieces of ice bump against each other and build up electricity.",
          explain: "The second paragraph says tiny pieces of ice bump against each other and build up electricity."
        },
        {
          read: 3, type: "main",
          q: "What is this text mainly about?",
          options: ["How storms form and how to stay safe", "Why the Highveld has hot summers", "How weather scientists do their work", "Why ice is found inside every cloud"],
          evidence: "A thunderstorm begins when warm, damp air rises quickly.",
          explain: "Most of the text explains how a thunderstorm forms, and the end tells you how to stay safe."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author include the last paragraph?",
          options: ["To help readers stay safe in a storm", "To make readers afraid of the weather", "To show that scientists are often wrong", "To describe how beautiful lightning is"],
          evidence: "A severe storm can bring strong winds, hail and dangerous lightning, so go indoors when you hear thunder.",
          explain: "The last paragraph gives advice, such as going indoors and staying away from tall trees, to keep readers safe."
        },
        {
          read: 3, type: "inference",
          q: "What causes the sound of thunder?",
          options: ["Air heated very quickly by lightning", "Clouds that crash into each other", "Hail that falls on the hard ground", "Wind that blows through tall trees"],
          evidence: "It heats the air so fast that the air makes a loud boom, which we call thunder.",
          explain: "Lightning heats the air so fast that the air makes a loud boom, and that boom is thunder."
        },
        {
          read: 3, type: "inference",
          q: "Why is it useful that scientists can tell when a storm is coming?",
          options: ["People have time to get to a safe place", "People can stop the storm from forming", "People can make the lightning weaker", "People have time to watch from a field"],
          evidence: "Weather scientists can often predict storms before they arrive.",
          explain: "If people know about a storm before it arrives, they have time to go indoors and stay safe."
        }
      ]
    },
    {
      id: "w04-c", doodle: "shell",
      title: "Life in a Rock Pool",
      genre: "info",
      paragraphs: [
        "When the tide goes out along a rocky shore, it leaves small pools of sea water behind. A rock pool looks peaceful, but it is a harsh place to live. The sun heats the water, waves crash in, and hungry birds search for food.",
        "Every creature in the pool has its own way to survive. Limpets, which are sea snails with cone-shaped shells, cling to the rock so tightly that waves cannot wash them away. Sea anemones look like flowers, but they are animals. When the water drops and they are exposed to the air, they pull in their soft arms and close up to stay wet. Small crabs hide in cracks.",
        "When the tide returns, it covers the pool with cool sea water and brings new food. If you visit a rock pool, look closely but leave everything where it is. Even turning over one stone can harm the animals beneath it."
      ],
      words: [
        {
          word: "harsh",
          pos: "adjective",
          def: "very difficult and unpleasant to live in",
          distractors: ["very safe and comfortable to live in", "very quiet and empty all year", "very small and easy to miss"],
          context: "A rock pool looks peaceful, but it is a harsh place to live.",
          gap: "Few plants can grow in the ___ desert, where it almost never rains."
        },
        {
          word: "creature",
          pos: "noun",
          def: "any living animal",
          distractors: ["any kind of rock", "any pool of water", "any green plant"],
          context: "Every creature in the pool has its own way to survive.",
          gap: "A tiny ___ with eight legs ran across the kitchen floor."
        },
        {
          word: "survive",
          pos: "verb",
          def: "to stay alive in a difficult time or place",
          distractors: ["to grow bigger than all the others", "to move to a new and better home", "to catch and eat smaller animals"],
          context: "Every creature in the pool has its own way to survive.",
          gap: "Camels can ___ for many days in the desert without drinking water.",
          parts: "sur- (over, beyond) + vive (live)"
        },
        {
          word: "cling",
          pos: "verb",
          def: "to hold on to something very tightly",
          distractors: ["to jump off something very quickly", "to swim around something in circles", "to break something into small pieces"],
          context: "Limpets, which are sea snails with cone-shaped shells, cling to the rock so tightly that waves cannot wash them away.",
          gap: "The baby monkey will ___ to its mother's back as she jumps from tree to tree."
        },
        {
          word: "exposed",
          pos: "adjective",
          def: "not covered or protected",
          distractors: ["kept warm and dry", "hidden deep under water", "broken into two parts"],
          context: "When the water drops and they are exposed to the air, they pull in their soft arms and close up to stay wet.",
          gap: "Without a hat, the back of his neck was ___ to the hot sun all day.",
          parts: "ex- (out) + pose (put): put out in the open"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "How is a rock pool made?",
          options: ["The tide leaves sea water behind", "Rain fills up the holes in the rocks", "A river runs down onto the beach", "Crabs dig holes in the wet sand"],
          evidence: "When the tide goes out along a rocky shore, it leaves small pools of sea water behind.",
          explain: "The first sentence says the tide goes out and leaves small pools of sea water behind."
        },
        {
          read: 1, type: "literal",
          q: "According to the text, what are limpets?",
          options: ["Sea snails with cone-shaped shells", "Small crabs that hide in cracks", "Animals that look like flowers", "Hungry birds that search for food"],
          evidence: "Limpets, which are sea snails with cone-shaped shells",
          explain: "The text explains that limpets are sea snails with cone-shaped shells."
        },
        {
          read: 1, type: "literal",
          q: "Where do the small crabs hide?",
          options: ["In cracks", "Inside shells", "In the sand", "Under seaweed"],
          evidence: "Small crabs hide in cracks.",
          explain: "The second paragraph says small crabs hide in cracks."
        },
        {
          read: 1, type: "vocab",
          q: "What does \"beneath\" mean in the last sentence?",
          options: ["Under", "Beside", "Above", "Far from"],
          evidence: "Even turning over one stone can harm the animals beneath it.",
          explain: "You only find these animals when you turn the stone over, so they must be under it."
        },
        {
          read: 2, type: "inference",
          q: "Why do sea anemones close up when the water drops?",
          options: ["To stop their soft bodies from drying out", "To hide their food from the small crabs", "To make themselves look like flowers", "To hold on to the rock more tightly"],
          evidence: "they pull in their soft arms and close up to stay wet",
          explain: "The text says they close up to stay wet, which means they are stopping themselves from drying out."
        },
        {
          read: 2, type: "inference",
          q: "Why is it important for limpets to hold on to the rock?",
          options: ["Strong waves could wash them away", "The sun could make them too hot", "Crabs could steal their shells", "The rock gives them food to eat"],
          evidence: "cling to the rock so tightly that waves cannot wash them away",
          explain: "Waves crash into the pool, and holding on tightly means the waves cannot wash the limpets away."
        },
        {
          read: 2, type: "sequence",
          q: "What happens in a rock pool when the tide returns?",
          options: ["Cool sea water and new food come in", "The water in the pool gets hotter", "The animals are left out in the air", "Hungry birds arrive to search for food"],
          evidence: "When the tide returns, it covers the pool with cool sea water and brings new food.",
          explain: "The last paragraph says the returning tide covers the pool with cool sea water and brings new food."
        },
        {
          read: 2, type: "literal",
          q: "What happens to the water in the pool on a sunny day?",
          options: ["The sun heats it", "The sun freezes it", "Birds drink it all", "Crabs make it muddy"],
          evidence: "The sun heats the water, waves crash in, and hungry birds search for food.",
          explain: "The first paragraph says the sun heats the water."
        },
        {
          read: 3, type: "main",
          q: "What is the main idea of this text?",
          options: ["Rock pool animals have clever ways to stay alive", "Rock pools are the safest places in the sea", "Sea anemones are the prettiest sea animals", "The tide is dangerous for people on the shore"],
          evidence: "Every creature in the pool has its own way to survive.",
          explain: "The text describes how limpets, anemones and crabs each have a way of staying alive in a difficult place."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author tell readers to \"leave everything where it is\"?",
          options: ["To protect the animals that live in the pool", "To keep visitors from getting their feet wet", "To stop people from visiting the seaside", "To make sure the stones stay clean and dry"],
          evidence: "Even turning over one stone can harm the animals beneath it.",
          explain: "The author explains that even moving one stone can harm the animals, so leaving things alone protects them."
        },
        {
          read: 3, type: "inference",
          q: "Why does the author say a rock pool \"looks peaceful\" but is not?",
          options: ["Its animals face heat, waves and hungry birds", "Its water is always too deep to see into", "Its animals fight each other all day long", "Its rocks are too slippery to stand on"],
          evidence: "The sun heats the water, waves crash in, and hungry birds search for food.",
          explain: "The pool looks calm, but the animals have to deal with hot sun, crashing waves and hungry birds."
        },
        {
          read: 3, type: "inference",
          q: "Why might the small crabs hide in cracks?",
          options: ["To stay safe from hungry birds and the hot sun", "To look for limpets that they can eat", "To wait for visitors to turn over stones", "To keep away from the cool sea water"],
          evidence: "The sun heats the water, waves crash in, and hungry birds search for food.",
          explain: "Birds are hunting for food and the sun is hot, so a crack is a safe place for a small crab."
        }
      ]
    }
  ]
});
