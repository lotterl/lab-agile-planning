RP.addWorld({
  world: 3,
  name: "Market Town",
  topic: "School, friends and community",
  passages: [
    {
      id: "w03-a", doodle: "ball",
      title: "One More Player",
      genre: "story",
      paragraphs: [
        "On Monday morning, a new girl called Amahle stood at the classroom door. She looked nervous, holding her bag tightly and staring at the floor.",
        "At break, Thabo saw her sitting alone under the tree. He wanted to talk to her, but he began to hesitate. What if she did not want company? He took a quick glance at his friends, who were already kicking a ball.",
        "Then Thabo walked over. \"We need one more player,\" he said. \"We include everyone in our games, so nobody is left out. Do you want to join us?\"",
        "Amahle smiled for the first time that day. She felt relieved that she would not be alone any more. \"I love soccer,\" she said. By the end of break, she had scored two goals."
      ],
      words: [
        {
          word: "nervous",
          pos: "adjective",
          def: "worried and a little afraid",
          distractors: ["tired and ready to sleep", "happy and full of energy", "angry and wanting to shout"],
          context: "She looked nervous, holding her bag tightly and staring at the floor.",
          gap: "Lebo felt ___ before he had to sing in front of the whole school."
        },
        {
          word: "hesitate",
          pos: "verb",
          def: "to stop for a moment because you are not sure",
          distractors: ["to run quickly because you are late", "to laugh loudly because you are happy", "to speak clearly so that people hear"],
          context: "He wanted to talk to her, but he began to hesitate.",
          gap: "If you know the answer, do not ___ - just put up your hand."
        },
        {
          word: "glance",
          pos: "noun",
          def: "a quick look",
          distractors: ["a loud shout", "a long walk", "a friendly wave"],
          context: "He took a quick glance at his friends, who were already kicking a ball.",
          gap: "Mom took one ___ at the clock and saw that we were late."
        },
        {
          word: "include",
          pos: "verb",
          def: "to make someone part of a group",
          distractors: ["to tell someone to go away", "to teach someone a new game", "to make someone wait a long time"],
          context: "\"We include everyone in our games, so nobody is left out.",
          gap: "When you choose teams, remember to ___ the younger children too.",
          parts: "in- (in) + clude (shut): to shut someone in with the group"
        },
        {
          word: "relieved",
          pos: "adjective",
          def: "glad because a worry has gone away",
          distractors: ["sad because a friend has gone away", "cross because a plan went wrong", "sleepy because the day was long"],
          context: "She felt relieved that she would not be alone any more.",
          gap: "Dad was ___ when he found his lost keys in his jacket pocket."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Where did Thabo see Amahle at break?",
          options: ["Sitting alone under the tree", "Standing at the school gate", "Reading in the classroom", "Playing on the soccer field"],
          evidence: "At break, Thabo saw her sitting alone under the tree.",
          explain: "The second paragraph says Thabo saw her sitting alone under the tree."
        },
        {
          read: 1, type: "literal",
          q: "What were Thabo's friends doing at break?",
          options: ["Kicking a ball", "Eating their lunch", "Sitting under a tree", "Talking to the teacher"],
          evidence: "who were already kicking a ball",
          explain: "The text says his friends were already kicking a ball."
        },
        {
          read: 1, type: "literal",
          q: "What did Thabo ask Amahle?",
          options: ["If she wanted to join the game", "If she wanted to share his lunch", "If she liked her new classroom", "If she knew where the field was"],
          evidence: "Do you want to join us?\"",
          explain: "Thabo said they needed one more player and asked, \"Do you want to join us?\""
        },
        {
          read: 1, type: "vocab",
          q: "Thabo wondered, \"What if she did not want company?\" What does \"company\" mean here?",
          options: ["Having other people with you", "A place where people work", "A game played with a ball", "Food to eat at break time"],
          evidence: "At break, Thabo saw her sitting alone under the tree.",
          explain: "Amahle was sitting alone, so \"company\" here means having other people with her."
        },
        {
          read: 2, type: "inference",
          q: "Why did Amahle stare at the floor at the classroom door?",
          options: ["She felt shy in a new place", "She had dropped her bag", "She was looking for her shoes", "She was angry with the class"],
          evidence: "She looked nervous, holding her bag tightly and staring at the floor.",
          explain: "She was new and looked nervous, so staring at the floor shows that she felt shy."
        },
        {
          read: 2, type: "inference",
          q: "Why did Thabo wait before he walked over to Amahle?",
          options: ["He was not sure she wanted company", "He wanted to finish his lunch first", "His friends told him to stay away", "The teacher had called him inside"],
          evidence: "What if she did not want company?",
          explain: "Thabo worried that she might not want company, so he did not go over straight away."
        },
        {
          read: 2, type: "sequence",
          q: "What did Thabo do just before he walked over to Amahle?",
          options: ["He looked quickly at his friends", "He scored two goals in the game", "He stood at the classroom door", "He asked the teacher for a ball"],
          evidence: "He took a quick glance at his friends, who were already kicking a ball.",
          explain: "First he took a quick glance at his friends, and then he walked over."
        },
        {
          read: 2, type: "literal",
          q: "How many goals did Amahle score?",
          options: ["Two", "One", "Three", "Five"],
          evidence: "By the end of break, she had scored two goals.",
          explain: "The last sentence says she had scored two goals by the end of break."
        },
        {
          read: 3, type: "main",
          q: "What is this story mostly about?",
          options: ["A boy who helps a new girl feel welcome", "A team that wins a big soccer match", "A girl who loses her bag at school", "A class that gets a new teacher"],
          evidence: "\"We include everyone in our games, so nobody is left out.",
          explain: "The whole story is about Thabo inviting the new girl to play so that she is not left out."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author tell us that Amahle smiled \"for the first time that day\"?",
          options: ["To show how much Thabo's words meant to her", "To show that she was laughing at Thabo", "To show that the school day was very short", "To show that she did not like soccer"],
          evidence: "Amahle smiled for the first time that day.",
          explain: "She had not smiled all day, so this shows that Thabo's kind words made a big difference."
        },
        {
          read: 3, type: "inference",
          q: "What kind of person is Thabo?",
          options: ["Kind and thoughtful", "Bossy and proud", "Lazy and careless", "Quiet and unfriendly"],
          evidence: "\"We include everyone in our games, so nobody is left out.",
          explain: "Thabo noticed Amahle was alone and invited her to play, which shows that he is kind and thoughtful."
        },
        {
          read: 3, type: "inference",
          q: "How will Amahle most likely feel about school tomorrow?",
          options: ["Happier, because she will not be alone", "Afraid, because the game was too rough", "Bored, because there is nothing to do", "Cross, because nobody spoke to her"],
          evidence: "She felt relieved that she would not be alone any more.",
          explain: "She was relieved not to be alone and enjoyed the game, so she will probably feel happier about school."
        }
      ]
    },
    {
      id: "w03-b", doodle: "basket",
      title: "The Saturday Market",
      genre: "info",
      paragraphs: [
        "Every Saturday morning, the town square fills with colour and noise. This is the day of the local market, where people from the area sell things they have grown or made.",
        "There is a wide variety of goods, from fresh spinach to beaded necklaces and second-hand books. A customer can walk around, look at the prices and choose what to buy. Sometimes a seller lowers the price near closing time, and you get a real bargain.",
        "A market is more than a place to shop. When you buy from a neighbour, your money helps to support a family in your own community. People also stop to greet each other and share news. That is why many towns are proud of their markets."
      ],
      words: [
        {
          word: "local",
          pos: "adjective",
          def: "belonging to the area where you live",
          distractors: ["coming from a country far away", "open only late at night", "costing a lot of money"],
          context: "This is the day of the local market, where people from the area sell things they have grown or made.",
          gap: "We do not travel far to swim, because we use the ___ pool near our house."
        },
        {
          word: "variety",
          pos: "noun",
          def: "many different kinds of things",
          distractors: ["a very small number of things", "things that are all the same", "things that nobody wants"],
          context: "There is a wide variety of goods, from fresh spinach to beaded necklaces and second-hand books.",
          gap: "The garden has a ___ of flowers: red, yellow, white and purple ones."
        },
        {
          word: "customer",
          pos: "noun",
          def: "a person who buys something",
          distractors: ["a person who grows vegetables", "a person who cleans the streets", "a person who teaches at a school"],
          context: "A customer can walk around, look at the prices and choose what to buy.",
          gap: "The baker smiled at the ___ and handed her the warm bread she had paid for."
        },
        {
          word: "bargain",
          pos: "noun",
          def: "something good that you buy for a low price",
          distractors: ["something old that you throw away", "something heavy that you must carry", "something sweet that you eat after lunch"],
          context: "Sometimes a seller lowers the price near closing time, and you get a real bargain.",
          gap: "These shoes were a ___ - they cost half of what I expected to pay."
        },
        {
          word: "support",
          pos: "verb",
          def: "to help someone or something to keep going",
          distractors: ["to hide something from other people", "to count how much something costs", "to ask someone a difficult question"],
          context: "When you buy from a neighbour, your money helps to support a family in your own community.",
          gap: "Our whole class came to the race to ___ Ayesha and cheer for her."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "On which day is the market held?",
          options: ["Saturday", "Sunday", "Monday", "Friday"],
          evidence: "Every Saturday morning, the town square fills with colour and noise.",
          explain: "The first sentence says the square fills up every Saturday morning."
        },
        {
          read: 1, type: "literal",
          q: "Where in the town is the market held?",
          options: ["In the town square", "In the school hall", "Next to the river", "Inside a big shop"],
          evidence: "Every Saturday morning, the town square fills with colour and noise.",
          explain: "The text says it is the town square that fills with colour and noise."
        },
        {
          read: 1, type: "literal",
          q: "What do the sellers at the market sell?",
          options: ["Things they have grown or made", "Things from shops in big cities", "Only fruit and vegetables", "Only books and necklaces"],
          evidence: "where people from the area sell things they have grown or made",
          explain: "The first paragraph says people sell things they have grown or made."
        },
        {
          read: 1, type: "vocab",
          q: "What does the word \"goods\" mean in the second paragraph?",
          options: ["Things that are for sale", "People who are kind", "Places where you can sit", "Songs that people sing"],
          evidence: "There is a wide variety of goods, from fresh spinach to beaded necklaces and second-hand books.",
          explain: "Spinach, necklaces and books are given as examples of goods, and they are all things for sale."
        },
        {
          read: 2, type: "inference",
          q: "Why might a seller lower the price near closing time?",
          options: ["To sell what is left before going home", "To make the customers go away", "To show that the goods are bad", "To make the market stay open longer"],
          evidence: "Sometimes a seller lowers the price near closing time, and you get a real bargain.",
          explain: "The market is about to close, so a lower price helps the seller to sell what is left."
        },
        {
          read: 2, type: "inference",
          q: "Why does the square fill with \"colour and noise\" on market day?",
          options: ["Many people and goods are there", "A band plays there every week", "The square is being painted", "Cars drive through it all day"],
          evidence: "There is a wide variety of goods, from fresh spinach to beaded necklaces and second-hand books.",
          explain: "All the different goods bring colour, and the people buying and selling bring noise."
        },
        {
          read: 2, type: "sequence",
          q: "What happens when you buy something from a neighbour at the market?",
          options: ["Your money helps a family nearby", "The neighbour must close the stall", "The price of the goods goes up", "You have to greet all the sellers"],
          evidence: "When you buy from a neighbour, your money helps to support a family in your own community.",
          explain: "The text says that buying from a neighbour means your money helps a family in your community."
        },
        {
          read: 2, type: "literal",
          q: "Besides shopping, what do people do at the market?",
          options: ["Greet each other and share news", "Play soccer and other games", "Learn to read and write", "Plant spinach and tomatoes"],
          evidence: "People also stop to greet each other and share news.",
          explain: "The last paragraph says people stop to greet each other and share news."
        },
        {
          read: 3, type: "main",
          q: "What is the main idea of this text?",
          options: ["A market is good for a community in many ways", "Markets are cheaper than all other shops", "Spinach is the best thing to buy on Saturday", "Town squares are too noisy on weekends"],
          evidence: "A market is more than a place to shop.",
          explain: "The text explains that a market is a place to shop, to help neighbours and to meet people."
        },
        {
          read: 3, type: "purpose",
          q: "Why did the author write this text?",
          options: ["To explain why a market matters to a town", "To tell a funny story about a seller", "To teach readers how to grow vegetables", "To warn people about high prices"],
          evidence: "That is why many towns are proud of their markets.",
          explain: "The author describes the market and gives reasons why towns are proud of their markets."
        },
        {
          read: 3, type: "inference",
          q: "What does the author mean by \"A market is more than a place to shop\"?",
          options: ["It also brings people together", "It is bigger than a shopping centre", "It sells more than any other shop", "It stays open longer than shops do"],
          evidence: "People also stop to greet each other and share news.",
          explain: "After this sentence the author talks about helping neighbours and greeting each other, so the market brings people together."
        },
        {
          read: 3, type: "inference",
          q: "Who would most likely have a stall at this market?",
          options: ["A woman who grows tomatoes nearby", "A factory owner from another country", "A man who has nothing to sell", "A visitor who is only passing through"],
          evidence: "where people from the area sell things they have grown or made",
          explain: "The sellers are people from the area who sell what they have grown or made."
        }
      ]
    },
    {
      id: "w03-c", doodle: "book",
      title: "Saving the Library",
      genre: "story",
      paragraphs: [
        "After a week of heavy rain, the roof of the community library began to leak. Many books were damaged, with wet pages and torn covers. Mrs Naidoo, the librarian, looked very sad.",
        "\"We can help,\" said Zinhle. She asked her friends to volunteer on Saturday. Nobody would be paid, but twelve children came anyway.",
        "Zinhle helped to organise the work so that everyone had a job. One group dried the wet books in the sun. Another group packed the dry books back on the shelves.",
        "When neighbours heard about it, they began to donate books from their own homes. Soon the shelves were full again. Mrs Naidoo was so grateful that she thanked every child by name. \"This library belongs to all of us,\" she said."
      ],
      words: [
        {
          word: "damaged",
          pos: "adjective",
          def: "broken or spoiled",
          distractors: ["new and clean", "lost or hidden", "old but useful"],
          context: "Many books were damaged, with wet pages and torn covers.",
          gap: "The phone was ___ when it fell into the water, and now it will not switch on."
        },
        {
          word: "volunteer",
          pos: "verb",
          def: "to offer to do a job without being paid",
          distractors: ["to do a job only for money", "to refuse to do any work", "to tell other people what to do"],
          context: "She asked her friends to volunteer on Saturday.",
          gap: "Every year, parents ___ to paint the classrooms for free."
        },
        {
          word: "organise",
          pos: "verb",
          def: "to plan something so that it works well",
          distractors: ["to stop something before it starts", "to forget something very quickly", "to break something into small pieces"],
          context: "Zinhle helped to organise the work so that everyone had a job.",
          gap: "Our teacher will ___ the sports day and decide who runs in each race."
        },
        {
          word: "donate",
          pos: "verb",
          def: "to give something to help others",
          distractors: ["to sell something at a high price", "to take something without asking", "to keep something safe for yourself"],
          context: "When neighbours heard about it, they began to donate books from their own homes.",
          gap: "We will ___ our old toys to the children's home in town.",
          parts: "don (give) + -ate (verb ending)"
        },
        {
          word: "grateful",
          pos: "adjective",
          def: "feeling thankful",
          distractors: ["feeling hungry", "feeling bored", "feeling cross"],
          context: "Mrs Naidoo was so grateful that she thanked every child by name.",
          gap: "I was ___ to my sister for helping me with my homework.",
          parts: "grate (thanks) + -ful (full of)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "What happened to the library roof?",
          options: ["It began to leak", "It was painted", "It blew away", "It caught fire"],
          evidence: "After a week of heavy rain, the roof of the community library began to leak.",
          explain: "The first sentence says the roof began to leak after a week of heavy rain."
        },
        {
          read: 1, type: "literal",
          q: "How many children came to help on Saturday?",
          options: ["Twelve", "Two", "Ten", "Twenty"],
          evidence: "Nobody would be paid, but twelve children came anyway.",
          explain: "The text says twelve children came anyway."
        },
        {
          read: 1, type: "literal",
          q: "Who is Mrs Naidoo?",
          options: ["The librarian", "Zinhle's mother", "A class teacher", "A neighbour"],
          evidence: "Mrs Naidoo, the librarian, looked very sad.",
          explain: "The first paragraph calls Mrs Naidoo the librarian."
        },
        {
          read: 1, type: "vocab",
          q: "What does the word \"leak\" mean in the first paragraph?",
          options: ["To let water come through", "To fall down with a crash", "To change to a new colour", "To make a very loud noise"],
          evidence: "Many books were damaged, with wet pages and torn covers.",
          explain: "After the rain the books had wet pages, so the roof must have let water come through."
        },
        {
          read: 2, type: "inference",
          q: "Why did Mrs Naidoo look very sad?",
          options: ["Many of the books were spoiled", "The children were too noisy", "She had to work on Saturday", "Nobody came to the library"],
          evidence: "Many books were damaged, with wet pages and torn covers.",
          explain: "She is the librarian, and many of her books were damaged, so that is why she was sad."
        },
        {
          read: 2, type: "inference",
          q: "What does \"twelve children came anyway\" tell us about them?",
          options: ["They wanted to help without pay", "They hoped to get some money", "They had nothing else to do", "Their teacher made them come"],
          evidence: "Nobody would be paid, but twelve children came anyway.",
          explain: "They came even though nobody would be paid, which shows they really wanted to help."
        },
        {
          read: 2, type: "sequence",
          q: "What happened after the neighbours heard about the children's work?",
          options: ["They gave books from their homes", "The roof of the library began to leak", "Zinhle asked her friends to help", "The books were dried in the sun"],
          evidence: "When neighbours heard about it, they began to donate books from their own homes.",
          explain: "The last paragraph says that when the neighbours heard, they began to give their own books."
        },
        {
          read: 2, type: "literal",
          q: "How did one group dry the wet books?",
          options: ["They put them in the sun", "They put them near a fire", "They wiped them with cloths", "They hung them on a line"],
          evidence: "One group dried the wet books in the sun.",
          explain: "The third paragraph says one group dried the wet books in the sun."
        },
        {
          read: 3, type: "main",
          q: "Which sentence is the best summary of the story?",
          options: ["Children and neighbours work together to save a library", "A librarian teaches children how to care for books", "Heavy rain closes a library for a whole year", "A girl wins a prize for reading the most books"],
          evidence: "\"This library belongs to all of us,\" she said.",
          explain: "The story shows the children and the neighbours all helping to save the library."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author end with the words \"This library belongs to all of us\"?",
          options: ["To show that the community shares it and cares for it", "To show that Mrs Naidoo wants to sell the library", "To show that the children must pay for the books", "To show that the library has too many books now"],
          evidence: "\"This library belongs to all of us,\" she said.",
          explain: "Everyone helped to save the library, so the ending shows that it is shared by the whole community."
        },
        {
          read: 3, type: "inference",
          q: "What kind of person is Zinhle?",
          options: ["Helpful and a good leader", "Shy and afraid to speak", "Selfish and often lazy", "Funny but very careless"],
          evidence: "Zinhle helped to organise the work so that everyone had a job.",
          explain: "Zinhle offered to help, brought her friends and gave everyone a job, so she is helpful and a good leader."
        },
        {
          read: 3, type: "inference",
          q: "Why did Mrs Naidoo thank every child by name?",
          options: ["To show that each child's help mattered", "To check which children were at school", "To find out who had torn the covers", "To choose who would get paid first"],
          evidence: "Mrs Naidoo was so grateful that she thanked every child by name.",
          explain: "She was very grateful, and using each name showed that every child's help was important to her."
        }
      ]
    }
  ]
});
