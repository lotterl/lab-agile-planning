RP.addWorld({
  world: 1,
  name: "Sunrise Village",
  topic: "Home, family and everyday life",
  passages: [
    {
      id: "w01-a", doodle: "pot",
      title: "Soup for Supper",
      genre: "story",
      paragraphs: [
        "Thabo comes home from school. He is hungry. Gogo is in the kitchen. She stirs a big pot of soup.",
        "First, Thabo washes his hands. Then he puts five bowls on the table. Gogo pours the hot soup into the bowls. \"Be careful, the soup is hot,\" she says. Thabo calls his sisters. Now the whole family can share supper. The soup is delicious, so Thabo eats two bowls."
      ],
      words: [
        {
          word: "stir",
          pos: "verb",
          def: "to mix something by moving a spoon around in it",
          distractors: ["to cut something into small pieces with a knife", "to make something cold by adding ice to it", "to put something away on a high shelf"],
          context: "She stirs a big pot of soup.",
          gap: "Mama uses a spoon to ___ sugar into her tea."
        },
        {
          word: "pour",
          pos: "verb",
          def: "to tip a drink or other liquid out",
          distractors: ["to wipe a table until it is clean", "to carry a heavy thing slowly", "to taste a little bit of food"],
          context: "Gogo pours the hot soup into the bowls.",
          gap: "Please ___ some milk into my cup."
        },
        {
          word: "careful",
          pos: "adjective",
          def: "taking care so that nothing goes wrong",
          distractors: ["moving fast so that you get there first", "feeling glad that the day is over", "making noise so that people look at you"],
          context: "\"Be careful, the soup is hot,\" she says.",
          gap: "Be ___ when you cross the busy road.",
          parts: "care + -ful (full of)"
        },
        {
          word: "share",
          pos: "verb",
          def: "to have or use something with other people",
          distractors: ["to keep something only for yourself", "to throw something into the bin", "to look for something you have lost"],
          context: "Now the whole family can share supper.",
          gap: "Ben and Lwazi ___ one desk in the classroom."
        },
        {
          word: "delicious",
          pos: "adjective",
          def: "tasting very good",
          distractors: ["feeling very cold", "looking very old", "costing too much"],
          context: "The soup is delicious, so Thabo eats two bowls.",
          gap: "Thank you, Aunty. This cake is ___!"
        }
      ],
      questions: [
        {
          read: 1,
          type: "literal",
          q: "Where is Gogo?",
          options: ["In the kitchen", "In the garden", "At the school", "At the shop"],
          evidence: "Gogo is in the kitchen.",
          explain: "The first part of the story tells us that Gogo is in the kitchen."
        },
        {
          read: 1,
          type: "literal",
          q: "What is in the big pot?",
          options: ["Soup", "Rice", "Tea", "Water"],
          evidence: "She stirs a big pot of soup.",
          explain: "The story says Gogo stirs a big pot of soup."
        },
        {
          read: 1,
          type: "literal",
          q: "How many bowls does Thabo put on the table?",
          options: ["Five", "Two", "Three", "Four"],
          evidence: "Then he puts five bowls on the table.",
          explain: "The story says he puts five bowls on the table."
        },
        {
          read: 1,
          type: "vocab",
          q: "The story says \"the whole family\". What does \"whole\" mean here?",
          options: ["All of the family", "Half of the family", "The old people only", "The children only"],
          evidence: "Now the whole family can share supper.",
          explain: "\"Whole\" means all of something, so everyone in the family eats supper."
        },
        {
          read: 2,
          type: "inference",
          q: "Why does Gogo say \"Be careful\"?",
          options: ["She does not want Thabo to get burnt", "She does not want Thabo to eat yet", "She thinks Thabo will break a bowl", "She thinks the soup tastes bad"],
          evidence: "\"Be careful, the soup is hot,\" she says.",
          explain: "Gogo says the soup is hot, and hot soup can burn you."
        },
        {
          read: 2,
          type: "inference",
          q: "How many people will eat supper?",
          options: ["Five people", "Two people", "Three people", "Six people"],
          evidence: "Then he puts five bowls on the table.",
          explain: "Thabo puts out five bowls, one for each person in the family."
        },
        {
          read: 2,
          type: "sequence",
          q: "What does Thabo do first to get ready for supper?",
          options: ["He washes his hands", "He calls his sisters", "He puts out the bowls", "He eats some soup"],
          evidence: "First, Thabo washes his hands.",
          explain: "The word \"First\" shows that washing his hands comes before the other things."
        },
        {
          read: 2,
          type: "literal",
          q: "How many bowls of soup does Thabo eat?",
          options: ["Two", "One", "Three", "Five"],
          evidence: "The soup is delicious, so Thabo eats two bowls.",
          explain: "The last sentence says Thabo eats two bowls."
        },
        {
          read: 3,
          type: "main",
          q: "What is this story mostly about?",
          options: ["A family getting supper ready", "A boy who is late for school", "A girl who learns to cook", "A family going to the shop"],
          evidence: "Now the whole family can share supper.",
          explain: "Thabo and Gogo get the soup and the table ready, and then the family eats."
        },
        {
          read: 3,
          type: "purpose",
          q: "Why does the author tell us that Thabo eats two bowls?",
          options: ["To show how much he likes the soup", "To show that he eats too fast", "To show that the bowls are small", "To show that his sisters are late"],
          evidence: "The soup is delicious, so Thabo eats two bowls.",
          explain: "The word \"so\" tells us he eats two bowls because the soup is delicious."
        },
        {
          read: 3,
          type: "inference",
          q: "What kind of boy is Thabo?",
          options: ["He is helpful", "He is lazy", "He is rude", "He is sad"],
          evidence: "Then he puts five bowls on the table.",
          explain: "Thabo puts out the bowls and calls his sisters, so he helps at home."
        },
        {
          read: 3,
          type: "inference",
          q: "Why does Thabo call his sisters?",
          options: ["The soup is ready to eat", "The soup is all finished", "He wants them to cook", "He wants to go and play"],
          evidence: "Thabo calls his sisters.",
          explain: "He calls them just after Gogo pours the soup, so it is time to eat."
        }
      ]
    },
    {
      id: "w01-b", doodle: "drop",
      title: "Every Drop Counts",
      genre: "info",
      paragraphs: [
        "Water is precious because we need it every day. We drink it, cook with it and wash with it.",
        "You can save water. Turn off the tap while you brush your teeth. Take short showers. Tell an adult if a tap drips. A dripping tap can waste a lot of water. Collect rain in a bucket for the garden. Do these small things every day until they become habits."
      ],
      words: [
        {
          word: "precious",
          pos: "adjective",
          def: "worth a lot and very important",
          distractors: ["cold and very clean", "easy to find anywhere", "old and not needed"],
          context: "Water is precious because we need it every day.",
          gap: "Granny's ring is ___ to her, so she keeps it safe."
        },
        {
          word: "save",
          pos: "verb",
          def: "to use less of something so that it lasts",
          distractors: ["to make something clean with soap", "to give something to a friend", "to break something by mistake"],
          context: "You can save water.",
          gap: "Switch off the lights to ___ power."
        },
        {
          word: "waste",
          pos: "verb",
          def: "to use more of something than you need",
          distractors: ["to clean something until it shines", "to carry something in a bucket", "to pay for something at a shop"],
          context: "A dripping tap can waste a lot of water.",
          gap: "Do not ___ paper. Draw on both sides."
        },
        {
          word: "collect",
          pos: "verb",
          def: "to get things and keep them in one place",
          distractors: ["to tip things out onto the ground", "to count things one by one", "to give things away to others"],
          context: "Collect rain in a bucket for the garden.",
          gap: "We ___ shells in a jar when we go to the beach."
        },
        {
          word: "habit",
          pos: "noun",
          def: "something you do often, without having to think",
          distractors: ["something you do only once, on a special day", "a tool that is used to fix a tap", "a rule that only adults must follow"],
          context: "Do these small things every day until they become habits.",
          gap: "Reading before bed is a good ___."
        }
      ],
      questions: [
        {
          read: 1,
          type: "literal",
          q: "What should you do while you brush your teeth?",
          options: ["Turn off the tap", "Take a shower", "Fill a bucket", "Call an adult"],
          evidence: "Turn off the tap while you brush your teeth.",
          explain: "The text says to turn off the tap while you brush your teeth."
        },
        {
          read: 1,
          type: "literal",
          q: "What can you collect rain in?",
          options: ["A bucket", "A cup", "A pot", "A bath"],
          evidence: "Collect rain in a bucket for the garden.",
          explain: "The text says to collect rain in a bucket."
        },
        {
          read: 1,
          type: "literal",
          q: "Who should you tell if a tap drips?",
          options: ["An adult", "A friend", "A baby", "A teacher"],
          evidence: "Tell an adult if a tap drips.",
          explain: "The text says to tell an adult if a tap drips."
        },
        {
          read: 1,
          type: "vocab",
          q: "What does a tap do when it \"drips\"?",
          options: ["It lets water fall in drops", "It makes the water very hot", "It stops all the water", "It makes a loud noise"],
          evidence: "A dripping tap can waste a lot of water.",
          explain: "A tap that drips lets water fall drop by drop, and that water is lost."
        },
        {
          read: 2,
          type: "inference",
          q: "Why does the text tell you to take short showers?",
          options: ["A short shower uses less water", "A short shower is much warmer", "A short shower gets you cleaner", "A short shower is more fun"],
          evidence: "Take short showers.",
          explain: "This tip comes just after \"You can save water\", so short showers are a way to use less."
        },
        {
          read: 2,
          type: "inference",
          q: "How does a bucket of rain help to save water?",
          options: ["You need less tap water for the garden", "You need less soap to wash your hands", "The rain makes the tap stop dripping", "The rain makes the bucket clean"],
          evidence: "Collect rain in a bucket for the garden.",
          explain: "If you use rain on the garden, you do not need to use water from the tap."
        },
        {
          read: 2,
          type: "sequence",
          q: "What happens if a tap keeps dripping?",
          options: ["A lot of water is lost", "The garden gets water", "The shower gets shorter", "The bucket fills with rain"],
          evidence: "A dripping tap can waste a lot of water.",
          explain: "The text says a dripping tap can waste a lot of water."
        },
        {
          read: 2,
          type: "literal",
          q: "How often do we need water?",
          options: ["Every day", "Once a week", "Only at night", "Only in summer"],
          evidence: "Water is precious because we need it every day.",
          explain: "The first sentence says we need water every day."
        },
        {
          read: 3,
          type: "main",
          q: "What is this text mostly about?",
          options: ["Ways to use less water", "How to fix a broken tap", "Why rain falls from clouds", "How to grow a garden"],
          evidence: "You can save water.",
          explain: "Most of the text gives tips for saving water."
        },
        {
          read: 3,
          type: "purpose",
          q: "Why does the author say that we drink, cook and wash with water?",
          options: ["To show how much we need water", "To show how to cook supper", "To show that water is free", "To show how to wash clothes"],
          evidence: "We drink it, cook with it and wash with it.",
          explain: "These three uses show that we need water for many things each day."
        },
        {
          read: 3,
          type: "inference",
          q: "Sam leaves the tap on while he brushes his teeth. What would the author say?",
          options: ["Sam is wasting water", "Sam is saving water", "Sam has a good habit", "Sam is helping the garden"],
          evidence: "Turn off the tap while you brush your teeth.",
          explain: "The text says to turn the tap off, so leaving it on wastes water."
        },
        {
          read: 3,
          type: "inference",
          q: "What does the author think about saving water?",
          options: ["Anyone can do it in small ways", "Only adults are able to do it", "It is too hard for most people", "It only matters when it rains"],
          evidence: "Do these small things every day until they become habits.",
          explain: "The author calls the tips \"small things\" that you can do every day."
        }
      ]
    },
    {
      id: "w01-c", doodle: "house",
      title: "The Girl at the Gate",
      genre: "story",
      paragraphs: [
        "New neighbours moved in next door. Zinhle saw a girl at the gate. The girl looked shy and did not speak.",
        "Zinhle wanted to welcome her. She took two oranges outside. \"Hello, I am Zinhle,\" she said. She offered the girl an orange. The girl smiled. \"I am Amira,\" she replied quietly. They sat on the step and ate together. Now Zinhle had a new friend."
      ],
      words: [
        {
          word: "neighbour",
          pos: "noun",
          def: "a person who lives near you",
          distractors: ["a person who teaches you", "a person in your family", "a person who sells fruit"],
          context: "New neighbours moved in next door.",
          gap: "Our ___ waters our plants when we are away."
        },
        {
          word: "shy",
          pos: "adjective",
          def: "a bit afraid to talk to new people",
          distractors: ["tired after a very long day", "angry about something unfair", "proud of doing something well"],
          context: "The girl looked shy and did not speak.",
          gap: "Musa felt ___ on his first day at a new school."
        },
        {
          word: "welcome",
          pos: "verb",
          def: "to greet someone in a friendly way",
          distractors: ["to tell someone to go away", "to ask someone for some help", "to race someone to the gate"],
          context: "Zinhle wanted to welcome her.",
          gap: "The teacher stood at the door to ___ the new learners."
        },
        {
          word: "offer",
          pos: "verb",
          def: "to hold something out for someone to take",
          distractors: ["to take something without asking first", "to hide something behind your back", "to drop something onto the ground"],
          context: "She offered the girl an orange.",
          gap: "I will ___ my seat to the old man on the bus."
        },
        {
          word: "reply",
          pos: "verb",
          def: "to say something back as an answer",
          distractors: ["to shout so that everyone can hear", "to say the same thing over and over", "to ask someone a hard question"],
          context: "\"I am Amira,\" she replied quietly.",
          gap: "Did Kayla ___ to your message yet?"
        }
      ],
      questions: [
        {
          read: 1,
          type: "literal",
          q: "Where did Zinhle see the girl?",
          options: ["At the gate", "At the shop", "At the school", "At the park"],
          evidence: "Zinhle saw a girl at the gate.",
          explain: "The story says Zinhle saw a girl at the gate."
        },
        {
          read: 1,
          type: "literal",
          q: "What did Zinhle take outside?",
          options: ["Two oranges", "Two apples", "A ball", "A book"],
          evidence: "She took two oranges outside.",
          explain: "The story says she took two oranges outside."
        },
        {
          read: 1,
          type: "literal",
          q: "What is the new girl's name?",
          options: ["Amira", "Zinhle", "Kayla", "Thandi"],
          evidence: "\"I am Amira,\" she replied quietly.",
          explain: "The new girl says, \"I am Amira.\""
        },
        {
          read: 1,
          type: "vocab",
          q: "The new family moved in \"next door\". What does \"next door\" mean?",
          options: ["In the house beside yours", "In a town far away", "In the same room as you", "In a shop down the road"],
          evidence: "New neighbours moved in next door.",
          explain: "\"Next door\" means the house right beside your own house."
        },
        {
          read: 2,
          type: "inference",
          q: "Why did Zinhle take two oranges?",
          options: ["One for her and one for the girl", "Both of them for her brother", "She was very hungry that day", "She wanted to sell them"],
          evidence: "She offered the girl an orange.",
          explain: "She gave one orange to the girl, and they both ate, so one was for each of them."
        },
        {
          read: 2,
          type: "inference",
          q: "How did the girl feel when Zinhle offered her an orange?",
          options: ["Pleased", "Angry", "Scared", "Bored"],
          evidence: "The girl smiled.",
          explain: "People smile when they are pleased, and the girl smiled."
        },
        {
          read: 2,
          type: "sequence",
          q: "What did Zinhle do just after she said hello?",
          options: ["She offered the girl an orange", "She sat down on the step", "She went back into the house", "She saw a girl at the gate"],
          evidence: "She offered the girl an orange.",
          explain: "Right after Zinhle says hello, the story says she offered the girl an orange."
        },
        {
          read: 2,
          type: "literal",
          q: "Where did the two girls sit?",
          options: ["On the step", "On the grass", "On the gate", "On a bench"],
          evidence: "They sat on the step and ate together.",
          explain: "The story says they sat on the step."
        },
        {
          read: 3,
          type: "main",
          q: "What is this story mostly about?",
          options: ["Making a new friend next door", "Picking oranges from a tree", "Moving to a house far away", "Fixing a broken gate"],
          evidence: "Now Zinhle had a new friend.",
          explain: "Zinhle greets the new girl next door, and by the end they are friends."
        },
        {
          read: 3,
          type: "purpose",
          q: "Why does the author tell us the girl \"did not speak\" at first?",
          options: ["To show she felt unsure at first", "To show she did not like oranges", "To show she was a very rude girl", "To show she could not hear Zinhle"],
          evidence: "The girl looked shy and did not speak.",
          explain: "The sentence says she looked shy, which is why she stayed quiet."
        },
        {
          read: 3,
          type: "inference",
          q: "What kind of person is Zinhle?",
          options: ["Kind and friendly", "Quiet and afraid", "Proud and bossy", "Tired and cross"],
          evidence: "Zinhle wanted to welcome her.",
          explain: "Zinhle wants to welcome the new girl and gives her an orange, which is kind and friendly."
        },
        {
          read: 3,
          type: "inference",
          q: "What will the girls most likely do the next day?",
          options: ["Spend time together again", "Stay away from each other", "Move to another town", "Fight over the oranges"],
          evidence: "Now Zinhle had a new friend.",
          explain: "They are friends now, and friends like to see each other again."
        }
      ]
    }
  ]
});
