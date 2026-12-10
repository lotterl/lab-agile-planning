/* Baseline assessment content. Kept separate from the program content so learners
   never meet a baseline text in a lesson. In every options list, options[0] is correct
   (the app shuffles). Item levels are first estimates and should be recalibrated with real data. */
(function (root) {
  'use strict';
  const RP = (root.RP = root.RP || {});
  const v = (level, word, sentence, right, a, b, c) => ({ level: level, word: word, sentence: sentence, options: [right, a, b, c] });

  RP.baselines = RP.baselines || {};
  RP.baseline = RP.baselines.en = {
    vocab: [
      v(3, 'happy', 'Lebo was happy when her friend came to play.', 'feeling good', 'feeling tired', 'feeling sick', 'feeling cold'),
      v(6, 'quick', 'Be quick, or we will miss the bus!', 'fast', 'quiet', 'kind', 'late'),
      v(10, 'tiny', 'A tiny ant walked across the big table.', 'very small', 'very strong', 'very slow', 'very loud'),
      v(13, 'shout', 'You must not shout in the library.', 'speak very loudly', 'run very fast', 'eat your lunch', 'fall asleep'),
      v(16, 'gather', 'We gather wood before we make the fire.', 'collect together', 'throw away', 'paint brightly', 'look for hours'),
      v(20, 'gentle', 'Be gentle when you hold the baby bird.', 'soft and careful', 'fast and noisy', 'brave and strong', 'cold and wet'),
      v(23, 'notice', 'Did you notice the new picture on the wall?', 'see and become aware of', 'draw and colour in', 'forget all about', 'take down quickly'),
      v(26, 'brave', 'The brave girl climbed up to rescue the kitten.', 'not afraid of danger', 'not able to climb', 'very tired', 'very late'),
      v(30, 'enormous', 'An enormous truck filled the whole road.', 'extremely big', 'extremely old', 'very noisy', 'bright red'),
      v(33, 'exhausted', 'The hikers were exhausted after climbing all day.', 'very tired', 'very excited', 'completely lost', 'rather hungry'),
      v(36, 'reluctant', 'Thabo was reluctant to jump into the cold water, so he waited on the rocks.', 'not wanting to do something', 'excited to begin something', 'too small to do something', 'proud of doing something'),
      v(40, 'ancient', 'The ancient tree had stood there for a thousand years.', 'very old', 'very tall', 'badly damaged', 'newly planted'),
      v(43, 'scarce', 'Water is scarce in the desert, so every drop is saved.', 'hard to find; not enough', 'dirty and unsafe', 'cold and fresh', 'easy to carry'),
      v(46, 'fragile', 'Pack the glasses carefully because they are fragile.', 'easily broken', 'very expensive', 'quite heavy', 'brightly coloured'),
      v(50, 'abandon', 'The crew had to abandon the sinking boat and swim to shore.', 'leave behind completely', 'repair very quickly', 'steer more carefully', 'paint a new colour'),
      v(53, 'cautious', 'She took slow, cautious steps across the icy bridge.', 'careful to avoid danger', 'quick and confident', 'loud and heavy', 'tired and weak'),
      v(56, 'abundant', 'After the rains, food was abundant and the animals grew fat.', 'existing in large amounts', 'difficult to reach', 'unsafe to eat', 'slow to grow'),
      v(60, 'reveal', 'She opened the box to reveal a small silver key.', 'show something hidden', 'hide something away', 'break something open', 'lose something small'),
      v(63, 'significant', 'The discovery was significant: it changed how doctors treat the disease.', 'important and meaningful', 'small and unnoticed', 'sudden and frightening', 'old and forgotten'),
      v(66, 'adapt', 'Animals that cannot adapt to the colder winters will not survive.', 'change to suit new conditions', 'travel to a new place', 'hide from other animals', 'grow much larger'),
      v(70, 'consequence', 'One consequence of cutting down the forest was that the river dried up.', 'a result of an action', 'a reason for an action', 'a plan made earlier', 'a rule that is broken'),
      v(73, 'inevitable', 'With no rain for a year, a poor harvest was inevitable.', 'certain to happen', 'unlikely to happen', 'slow to happen', 'unfair to everyone'),
      v(76, 'skeptical', 'She was skeptical of the advert that promised perfect skin in one day.', 'doubtful that it is true', 'delighted by the idea', 'confused by the words', 'angry at the price'),
      v(80, 'ambiguous', 'The note was ambiguous: "Meet me at the bank" could mean the river or the building.', 'having more than one possible meaning', 'written in a great hurry', 'too short to be polite', 'meant to be a secret'),
      v(83, 'meticulous', 'The meticulous editor checked every comma twice.', 'extremely careful about details', 'quick to finish work', 'easily annoyed by errors', 'new to the job'),
      v(86, 'pragmatic', 'Rather than argue about the ideal plan, she took a pragmatic approach and fixed what she could.', 'practical; focused on what works', 'hopeful; expecting the best', 'stubborn; refusing to change', 'secretive; hiding the truth'),
      v(90, 'ephemeral', 'The beauty of the desert flowers is ephemeral; within a week they are gone.', 'lasting a very short time', 'difficult to describe', 'known only to experts', 'growing in dry places'),
      v(93, 'exacerbate', 'Scratching the bite will only exacerbate the itching.', 'make something worse', 'slowly bring to an end', 'spread to others', 'make easier to see'),
      v(96, 'equivocal', 'His equivocal reply left us unsure whether he supported the plan or not.', 'deliberately unclear', 'firmly in favour', 'rudely dismissive', 'long and detailed'),
      v(100, 'perfunctory', 'The guard gave our tickets a perfunctory glance and waved us through.', 'done quickly with little care', 'done with great suspicion', 'done in a friendly way', 'done again and again')
    ],

    passages: [
      { band: 0, title: 'The Lost Shoe',
        paragraphs: ['Sam could not find his shoe. He looked under the bed. He looked in the box. It was not there.',
          'Then his dog ran in. The dog had the shoe in its mouth! Sam laughed. "Thank you," he said. Now he could go to school.'],
        questions: [
          { q: 'What did Sam lose?', options: ['his shoe', 'his dog', 'his box', 'his bed'] },
          { q: 'Where did Sam look first?', options: ['under the bed', 'in the box', 'at school', 'in the garden'] },
          { q: 'Who found the shoe?', options: ['the dog', 'Sam', 'his mother', 'his teacher'] },
          { q: 'How did Sam feel at the end?', options: ['glad', 'angry', 'sleepy', 'scared'] }
        ] },
      { band: 1, title: 'The Vegetable Garden',
        paragraphs: ['Every Saturday, Nomsa helps her grandmother in the vegetable garden behind their house. They grow spinach, carrots and tomatoes. Nomsa\'s job is to water the plants and pull out the weeds.',
          'Last month, something was eating the spinach at night. Grandmother thought it was a rabbit. Nomsa had an idea. She built a small fence from old sticks and wire. The next morning, every leaf was still there.',
          '"You are a clever gardener," said Grandmother with a smile. That evening they cooked the spinach for supper, and Nomsa thought it was the best she had ever tasted.'],
        questions: [
          { q: 'When does Nomsa help in the garden?', options: ['every Saturday', 'every morning', 'after school', 'only in summer'] },
          { q: 'What problem did they have last month?', options: ['Something was eating the spinach.', 'The plants had no water.', 'The weeds grew too fast.', 'The tomatoes would not grow.'] },
          { q: 'How did Nomsa solve the problem?', options: ['She built a fence.', 'She caught the rabbit.', 'She picked all the spinach.', 'She stayed awake all night.'] },
          { q: 'Why did the spinach taste so good to Nomsa?', options: ['She had helped to save it herself.', 'Grandmother used a new recipe.', 'It was the first spinach they grew.', 'She had not eaten all day.'] }
        ] },
      { band: 2, title: 'How Bees Make Honey',
        paragraphs: ['Honey begins with flowers. A honeybee visits hundreds of flowers on a single trip, using its long tongue to drink a sweet liquid called nectar. It stores the nectar in a special second stomach and carries it back to the hive.',
          'Inside the hive, the bee passes the nectar to younger worker bees. They chew it for about half an hour, which begins to change it. Then they spread the liquid into the small wax cells of the honeycomb.',
          'At this stage the nectar is still too watery. To dry it out, the bees fan it with their wings until much of the water has gone. When the honey is thick enough, they seal each cell with a lid of wax to keep it fresh.',
          'Bees make honey so that the colony has food during winter, when few flowers bloom. A strong hive makes more than it needs, which is why beekeepers can take some without harming the bees.'],
        questions: [
          { q: 'What do bees collect from flowers to make honey?', options: ['nectar', 'wax', 'water', 'pollen grains only'] },
          { q: 'Why do bees fan the nectar with their wings?', options: ['to remove water from it', 'to keep the hive cool', 'to make it sweeter', 'to chase away other insects'] },
          { q: 'What happens last?', options: ['The bees seal the cell with wax.', 'The bees chew the nectar.', 'The bee drinks from flowers.', 'The nectar is spread into cells.'] },
          { q: 'Why can beekeepers take honey without harming the bees?', options: ['A strong hive makes more than it needs.', 'Bees do not eat honey themselves.', 'Bees only need honey in summer.', 'Beekeepers give the bees sugar instead.'] }
        ] },
      { band: 3, title: 'The Night Sky Problem',
        paragraphs: ['For most of human history, anyone who stepped outside on a clear night could see thousands of stars. Today, most people who live in cities can count only a few dozen. The stars have not gone anywhere; they are hidden by light pollution, the glow created when artificial light spills upward and scatters in the air.',
          'The effects reach far beyond disappointed stargazers. Many animals depend on darkness. Newly hatched sea turtles find the ocean by heading toward the brightest horizon, which for millions of years was the moonlit sea. Near brightly lit beaches, hatchlings often crawl inland instead and never reach the water. Migrating birds, which steer partly by the stars, can become confused by lit buildings and circle them until they are exhausted.',
          'People are affected too. Our bodies use darkness as a signal to prepare for sleep, and constant light at night can disturb that rhythm.',
          'Unlike many environmental problems, this one is remarkably simple to reduce. Streetlights can be shielded so that they shine only downward, where the light is actually needed. Lights can be dimmed or switched off late at night. Towns that have made these changes have saved money on electricity as well, which suggests that much of the light we produce was being wasted in the first place.'],
        questions: [
          { q: 'According to the passage, why can city dwellers see so few stars?', options: ['Artificial light scatters in the air and hides them.', 'Many stars have burned out over time.', 'City air is too dirty to see through.', 'Tall buildings block most of the sky.'] },
          { q: 'Why do turtle hatchlings near lit beaches crawl inland?', options: ['They move toward the brightest horizon.', 'They are frightened by the waves.', 'They are searching for food on land.', 'They follow the adult turtles.'] },
          { q: 'What does the author suggest about much of the light produced at night?', options: ['It serves no useful purpose.', 'It is needed to keep cities safe.', 'It is impossible to control.', 'It mostly helps animals find their way.'] },
          { q: 'Which sentence best states the main idea?', options: ['Light pollution harms wildlife and people, but it can be reduced easily.', 'Sea turtles are in danger on brightly lit beaches.', 'Cities should switch off all lights at night.', 'People in the past knew more about the stars than we do.'] }
        ] },
      { band: 4, title: 'The Trouble with Averages',
        paragraphs: ['In the 1950s, the United States Air Force had a problem: its pilots were struggling to control their aircraft. Engineers suspected the cockpit. It had been designed in the 1920s around the average measurements of pilots at that time, and the assumption was that pilots had simply grown larger since then. A young researcher, Gilbert Daniels, was asked to measure more than four thousand pilots on ten dimensions, such as height, chest size and arm length, so that a new average could be calculated.',
          'Daniels wondered about something nobody had thought to ask. How many of those pilots were actually average? He defined "average" generously, as falling within the middle thirty per cent on each dimension, and then checked how many men fitted that description on all ten. His colleagues expected that most would. The answer was none. Even when he considered only three dimensions, fewer than four per cent of pilots were average on all of them.',
          'The implication was unsettling. A cockpit built for the average pilot was, in practice, built for no one. A man with long arms might have short legs; a tall man might have a narrow chest. The average described the group accurately while describing no individual within it.',
          'The Air Force responded by abandoning the idea of fitting pilots to a standard cockpit and demanding instead that cockpits fit pilots. Manufacturers initially protested that this would be far too expensive, yet they soon produced adjustable seats, pedals and straps, inventions we now take for granted in every car.',
          'The lesson extends well beyond aircraft. Whenever a system is designed around an average person, whether a classroom lesson, a medical dose or a working day, it is worth asking the question Daniels asked. An average is a useful summary of a group, but it can be a poor description of the people in it.'],
        questions: [
          { q: 'What did engineers at first assume was wrong with the cockpit?', options: ['Pilots had grown larger than the old average.', 'The controls had worn out with age.', 'Pilots were no longer trained properly.', 'The seats could not be adjusted.'] },
          { q: 'What did Daniels discover when he checked all ten dimensions?', options: ['No pilot was average on all of them.', 'Most pilots were close to average.', 'Pilots had not changed since the 1920s.', 'Only height really mattered.'] },
          { q: 'Why does the author mention adjustable car seats?', options: ['to show the idea proved practical and lasting', 'to argue that cars are safer than aircraft', 'to explain why manufacturers protested', 'to prove that Daniels invented them'] },
          { q: 'Which statement would the author most likely agree with?', options: ['Designing for the average person can fail the individuals in a group.', 'Averages are too misleading to be of any use.', 'Systems should always be built for the largest person.', 'Measuring people is a waste of resources.'] }
        ] }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
