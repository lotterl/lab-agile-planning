RP.addWorld({
  world: 10,
  name: "The Summit",
  topic: "Big ideas and debates",
  passages: [
    {
      id: "w10-a", doodle: "chat",
      title: "Arguing Against Yourself",
      genre: "story",
      paragraphs: [
        "When Mr Jacobs read out the debate teams, Ayesha was certain there had been a mistake. The topic was 'Schools should replace printed books with tablets', and she had been placed on the side arguing against it. Ayesha loved technology and read everything on a screen.",
        "'Sir, I can't argue for something I don't believe,' she said after class.",
        "'That is exactly why I chose you,' Mr Jacobs replied. 'Anyone can defend their own opinion. Understanding another perspective is the harder skill, because you have to see the question as someone else sees it.'",
        "Ayesha went home irritated. That evening she began her research carelessly, expecting to find nothing worth saying. Her assumption had always been that people who preferred paper were simply afraid of change, although she had never actually checked whether this was true. Yet the more she read, the less sure she became. Her grandmother pointed out that a book needs no charging and no data, and that it still works when the electricity is off. Her cousin, at a small rural school, said that his class shared three tablets among forty learners, and two of them had cracked screens. A printed book could be dropped, lent to a friend and passed down for years.",
        "None of this made tablets bad. Ayesha still thought it was wonderful that one thin screen could hold a whole library. But she had to concede that she had been looking at the question from one narrow place: her own home, where the wifi was fast and the lights seldom failed.",
        "On the day of the debate, her opponent, Sipho, gave a confident speech. Then Ayesha stood. She did not attack tablets. Instead she asked the audience to picture a school where the power failed twice a week and asked what those learners would read. 'A tool is only useful if everyone can rely on it,' she said. 'Let us add screens where they help, but not throw away what already works.' The hall was silent, and then it filled with applause. Even Sipho admitted afterwards that her argument had been compelling, and that he had found it hard to answer.",
        "Her team won, but that was not what Ayesha remembered. Walking home, she realised her real opinion had changed shape. It was no longer simply 'for' or 'against'. It had become more nuanced: tablets for some purposes, books for others, and a fair chance for every school. She had been asked to argue against herself, and in doing so she had learned to think."
      ],
      words: [
        {
          word: "perspective",
          pos: "noun",
          def: "a particular way of seeing or thinking about something",
          distractors: ["a short speech given at the start of a debate", "a rule that everybody in a group must follow", "a strong feeling of anger about being treated badly"],
          context: "Understanding another perspective is the harder skill, because you have to see the question as someone else sees it.",
          gap: "Living in another country for a year gave Luca a new ___ on his own home town.",
          parts: "per- (through) + spect (look)"
        },
        {
          word: "assumption",
          pos: "noun",
          def: "something you believe is true without checking",
          distractors: ["something you have tested many times", "something you say to make people laugh", "something you promise to do for a friend"],
          context: "Her assumption had always been that people who preferred paper were simply afraid of change, although she had never actually checked whether this was true.",
          gap: "We made the ___ that the shop would be open, but when we arrived the doors were locked."
        },
        {
          word: "concede",
          pos: "verb",
          def: "to admit that something is true, even though you do not want to",
          distractors: ["to repeat something loudly, so that everyone can hear you", "to pretend that something is true, in order to win", "to forget something important, because you were not listening"],
          context: "But she had to concede that she had been looking at the question from one narrow place: her own home, where the wifi was fast and the lights seldom failed.",
          gap: "After checking the map, Dad had to ___ that we had taken the wrong road an hour ago."
        },
        {
          word: "compelling",
          pos: "adjective",
          def: "so strong and convincing that it is hard to disagree",
          distractors: ["so long and boring that people stop listening", "so quiet and shy that nobody can hear it", "so angry and rude that it upsets everyone"],
          context: "Even Sipho admitted afterwards that her argument had been compelling, and that he had found it hard to answer.",
          gap: "The lawyer gave such a ___ reason that even the people who had doubted her were persuaded."
        },
        {
          word: "nuanced",
          pos: "adjective",
          def: "showing small but important differences, not just yes or no",
          distractors: ["showing strong feelings, without any careful thought", "copied from another person, without any changes", "kept secret from others, for fear of being wrong"],
          context: "It had become more nuanced: tablets for some purposes, books for others, and a fair chance for every school.",
          gap: "Instead of calling the film simply good or bad, the reviewer gave a ___ opinion that praised some parts and questioned others."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Which side of the debate was Ayesha told to argue?",
          options: ["Against replacing printed books with tablets", "In favour of replacing printed books with tablets", "Against holding debates during school time", "In favour of giving every learner a library card"],
          evidence: "The topic was 'Schools should replace printed books with tablets', and she had been placed on the side arguing against it.",
          explain: "The first paragraph gives the topic and says she was placed on the side arguing against it."
        },
        {
          read: 1, type: "literal",
          q: "What did Ayesha's grandmother point out about a book?",
          options: ["It needs no charging and no data.", "It can hold a whole library inside.", "It costs much less than a tablet.", "It is far too heavy to carry around."],
          evidence: "Her grandmother pointed out that a book needs no charging and no data, and that it still works when the electricity is off.",
          explain: "Her grandmother says a book needs no charging and no data and works when the electricity is off."
        },
        {
          read: 1, type: "literal",
          q: "How many tablets did her cousin's class of forty learners share?",
          options: ["Three", "Two", "Forty", "None"],
          evidence: "his class shared three tablets among forty learners",
          explain: "The cousin says his class shared three tablets among forty learners."
        },
        {
          read: 1, type: "vocab",
          q: "'Ayesha went home irritated.' What does 'irritated' mean?",
          options: ["annoyed", "excited", "exhausted", "frightened"],
          evidence: "Ayesha went home irritated.",
          explain: "She had just been told to argue for a side she did not believe in, so she was annoyed."
        },
        {
          read: 2, type: "inference",
          q: "Why did Mr Jacobs deliberately give Ayesha the side she disagreed with?",
          options: ["He wanted her to learn to understand a view that was not her own.", "He wanted her team to lose so that the debate would be more equal.", "He had forgotten that she preferred reading everything on a screen.", "He believed that tablets were bad and hoped she would come to agree."],
          evidence: "Understanding another perspective is the harder skill, because you have to see the question as someone else sees it.",
          explain: "Mr Jacobs says he chose her on purpose because understanding another view is the harder skill."
        },
        {
          read: 2, type: "inference",
          q: "Why was Ayesha's speech so effective even though she 'did not attack tablets'?",
          options: ["She made the audience imagine a real problem that some schools face.", "She spoke for much longer and more loudly than her opponent did.", "She told the audience that Sipho's whole speech had been untrue.", "She promised that every school would soon receive new books."],
          evidence: "Instead she asked the audience to picture a school where the power failed twice a week and asked what those learners would read.",
          explain: "Rather than attacking, she asked the audience to picture a school without reliable power, which made her point real."
        },
        {
          read: 2, type: "sequence",
          q: "What did Ayesha do before she began her research?",
          options: ["She told Mr Jacobs she could not argue the other side.", "She admitted her view came from one narrow place.", "She asked the audience to picture a school without power.", "She realised that her real opinion had changed shape."],
          evidence: "'Sir, I can't argue for something I don't believe,' she said after class.",
          explain: "She spoke to Mr Jacobs after class, and only began her research that evening."
        },
        {
          read: 2, type: "literal",
          q: "What was wrong with two of the tablets at her cousin's school?",
          options: ["They had cracked screens.", "They had run out of data.", "They had been stolen.", "They were far too slow."],
          evidence: "two of them had cracked screens",
          explain: "The cousin says two of the three tablets had cracked screens."
        },
        {
          read: 3, type: "main",
          q: "What is the main message of the story?",
          options: ["Arguing for a view you disagree with can make your own thinking deeper.", "Printed books are always more useful to schools than modern tablets.", "Winning a debate is the best way to prove that your opinion is right.", "Teachers should let learners choose which side of a debate to argue."],
          evidence: "She had been asked to argue against herself, and in doing so she had learned to think.",
          explain: "The final sentence sums it up: by arguing against herself, Ayesha learned to think."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author describe Ayesha's home as a place 'where the wifi was fast and the lights seldom failed'?",
          options: ["To show why she had not noticed the problems other learners face", "To show that her family was the richest family in the whole town", "To explain why she did her research at home and not at school", "To prove that tablets work well in every home and every school"],
          evidence: "But she had to concede that she had been looking at the question from one narrow place: her own home, where the wifi was fast and the lights seldom failed.",
          explain: "The detail explains her 'narrow place': at her home tablets always worked, so she had not thought about homes where they would not."
        },
        {
          read: 3, type: "inference",
          q: "What does it mean that Ayesha's opinion 'had changed shape'?",
          options: ["It became more detailed instead of simply switching sides.", "It turned into the exact opposite of what she had believed.", "It stayed the same, but she explained it in better words.", "It disappeared, and she no longer cared about the topic."],
          evidence: "It was no longer simply 'for' or 'against'.",
          explain: "Her new view is not just 'for' or 'against': she now sees a use for both tablets and books."
        },
        {
          read: 3, type: "inference",
          q: "Why was winning 'not what Ayesha remembered'?",
          options: ["What she had learned mattered more to her than the result.", "She felt guilty because she had not really deserved to win.", "She was still angry with Mr Jacobs for choosing her side.", "She forgot the result because the debate was so long ago."],
          evidence: "Walking home, she realised her real opinion had changed shape.",
          explain: "The paragraph goes on to describe how her thinking changed, which is what stayed with her after the debate."
        }
      ]
    },
    {
      id: "w10-b", doodle: "scale",
      title: "Equal or Fair?",
      genre: "info",
      paragraphs: [
        "Imagine three learners trying to watch a soccer match over a wooden fence. One is tall, one is of medium height and one is short. Someone arrives with three boxes to stand on. What is the right way to share them?",
        "The first answer most people give is one box each. This follows a simple principle: treat everyone the same. Equal shares are easy to measure, and nobody can complain that another person received more. But look at the result. The tall learner, who could already see, now stands even higher. The shortest learner, even on a box, still stares at wooden planks.",
        "A second answer is to give the boxes according to need: none to the tallest, one to the middle learner and two to the shortest. Now all three can watch the game. The shares are unequal, yet many people would call this outcome more just, because everyone ends up with the same chance to see.",
        "Which answer is correct? Thinkers have argued about this for thousands of years, and it remains a real dilemma, because each choice gives up something valuable. Sharing equally ignores the fact that people start in different positions. Sharing by need raises difficult questions of its own. Who decides what each person needs? The tall learner might have a legitimate complaint: perhaps she brought one of the boxes herself, or waited longest in the queue. Should effort and ownership count for nothing?",
        "The same puzzle appears whenever something limited must be shared. A teacher has thirty minutes of extra help to give: should every learner get one minute, or should most of the time go to those who are struggling? A town has little water during a drought: should each household receive the same amount, or should larger families receive more? There are three common ways to allocate such things: equally, by need, or by what people have earned. Each can be defended, and each can seem unfair to someone.",
        "Because of this, how a decision is made matters as much as the decision itself. People accept an outcome more readily when the rules are explained openly, when the person deciding is impartial and gains nothing either way, and when those affected have been heard. Fairness, then, is not a formula that produces one right answer. It is a conversation that every community must keep having."
      ],
      words: [
        {
          word: "principle",
          pos: "noun",
          def: "a basic rule or idea that guides how you act",
          distractors: ["a wooden box that you can stand on to see", "a prize that is given to the best learner", "a mistake that is made again and again"],
          context: "This follows a simple principle: treat everyone the same.",
          gap: "Our coach works on one ___: everyone who comes to practice gets a turn to play."
        },
        {
          word: "dilemma",
          pos: "noun",
          def: "a hard choice where every option has a cost",
          distractors: ["an easy choice that everyone agrees with", "a long argument that ends in a fight", "a clever answer to a difficult question"],
          context: "Thinkers have argued about this for thousands of years, and it remains a real dilemma, because each choice gives up something valuable.",
          gap: "Karabo faced a ___: go to her best friend's party or play in the final her team had worked for all year."
        },
        {
          word: "legitimate",
          pos: "adjective",
          def: "fair and reasonable, with good grounds",
          distractors: ["loud and rude, with no manners", "silly and childish, with no point", "secret and hidden, with no proof"],
          context: "The tall learner might have a legitimate complaint: perhaps she brought one of the boxes herself, or waited longest in the queue.",
          gap: "Being stuck behind an accident on the highway is a ___ reason for arriving late."
        },
        {
          word: "allocate",
          pos: "verb",
          def: "to decide who gets how much of something",
          distractors: ["to keep everything for yourself", "to count something more than once", "to throw away what is left over"],
          context: "There are three common ways to allocate such things: equally, by need, or by what people have earned.",
          gap: "The librarian had to ___ the twelve new books among four classes.",
          parts: "al- (to) + loc (place)"
        },
        {
          word: "impartial",
          pos: "adjective",
          def: "not taking sides; treating everyone the same",
          distractors: ["not paying attention; easily bored", "not telling the truth; hiding facts", "not willing to decide; always unsure"],
          context: "People accept an outcome more readily when the rules are explained openly, when the person deciding is impartial and gains nothing either way, and when those affected have been heard.",
          gap: "A referee must be ___, even when her own cousin is playing for one of the teams.",
          parts: "im- (not) + partial (favouring one side)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "What are the three learners in the example trying to do?",
          options: ["Watch a soccer match over a fence", "Build a wooden fence around a field", "Carry three heavy boxes to school", "Win a place in the soccer team"],
          evidence: "Imagine three learners trying to watch a soccer match over a wooden fence.",
          explain: "The first sentence says they are trying to watch a soccer match over a wooden fence."
        },
        {
          read: 1, type: "literal",
          q: "What is the first answer most people give?",
          options: ["Give each learner one box.", "Give the tallest learner all the boxes.", "Give the shortest learner two boxes.", "Give the boxes to whoever asks first."],
          evidence: "The first answer most people give is one box each.",
          explain: "The second paragraph begins by saying that most people first answer 'one box each'."
        },
        {
          read: 1, type: "literal",
          q: "In the second answer, how many boxes does the shortest learner get?",
          options: ["Two", "One", "Three", "None"],
          evidence: "none to the tallest, one to the middle learner and two to the shortest",
          explain: "The third paragraph says none go to the tallest, one to the middle learner and two to the shortest."
        },
        {
          read: 1, type: "vocab",
          q: "Many people 'would call this outcome more just'. What does 'outcome' mean?",
          options: ["the way something ends up", "the cause of a problem", "the start of an argument", "the price of something"],
          evidence: "The shares are unequal, yet many people would call this outcome more just, because everyone ends up with the same chance to see.",
          explain: "The sentence explains the outcome with the words 'everyone ends up with', so an outcome is the final result."
        },
        {
          read: 2, type: "inference",
          q: "In the fence example, what is the weakness of giving one box each?",
          options: ["It does not help the learner who needs help most.", "It is too difficult to measure the shares correctly.", "It makes the tallest learner unable to see the game.", "It leaves one of the three boxes standing unused."],
          evidence: "The shortest learner, even on a box, still stares at wooden planks.",
          explain: "With one box each, the shortest learner still cannot see, so equal shares did not solve the problem."
        },
        {
          read: 2, type: "inference",
          q: "Why does the author suggest the tall learner may have brought a box herself?",
          options: ["To show that need may not be the only thing that should count", "To show that the tall learner is selfish and likes to complain", "To show that sharing by need is always the wrong decision", "To show that the boxes were stolen from the tall learner"],
          evidence: "Should effort and ownership count for nothing?",
          explain: "The author asks whether effort and ownership should count for nothing, showing that sharing by need has problems too."
        },
        {
          read: 2, type: "sequence",
          q: "What is the result when the boxes are shared according to need?",
          options: ["All three learners can watch the game.", "Only the tallest learner can see the game.", "Everyone receives the same number of boxes.", "The shortest learner still sees only planks."],
          evidence: "Now all three can watch the game.",
          explain: "After the boxes are given by need, the text says, 'Now all three can watch the game.'"
        },
        {
          read: 2, type: "literal",
          q: "How much extra help does the teacher in the example have to give?",
          options: ["Thirty minutes", "One minute each", "Three hours", "A whole school day"],
          evidence: "A teacher has thirty minutes of extra help to give",
          explain: "The fifth paragraph says the teacher has thirty minutes of extra help to give."
        },
        {
          read: 3, type: "main",
          q: "What is the main idea of the text?",
          options: ["Fairness has no single formula, so how we decide matters as much as what we decide.", "Sharing equally is the only way of sharing that is fair to every single person.", "People in need should always receive more than everybody else in a community.", "Arguments about fairness are a waste of time because nobody ever agrees."],
          evidence: "Fairness, then, is not a formula that produces one right answer.",
          explain: "The text shows that each way of sharing can be defended and concludes that fairness is not a formula with one right answer."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author begin with the three learners at the fence?",
          options: ["To make a difficult idea clear with a simple picture", "To teach readers the safest way to watch soccer", "To show that tall people are luckier than others", "To prove that wooden fences ought to be lower"],
          evidence: "What is the right way to share them?",
          explain: "The simple example ends with the question the whole text explores: what is the right way to share?"
        },
        {
          read: 3, type: "inference",
          q: "Why does it matter that the person deciding 'gains nothing either way'?",
          options: ["People can trust that the decision was not made selfishly.", "People prefer decisions that are made as quickly as possible.", "The person deciding will then always choose equal shares.", "The person deciding will not need to explain the rules."],
          evidence: "when the person deciding is impartial and gains nothing either way",
          explain: "The text says people accept an outcome more readily when the decider gains nothing, because they can trust the decision."
        },
        {
          read: 3, type: "inference",
          q: "What does the author suggest by calling fairness 'a conversation that every community must keep having'?",
          options: ["Fairness has to be worked out again as new situations arise.", "Fairness is something people talk about but never achieve.", "Fairness was decided long ago and needs no more discussion.", "Fairness matters only in large towns and not in small groups."],
          evidence: "It is a conversation that every community must keep having.",
          explain: "'Must keep having' shows that the discussion is never finished; each community has to keep working it out."
        }
      ]
    },
    {
      id: "w10-c", doodle: "paw",
      title: "Should We Bring Back the Quagga?",
      genre: "info",
      paragraphs: [
        "Two hundred years ago, herds of quaggas grazed on the plains of South Africa. The quagga looked like a zebra that an artist had left unfinished: boldly striped at the front, but plain brown towards the back. Hunters shot them in great numbers, and the last one died in a zoo in Amsterdam in 1883. For a long time people believed that extinction was irreversible: once a kind of animal was gone, it could never return.",
        "Today some scientists question that belief. Studies of old museum skins showed that the quagga was not a separate species but a kind of plains zebra. So, in South Africa, the Quagga Project has spent decades choosing plains zebras with fewer stripes and breeding them together, generation after generation. Some of the foals now look remarkably like the animals in museum displays. Elsewhere, laboratories are studying the remains of mammoths and other lost creatures, hoping to go further still. Bringing back lost animals has become one of the most controversial ideas in modern science, with experts disagreeing strongly about it.",
        "Supporters argue that humans destroyed these animals, so humans have a duty to repair the damage where they can. They add that the methods developed along the way could help endangered animals that are still alive. A returning quagga might also inspire the public to care more about wild places.",
        "Critics are not convinced. An animal that looks like a quagga, they say, is not necessarily a quagga; nobody knows how the original behaved, or what else was lost with it. Their second objection concerns money. Funds for protecting nature are limited, and many living species, such as rhinos and pangolins, are in serious danger right now. Surely, critics argue, we should prioritise the animals that can still be saved before spending on those already gone. Some fear a further risk: if people believe that extinction can be undone, they may take less care to prevent it.",
        "Beneath these practical arguments lies an ethical question, one about right and wrong: not 'Can we do this?' but 'Should we?' No experiment can answer that. It depends on what we believe we owe to the natural world and to the people who will inherit it.",
        "One point, however, unites both sides. For thousands of threatened species, extinction is not yet inevitable. Whether or not the project's foals deserve the name quagga, the surest way to keep an animal on Earth is never to lose it in the first place."
      ],
      words: [
        {
          word: "irreversible",
          pos: "adjective",
          def: "impossible to change back to how it was",
          distractors: ["likely to happen again in a short time", "easy to repair with a little effort", "difficult to notice until it is too late"],
          context: "For a long time people believed that extinction was irreversible: once a kind of animal was gone, it could never return.",
          gap: "Once you have baked the cake, the change is ___; you cannot turn it back into flour and eggs.",
          parts: "ir- (not) + reverse (turn back) + -ible (able to be)"
        },
        {
          word: "controversial",
          pos: "adjective",
          def: "causing a lot of strong disagreement",
          distractors: ["costing a great deal of money", "making most people feel calm", "taking a very long time to finish"],
          context: "Bringing back lost animals has become one of the most controversial ideas in modern science, with experts disagreeing strongly about it.",
          gap: "The plan to cut down the old trees was so ___ that neighbours argued about it for weeks.",
          parts: "contro- (against) + vers (turn)"
        },
        {
          word: "prioritise",
          pos: "verb",
          def: "to treat something as more important and deal with it first",
          distractors: ["to leave something until last because it is too difficult", "to share something equally among a group of people", "to describe something in detail so that others understand"],
          context: "Surely, critics argue, we should prioritise the animals that can still be saved before spending on those already gone.",
          gap: "With three tests this week, Farah decided to ___ maths because it was on Monday.",
          parts: "prior (earlier, first) + -ise (to make)"
        },
        {
          word: "ethical",
          pos: "adjective",
          def: "to do with what is right and wrong",
          distractors: ["to do with money and what things cost", "to do with animals and where they live", "to do with the past and how it is studied"],
          context: "Beneath these practical arguments lies an ethical question, one about right and wrong: not 'Can we do this?' but 'Should we?'",
          gap: "Whether it is ever acceptable to break a promise is an ___ problem, not a scientific one."
        },
        {
          word: "inevitable",
          pos: "adjective",
          def: "certain to happen and impossible to stop",
          distractors: ["unlikely to happen for many years", "pleasant to imagine but not real", "dangerous to people who live nearby"],
          context: "For thousands of threatened species, extinction is not yet inevitable.",
          gap: "After a week without any sleep, it was ___ that he would make mistakes in the exam.",
          parts: "in- (not) + evit (avoid) + -able (able to be)"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "How was a quagga different from an ordinary zebra?",
          options: ["It had stripes only on the front of its body.", "It had stripes only on the back of its body.", "It was much larger and had a longer mane.", "It was completely brown with no stripes."],
          evidence: "boldly striped at the front, but plain brown towards the back",
          explain: "The first paragraph says the quagga was boldly striped at the front but plain brown towards the back."
        },
        {
          read: 1, type: "literal",
          q: "Where did the last quagga die?",
          options: ["In a zoo in Amsterdam", "On the plains of the Karoo", "In a museum in South Africa", "In a science laboratory"],
          evidence: "the last one died in a zoo in Amsterdam in 1883",
          explain: "The text says the last one died in a zoo in Amsterdam in 1883."
        },
        {
          read: 1, type: "literal",
          q: "What does the Quagga Project do?",
          options: ["It breeds plains zebras that have fewer stripes.", "It collects old quagga skins for museums.", "It protects rhinos and pangolins from hunters.", "It studies the remains of mammoths in laboratories."],
          evidence: "the Quagga Project has spent decades choosing plains zebras with fewer stripes and breeding them together",
          explain: "The second paragraph says the project chooses plains zebras with fewer stripes and breeds them together."
        },
        {
          read: 1, type: "vocab",
          q: "'Herds of quaggas grazed on the plains.' What does 'grazed' mean?",
          options: ["fed on grass", "ran very fast", "hid from hunters", "slept in groups"],
          evidence: "Two hundred years ago, herds of quaggas grazed on the plains of South Africa.",
          explain: "Animals like zebras graze when they move about on the plains eating grass."
        },
        {
          read: 2, type: "inference",
          q: "Why do critics doubt that the project's animals are true quaggas?",
          options: ["Looking like a quagga is not the same as being one in every way.", "The animals still have exactly as many stripes as other zebras.", "The animals were born in a zoo and not on the open plains.", "Scientists have proved that quaggas were never really zebras."],
          evidence: "An animal that looks like a quagga, they say, is not necessarily a quagga; nobody knows how the original behaved, or what else was lost with it.",
          explain: "Critics say that appearance is not everything: nobody knows how the original behaved or what else was lost."
        },
        {
          read: 2, type: "inference",
          q: "Why was it important to learn that the quagga was a kind of plains zebra?",
          options: ["It meant living plains zebras could be bred to look like it.", "It meant the quagga had never really been extinct at all.", "It meant museums no longer needed to keep the old skins.", "It meant hunters had not been responsible for its loss."],
          evidence: "Studies of old museum skins showed that the quagga was not a separate species but a kind of plains zebra.",
          explain: "The word 'So' in the next sentence shows the project breeds plains zebras because the quagga was one of them."
        },
        {
          read: 2, type: "sequence",
          q: "According to critics, what might happen if people believe extinction can be undone?",
          options: ["They may take less care to prevent it.", "They may give more money to protect nature.", "They may stop visiting museum displays.", "They may begin to hunt plains zebras again."],
          evidence: "if people believe that extinction can be undone, they may take less care to prevent it",
          explain: "The fourth paragraph gives this cause and effect: believing extinction can be undone may lead to less care."
        },
        {
          read: 2, type: "literal",
          q: "Which living animals does the text name as being in serious danger?",
          options: ["Rhinos and pangolins", "Mammoths and quaggas", "Plains zebras and foals", "Lions and elephants"],
          evidence: "many living species, such as rhinos and pangolins, are in serious danger right now",
          explain: "The text gives rhinos and pangolins as examples of living species in serious danger."
        },
        {
          read: 3, type: "main",
          q: "Which sentence best sums up the text?",
          options: ["People disagree about bringing back lost animals, but agree we must protect living ones.", "The quagga has been brought back, which proves that extinction is no longer a problem.", "Scientists waste money on quaggas and mammoths, and their projects should be stopped.", "The quagga was a strange zebra that was hunted until the last one died in a zoo."],
          evidence: "One point, however, unites both sides.",
          explain: "The text presents both sides of the debate and ends with the point they share: prevent extinction in the first place."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author end with a point that 'unites both sides'?",
          options: ["To turn attention to saving the species that are still alive", "To show that the supporters have clearly won the argument", "To show that the critics have clearly won the argument", "To suggest that the whole debate has been a waste of time"],
          evidence: "the surest way to keep an animal on Earth is never to lose it in the first place",
          explain: "The ending moves from the disagreement to something everyone accepts: it is best never to lose a species at all."
        },
        {
          read: 3, type: "inference",
          q: "Why does the author say that 'No experiment can answer that'?",
          options: ["Science can show what is possible, but not what is right.", "Scientists have not yet built good enough equipment.", "Experiments on animals are not allowed in South Africa.", "The question is too simple to need any experiment."],
          evidence: "not 'Can we do this?' but 'Should we?'",
          explain: "'Should we?' is a question about right and wrong, which depends on beliefs, not on the results of an experiment."
        },
        {
          read: 3, type: "inference",
          q: "According to supporters, how could work on lost animals help animals like the rhino?",
          options: ["The methods developed could be used on endangered animals.", "The money raised would all be given to rhino parks.", "The new quaggas would protect rhinos from danger.", "The public would stop caring about extinct animals."],
          evidence: "They add that the methods developed along the way could help endangered animals that are still alive.",
          explain: "Supporters say the methods developed along the way could help endangered animals that are still alive, such as rhinos."
        }
      ]
    }
  ]
});
