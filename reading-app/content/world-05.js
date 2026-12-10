RP.addWorld({
  world: 5,
  name: "Mountain Pass",
  topic: "Journeys and exploring",
  passages: [
    {
      id: "w05-a", doodle: "bus",
      title: "The Road to Gogo's House",
      genre: "story",
      paragraphs: [
        "The bus left Johannesburg before the sun came up. He and his older sister Lindiwe were going to spend the holidays with Gogo in the Eastern Cape. It was the longest journey he had ever taken, almost eleven hours on the road.",
        "\"Which way do we go?\" he asked. Lindiwe opened the map on her phone and showed him the route, a blue line that ran past Bloemfontein and then down towards the sea. \"We follow this road all the way,\" she said.",
        "By the afternoon, the land had changed. The bus climbed slowly up a steep hill, and its engine groaned as the road rose higher and higher. From the top, Thabo could see green hills dotted with round houses.",
        "When the bus finally stopped, it was almost dark. Thabo felt so weary that his legs were stiff and his eyes kept closing. Then he saw a small woman in a blue blanket waving at the gate. This was the place they had been travelling to all day, and they had reached their destination at last. \"My children!\" Gogo called, and suddenly he did not feel tired at all."
      ],
      words: [
        {
          word: "journey",
          pos: "noun",
          def: "a long trip from one place to another",
          distractors: ["a short rest in the middle of the day", "a large bus that carries many people", "a holiday spent at home with family"],
          context: "It was the longest journey he had ever taken, almost eleven hours on the road.",
          gap: "The ___ from our village to the city takes a whole day by train."
        },
        {
          word: "route",
          pos: "noun",
          def: "the way you follow to get from one place to another",
          distractors: ["the time it takes to get from one place to another", "the ticket you need to ride on a bus or a train", "the place where a long trip comes to an end"],
          context: "Lindiwe opened the map on her phone and showed him the route, a blue line that ran past Bloemfontein and then down towards the sea.",
          gap: "The taxi driver knows the quickest ___ to the clinic."
        },
        {
          word: "steep",
          pos: "adjective",
          def: "rising very sharply, so it is hard to climb",
          distractors: ["flat and smooth, so it is easy to walk on", "wide and busy, with a lot of traffic", "long and straight, with no turns at all"],
          context: "The bus climbed slowly up a steep hill, and its engine groaned as the road rose higher and higher.",
          gap: "The path was so ___ that we had to hold on to the rocks to climb it."
        },
        {
          word: "weary",
          pos: "adjective",
          def: "very tired, often after doing something for a long time",
          distractors: ["very hungry, often after missing a meal", "very excited about something that is coming", "very cold after being outside for a long time"],
          context: "Thabo felt so weary that his legs were stiff and his eyes kept closing.",
          gap: "After walking all day in the hot sun, the ___ hikers sat down to rest."
        },
        {
          word: "destination",
          pos: "noun",
          def: "the place you are travelling to",
          distractors: ["the place where a trip begins", "the person who drives a bus", "the bag you take on a trip"],
          context: "This was the place they had been travelling to all day, and they had reached their destination at last.",
          gap: "The plane landed at its ___ two hours late."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Where did the bus trip begin?",
          options: ["In Johannesburg", "In Bloemfontein", "In the Eastern Cape", "In a town by the sea"],
          evidence: "The bus left Johannesburg before the sun came up.",
          explain: "The very first sentence says the bus left Johannesburg."
        },
        {
          read: 1, type: "literal",
          q: "Who were Thabo and Lindiwe going to stay with?",
          options: ["Gogo", "Their uncle", "A school friend", "The bus driver"],
          evidence: "He and his older sister Lindiwe were going to spend the holidays with Gogo in the Eastern Cape.",
          explain: "The text says they were going to spend the holidays with Gogo."
        },
        {
          read: 1, type: "literal",
          q: "What could Thabo see from the top of the hill?",
          options: ["Green hills dotted with round houses", "The blue sea and a long sandy beach", "The tall buildings of a busy city", "A wide river with a bridge over it"],
          evidence: "From the top, Thabo could see green hills dotted with round houses.",
          explain: "The text tells us exactly what he saw from the top: green hills and round houses."
        },
        {
          read: 1, type: "vocab",
          q: "The engine \"groaned\" as the bus went up the hill. What does this tell us about the engine?",
          options: ["It made a low sound, as if working hard.", "It went quiet and then it stopped.", "It made a soft and happy humming sound.", "It began to run much faster than before."],
          evidence: "The bus climbed slowly up a steep hill, and its engine groaned as the road rose higher and higher.",
          explain: "The bus was climbing slowly up a hill, so the groan is the sound of an engine working hard."
        },
        {
          read: 2, type: "inference",
          q: "What can we tell about Thabo from the first paragraph?",
          options: ["He has not travelled this far before.", "He takes this bus every holiday.", "He does not want to visit Gogo.", "He is travelling without his family."],
          evidence: "It was the longest journey he had ever taken",
          explain: "If this is the longest journey he has ever taken, he has never gone this far before."
        },
        {
          read: 2, type: "inference",
          q: "Why did Thabo suddenly stop feeling tired at the end?",
          options: ["He was so happy to see Gogo.", "He had slept well on the bus.", "Lindiwe gave him something to eat.", "The cold evening air woke him up."],
          evidence: "\"My children!\" Gogo called, and suddenly he did not feel tired at all.",
          explain: "His tiredness goes away at the moment Gogo calls to them, so it is the joy of seeing her."
        },
        {
          read: 2, type: "sequence",
          q: "Which of these happened first?",
          options: ["Lindiwe showed Thabo the blue line on her map.", "The bus climbed slowly up a hill.", "Thabo's legs felt stiff and his eyes kept closing.", "A woman in a blue blanket waved at the gate."],
          evidence: "Lindiwe opened the map on her phone and showed him the route",
          explain: "Lindiwe shows the map in the second paragraph, before the hill and before they arrive."
        },
        {
          read: 2, type: "literal",
          q: "What time of day was it when the bus finally stopped?",
          options: ["Almost dark", "Early morning", "The middle of the day", "Just after lunch"],
          evidence: "When the bus finally stopped, it was almost dark.",
          explain: "The last paragraph says it was almost dark when the bus stopped."
        },
        {
          read: 3, type: "main",
          q: "Which sentence is the best summary of the story?",
          options: ["A boy and his sister take a long bus trip to reach Gogo.", "A boy learns how to read a map on his sister's phone.", "A bus struggles to climb a hill in the Eastern Cape.", "A sister has to look after her brother in a big city."],
          evidence: "He and his older sister Lindiwe were going to spend the holidays with Gogo in the Eastern Cape.",
          explain: "The whole story follows the long bus trip, from leaving Johannesburg to arriving at Gogo's gate."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author tell us that Thabo's legs were stiff and his eyes kept closing?",
          options: ["To show how tiring the long trip had been", "To show that Thabo had become ill", "To explain why the bus had to stop", "To show that Thabo was bored by the village"],
          evidence: "his legs were stiff and his eyes kept closing",
          explain: "These details help us feel how tired Thabo was after so many hours on the bus."
        },
        {
          read: 3, type: "inference",
          q: "How does Lindiwe treat her brother on the bus?",
          options: ["She is patient and helps him understand.", "She is cross about all his questions.", "She ignores him and plays on her phone.", "She teases him for being so young."],
          evidence: "\"We follow this road all the way,\" she said.",
          explain: "When Thabo asks a question, Lindiwe shows him the map and explains it calmly."
        },
        {
          read: 3, type: "inference",
          q: "What does \"the land had changed\" suggest?",
          options: ["They had travelled far from the city.", "A storm had come during the day.", "The bus had turned back towards home.", "The driver had lost the way."],
          evidence: "By the afternoon, the land had changed.",
          explain: "After many hours of driving, the land looks different because they are now far from where they started."
        }
      ]
    },
    {
      id: "w05-b", doodle: "mountain",
      title: "Climbing Table Mountain",
      genre: "info",
      paragraphs: [
        "Table Mountain stands above the city of Cape Town. It is a famous landmark, a place that people know at once when they see it, because its top is long and flat like a table. Ships far out at sea can spot it.",
        "Every year, many visitors come to explore the mountain and find out what is hidden along its paths. Some ride up in a cable car, which takes only a few minutes. Others choose to walk. One well-known path climbs through a narrow gap between two high walls of rock, where there is only a little space on each side of the hikers.",
        "Walking to the summit, the very top of the mountain, takes many people two to three hours. Up there, more than a thousand metres above the sea, they can look down on the city, the harbour and the ocean.",
        "Hikers need to be cautious, though, because the weather can change quickly. Thick cloud sometimes rolls over the mountain like a white cloth. Careful hikers start early, carry water and warm clothes, stay on the path, and never walk alone."
      ],
      words: [
        {
          word: "landmark",
          pos: "noun",
          def: "something easy to see and know, which helps you tell where you are",
          distractors: ["a line on a map that shows where one country ends", "a high place where the weather is always very cold", "a sign next to a road that tells drivers how fast to go"],
          context: "It is a famous landmark, a place that people know at once when they see it, because its top is long and flat like a table.",
          gap: "The tall red water tower is a ___ that helps visitors find our school.",
          parts: "land + mark (a sign)"
        },
        {
          word: "explore",
          pos: "verb",
          def: "to travel around a place to find out what is there",
          distractors: ["to leave a place as quickly as you can", "to draw a picture of a place from memory", "to stay in one place for a very long time"],
          context: "Every year, many visitors come to explore the mountain and find out what is hidden along its paths.",
          gap: "On Saturday we will ___ the caves and see what we can find inside."
        },
        {
          word: "narrow",
          pos: "adjective",
          def: "having only a small distance from one side to the other",
          distractors: ["having a long way from the top to the bottom", "having many bends and turns along the way", "having a smooth top that is easy to slip on"],
          context: "One well-known path climbs through a narrow gap between two high walls of rock, where there is only a little space on each side of the hikers.",
          gap: "The bridge was so ___ that only one person could cross at a time."
        },
        {
          word: "summit",
          pos: "noun",
          def: "the highest point of a mountain",
          distractors: ["the lowest part of a valley", "the rocky side of a hill", "the path up a mountain"],
          context: "Walking to the summit, the very top of the mountain, takes many people two to three hours.",
          gap: "After a long climb, the hikers stood on the ___ and looked down at the clouds below."
        },
        {
          word: "cautious",
          pos: "adjective",
          def: "careful to stay away from danger",
          distractors: ["quick to finish a hard job", "happy to try something new", "afraid to leave the house"],
          context: "Hikers need to be cautious, though, because the weather can change quickly.",
          gap: "Be ___ when you cross the busy road, and look both ways first."
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "Why do people know Table Mountain at once when they see it?",
          options: ["Its top is long and flat like a table.", "It is the highest mountain in the world.", "It is always covered in white snow.", "It stands on an island in the sea."],
          evidence: "because its top is long and flat like a table",
          explain: "The first paragraph says people know it at once because of its long, flat top."
        },
        {
          read: 1, type: "literal",
          q: "How long does the cable car ride take?",
          options: ["Only a few minutes", "About one hour", "Two to three hours", "About half a day"],
          evidence: "Some ride up in a cable car, which takes only a few minutes.",
          explain: "The text says the cable car takes only a few minutes; two to three hours is the walking time."
        },
        {
          read: 1, type: "literal",
          q: "What do careful hikers carry with them?",
          options: ["Water and warm clothes", "A tent and a blanket", "A map and a torch", "Food and a camera"],
          evidence: "Careful hikers start early, carry water and warm clothes, stay on the path, and never walk alone.",
          explain: "The last sentence lists what careful hikers carry: water and warm clothes."
        },
        {
          read: 1, type: "vocab",
          q: "\"Ships far out at sea can spot it.\" What does \"spot\" mean here?",
          options: ["see or notice", "sail around", "draw a picture of", "keep away from"],
          evidence: "Ships far out at sea can spot it.",
          explain: "The paragraph is about how easy the mountain is to see and know, so \"spot\" means to see or notice it."
        },
        {
          read: 2, type: "inference",
          q: "Why might some visitors choose the cable car instead of walking?",
          options: ["It is much quicker than walking up.", "It is the only way to reach the top.", "Walking on the mountain is not allowed.", "It passes through a gap in the rock."],
          evidence: "Some ride up in a cable car, which takes only a few minutes.",
          explain: "The cable car takes minutes, while walking takes two to three hours, so it is far quicker."
        },
        {
          read: 2, type: "inference",
          q: "Why should hikers take warm clothes even if the morning is sunny?",
          options: ["The weather on the mountain can change fast.", "The cable car is very cold inside.", "The path goes through deep, cold water.", "The walk always ends late at night."],
          evidence: "because the weather can change quickly",
          explain: "The text warns that the weather can change quickly, so a sunny morning may not stay warm."
        },
        {
          read: 2, type: "sequence",
          q: "On the well-known path, what do hikers climb through before they reach the top?",
          options: ["A narrow gap between high walls of rock", "A thick forest of very tall trees", "The harbour beside the ocean", "A tunnel built for the cable car"],
          evidence: "One well-known path climbs through a narrow gap between two high walls of rock",
          explain: "The path goes through the gap between the rock walls on the way up, before the summit."
        },
        {
          read: 2, type: "literal",
          q: "How high is the top of Table Mountain?",
          options: ["More than a thousand metres above the sea", "Less than a hundred metres above the sea", "Exactly five hundred metres above the sea", "More than ten thousand metres above the sea"],
          evidence: "more than a thousand metres above the sea",
          explain: "The third paragraph says the top is more than a thousand metres above the sea."
        },
        {
          read: 3, type: "main",
          q: "Which would be another good title for this text?",
          options: ["A Famous Flat-Topped Mountain", "How Cable Cars Are Built", "The Ships of Cape Town Harbour", "Why Clouds Look Like Cloth"],
          evidence: "Every year, many visitors come to explore the mountain",
          explain: "The whole text is about Table Mountain, how people visit it and how to do so safely."
        },
        {
          read: 3, type: "purpose",
          q: "Why did the author include the last paragraph?",
          options: ["To help hikers stay safe on the mountain", "To stop people from visiting the mountain", "To explain how clouds are made", "To show that the cable car is better"],
          evidence: "Careful hikers start early, carry water and warm clothes, stay on the path, and never walk alone.",
          explain: "The last paragraph gives safety advice: what the danger is and what careful hikers do about it."
        },
        {
          read: 3, type: "inference",
          q: "What can you tell about the view from the top?",
          options: ["You can see very far in many directions.", "You can only see rocks and thick cloud.", "It is the same as the view from the city.", "It can only be seen from the cable car."],
          evidence: "they can look down on the city, the harbour and the ocean",
          explain: "From the top, people can see the city, the harbour and the ocean, so the view is very wide."
        },
        {
          read: 3, type: "inference",
          q: "Which visitor is following the advice in the text best?",
          options: ["Mia sets off early with a friend and a bottle of water.", "Jabu leaves the path to try a shortcut he has found.", "Ravi starts his climb alone late in the afternoon.", "Zola wears only a T-shirt because the morning is sunny."],
          evidence: "Careful hikers start early, carry water and warm clothes, stay on the path, and never walk alone.",
          explain: "Mia starts early, has company and carries water, just as the text says careful hikers do."
        }
      ]
    },
    {
      id: "w05-c", doodle: "boat",
      title: "Five Days at Sea",
      genre: "story",
      paragraphs: [
        "Kagiso had never been on a ship before. Now he stood on the deck beside his aunt, Dr Naidoo, watching Cape Town grow smaller behind them. The voyage across the cold southern sea would take five days.",
        "They were sailing to a remote island, so far from any town that no one lived there except a small team of weather scientists. The ship carried their supplies for the year: boxes of food, medicine, fuel and tools. \"If we forget something, they must do without it,\" said his aunt.",
        "On the second day, the waves grew tall and Kagiso felt sick. He wanted to stay in his bunk, but he was determined to see everything. He had promised his class a full report, and he would not give up. Slowly he climbed the stairs to the bridge, the room where the ship is steered.",
        "There, the captain showed him how she could navigate without seeing any land. A screen showed the ship's position, and a compass showed its direction. \"The sea has no road signs,\" she said, smiling. \"So we must find our own way.\" Kagiso wrote down every word."
      ],
      words: [
        {
          word: "voyage",
          pos: "noun",
          def: "a long trip, usually by ship",
          distractors: ["a short walk along a beach", "a large boat that carries cars", "a strong wind out at sea"],
          context: "The voyage across the cold southern sea would take five days.",
          gap: "Long ago, a sea ___ from Europe to India took many months."
        },
        {
          word: "remote",
          pos: "adjective",
          def: "far away from places where people live",
          distractors: ["full of busy shops and crowded streets", "close to the middle of a big town", "covered with many trees and plants"],
          context: "They were sailing to a remote island, so far from any town that no one lived there except a small team of weather scientists.",
          gap: "The farm is so ___ that the nearest shop is three hours away."
        },
        {
          word: "supplies",
          pos: "noun",
          def: "the food and other things people need to live or do a job",
          distractors: ["the people who work together on a ship or a plane", "the money people are paid for the work they do", "the rules people must follow when they are at sea"],
          context: "The ship carried their supplies for the year: boxes of food, medicine, fuel and tools.",
          gap: "Before the camping trip, we packed ___ such as food, water and matches."
        },
        {
          word: "determined",
          pos: "adjective",
          def: "having decided firmly to do something, even if it is hard",
          distractors: ["feeling much too tired to do anything more", "being unsure about what to do next", "wanting someone else to do the hard work"],
          context: "He wanted to stay in his bunk, but he was determined to see everything.",
          gap: "Although she fell twice, Naledi was ___ to finish the race."
        },
        {
          word: "navigate",
          pos: "verb",
          def: "to find the right way to travel from one place to another",
          distractors: ["to tie a boat up so that it cannot float away", "to send a message to someone who is far away", "to make a ship or a car go as fast as it can"],
          context: "There, the captain showed him how she could navigate without seeing any land.",
          gap: "Before phones had maps, sailors used the stars to ___ at night.",
          parts: "nav (ship), as in navy"
        }
      ],
      questions: [
        {
          read: 1, type: "literal",
          q: "How long would the trip across the sea take?",
          options: ["Five days", "Two days", "Eleven hours", "A whole year"],
          evidence: "The voyage across the cold southern sea would take five days.",
          explain: "The first paragraph says the voyage would take five days."
        },
        {
          read: 1, type: "literal",
          q: "Who lives on the island?",
          options: ["A small team of weather scientists", "A few families who catch fish", "The captain and her family", "Nobody at all"],
          evidence: "no one lived there except a small team of weather scientists",
          explain: "The text says no one lived there except a small team of weather scientists."
        },
        {
          read: 1, type: "literal",
          q: "What had Kagiso promised his class?",
          options: ["A full report", "Photographs of the ship", "A gift from the island", "A letter every day"],
          evidence: "He had promised his class a full report, and he would not give up.",
          explain: "The third paragraph says he had promised his class a full report."
        },
        {
          read: 1, type: "vocab",
          q: "Dr Naidoo says the scientists \"must do without it\". What does \"do without it\" mean?",
          options: ["manage even though they do not have it", "send it back to the ship at once", "pay a lot more money to get it", "share it with the other people"],
          evidence: "\"If we forget something, they must do without it,\" said his aunt.",
          explain: "If something is forgotten, the scientists cannot get it, so they have to manage without having it."
        },
        {
          read: 2, type: "inference",
          q: "Why is it so important not to forget any of the supplies?",
          options: ["No shop or town is near enough to get more.", "The scientists would be angry with Kagiso.", "The ship is too small to carry anything more.", "The captain counts every box herself."],
          evidence: "so far from any town that no one lived there except a small team of weather scientists",
          explain: "The island is far from any town, so the scientists cannot simply go and fetch what is missing."
        },
        {
          read: 2, type: "inference",
          q: "What does climbing to the bridge while feeling sick show about Kagiso?",
          options: ["He keeps going even when things are hard.", "He does not listen to his aunt.", "He is afraid of being alone in his bunk.", "He wants to become a ship's captain."],
          evidence: "He wanted to stay in his bunk, but he was determined to see everything.",
          explain: "He felt sick and wanted to stay in bed, but he went anyway, which shows he does not give up easily."
        },
        {
          read: 2, type: "sequence",
          q: "What caused Kagiso to feel sick?",
          options: ["The waves grew tall on the second day.", "He ate too much of the ship's food.", "He stood too long in the cold wind.", "He was worried about his class report."],
          evidence: "On the second day, the waves grew tall and Kagiso felt sick.",
          explain: "The text links the tall waves and feeling sick in the same sentence: the rough sea made him ill."
        },
        {
          read: 2, type: "literal",
          q: "What showed the ship's direction?",
          options: ["A compass", "A screen", "A map", "The stars"],
          evidence: "a compass showed its direction",
          explain: "The screen showed the ship's position, but it was the compass that showed its direction."
        },
        {
          read: 3, type: "main",
          q: "Which sentence is the best summary of the story?",
          options: ["A boy learns about life at sea on a trip to a far-off island.", "A boy gets lost at sea and must find his own way home.", "A scientist studies the weather on a cold, windy island.", "A captain teaches her crew how to read a compass."],
          evidence: "They were sailing to a remote island",
          explain: "The story follows Kagiso on the ship as he learns about the island, the supplies and how the ship finds its way."
        },
        {
          read: 3, type: "purpose",
          q: "Why does the author include the captain's words, \"The sea has no road signs\"?",
          options: ["To explain why sailors need tools to find their way", "To show that the captain does not like the sea", "To warn Kagiso that the ship has lost its way", "To make a joke about people who drive badly"],
          evidence: "\"The sea has no road signs,\" she said, smiling.",
          explain: "With no signs or land to follow, sailors need tools like the screen and compass, and her words make that clear."
        },
        {
          read: 3, type: "inference",
          q: "Why did Kagiso write down every word the captain said?",
          options: ["He wanted to use it in his class report.", "The captain told him to take notes.", "He was afraid he would be tested later.", "His aunt needed it for her work."],
          evidence: "He had promised his class a full report",
          explain: "Kagiso had promised his class a full report, so he was collecting everything he learned."
        },
        {
          read: 3, type: "inference",
          q: "Why could the captain not simply look for hills or buildings to find the way?",
          options: ["There was only open sea, with no land in sight.", "The windows of the bridge were too small.", "The tall waves had broken her compass.", "It was always dark during the trip."],
          evidence: "how she could navigate without seeing any land",
          explain: "The captain had to find the way \"without seeing any land\", so there was nothing on land to look for."
        }
      ]
    }
  ]
});
