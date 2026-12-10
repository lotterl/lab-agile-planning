RP.addWorld({
  world: 2,
  name: "Riverbank",
  topic: "Animals and the outdoors nearby",
  passages: [
    {
      id: "w02-a", doodle: "bird",
      title: "The Clever Builder",
      genre: "story",
      paragraphs: [
        "Lerato sat on the riverbank. A small yellow bird landed on a branch above her. It had a piece of grass in its beak.",
        "Lerato kept still and watched. The bird began to weave the grass in and out, like someone sewing. Soon a round nest dangled from the branch, over the water. The wind shook the tree, but the nest did not fall. \"Clever builder,\" Lerato whispered, so softly that the bird did not hear. Then the bird flew off to fetch more grass. Lerato decided to return tomorrow to see the nest again."
      ],
      words: [
        {
          word: "weave",
          pos: "verb",
          def: "to make something by crossing strips over and under",
          distractors: ["to break something into many small pieces", "to carry something from one place to another", "to cover something with a lot of wet mud"],
          context: "The bird began to weave the grass in and out, like someone sewing.",
          gap: "My aunt can ___ a basket from dry reeds."
        },
        {
          word: "dangle",
          pos: "verb",
          def: "to hang down and swing a little",
          distractors: ["to float on top of the water", "to fall down with a loud crash", "to stand up tall and straight"],
          context: "Soon a round nest dangled from the branch, over the water.",
          gap: "Do not let your shoelaces ___, or you may trip."
        },
        {
          word: "whisper",
          pos: "verb",
          def: "to speak in a very soft voice",
          distractors: ["to sing in a very loud voice", "to laugh for a very long time", "to call out for some help"],
          context: "\"Clever builder,\" Lerato whispered, so softly that the bird did not hear.",
          gap: "In the library we ___ so that others can read."
        },
        {
          word: "fetch",
          pos: "verb",
          def: "to go and get something and bring it back",
          distractors: ["to look at something for a long time", "to leave something where you found it", "to put something away in a safe place"],
          context: "Then the bird flew off to fetch more grass.",
          gap: "Please ___ the broom from the back room."
        },
        {
          word: "return",
          pos: "verb",
          def: "to come back to a place",
          distractors: ["to run away from a place", "to forget about a place", "to draw a map of a place"],
          context: "Lerato decided to return tomorrow to see the nest again.",
          gap: "The swallows ___ to our town every summer.",
          parts: "re- (back, again) + turn"
        }
      ],
      questions: [
        {
          read: 1,
          type: "literal",
          q: "Where did Lerato sit?",
          options: ["On the riverbank", "On a low branch", "On the school steps", "On a big rock"],
          evidence: "Lerato sat on the riverbank.",
          explain: "The first sentence says Lerato sat on the riverbank."
        },
        {
          read: 1,
          type: "literal",
          q: "What colour was the bird?",
          options: ["Yellow", "Brown", "Black", "Blue"],
          evidence: "A small yellow bird landed on a branch above her.",
          explain: "The story calls it a small yellow bird."
        },
        {
          read: 1,
          type: "literal",
          q: "What did the bird have in its beak?",
          options: ["A piece of grass", "A small worm", "A dry leaf", "A thin stick"],
          evidence: "It had a piece of grass in its beak.",
          explain: "The story says the bird had a piece of grass in its beak."
        },
        {
          read: 1,
          type: "vocab",
          q: "Lerato \"kept still\". What does this mean?",
          options: ["She did not move", "She did not look", "She went on talking", "She went on walking"],
          evidence: "Lerato kept still and watched.",
          explain: "To keep still means to stay in one place without moving."
        },
        {
          read: 2,
          type: "inference",
          q: "Why did Lerato speak so softly?",
          options: ["She did not want to scare the bird", "She did not want to wake her mother", "She had a very sore throat that day", "She was too tired to speak loudly"],
          evidence: "\"Clever builder,\" Lerato whispered, so softly that the bird did not hear.",
          explain: "She made sure the bird did not hear her, so that it would stay and go on building."
        },
        {
          read: 2,
          type: "inference",
          q: "What does the wind show us about the nest?",
          options: ["The nest was made well", "The nest was too heavy", "The nest was very old", "The nest was full of eggs"],
          evidence: "The wind shook the tree, but the nest did not fall.",
          explain: "The nest stayed on the branch in the wind, so it must be strongly made."
        },
        {
          read: 2,
          type: "sequence",
          q: "What did the bird do last in the story?",
          options: ["It flew off to get more grass", "It landed on a branch", "It began to weave the grass", "It shook the tree"],
          evidence: "Then the bird flew off to fetch more grass.",
          explain: "After the nest was made and the wind blew, the bird flew off for more grass."
        },
        {
          read: 2,
          type: "literal",
          q: "What was under the nest?",
          options: ["The water", "The road", "A fence", "A roof"],
          evidence: "Soon a round nest dangled from the branch, over the water.",
          explain: "The story says the nest dangled over the water."
        },
        {
          read: 3,
          type: "main",
          q: "What is this story mostly about?",
          options: ["A girl who watches a bird build a nest", "A girl who learns how to sew a dress", "A bird that falls into the river", "A storm that breaks a tall tree"],
          evidence: "Lerato kept still and watched.",
          explain: "Most of the story tells what Lerato sees as the bird builds its nest."
        },
        {
          read: 3,
          type: "purpose",
          q: "Why does the author say the bird works \"like someone sewing\"?",
          options: ["To help us picture how the bird builds", "To tell us that Lerato likes to sew", "To show that the bird is very slow", "To explain how to make a shirt"],
          evidence: "The bird began to weave the grass in and out, like someone sewing.",
          explain: "Sewing also goes in and out, so it helps us see how the bird moves the grass."
        },
        {
          read: 3,
          type: "inference",
          q: "Why did the bird need more grass?",
          options: ["The nest was not finished yet", "The nest had fallen down", "The bird wanted to eat it", "The wind blew the nest away"],
          evidence: "Then the bird flew off to fetch more grass.",
          explain: "The bird uses grass to build, so fetching more grass means there is still building to do."
        },
        {
          read: 3,
          type: "inference",
          q: "How does Lerato feel about the bird?",
          options: ["She thinks it is wonderful", "She thinks it is too noisy", "She is a little afraid of it", "She is tired of watching it"],
          evidence: "Lerato decided to return tomorrow to see the nest again.",
          explain: "She calls the bird a clever builder and wants to come back, so she enjoys watching it."
        }
      ]
    },
    {
      id: "w02-b", doodle: "frog",
      title: "From Egg to Frog",
      genre: "info",
      paragraphs: [
        "Listen near a river on a warm, wet evening. You may hear frogs calling. Frogs live close to water because their skin must stay damp.",
        "A frog's life begins in the water. The mother frog lays many soft eggs. After a while, tiny tadpoles hatch from the eggs. A tadpole has a tail and swims like a fish. Slowly it grows four legs, and its tail shrinks away. Now it is a young frog and can hop onto land.",
        "Frogs are useful creatures. They eat insects such as flies and mosquitoes."
      ],
      words: [
        {
          word: "damp",
          pos: "adjective",
          def: "a little bit wet",
          distractors: ["very hot and dry", "soft and warm", "dark and rough"],
          context: "Frogs live close to water because their skin must stay damp.",
          gap: "The washing is still ___, so leave it on the line."
        },
        {
          word: "hatch",
          pos: "verb",
          def: "to come out of an egg",
          distractors: ["to swim under the water", "to fall out of a tree", "to hide from the sun"],
          context: "After a while, tiny tadpoles hatch from the eggs.",
          gap: "The hen sits on her eggs until the chicks ___."
        },
        {
          word: "shrink",
          pos: "verb",
          def: "to become smaller",
          distractors: ["to become longer", "to change colour", "to move faster"],
          context: "Slowly it grows four legs, and its tail shrinks away.",
          gap: "My jersey will ___ if you wash it in hot water."
        },
        {
          word: "creature",
          pos: "noun",
          def: "any living animal",
          distractors: ["any plant near water", "a place where animals sleep", "a sound an animal makes"],
          context: "Frogs are useful creatures.",
          gap: "An owl is a ___ of the night."
        },
        {
          word: "insect",
          pos: "noun",
          def: "a small animal with six legs, like an ant",
          distractors: ["a small animal with fur, like a mouse", "a small plant with flowers, like a daisy", "a large animal with horns, like a cow"],
          context: "They eat insects such as flies and mosquitoes.",
          gap: "A bee is an ___ and it makes honey."
        }
      ],
      questions: [
        {
          read: 1,
          type: "literal",
          q: "When may you hear frogs calling?",
          options: ["On a warm, wet evening", "On a cold, dry morning", "On a hot, sunny afternoon", "On a windy winter night"],
          evidence: "Listen near a river on a warm, wet evening.",
          explain: "The text tells you to listen on a warm, wet evening."
        },
        {
          read: 1,
          type: "literal",
          q: "Where does a frog's life begin?",
          options: ["In the water", "On dry land", "In a tall tree", "Under a rock"],
          evidence: "A frog's life begins in the water.",
          explain: "The text says a frog's life begins in the water."
        },
        {
          read: 1,
          type: "literal",
          q: "What do frogs eat?",
          options: ["Insects", "Grass", "Eggs", "Fish"],
          evidence: "They eat insects such as flies and mosquitoes.",
          explain: "The last sentence says frogs eat insects."
        },
        {
          read: 1,
          type: "vocab",
          q: "The text says \"tiny tadpoles\". What does \"tiny\" mean?",
          options: ["Very small", "Very fast", "Very wet", "Very old"],
          evidence: "After a while, tiny tadpoles hatch from the eggs.",
          explain: "\"Tiny\" means very small. Tadpoles come out of small, soft eggs."
        },
        {
          read: 2,
          type: "inference",
          q: "Why would a frog not live well in a very dry place?",
          options: ["Its skin would dry out", "Its legs would get tired", "It would grow a new tail", "It would be too noisy"],
          evidence: "Frogs live close to water because their skin must stay damp.",
          explain: "A frog's skin must stay damp, and that is hard far from water."
        },
        {
          read: 2,
          type: "inference",
          q: "Why does a tadpole stay in the water at first?",
          options: ["It has a tail but no legs yet", "It is afraid of the mother frog", "It is too heavy to climb out", "It has to look after the eggs"],
          evidence: "A tadpole has a tail and swims like a fish.",
          explain: "At first a tadpole can only swim. It needs legs before it can hop onto land."
        },
        {
          read: 2,
          type: "sequence",
          q: "Which of these comes first in a frog's life?",
          options: ["An egg in the water", "A tadpole with a tail", "A tadpole with four legs", "A young frog on land"],
          evidence: "The mother frog lays many soft eggs.",
          explain: "The eggs come first. Tadpoles hatch from them and later turn into frogs."
        },
        {
          read: 2,
          type: "literal",
          q: "How many legs does a tadpole grow?",
          options: ["Four", "Two", "Six", "Eight"],
          evidence: "Slowly it grows four legs, and its tail shrinks away.",
          explain: "The text says the tadpole grows four legs."
        },
        {
          read: 3,
          type: "main",
          q: "What is this text mostly about?",
          options: ["How a frog grows and lives", "How to catch a frog safely", "Why rivers are full of fish", "Why flies are bad for people"],
          evidence: "A frog's life begins in the water.",
          explain: "Most of the text explains how a frog changes from an egg to a young frog."
        },
        {
          read: 3,
          type: "purpose",
          q: "Why does the author begin with the word \"Listen\"?",
          options: ["To make us feel we are at the river", "To tell us that frogs cannot hear", "To ask us to be quiet in class", "To show that rivers are very loud"],
          evidence: "Listen near a river on a warm, wet evening.",
          explain: "The author speaks to the reader so that we can picture the river and want to read on."
        },
        {
          read: 3,
          type: "inference",
          q: "How is a young frog different from a tadpole?",
          options: ["It has legs and can go on land", "It has a tail and lives in an egg", "It is much smaller and softer", "It swims like a fish all day"],
          evidence: "Now it is a young frog and can hop onto land.",
          explain: "The tadpole grows legs and loses its tail, and then it can hop onto land."
        },
        {
          read: 3,
          type: "inference",
          q: "Why does the author call frogs \"useful\"?",
          options: ["They eat flies and mosquitoes", "They lay a lot of soft eggs", "They call on wet evenings", "They swim as well as fish"],
          evidence: "They eat insects such as flies and mosquitoes.",
          explain: "Straight after calling frogs useful, the author says they eat flies and mosquitoes."
        }
      ]
    },
    {
      id: "w02-c", doodle: "paw",
      title: "Footprints in the Mud",
      genre: "story",
      paragraphs: [
        "It had rained all night. In the morning, Nomsa and her cousin Aiden walked along the muddy riverbank. Suddenly Aiden stopped. \"Look at these strange footprints,\" he said.",
        "The prints were small and round, with five toes. They led down to the water. The cousins followed them silently. Then Nomsa pointed. A brown otter was sitting on a flat rock. It held a crab in its paws and cracked the shell with its teeth.",
        "The otter glanced at the children for just a second. Then it dived and disappeared under the water. \"Nobody will believe us,\" Aiden laughed."
      ],
      words: [
        {
          word: "strange",
          pos: "adjective",
          def: "unusual and not seen before",
          distractors: ["small and easy to miss", "old and nearly gone", "neat and all the same"],
          context: "\"Look at these strange footprints,\" he said.",
          gap: "We heard a ___ noise on the roof and went to look."
        },
        {
          word: "follow",
          pos: "verb",
          def: "to go where someone or something leads",
          distractors: ["to stay far away from something", "to wait in one place for someone", "to jump over the top of something"],
          context: "The cousins followed them silently.",
          gap: "The ducklings ___ their mother to the pond."
        },
        {
          word: "silently",
          pos: "adverb",
          def: "without making any sound",
          distractors: ["without taking any care", "with a lot of splashing", "as fast as possible"],
          context: "The cousins followed them silently.",
          gap: "The cat crept ___ past the sleeping dog.",
          parts: "silent (quiet) + -ly (in this way)"
        },
        {
          word: "glance",
          pos: "verb",
          def: "to look at something quickly",
          distractors: ["to shout at something loudly", "to swim towards something slowly", "to stare at something for a long time"],
          context: "The otter glanced at the children for just a second.",
          gap: "Mr Naidoo will ___ at your work as he walks past."
        },
        {
          word: "disappear",
          pos: "verb",
          def: "to go out of sight",
          distractors: ["to come up for air", "to make a loud splash", "to fall fast asleep"],
          context: "Then it dived and disappeared under the water.",
          gap: "The sun will ___ behind the hills at the end of the day.",
          parts: "dis- (not) + appear (be seen)"
        }
      ],
      questions: [
        {
          read: 1,
          type: "literal",
          q: "Who saw the footprints first?",
          options: ["Aiden", "Nomsa", "The otter", "A teacher"],
          evidence: "\"Look at these strange footprints,\" he said.",
          explain: "Aiden stopped and told Nomsa to look at the footprints."
        },
        {
          read: 1,
          type: "literal",
          q: "How many toes did each print have?",
          options: ["Five", "Two", "Three", "Four"],
          evidence: "The prints were small and round, with five toes.",
          explain: "The story says the prints had five toes."
        },
        {
          read: 1,
          type: "literal",
          q: "What was the otter holding?",
          options: ["A crab", "A fish", "A frog", "A stone"],
          evidence: "It held a crab in its paws and cracked the shell with its teeth.",
          explain: "The story says the otter held a crab in its paws."
        },
        {
          read: 1,
          type: "vocab",
          q: "The otter \"cracked the shell\". What does \"cracked\" mean here?",
          options: ["Broke it open", "Washed it clean", "Threw it away", "Hid it away"],
          evidence: "It held a crab in its paws and cracked the shell with its teeth.",
          explain: "The otter used its teeth to break the hard shell open."
        },
        {
          read: 2,
          type: "inference",
          q: "Why were the footprints easy to see that morning?",
          options: ["The rain had made the ground soft", "The sun had dried out the river", "The cousins had a bright torch", "The otter had very big feet"],
          evidence: "It had rained all night.",
          explain: "Rain makes mud, and feet leave clear prints in soft mud."
        },
        {
          read: 2,
          type: "inference",
          q: "Why did the cousins make no noise as they walked?",
          options: ["They did not want to scare the animal", "They did not want to wake their family", "They were angry with each other", "They were too cold to speak"],
          evidence: "The cousins followed them silently.",
          explain: "They wanted to find the animal that made the prints, and noise could scare it away."
        },
        {
          read: 2,
          type: "sequence",
          q: "What did the otter do just after it looked at the children?",
          options: ["It dived under the water", "It cracked the crab's shell", "It sat on a flat rock", "It walked along the bank"],
          evidence: "Then it dived and disappeared under the water.",
          explain: "The otter glanced at them, and \"then\" it dived under the water."
        },
        {
          read: 2,
          type: "literal",
          q: "Where was the otter sitting?",
          options: ["On a flat rock", "On a wet log", "In the long grass", "Under a bush"],
          evidence: "A brown otter was sitting on a flat rock.",
          explain: "The story says the otter was sitting on a flat rock."
        },
        {
          read: 3,
          type: "main",
          q: "Which is the best summary of this story?",
          options: ["Two cousins find an otter by a river", "Two cousins get lost beside a river", "An otter teaches two children to swim", "A rainy night floods a muddy path"],
          evidence: "The cousins followed them silently.",
          explain: "The cousins find footprints, follow them and see the otter that made them."
        },
        {
          read: 3,
          type: "purpose",
          q: "Why does the author describe the footprints before we see the otter?",
          options: ["To make us wonder what made them", "To teach us how to draw an otter", "To show that the cousins were lost", "To explain why it rained all night"],
          evidence: "The prints were small and round, with five toes.",
          explain: "We get clues about the animal first, so we want to read on and find out what it is."
        },
        {
          read: 3,
          type: "inference",
          q: "Why does Aiden say, \"Nobody will believe us\"?",
          options: ["Seeing an otter is something special", "The cousins often tell lies", "The cousins did not see anything", "Otters come to his house every day"],
          evidence: "\"Nobody will believe us,\" Aiden laughed.",
          explain: "People find it hard to believe unusual things, so seeing the otter must be special."
        },
        {
          read: 3,
          type: "inference",
          q: "What was the otter most likely doing on the rock?",
          options: ["Eating its meal", "Building a nest", "Looking for the cousins", "Sleeping in the sun"],
          evidence: "It held a crab in its paws and cracked the shell with its teeth.",
          explain: "The otter was cracking open a crab, which is what it does before it eats one."
        }
      ]
    }
  ]
});
