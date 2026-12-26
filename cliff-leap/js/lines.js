// Реплики подруги, которая смотрит на прыжки. Озвучка только английская (решение Dev), она звучит на всех языках игры.
// l1..l21 звучат при входе на уровень, остальные над медкартой. Порядок важен: tools/record.py пишет их дублями по 7 подряд.
(function (root) {
  'use strict';
  const LINES = {
    l1: "Wait, he's doing it with a stick?!",
    l2: 'A catapult?! Who gave him a catapult?',
    l3: 'The boulder goes down, and he goes up!',
    l4: "Whoa, hold on to your hat, it's windy!",
    l5: "That ledge is tiny! Don't miss it!",
    l6: 'Fourteen meters! And he brought a bedsheet!',
    l7: 'Fourth floor! Why not just take the stairs?',
    l8: 'Feet first, feet first! Water is hard!',
    l9: "He's jumping over the fire! Of course he is!",
    l10: 'A broken jetpack! What could go wrong?',
    l11: 'Oh my gosh, that is so high!',
    l12: "Aww, a horse! Please don't kick him!",
    l13: 'Is that deer going to throw him?!',
    l14: 'The rails just end! Jump, jump!',
    l15: 'Careful, the ice is so slippery!',
    l16: 'Ladies and gentlemen, tonight, no safety net!',
    l17: 'Look at those teeth! Fly, fly!',
    l18: 'Watch out for the windmill!',
    clean1: 'Oh wow, not a scratch!',
    clean2: 'He did it! He actually did it!',
    clean3: "Perfect landing! I'm so proud!",
    hurt1: 'Ouch! Was that his leg?',
    hurt2: 'He made it! Well, most of him!',
    hurt3: 'That crunch! Oh, that crunch!',
    hurt4: "He's alive! Somebody call a doctor!",
    fell1: 'So close! Come on, one more time!',
    fell2: 'Wrong side! The other side!',
    fell3: 'Almost! Try again, try again!',
    dead1: 'Oh no... that was the ground.',
    dead2: "I can't look! Is he okay?",
    dead3: 'That is not how you land!',
    dead4: 'Quick, draw him again!',
    snag1: 'It was right in front of him!',
    snag2: 'He hit it! How did he hit it?',
    finish: 'He did it! Every single cliff! I love this guy!',
    // новые реплики только в конец: дубли озвучки режутся группами по семь
    l19: 'The bridge is falling apart! Run, run!',
    l20: 'A barrel opens the gate? Genius!',
    l21: "He's swinging like a monkey!",
    l22: 'He is walking upside down! Hold on!',
    l23: 'He fell in there and flew out up there!',
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = { LINES }; else root.Lines = { LINES };
})(typeof globalThis !== 'undefined' ? globalThis : this);
