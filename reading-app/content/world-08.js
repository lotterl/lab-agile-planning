RP.addWorld({
  world: 8,
  name: "Old Kingdom",
  topic: "History and remarkable people",
  passages: [
    {
      id: "w08-a", doodle: "bike",
      title: "Gogo's Bicycle",
      genre: "story",
      paragraphs: [
        "Thabo's history project sounded simple: interview an older person about their working life. He chose his grandmother because she lived next door, not because he expected a good story. Gogo Nomsa had always seemed so ordinary. He assumed that a woman who spent her days knitting and watering tomatoes had never done anything worth writing down.",
        "'I was a nurse,' she began, 'the only one for six villages in the hills above the Thukela River. There was no clinic and no road for a car, so I went by bicycle.' Her memories were so vivid that Thabo could almost see them: the red mud that stuck to the wheels, the medicine bag tied on with rope, the lamp she held between her teeth when a baby decided to arrive at midnight.",
        "'Did you never want to give up?' he asked. 'Often,' she said. 'One winter the river flooded and washed the footbridge away. For three weeks I had to carry the bicycle over the mountain path instead, two hours longer each way. But people were waiting for me, so I persevered. You do not stop because a thing is hard. You stop when it is finished.'",
        "Thabo looked at the bare wall behind her. 'Gogo, why are there no photographs? No certificates?' She shrugged. 'I was doing my job, my child. There is nothing to boast about.' She was too modest to say what Thabo later learned from a neighbour: that half the adults in those villages had been born into her hands.",
        "That night he rewrote his first sentence four times. In the end he wrote: 'My grandmother never built anything you can see. Her legacy is walking around in six villages, healthy and grown.' Then he went next door to ask whether the old bicycle was still in the shed."
      ],
      words: [
        {
          word: "assume",
          pos: "verb",
          def: "to believe something is true without checking",
          distractors: ["to find out the truth by asking questions", "to forget something that you once knew", "to tell other people about what you saw"],
          context: "He assumed that a woman who spent her days knitting and watering tomatoes had never done anything worth writing down.",
          gap: "Do not ___ the shop is open; phone first to check."
        },
        {
          word: "vivid",
          pos: "adjective",
          def: "so clear and detailed that it seems real",
          distractors: ["so old and faded that it is hard to recall", "so sad and painful that it is kept secret", "so short and simple that it is soon over"],
          context: "Her memories were so vivid that Thabo could almost see them: the red mud that stuck to the wheels, the medicine bag tied on with rope, the lamp she held between her teeth when a baby decided to arrive at midnight.",
          gap: "The dream was so ___ that I thought it had really happened."
        },
        {
          word: "persevere",
          pos: "verb",
          def: "to keep trying even when something is difficult",
          distractors: ["to ask other people to do the work for you", "to rest for a while before starting again", "to change your plan when something goes wrong"],
          context: "But people were waiting for me, so I persevered.",
          gap: "The puzzle was difficult, but Lindiwe decided to ___ until every piece fitted."
        },
        {
          word: "modest",
          pos: "adjective",
          def: "not liking to talk about your own successes",
          distractors: ["not able to remember things from long ago", "not willing to help people you do not know", "not caring about the feelings of others"],
          context: "She was too modest to say what Thabo later learned from a neighbour: that half the adults in those villages had been born into her hands.",
          gap: "Although he scored three goals, the ___ captain praised his team instead."
        },
        {
          word: "legacy",
          pos: "noun",
          def: "something lasting that a person leaves behind for others",
          distractors: ["something valuable that a person keeps hidden away", "something difficult that a person must do every day", "something written that a person hands in at school"],
          context: "Her legacy is walking around in six villages, healthy and grown.",
          gap: "The teacher's ___ is the hundreds of learners who love reading because of her."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Why did Thabo choose to interview his grandmother?",
          options: ["She lived next door to him", "She had asked him to do it", "She was a famous nurse", "She told the best stories"],
          evidence: "He chose his grandmother because she lived next door, not because he expected a good story.",
          explain: "The text says he chose her because she lived next door, not because he expected a good story."
        },
        {
          read: 1, type: "literal",
          q: "How did Gogo Nomsa travel between the villages?",
          options: ["By bicycle", "By car", "By bus", "By boat"],
          evidence: "There was no clinic and no road for a car, so I went by bicycle.",
          explain: "Gogo says there was no road for a car, so she went by bicycle."
        },
        {
          read: 1, type: "literal",
          q: "What happened to the footbridge one winter?",
          options: ["The flooded river washed it away", "Heavy snow made it too slippery", "The villagers closed it for repairs", "A fallen tree broke it in two"],
          evidence: "One winter the river flooded and washed the footbridge away.",
          explain: "Gogo explains that the river flooded and washed the footbridge away."
        },
        {
          read: 1, type: "vocab",
          q: "Gogo says, 'There is nothing to boast about.' What does 'boast' mean?",
          options: ["To talk proudly about what you have done", "To feel sorry about what you have done", "To write down what you have done", "To keep quiet about what you have done"],
          evidence: "'I was doing my job, my child. There is nothing to boast about.'",
          explain: "Gogo sees her work as simply doing her job, so she feels there is nothing to speak proudly about."
        },
        {
          read: 2, type: "inference",
          q: "Why did Gogo hold the lamp between her teeth?",
          options: ["She needed both hands free for her work", "She had nowhere safe to put it down", "She wanted to keep her face warm", "She was afraid of losing it in the mud"],
          evidence: "the lamp she held between her teeth when a baby decided to arrive at midnight",
          explain: "She was helping a baby to be born in the dark, so she needed light but also both of her hands."
        },
        {
          read: 2, type: "inference",
          q: "Why did Thabo rewrite his first sentence four times?",
          options: ["He wanted his words to be good enough for her story", "He could not remember what Gogo had told him", "His teacher had told him to make it shorter", "He was worried that nobody would believe him"],
          evidence: "That night he rewrote his first sentence four times.",
          explain: "After hearing her story he took great care over his writing, which shows how much it now mattered to him."
        },
        {
          read: 2, type: "sequence",
          q: "What did Gogo do after the footbridge was washed away?",
          options: ["She carried her bicycle over the mountain path", "She waited three weeks for a new bridge", "She stayed in one village until spring", "She asked the villagers to come to her"],
          evidence: "For three weeks I had to carry the bicycle over the mountain path instead, two hours longer each way.",
          explain: "After the bridge was lost, she carried the bicycle over the mountain path for three weeks."
        },
        {
          read: 2, type: "literal",
          q: "How much longer did the mountain path take?",
          options: ["Two hours longer each way", "Three hours longer each way", "Two hours longer each day", "Three weeks longer in total"],
          evidence: "two hours longer each way",
          explain: "Gogo says the mountain path was two hours longer each way; three weeks is how long she had to use it."
        },
        {
          read: 3, type: "main",
          q: "What is the main message of this story?",
          options: ["People who seem ordinary may have done remarkable things", "Nurses should always be given certificates for their work", "School projects are easier when you interview a neighbour", "Riding a bicycle is the best way to travel in the hills"],
          evidence: "Gogo Nomsa had always seemed so ordinary.",
          explain: "Thabo thinks his grandmother is ordinary, but her story shows that she quietly did something remarkable."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author end with Thabo asking about the old bicycle?",
          options: ["To show that he now values his grandmother's past", "To show that he needs a way to get to school", "To show that he wants to sell it to a neighbour", "To show that he does not believe her story"],
          evidence: "Then he went next door to ask whether the old bicycle was still in the shed.",
          explain: "At the start he expected no story at all; now he goes back for more, which shows how his view of her has changed."
        },
        {
          read: 3, type: "inference",
          q: "What does Thabo mean when he writes that Gogo's legacy is 'walking around in six villages'?",
          options: ["The people she helped are what she has left behind", "She still walks to all six villages every week", "Her old bicycle is still used in the villages", "The paths she made are still used by walkers"],
          evidence: "that half the adults in those villages had been born into her hands",
          explain: "Half the adults in the villages were born with her help, so the healthy, grown people are what she leaves behind."
        },
        {
          read: 3, type: "inference",
          q: "What do the words 'You stop when it is finished' show about Gogo?",
          options: ["She puts her duty before her own comfort", "She likes to finish her work quickly", "She gets tired of jobs that are hard", "She thinks rest is more important than work"],
          evidence: "You do not stop because a thing is hard. You stop when it is finished.",
          explain: "Gogo says difficulty is no reason to stop, which shows that the people who needed her came first."
        }
      ]
    },
    {
      id: "w08-b", doodle: "crown",
      title: "The Kingdom on the Hill",
      genre: "info",
      paragraphs: [
        "In the far north of South Africa, close to where the Limpopo and Shashe rivers meet, a flat-topped sandstone hill rises above the bush. Today it is silent. About eight hundred years ago, however, it stood at the centre of Mapungubwe, one of the earliest kingdoms in southern Africa.",
        "Mapungubwe grew prosperous through trade. Its people farmed, kept cattle, hunted elephants for ivory and obtained gold from the region. Ivory and gold were carried hundreds of kilometres to ports on the east coast of Africa, where merchants sailed with them across the Indian Ocean. In return came glass beads from India and even pieces of Chinese pottery.",
        "Wealth changed how people lived. The king and his family moved to the top of the hill, while thousands of ordinary people lived in the valley below. This small elite was separated from everyone else not only by riches but by height. Historians regard it as one of the first clear signs in southern Africa of a society divided into classes.",
        "For centuries afterwards, the hill kept its secrets. Then, in the 1930s, researchers from the University of Pretoria began to excavate the site, digging carefully through layers of soil. In royal graves on the hilltop they found gold jewellery and one extraordinary artefact: a small rhinoceros made of thin gold sheets that had once been fixed with tiny nails to a wooden shape. The golden rhino has become a symbol of the skill of Africa's early craftspeople.",
        "Why was such a successful place abandoned? Around the year 1300 the kingdom began to decline. Many researchers think the climate became cooler and drier, so that crops failed and the land could no longer feed so many people. As Mapungubwe weakened, trade and power shifted north to Great Zimbabwe. The hill emptied, but it was not forgotten: in 2003 it was named a World Heritage Site."
      ],
      words: [
        {
          word: "prosperous",
          pos: "adjective",
          def: "rich and successful",
          distractors: ["small and peaceful", "crowded and noisy", "old and forgotten"],
          context: "Mapungubwe grew prosperous through trade.",
          gap: "The ___ town had busy shops, new roads and work for everyone.",
          parts: "prosper (do well) + -ous (full of)"
        },
        {
          word: "elite",
          pos: "noun",
          def: "a small group with the most power or wealth",
          distractors: ["a large group of farmers and herders", "a group of traders from another country", "a group of researchers who study the past"],
          context: "This small elite was separated from everyone else not only by riches but by height.",
          gap: "Only a small ___ of the best runners is chosen for the national team."
        },
        {
          word: "excavate",
          pos: "verb",
          def: "to dig carefully to find things from the past",
          distractors: ["to build a wall to keep a place safe", "to draw a map that shows old places", "to clean old objects so that they shine"],
          context: "Then, in the 1930s, researchers from the University of Pretoria began to excavate the site, digging carefully through layers of soil.",
          gap: "The team will ___ the old well to look for buried pots.",
          parts: "ex- (out) + cav (hollow)"
        },
        {
          word: "artefact",
          pos: "noun",
          def: "an object made by people long ago",
          distractors: ["a story told by people long ago", "a place where people lived long ago", "a person who studies life long ago"],
          context: "In royal graves on the hilltop they found gold jewellery and one extraordinary artefact: a small rhinoceros made of thin gold sheets that had once been fixed with tiny nails to a wooden shape.",
          gap: "The museum's oldest ___ is a clay pot made two thousand years ago.",
          parts: "arte (skill) + fact (made)"
        },
        {
          word: "decline",
          pos: "verb",
          def: "to become weaker, smaller or less important",
          distractors: ["to become richer, larger or more powerful", "to move quickly from one place to another", "to stay exactly the same for a long time"],
          context: "Around the year 1300 the kingdom began to decline.",
          gap: "Without rain, the number of fish in the dam began to ___."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Where is Mapungubwe?",
          options: ["Near where the Limpopo and Shashe rivers meet", "On the east coast, beside the Indian Ocean", "In the centre of the city of Pretoria", "Next to the walls of Great Zimbabwe"],
          evidence: "close to where the Limpopo and Shashe rivers meet",
          explain: "The first sentence says the hill is close to where the Limpopo and Shashe rivers meet."
        },
        {
          read: 1, type: "literal",
          q: "Which goods from Mapungubwe were carried to the east coast?",
          options: ["Ivory and gold", "Glass beads and pottery", "Cattle and crops", "Sandstone and wood"],
          evidence: "Ivory and gold were carried hundreds of kilometres to ports on the east coast of Africa",
          explain: "The text says ivory and gold were carried to the coast; beads and pottery came back in return."
        },
        {
          read: 1, type: "literal",
          q: "What was the golden rhino made of?",
          options: ["Thin gold sheets over a wooden shape", "Solid gold poured into a mould", "Gold beads tied together with wire", "Sandstone covered with gold paint"],
          evidence: "a small rhinoceros made of thin gold sheets that had once been fixed with tiny nails to a wooden shape",
          explain: "The text describes thin gold sheets that were once fixed with tiny nails to a wooden shape."
        },
        {
          read: 1, type: "vocab",
          q: "The last paragraph asks why the place was 'abandoned'. What does 'abandoned' mean?",
          options: ["Left behind by the people who lived there", "Attacked by people from another kingdom", "Rebuilt by the people who lived there", "Visited by people from all over the world"],
          evidence: "The hill emptied, but it was not forgotten",
          explain: "The paragraph goes on to say 'the hill emptied', which shows that the people left it."
        },
        {
          read: 2, type: "inference",
          q: "What do the glass beads from India show about Mapungubwe?",
          options: ["It was linked by trade to very distant lands", "Its people had learned how to make glass", "Its rulers had once sailed to India", "It was built by merchants from India"],
          evidence: "In return came glass beads from India and even pieces of Chinese pottery.",
          explain: "The beads came 'in return' for ivory and gold, so they show that Mapungubwe's trade reached across the ocean."
        },
        {
          read: 2, type: "inference",
          q: "Why was it important that the king lived on top of the hill?",
          options: ["It showed that he ranked above ordinary people", "It kept him closer to the gold mines", "It gave his family more land for farming", "It made trading with the coast much easier"],
          evidence: "This small elite was separated from everyone else not only by riches but by height.",
          explain: "Living high above everyone else was a way of showing that the king's family was a separate, higher class."
        },
        {
          read: 2, type: "sequence",
          q: "According to many researchers, what caused the crops to fail?",
          options: ["The climate became cooler and drier", "Trade moved north to Great Zimbabwe", "The king moved to the top of the hill", "Too many people left the valley"],
          evidence: "Many researchers think the climate became cooler and drier, so that crops failed",
          explain: "The text says the climate became cooler and drier, 'so that crops failed'; the shift in trade came afterwards."
        },
        {
          read: 2, type: "literal",
          q: "When did researchers begin digging at the site?",
          options: ["In the 1930s", "In the 1300s", "In 2003", "In the 1830s"],
          evidence: "Then, in the 1930s, researchers from the University of Pretoria began to excavate the site",
          explain: "The fourth paragraph says researchers began to excavate the site in the 1930s."
        },
        {
          read: 3, type: "main",
          q: "Which sentence best sums up the text?",
          options: ["Mapungubwe was an early trading kingdom that rose, faded and was found again", "Mapungubwe is famous because gold was first discovered there in the 1930s", "The golden rhino is the most valuable object ever found in Africa", "Great Zimbabwe became powerful because its climate was cool and dry"],
          evidence: "it stood at the centre of Mapungubwe, one of the earliest kingdoms in southern Africa",
          explain: "The text follows the kingdom from its rise through trade to its decline and its rediscovery centuries later."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author begin by describing a silent hill?",
          options: ["To contrast the quiet present with the busy past", "To show that nobody is allowed to visit the hill", "To explain why the kingdom was built on a hill", "To prove that very little is known about the hill"],
          evidence: "Today it is silent. About eight hundred years ago, however, it stood at the centre of Mapungubwe",
          explain: "The word 'however' sets today's silence against the hill's past as the centre of a kingdom, which makes us curious."
        },
        {
          read: 3, type: "inference",
          q: "Why is the golden rhino important, apart from the gold it is made of?",
          options: ["It shows how skilled early African craftspeople were", "It proves that rhinos once lived on the hilltop", "It shows that the kingdom traded with China", "It explains why the kingdom came to an end"],
          evidence: "has become a symbol of the skill of Africa's early craftspeople",
          explain: "The text says the rhino has become a symbol of the skill of Africa's early craftspeople."
        },
        {
          read: 3, type: "inference",
          q: "What do the words 'Many researchers think' tell us about the end of Mapungubwe?",
          options: ["The cause is likely but not completely certain", "The cause has been proved beyond any doubt", "The cause is something nobody has studied", "The cause was written down by the king"],
          evidence: "Many researchers think the climate became cooler and drier",
          explain: "'Think' shows this is the best explanation researchers have, not a proven fact."
        }
      ]
    },
    {
      id: "w08-c", doodle: "bone",
      title: "Mary Anning, Fossil Hunter",
      genre: "info",
      paragraphs: [
        "Mary Anning was born in 1799 in Lyme Regis, a small town on the south coast of England. The cliffs there are made of soft rock that crumbles in winter storms, uncovering the remains of creatures that lived in the sea millions of years ago. Mary's family was poor, and her father taught his children to collect these fossils and sell them to visitors.",
        "When Mary was about twelve, her brother Joseph spotted a strange skull in the rock. Mary searched for months until she found the rest of the skeleton, more than five metres long. It was an ichthyosaur, a sea reptile that no longer exists, and it was the first specimen of its kind to be studied seriously by scientists. Later she uncovered a long-necked sea reptile called a plesiosaur and the first flying reptile found in Britain.",
        "Mary had very little schooling, yet she taught herself to read scientific papers and to draw the animals she found. Her expertise grew so great that well-known scientists travelled to her little shop to ask her opinion. One visitor wrote that Mary understood the science better than almost anyone in the country.",
        "Even so, she was excluded from the world of science. In those days, women were not allowed to join the Geological Society of London. Men bought her fossils, described them in articles and often did not mention her name. Museums displayed her finds but labelled them with the names of the wealthy people who donated them.",
        "Mary Anning died in 1847. Only much later did scientists fully acknowledge what she had done. Her discoveries were an important contribution to a new idea: that whole kinds of animals had once lived on Earth and then died out. Today her fossils are displayed in London's Natural History Museum, and a statue of her stands in Lyme Regis, close to the cliffs she knew so well."
      ],
      words: [
        {
          word: "specimen",
          pos: "noun",
          def: "one example of something, used for study",
          distractors: ["a drawing of something, used for teaching", "a large piece of rock, used for building", "a written report, used for sharing ideas"],
          context: "It was an ichthyosaur, a sea reptile that no longer exists, and it was the first specimen of its kind to be studied seriously by scientists.",
          gap: "The teacher passed around a ___ of each kind of leaf for us to look at closely."
        },
        {
          word: "expertise",
          pos: "noun",
          def: "great skill or knowledge in one subject",
          distractors: ["great wealth earned from hard work", "great interest in meeting new people", "great courage shown in a time of danger"],
          context: "Her expertise grew so great that well-known scientists travelled to her little shop to ask her opinion.",
          gap: "We asked the mechanic because of her ___ with old engines.",
          parts: "expert (a person who knows a lot) + -ise (noun ending)"
        },
        {
          word: "exclude",
          pos: "verb",
          def: "to keep someone out of a group or place",
          distractors: ["to invite someone to join a group or place", "to pay someone for work they have done", "to teach someone the rules of a group"],
          context: "Even so, she was excluded from the world of science.",
          gap: "It is unkind to ___ someone from a game because they are new.",
          parts: "ex- (out) + clud (shut)"
        },
        {
          word: "acknowledge",
          pos: "verb",
          def: "to accept and say that something is true or important",
          distractors: ["to forget that something happened a long time ago", "to argue that something is false or unimportant", "to copy something and pretend that it is yours"],
          context: "Only much later did scientists fully acknowledge what she had done.",
          gap: "The coach stopped the practice to ___ the hard work of the youngest players."
        },
        {
          word: "contribution",
          pos: "noun",
          def: "something you give or do to help a shared effort",
          distractors: ["something you take away from a shared effort", "a question that nobody is able to answer", "a mistake that is discovered many years later"],
          context: "Her discoveries were an important contribution to a new idea: that whole kinds of animals had once lived on Earth and then died out.",
          gap: "Everyone made a ___ to the class garden, from seeds to spades.",
          parts: "contribute (give) + -tion (noun ending)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Why did the Anning children collect fossils?",
          options: ["To sell them to visitors", "To give them to museums", "To show them at school", "To decorate their home"],
          evidence: "her father taught his children to collect these fossils and sell them to visitors",
          explain: "The family was poor, and the father taught his children to collect fossils and sell them to visitors."
        },
        {
          read: 1, type: "literal",
          q: "Who first spotted the strange skull in the rock?",
          options: ["Mary's brother Joseph", "Mary's father", "A visiting scientist", "Mary herself"],
          evidence: "When Mary was about twelve, her brother Joseph spotted a strange skull in the rock.",
          explain: "The text says her brother Joseph spotted the skull; Mary found the rest of the skeleton."
        },
        {
          read: 1, type: "literal",
          q: "What were women not allowed to do in Mary's time?",
          options: ["Join the Geological Society of London", "Sell fossils to visitors and scientists", "Visit the museums that showed fossils", "Search for fossils along the cliffs"],
          evidence: "In those days, women were not allowed to join the Geological Society of London.",
          explain: "The fourth paragraph says women were not allowed to join the Geological Society of London."
        },
        {
          read: 1, type: "vocab",
          q: "The soft rock 'crumbles in winter storms'. What does 'crumbles' mean?",
          options: ["Breaks apart into small pieces", "Becomes harder and stronger", "Changes to a darker colour", "Slides slowly under the sea"],
          evidence: "The cliffs there are made of soft rock that crumbles in winter storms, uncovering the remains of creatures",
          explain: "The rock is soft and its breaking apart uncovers what was hidden inside, so 'crumbles' means breaks into pieces."
        },
        {
          read: 2, type: "inference",
          q: "Why was winter probably a good season for finding fossils at Lyme Regis?",
          options: ["Storms broke the cliffs and uncovered new fossils", "Fewer visitors came to buy fossils in winter", "The sea was calmer and easier to search", "The fossils were easier to see in the snow"],
          evidence: "soft rock that crumbles in winter storms, uncovering the remains of creatures that lived in the sea millions of years ago",
          explain: "Winter storms made the soft rock crumble, and this uncovered fossils that had been hidden inside the cliffs."
        },
        {
          read: 2, type: "inference",
          q: "What does it show that well-known scientists travelled to Mary's shop?",
          options: ["They respected her knowledge of fossils", "They wanted to teach her about science", "They hoped to buy her shop from her", "They wanted her to join their society"],
          evidence: "well-known scientists travelled to her little shop to ask her opinion",
          explain: "The scientists came to ask her opinion, which shows they valued what she knew."
        },
        {
          read: 2, type: "sequence",
          q: "What happened after Joseph spotted the skull?",
          options: ["Mary searched for months and found the rest of the skeleton", "Mary sold the skull to a museum in London", "Scientists came and dug out the rest of the skeleton", "Mary's father taught the children to collect fossils"],
          evidence: "Mary searched for months until she found the rest of the skeleton, more than five metres long.",
          explain: "After Joseph spotted the skull, Mary searched for months until she found the rest of the skeleton."
        },
        {
          read: 2, type: "literal",
          q: "How long was the ichthyosaur skeleton?",
          options: ["More than five metres", "Less than two metres", "About twelve metres", "Exactly three metres"],
          evidence: "more than five metres long",
          explain: "The text says the skeleton was more than five metres long; twelve was about Mary's age."
        },
        {
          read: 3, type: "main",
          q: "What is the main idea of this text?",
          options: ["Mary Anning made major discoveries but was given little credit in her lifetime", "Mary Anning became rich and famous by selling fossils to museums", "Lyme Regis is the best place in the world to look for fossils", "Scientists in the 1800s did not believe that fossils were real"],
          evidence: "Only much later did scientists fully acknowledge what she had done.",
          explain: "The text describes her important finds and explains that she was only properly recognised long after her death."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author tell us how museums labelled Mary's finds?",
          options: ["To show how she was denied credit for her work", "To show how carefully museums looked after fossils", "To explain why wealthy people collected fossils", "To prove that Mary gave her fossils away freely"],
          evidence: "Museums displayed her finds but labelled them with the names of the wealthy people who donated them.",
          explain: "The labels named the donors, not Mary, which is another example of her work being used without her name."
        },
        {
          read: 3, type: "inference",
          q: "The fourth paragraph begins with 'Even so'. What do these words show?",
          options: ["She was left out in spite of her great knowledge", "She was left out because she had made mistakes", "She was welcomed because of her great knowledge", "She chose to stay away from other scientists"],
          evidence: "Even so, she was excluded from the world of science.",
          explain: "'Even so' links back to her expertise: although scientists asked her opinion, she was still kept out."
        },
        {
          read: 3, type: "inference",
          q: "What does the statue in Lyme Regis suggest?",
          options: ["Mary Anning is now honoured for her work", "Mary Anning was honoured throughout her life", "Mary Anning asked the town to remember her", "Mary Anning is still unknown to most scientists"],
          evidence: "a statue of her stands in Lyme Regis, close to the cliffs she knew so well",
          explain: "A statue is a way of honouring someone, and it follows the sentence saying scientists acknowledged her 'much later'."
        }
      ]
    }
  ]
});
