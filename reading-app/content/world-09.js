RP.addWorld({
  world: 9,
  name: "Star Station",
  topic: "Science and space",
  passages: [
    {
      id: "w09-a", doodle: "star",
      title: "The Star That Blinked",
      genre: "story",
      paragraphs: [
        "The minibus had been climbing through the dry Karoo hills for an hour before Lindiwe saw the white domes. The observatory near Sutherland stands in a remote place, far from any city, and that is on purpose. With no street lamps and almost no clouds, the night sky here is among the darkest in the world.",
        "Lindiwe's science club had won the trip with a project about stars, and an astronomer named Dr Naidoo had agreed to show them her work. Inside the control room, she pointed to a screen covered in numbers. 'For three months I have been measuring one star,' she said. 'Its light dims slightly, then brightens again, every four days. My hypothesis is that a planet is passing in front of it and blocking a little of the light. It is only an idea until I can test it.'",
        "Kagiso folded his arms. He was sceptical about most things, and he did not believe this either. 'How do you know it isn't just a cloud, or dust on the telescope?' he asked.",
        "Lindiwe expected Dr Naidoo to be annoyed, but she smiled. 'That is exactly the question a scientist should ask. Doubt is useful. A cloud would not return every four days. Dust would dim every star in the picture, not only one. So I checked those things first. Still, I need more measurements, and they must be precise. The dimming is tiny, less than one part in a hundred, so even a small mistake would hide it.'",
        "That night the club stood outside under more stars than Lindiwe had ever seen. Kagiso was quiet for a long time. 'If she is right,' he said at last, 'there is a whole world out there that nobody has ever seen.'",
        "'And if she is wrong?' Lindiwe asked.",
        "'Then she will find out why the star dims, which is also interesting,' he said. 'Either way, she will not conclude anything until the evidence is strong enough. I think I like that.'",
        "On the way up the mountain, Kagiso had said science was just learning answers by heart. Now he was beginning to see that it was really a careful way of asking questions."
      ],
      words: [
        {
          word: "remote",
          pos: "adjective",
          def: "far away from towns and people",
          distractors: ["crowded with busy shops and traffic", "easy to reach from the main road", "covered with thick green forest"],
          context: "The observatory near Sutherland stands in a remote place, far from any city, and that is on purpose.",
          gap: "The farm was so ___ that the nearest shop was a two-hour drive away."
        },
        {
          word: "hypothesis",
          pos: "noun",
          def: "an idea that explains something but still needs to be tested",
          distractors: ["a fact that everyone has already proved to be true", "a machine that scientists use for measuring light", "a list of numbers written down during an experiment"],
          context: "My hypothesis is that a planet is passing in front of it and blocking a little of the light.",
          gap: "Zanele's ___ was that the plants near the window would grow faster, so she set up a test to find out."
        },
        {
          word: "sceptical",
          pos: "adjective",
          def: "doubting that something is true",
          distractors: ["excited to try something new", "afraid of getting into trouble", "certain that something is right"],
          context: "He was sceptical about most things, and he did not believe this either.",
          gap: "Mum was ___ when my little brother said the dog had eaten his homework."
        },
        {
          word: "precise",
          pos: "adjective",
          def: "exact and correct in every detail",
          distractors: ["quick and finished in a hurry", "large and easy for all to see", "rough and only nearly right"],
          context: "Still, I need more measurements, and they must be precise.",
          gap: "A recipe for bread needs ___ amounts of flour and water, not just a guess."
        },
        {
          word: "conclude",
          pos: "verb",
          def: "to decide something is true after thinking about the facts",
          distractors: ["to guess an answer quickly without looking at the facts", "to forget something that you learned a long time ago", "to argue loudly with someone who does not agree with you"],
          context: "Either way, she will not conclude anything until the evidence is strong enough.",
          gap: "When the detective saw the muddy boots by the door, she could ___ that someone had been outside in the rain.",
          parts: "con- (completely) + clude (close, shut)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Why is the place near Sutherland good for an observatory?",
          options: ["The night sky there is very dark and clear.", "It is close to a big city with many scientists.", "It is the highest mountain in the whole world.", "The weather there is warm all through the year."],
          evidence: "With no street lamps and almost no clouds, the night sky here is among the darkest in the world.",
          explain: "The first paragraph says there are no street lamps and almost no clouds, so the sky is among the darkest in the world."
        },
        {
          read: 1, type: "literal",
          q: "How did Lindiwe's science club get to go on the trip?",
          options: ["They won it with a project about stars.", "They paid for it by selling cakes at school.", "Dr Naidoo invited them after visiting their class.", "Their teacher chose the best learners in maths."],
          evidence: "Lindiwe's science club had won the trip with a project about stars",
          explain: "The second paragraph tells us the club won the trip with a project about stars."
        },
        {
          read: 1, type: "literal",
          q: "How often does the star's light become weaker?",
          options: ["Every four days", "Every three months", "Every single night", "Once every hundred days"],
          evidence: "Its light dims slightly, then brightens again, every four days.",
          explain: "Dr Naidoo says the light dims and brightens again every four days."
        },
        {
          read: 1, type: "vocab",
          q: "Dr Naidoo says the star's light 'dims slightly'. What does 'dims' mean here?",
          options: ["becomes less bright", "changes its colour", "moves across the sky", "disappears for ever"],
          evidence: "Its light dims slightly, then brightens again, every four days.",
          explain: "The light 'dims' and 'then brightens again', so dimming must be the opposite of getting brighter."
        },
        {
          read: 2, type: "inference",
          q: "Why did Dr Naidoo smile when Kagiso doubted her idea?",
          options: ["She believes that good scientists should question ideas.", "She thought his question was silly and rather funny.", "She wanted to hide that she was really quite annoyed.", "She had already proved that her idea was correct."],
          evidence: "That is exactly the question a scientist should ask. Doubt is useful.",
          explain: "She tells Kagiso that his question is exactly what a scientist should ask and that doubt is useful."
        },
        {
          read: 2, type: "inference",
          q: "What does the way Dr Naidoo dealt with clouds and dust show about how she works?",
          options: ["She rules out simple explanations before trusting her own idea.", "She ignores problems that might make her idea look wrong.", "She changes her idea every time somebody asks a question.", "She trusts her telescope so much that she never checks it."],
          evidence: "So I checked those things first.",
          explain: "She explains why a cloud or dust cannot be the cause and says she checked those things first."
        },
        {
          read: 2, type: "sequence",
          q: "Which of these happened first?",
          options: ["Kagiso said science was just learning answers by heart.", "Kagiso asked whether a cloud might be the cause.", "Dr Naidoo explained her idea about a planet.", "The club stood outside looking up at the stars."],
          evidence: "On the way up the mountain, Kagiso had said science was just learning answers by heart.",
          explain: "The last paragraph looks back: Kagiso said this on the way up the mountain, before they even arrived."
        },
        {
          read: 2, type: "literal",
          q: "How much does the star's light change when it dims?",
          options: ["By less than one part in a hundred", "By about half of all its light", "By exactly four parts in a hundred", "By so much that the star vanishes"],
          evidence: "The dimming is tiny, less than one part in a hundred, so even a small mistake would hide it.",
          explain: "Dr Naidoo says the dimming is tiny, less than one part in a hundred."
        },
        {
          read: 3, type: "main",
          q: "Which sentence is the best summary of the story?",
          options: ["A visit to an observatory shows a doubtful boy that science is about asking careful questions.", "A science club travels to the Karoo and discovers a new planet that nobody has seen before.", "An astronomer becomes annoyed when a learner on a school trip refuses to believe her work.", "Two friends argue about the stars on a long minibus ride up a mountain near Sutherland."],
          evidence: "Now he was beginning to see that it was really a careful way of asking questions.",
          explain: "The story ends with Kagiso changing his mind about what science is, which is the point of the whole visit."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author include Kagiso's question about clouds and dust?",
          options: ["To show how a scientist tests an idea against other explanations", "To show that Kagiso knows more about stars than Dr Naidoo", "To explain why the telescope needed to be cleaned that night", "To prove that the astronomer's idea about a planet was wrong"],
          evidence: "A cloud would not return every four days. Dust would dim every star in the picture, not only one.",
          explain: "His question lets Dr Naidoo explain how she checked other possible causes, which shows us how science works."
        },
        {
          read: 3, type: "inference",
          q: "Why was Kagiso 'quiet for a long time' under the stars?",
          options: ["He was thinking hard about what her idea could mean.", "He was bored and wanted to go back to the minibus.", "He was upset that Dr Naidoo had proved him wrong.", "He was too cold and tired to talk to his friends."],
          evidence: "'If she is right,' he said at last, 'there is a whole world out there that nobody has ever seen.'",
          explain: "When he finally speaks, he talks about a whole unseen world, so he has been thinking deeply about her idea."
        },
        {
          read: 3, type: "inference",
          q: "What does Kagiso mean when he says, 'I think I like that'?",
          options: ["He admires that she waits for strong evidence before deciding.", "He enjoys looking at numbers on the control room screen.", "He is pleased that the astronomer might turn out to be wrong.", "He likes that scientists never have to change their minds."],
          evidence: "Either way, she will not conclude anything until the evidence is strong enough.",
          explain: "He says it straight after noting that she will not decide anything until the evidence is strong enough."
        }
      ]
    },
    {
      id: "w09-b", doodle: "planet",
      title: "Living in Orbit",
      genre: "info",
      paragraphs: [
        "About four hundred kilometres above our heads, a laboratory as large as a soccer field circles the Earth. The International Space Station travels so fast that it goes around the planet roughly every ninety minutes, which means its crew sees the Sun rise and set about sixteen times a day. People from many countries have lived and worked there since the year 2000.",
        "Many people think astronauts float because there is no gravity in space. In fact, gravity at that height is almost as strong as on the ground. The station and everyone inside it are falling around the Earth in a constant curve, never stopping and never landing. Because everything falls together, nothing presses down on the floor, and the crew feels weightless.",
        "Floating looks like fun, but it is hard on the human body. On Earth, our muscles and bones work against gravity all day, even when we simply stand. In orbit they have almost nothing to push against, so they begin to deteriorate: muscles shrink and bones slowly lose strength. To compensate for this, astronauts exercise for about two hours every day, using machines with straps and springs that pull them down as weight does on Earth.",
        "Supplies are another challenge. Air, food and water are essential for life, yet every kilogram sent up by rocket is extremely expensive. The station therefore wastes as little as possible. Machines collect moisture from the crew's breath and sweat, and even their urine, and clean it until it is safe to drink again. Most of the water on board is reused in this way.",
        "Why go to so much trouble? Scientists use the station to study how plants, materials and people behave without weight. What they learn also prepares us for longer journeys. A trip to Mars would take many months, with no chance of fresh supplies from home. Before anyone attempts it, we must know how to sustain a healthy crew far from Earth, and the space station is where we are learning how."
      ],
      words: [
        {
          word: "constant",
          pos: "adjective",
          def: "going on all the time without stopping",
          distractors: ["happening only once in a long while", "starting slowly and then speeding up", "moving in a perfectly straight line"],
          context: "The station and everyone inside it are falling around the Earth in a constant curve, never stopping and never landing.",
          gap: "The ___ noise of traffic outside her window went on day and night."
        },
        {
          word: "deteriorate",
          pos: "verb",
          def: "to slowly become worse or weaker",
          distractors: ["to quickly grow bigger and stronger", "to stay exactly the same for years", "to move gently from side to side"],
          context: "In orbit they have almost nothing to push against, so they begin to deteriorate: muscles shrink and bones slowly lose strength.",
          gap: "If nobody paints or repairs the old hall, it will ___ until the roof leaks and the walls crack."
        },
        {
          word: "compensate",
          pos: "verb",
          def: "to make up for something bad or missing",
          distractors: ["to complain about something unfair", "to measure something very carefully", "to hide something from other people"],
          context: "To compensate for this, astronauts exercise for about two hours every day, using machines with straps and springs that pull them down as weight does on Earth.",
          gap: "Thabo is not the tallest player, but he trains harder than anyone to ___ for his height."
        },
        {
          word: "essential",
          pos: "adjective",
          def: "so important that you cannot do without it",
          distractors: ["nice to have but not really needed", "too heavy to carry for very long", "very difficult to find in a shop"],
          context: "Air, food and water are essential for life, yet every kilogram sent up by rocket is extremely expensive.",
          gap: "A good torch is ___ if you are going to walk through the cave."
        },
        {
          word: "sustain",
          pos: "verb",
          def: "to keep something alive or going for a long time",
          distractors: ["to send something away on a long journey", "to test something again and again", "to bring something to a sudden end"],
          context: "Before anyone attempts it, we must know how to sustain a healthy crew far from Earth, and the space station is where we are learning how.",
          gap: "The small dam holds enough water to ___ the village through the dry winter months.",
          parts: "sus- (from below) + tain (hold)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "How long does the space station take to go around the Earth?",
          options: ["Roughly ninety minutes", "Exactly sixteen hours", "About two full days", "Almost a whole month"],
          evidence: "The International Space Station travels so fast that it goes around the planet roughly every ninety minutes",
          explain: "The first paragraph says the station goes around the planet roughly every ninety minutes."
        },
        {
          read: 1, type: "literal",
          q: "How long do astronauts exercise each day?",
          options: ["About two hours", "About ninety minutes", "About sixteen minutes", "About half the day"],
          evidence: "astronauts exercise for about two hours every day",
          explain: "The third paragraph says astronauts exercise for about two hours every day."
        },
        {
          read: 1, type: "literal",
          q: "Where does most of the crew's water come from?",
          options: ["It is collected on board, cleaned and reused.", "It arrives by rocket from Earth each week.", "It is made from sunlight by solar panels.", "It is gathered from clouds below the station."],
          evidence: "Most of the water on board is reused in this way.",
          explain: "The fourth paragraph explains that machines collect and clean moisture, and most water on board is reused."
        },
        {
          read: 1, type: "vocab",
          q: "Machines 'collect moisture from the crew's breath and sweat'. What is 'moisture'?",
          options: ["tiny amounts of water", "warm, stale air", "small bits of dust", "a kind of medicine"],
          evidence: "Machines collect moisture from the crew's breath and sweat, and even their urine, and clean it until it is safe to drink again.",
          explain: "The moisture is cleaned 'until it is safe to drink', so it must be water."
        },
        {
          read: 2, type: "inference",
          q: "Why do the exercise machines need straps and springs?",
          options: ["Without them, a floating astronaut would have nothing to work against.", "Without them, the machines would use far too much electricity.", "They stop the astronauts from exercising for too many hours.", "They keep the machines from falling down towards the Earth."],
          evidence: "using machines with straps and springs that pull them down as weight does on Earth",
          explain: "In orbit the body has nothing to push against, so the straps and springs do the job that weight does on Earth."
        },
        {
          read: 2, type: "inference",
          q: "What would most likely happen to an astronaut who stopped exercising for several months?",
          options: ["Their muscles and bones would become much weaker.", "Their body would slowly get used to gravity again.", "They would no longer be able to float in the station.", "They would need to drink far less water every day."],
          evidence: "In orbit they have almost nothing to push against, so they begin to deteriorate: muscles shrink and bones slowly lose strength.",
          explain: "The text says muscles shrink and bones lose strength in orbit, and exercise is what the crew does to make up for this."
        },
        {
          read: 2, type: "sequence",
          q: "According to the text, what causes the crew to feel weightless?",
          options: ["Everything falls together, so nothing presses down on the floor.", "There is no gravity at all once you are far above the ground.", "The station travels too fast for gravity to catch up with it.", "The air inside the station is much thinner than on Earth."],
          evidence: "Because everything falls together, nothing presses down on the floor, and the crew feels weightless.",
          explain: "The second paragraph gives the cause: the station and crew fall together, so nothing presses down."
        },
        {
          read: 2, type: "literal",
          q: "Since when have people lived and worked on the station?",
          options: ["Since the year 2000", "Since about ninety years ago", "Since the first Moon landing", "Since only two years ago"],
          evidence: "People from many countries have lived and worked there since the year 2000.",
          explain: "The last sentence of the first paragraph gives the year 2000."
        },
        {
          read: 3, type: "main",
          q: "What is the main idea of the whole text?",
          options: ["Life on the space station is hard, but it teaches us how people can live in space.", "The space station is the fastest and most expensive machine that has ever been built.", "Astronauts float in space because gravity cannot reach them so far above the Earth.", "People will soon travel to Mars because the space station has solved every problem."],
          evidence: "Before anyone attempts it, we must know how to sustain a healthy crew far from Earth, and the space station is where we are learning how.",
          explain: "The text describes the difficulties of life in orbit and ends by saying the station is where we learn to keep crews healthy."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author begin the second paragraph with what 'many people think'?",
          options: ["To correct a common mistake about gravity in space", "To show that most people know a lot about space", "To prove that astronauts do not really float at all", "To explain why gravity is weaker on the ground"],
          evidence: "In fact, gravity at that height is almost as strong as on the ground.",
          explain: "The author states the common belief and then says 'In fact' to show that it is wrong."
        },
        {
          read: 3, type: "inference",
          q: "Why is reusing water on the station good practice for a trip to Mars?",
          options: ["A Mars crew could not get fresh supplies from home.", "There is far more water on Mars than on the station.", "Rockets to Mars are much cheaper than other rockets.", "A Mars crew would not need to drink as much water."],
          evidence: "A trip to Mars would take many months, with no chance of fresh supplies from home.",
          explain: "With no fresh supplies on the way to Mars, a crew would have to reuse what it has, just as the station does."
        },
        {
          read: 3, type: "inference",
          q: "What does the author seem to think about the effort of running the space station?",
          options: ["It is worth it because of what we learn there.", "It is a waste because space is too dangerous.", "It is only useful for the people who live there.", "It should stop until rockets become much cheaper."],
          evidence: "What they learn also prepares us for longer journeys.",
          explain: "After asking 'Why go to so much trouble?', the author answers with the useful things scientists learn there."
        }
      ]
    },
    {
      id: "w09-c", doodle: "rocket",
      title: "Robots or People on Mars?",
      genre: "info",
      paragraphs: [
        "For many years, robot explorers called rovers have driven across the red deserts of Mars, photographing rocks and testing the soil. No human has ever set foot there. As space agencies plan their next steps, an old debate has returned: should we keep sending machines, or is it time to send people?",
        "Proponents of robot exploration point first to safety. Mars is a hazardous place for a human being. Its thin air is mostly carbon dioxide and cannot be breathed, its nights are bitterly cold, and harmful radiation from space reaches the ground. A rover needs no food, water or air, and nobody grieves if it breaks down. Robots are also much cheaper. For the cost of one human mission, supporters say, we could send a whole fleet of machines.",
        "Those who favour human explorers reply that people are far more versatile. A rover can do only the tasks it was designed for, and it works slowly. Because radio signals take many minutes to travel between the two planets, engineers on Earth cannot steer it directly; they send a list of instructions and wait. A trained geologist walking on Mars could notice something unexpected, change the plan at once, and climb or dig where wheels cannot go. Supporters believe a human team might achieve in days what takes a rover many months.",
        "Is a human mission even feasible? Not yet. The journey would take more than six months each way, and the crew would need shelter, supplies and a safe way to return. Solving these problems would require a substantial amount of money and many years of work. Critics ask whether those resources would be better spent on problems at home.",
        "Perhaps the choice is not really one or the other. Robots can go first, mapping the ground, searching for water ice and testing equipment, so that people face fewer dangers when they follow. Machines make good scouts, while humans can make the discoveries that scouts cannot. Whatever we decide, the question is worth arguing about, because the answer says something about how much we are willing to risk in order to learn."
      ],
      words: [
        {
          word: "proponent",
          pos: "noun",
          def: "a person who supports an idea and argues for it",
          distractors: ["a person who builds machines and repairs them", "a person who refuses to take part in a debate", "a person who travels to study faraway places"],
          context: "Proponents of robot exploration point first to safety.",
          gap: "Our principal is a strong ___ of reading for pleasure and talks about it at every assembly.",
          parts: "pro- (for, forward) + pon (put, place)"
        },
        {
          word: "hazardous",
          pos: "adjective",
          def: "dangerous and likely to cause harm",
          distractors: ["empty and very boring to visit", "beautiful and pleasant to look at", "distant and expensive to reach"],
          context: "Mars is a hazardous place for a human being.",
          gap: "Thick fog and wet roads made the drive over the mountain pass ___.",
          parts: "hazard (danger) + -ous (full of)"
        },
        {
          word: "versatile",
          pos: "adjective",
          def: "able to do many different things well",
          distractors: ["able to work for a long time without rest", "likely to break when used too often", "trained to do one single job very well"],
          context: "Those who favour human explorers reply that people are far more versatile.",
          gap: "Nomsa is a ___ player who can defend, attack or keep goal when the team needs her."
        },
        {
          word: "feasible",
          pos: "adjective",
          def: "possible to do with what we have",
          distractors: ["exciting to watch from far away", "wrong to try for any reason", "certain to succeed the first time"],
          context: "Is a human mission even feasible?",
          gap: "Walking to the coast in one day is not ___, so we will have to take the bus."
        },
        {
          word: "substantial",
          pos: "adjective",
          def: "large in amount or size",
          distractors: ["small enough to be ignored", "borrowed from somebody else", "difficult to count correctly"],
          context: "Solving these problems would require a substantial amount of money and many years of work.",
          gap: "The storm caused ___ damage, and it took the town months to repair everything."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "What have rovers been doing on Mars?",
          options: ["Photographing rocks and testing the soil", "Building shelters for people to live in", "Carrying supplies back to planet Earth", "Sending food and water to astronauts"],
          evidence: "robot explorers called rovers have driven across the red deserts of Mars, photographing rocks and testing the soil",
          explain: "The first sentence says rovers have been photographing rocks and testing the soil."
        },
        {
          read: 1, type: "literal",
          q: "What is the air on Mars mostly made of?",
          options: ["Carbon dioxide", "Red desert dust", "Frozen water ice", "Harmful radiation"],
          evidence: "Its thin air is mostly carbon dioxide and cannot be breathed",
          explain: "The second paragraph says the thin air is mostly carbon dioxide."
        },
        {
          read: 1, type: "literal",
          q: "How long would the journey to Mars take?",
          options: ["More than six months each way", "Only a few minutes each way", "Just a few days each way", "Many years in each direction"],
          evidence: "The journey would take more than six months each way",
          explain: "The fourth paragraph says the journey would take more than six months each way."
        },
        {
          read: 1, type: "vocab",
          q: "Supporters say we could send 'a whole fleet of machines'. What is a 'fleet'?",
          options: ["a large group sent out together", "a single very powerful robot", "a fast rocket with a crew", "a plan for a long journey"],
          evidence: "For the cost of one human mission, supporters say, we could send a whole fleet of machines.",
          explain: "The sentence compares 'one human mission' with 'a whole fleet', so a fleet must be many machines together."
        },
        {
          read: 2, type: "inference",
          q: "Why does the author mention that 'nobody grieves' if a rover breaks down?",
          options: ["To show that losing a machine matters far less than losing a person", "To show that the people who build rovers do not care about them", "To show that rovers break down more often than people expect", "To show that nobody on Earth is interested in exploring Mars"],
          evidence: "A rover needs no food, water or air, and nobody grieves if it breaks down.",
          explain: "This sentence is part of the safety argument: a broken robot is a small loss compared with a human life."
        },
        {
          read: 2, type: "inference",
          q: "Which situation best shows the advantage of a human explorer described in the text?",
          options: ["Spotting a strange rock that was not in the plan and stopping to study it", "Driving slowly across a flat desert for many months without resting", "Waiting patiently for a list of instructions to arrive from Earth", "Working through a freezing night without food, water or shelter"],
          evidence: "A trained geologist walking on Mars could notice something unexpected, change the plan at once, and climb or dig where wheels cannot go.",
          explain: "The text says a person could notice something unexpected and change the plan at once, which a rover cannot do."
        },
        {
          read: 2, type: "sequence",
          q: "Why can engineers on Earth not steer a rover directly?",
          options: ["Radio signals take many minutes to reach Mars.", "The rover was not designed to be steered at all.", "The thin air on Mars blocks every radio signal.", "The engineers are too busy with other missions."],
          evidence: "Because radio signals take many minutes to travel between the two planets, engineers on Earth cannot steer it directly",
          explain: "The third paragraph gives the cause: radio signals take many minutes to travel between the planets."
        },
        {
          read: 2, type: "literal",
          q: "In the last paragraph, what could robots do before people arrive?",
          options: ["Map the ground and search for water ice", "Grow food and build a place to sleep", "Carry the first crew safely back home", "Make the air on Mars safe to breathe"],
          evidence: "Robots can go first, mapping the ground, searching for water ice and testing equipment",
          explain: "The last paragraph says robots can go first, mapping the ground, searching for water ice and testing equipment."
        },
        {
          read: 3, type: "main",
          q: "Which sentence best sums up the text?",
          options: ["Robots and humans each have strengths as explorers, and using both may be best.", "Robots are safer and cheaper, so there is no reason to send people to Mars.", "Humans are better explorers, so we should stop wasting money on rovers.", "Mars is too cold and too far away for anyone to learn anything from it."],
          evidence: "Perhaps the choice is not really one or the other.",
          explain: "The text gives arguments for both sides and then suggests that robots and people could work together."
        },
        {
          read: 3, type: "purpose",
          q: "Why did the author most likely write this text?",
          options: ["To set out both sides of a debate so readers can think about it", "To persuade readers that a human trip to Mars must begin now", "To teach readers how to build and steer a rover from Earth", "To warn readers that exploring space is always a waste of money"],
          evidence: "Whatever we decide, the question is worth arguing about",
          explain: "The author explains each side fairly and ends by saying the question is 'worth arguing about'."
        },
        {
          read: 3, type: "inference",
          q: "What does the answer 'Not yet' suggest about the author's view of a human mission?",
          options: ["It cannot be done today but may become possible later.", "It will never be possible, however hard we try.", "It could easily be done today if we wanted to.", "It has already been tried once and it failed."],
          evidence: "Is a human mission even feasible? Not yet.",
          explain: "'Not yet' means it is not possible now, but the word 'yet' leaves room for it to happen in the future."
        },
        {
          read: 3, type: "inference",
          q: "What does the final sentence suggest about how the debate will be settled?",
          options: ["It depends on how much risk we think learning is worth.", "It depends only on which choice costs the least money.", "It will be settled once rovers have mapped all of Mars.", "It was settled long ago by the first space scientists."],
          evidence: "because the answer says something about how much we are willing to risk in order to learn",
          explain: "The last sentence links the answer to how much we are willing to risk in order to learn, which is a question of values."
        }
      ]
    }
  ]
});
