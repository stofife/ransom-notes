import { WordTile } from '../types/game';

/**
 * Carefully balanced word bank inspired by the tabletop Ransom Notes game.
 * Categorized so every player's dealt pool always has enough glue words,
 * suffixes, punchy verbs, hilarious nouns, and expressive adjectives.
 */

export const GLUE_WORDS: string[] = [
  'I', 'you', 'we', 'me', 'my', 'your', 'our', 'they', 'he', 'she', 'it', 'us',
  'the', 'a', 'an', 'this', 'that', 'these', 'those', 'some', 'any', 'all', 'every',
  'to', 'of', 'in', 'on', 'at', 'for', 'with', 'by', 'from', 'about', 'into', 'under',
  'over', 'above', 'below', 'between', 'behind', 'along', 'through', 'without', 'around',
  'is', 'are', 'was', 'were', 'be', 'been', 'am', 'will', 'would', 'can', 'could',
  'should', 'must', 'might', 'have', 'has', 'had', 'do', 'does', 'did',
  'not', 'no', 'yes', 'never', 'always', 'maybe', 'probably', 'definitely', 'barely',
  'and', 'but', 'or', 'so', 'because', 'if', 'when', 'while', 'until', 'then', 'than',
  'just', 'only', 'very', 'too', 'more', 'most', 'less', 'much', 'many', 'enough',
  'now', 'here', 'there', 'today', 'tonight', 'again', 'soon', 'still', 'almost',
  'please', 'sorry', 'oops', 'hey', 'hello', 'goodbye', 'wait', 'stop', 'listen',
  'who', 'what', 'where', 'why', 'how', 'whose',
  'my guy', "y'all", 'dude', 'bro', 'sir', 'ma\'am', 'boss', 'buddy', 'pal', 'babe',
  'up', 'down', 'out', 'off', 'away', 'back', 'inside', 'outside', 'instead', 'actually',
  'honestly', 'technically', 'basically', 'allegedly', 'suddenly', 'finally', 'unfortunately',
  'don\'t', 'can\'t', 'won\'t', 'I\'m', 'you\'re', 'we\'re', 'it\'s', 'that\'s', 'let\'s',
  'one', 'two', 'three', 'six', 'nine', 'ten', 'hundred', 'thousand', 'million', 'zero',
];

export const SUFFIX_WORDS: string[] = [
  's', 's', 's', 'ed', 'ed', 'ing', 'ing', 'er', 'ly', 'y', "'s", 'es', 'est',
  'ness', 'ful', 'less', 'ish', 'able', 'un', 're', 'mega', 'ultra', 'mini', 'anti', 'non',
];

export const VERB_WORDS: string[] = [
  'squeeze', 'plop', 'destroy', 'hack', 'cut', 'saw', 'explode', 'disappear', 'purge',
  'protest', 'pause', 'excuse', 'commit', 'visit', 'check', 'touch', 'win', 'grow',
  'work', 'scream', 'catch', 'steer', 'sweep', 'drain', 'lick', 'sniff', 'smell',
  'taste', 'bite', 'chew', 'swallow', 'spit', 'vomit', 'puke', 'burp', 'fart', 'poop',
  'pee', 'sweat', 'bleed', 'ooze', 'drip', 'leak', 'squirt', 'spray', 'splash', 'soak',
  'slap', 'smack', 'punch', 'kick', 'poke', 'prod', 'pinch', 'tickle', 'scratch', 'rub',
  'massage', 'caress', 'hug', 'cuddle', 'kiss', 'smooch', 'seduce', 'flirt', 'marry',
  'divorce', 'dump', 'ghost', 'block', 'stalk', 'betray', 'forgive', 'apologize', 'beg',
  'cry', 'weep', 'sob', 'laugh', 'giggle', 'cackle', 'whisper', 'yell', 'shriek', 'moan',
  'groan', 'grunt', 'wheeze', 'snore', 'drool', 'stare', 'glare', 'blink', 'wink', 'nod',
  'run', 'sprint', 'crawl', 'waddle', 'slither', 'bounce', 'jiggle', 'wiggle', 'shake',
  'vibrate', 'throb', 'pulse', 'twitch', 'twerk', 'dance', 'trip', 'fall', 'crash',
  'smash', 'crush', 'flatten', 'melt', 'freeze', 'burn', 'toast', 'fry', 'boil', 'bake',
  'cook', 'eat', 'devour', 'feast', 'snack', 'drink', 'chug', 'sip', 'gulp', 'pour',
  'hide', 'bury', 'dig', 'steal', 'rob', 'smuggle', 'bribe', 'sue', 'arrest', 'escape',
  'flee', 'vanish', 'summon', 'curse', 'haunt', 'bless', 'pray', 'worship', 'sacrifice',
  'build', 'fix', 'glue', 'tape', 'nail', 'drill', 'hammer', 'weld', 'inflate', 'pop',
  'stretch', 'bend', 'fold', 'twist', 'snap', 'rip', 'tear', 'shred', 'flush', 'plunge',
  'scrub', 'wash', 'rinse', 'shave', 'wax', 'pluck', 'moisturize', 'lube', 'grease',
  'buy', 'sell', 'rent', 'borrow', 'owe', 'pay', 'tip', 'refund', 'cancel', 'fire',
  'hire', 'promote', 'quit', 'evict', 'adopt', 'birth', 'hatch', 'breed', 'clone',
  'amputate', 'operate', 'inject', 'prescribe', 'diagnose', 'medicate', 'sedate',
  'text', 'call', 'email', 'post', 'delete', 'google', 'search', 'swipe', 'match',
  'trust', 'believe', 'pretend', 'lie', 'confess', 'admit', 'deny', 'blame', 'frame',
  'regret', 'panic', 'survive', 'perish', 'yeet', 'choke', 'gag', 'stuff', 'cram',
  'jam', 'shove', 'ram', 'thrust', 'pump', 'slurp', 'chomp', 'nibble', 'gnaw',
];

export const STANDARD_NOUNS: string[] = [
  'lady', 'man', 'woman', 'child', 'baby', 'toddler', 'teen', 'grandma', 'grandpa', 'mom',
  'dad', 'uncle', 'aunt', 'cousin', 'twin', 'neighbor', 'landlord', 'roommate', 'stranger',
  'doctor', 'nurse', 'dentist', 'surgeon', 'therapist', 'lawyer', 'judge', 'cop', 'priest',
  'clown', 'wizard', 'goblin', 'gremlin', 'vampire', 'ghost', 'demon', 'alien', 'robot',
  'pirate', 'ninja', 'warrior', 'king', 'queen', 'president', 'mayor', 'ceo', 'intern',
  'commotion', 'mishap', 'incident', 'accident', 'disaster', 'crisis', 'emergency', 'chaos',
  'mistake', 'problem', 'situation', 'business', 'tactic', 'goal', 'plan', 'mission',
  'secret', 'rumor', 'scandal', 'crime', 'felony', 'tax', 'debt', 'rent', 'bill', 'fine',
  'limb', 'arm', 'leg', 'foot', 'toe', 'finger', 'thumb', 'hand', 'head', 'face', 'nose',
  'ear', 'eye', 'mouth', 'tongue', 'tooth', 'neck', 'back', 'belly', 'stomach', 'gut',
  'innards', 'flesh', 'bone', 'skull', 'skeleton', 'brain', 'heart', 'lung', 'kidney',
  'liver', 'bladder', 'organ', 'skin', 'hair', 'beard', 'armpit', 'elbow', 'knee', 'butt',
  'treasure', 'prize', 'trophy', 'cash', 'dollar', 'coin', 'gold', 'diamond', 'garbage',
  'trash', 'dumpster', 'sewer', 'toilet', 'plunger', 'bathroom', 'shower', 'tub', 'sink',
  'bed', 'couch', 'chair', 'table', 'floor', 'ceiling', 'wall', 'basement', 'attic', 'closet',
  'car', 'truck', 'van', 'bus', 'plane', 'boat', 'bike', 'elevator', 'ambulance', 'prison',
  'funeral', 'wedding', 'divorce', 'party', 'date', 'meeting', 'interview', 'vacation',
  'dog', 'cat', 'raccoon', 'squirrel', 'pigeon', 'goose', 'duck', 'chicken', 'frog', 'toad',
  'rat', 'mouse', 'hamster', 'ferret', 'possum', 'goat', 'pig', 'cow', 'horse', 'dolphin',
  'shark', 'octopus', 'crab', 'shrimp', 'clam', 'worm', 'bug', 'spider', 'cockroach', 'bee',
  'cheese', 'butter', 'milk', 'cream', 'yogurt', 'soup', 'stew', 'gravy', 'sauce', 'mayo',
  'ketchup', 'mustard', 'ranch', 'jelly', 'jam', 'sugar', 'salt', 'garlic', 'onion', 'pickle',
  'banana', 'peach', 'melon', 'cucumber', 'eggplant', 'corn', 'bean', 'potato', 'bread',
  'toast', 'pizza', 'taco', 'burrito', 'lasagna', 'noodle', 'pasta', 'meat', 'ham', 'bacon',
  'sausage', 'hotdog', 'burger', 'nugget', 'steak', 'fish', 'tuna', 'egg', 'cake', 'pie',
  'cookie', 'donut', 'candy', 'coffee', 'beer', 'wine', 'vodka', 'tequila', 'juice', 'soda',
  'slime', 'goo', 'mud', 'dirt', 'dust', 'ash', 'smoke', 'fire', 'flame', 'explosion',
  'surge', 'wave', 'flood', 'storm', 'thunder', 'lightning', 'fog', 'ice', 'snow', 'rain',
  'sweat', 'saliva', 'mucus', 'snot', 'earwax', 'toenail', 'scab', 'rash', 'wart', 'boil',
  'mold', 'fungus', 'grease', 'crust', 'crumb', 'lint', 'stench', 'odor', 'smell', 'vibe',
  'aura', 'energy', 'spirit', 'soul', 'death', 'doom', 'fate', 'luck', 'karma', 'magic',
  'anger', 'rage', 'fear', 'shame', 'guilt', 'pride', 'joy', 'love', 'lust', 'hate', 'envy',
  'dress', 'shirt', 'pants', 'shorts', 'sock', 'shoe', 'boot', 'hat', 'wig', 'diaper',
  'underwear', 'bra', 'belt', 'zipper', 'pocket', 'bag', 'box', 'bucket', 'jar', 'bottle',
  'spoon', 'fork', 'knife', 'blade', 'chainsaw', 'drill', 'tip', 'hammer', 'rope', 'chain',
  'tape', 'glue', 'soap', 'shampoo', 'lotion', 'perfume', 'candle', 'pillow', 'blanket',
  'phone', 'laptop', 'camera', 'video', 'photo', 'text', 'email', 'password', 'history',
  'cult', 'gang', 'club', 'team', 'army', 'circus', 'zoo', 'hospital', 'church', 'school',
  'office', 'gym', 'bar', 'mall', 'motel', 'alley', 'swamp', 'cave', 'island', 'grave',
  'coffin', 'corpse', 'monster', 'beast', 'creature', 'freak', 'weirdo', 'idiot', 'genius',
  'loser', 'winner', 'hero', 'villain', 'victim', 'witness', 'suspect', 'ex', 'crush', 'lover',
];

export const NSFW_NOUNS: string[] = [
  'boob', 'breast', 'nipple', 'genital', 'crotch', 'groin', 'pelvis', 'thigh', 'buttocks',
  'ass', 'booty', 'cheek', 'crack', 'hole', 'orifice', 'crevice', 'shaft', 'rod', 'wiener',
  'sausage', 'nut', 'sack', 'ball', 'dong', 'wang', 'weenie', 'pecker', 'taint', 'gooch',
  'clit', 'vulva', 'vagina', 'penis', 'boner', 'erection', 'chub', 'wood', 'bulge', 'package',
  'foreplay', 'orgasm', 'climax', 'quickie', 'threesome', 'orgy', 'fetish', 'kink', 'bdsm',
  'handcuff', 'whip', 'paddle', 'collar', 'leash', 'blindfold', 'gag', 'vibrator', 'dildo',
  'plug', 'toy', 'condom', 'lube', 'lubricant', 'panties', 'thong', 'lingerie', 'g-string',
  'stripper', 'pole', 'lapdance', 'hookup', 'bootycall', 'situationship', 'sugar daddy',
  'milf', 'dilf', 'daddy', 'mommy', 'mistress', 'dominatrix', 'sub', 'dom', 'safe word',
  'fluid', 'juice', 'cream', 'load', 'cum', 'jizz', 'nut', 'spit', 'sweat', 'musk',
  'hangover', 'walk of shame', 'pregnancy', 'std', 'herpes', 'chlamydia', 'rash', 'itch',
  'colon', 'bowel', 'rectum', 'anus', 'sphincter', 'enema', 'diarrhea', 'constipation',
  'shart', 'queef', 'bonk', 'smash', 'bang', 'boink', 'hump', 'grind', 'thrust', 'spank',
  'choke', 'fondle', 'grope', 'strip', 'tease', 'moan', 'pant', 'edge', 'squirt', 'cream',
  'tentacle', 'udder', 'teat', 'rump', 'loins', 'bosom', 'cleavage', 'jiggle', 'bounce',
  'nude', 'sext', 'dick pic', 'onlyfans', 'tinder', 'grindr', 'brazzers', 'pornhub',
  'bedroom', 'dungeon', 'hot tub', 'backseat', 'janitor closet', 'motel room',
];

export const STANDARD_ADJECTIVES: string[] = [
  'wrinkly', 'jumbo', 'immense', 'dangerous', 'crucial', 'large', 'straight', 'urgent',
  'amazing', 'wet', 'young', 'top', 'dry', 'weird', 'big', 'small', 'tiny', 'massive',
  'enormous', 'giant', 'microscopic', 'huge', 'tall', 'short', 'long', 'wide', 'thick',
  'thin', 'fat', 'chubby', 'flabby', 'chunky', 'lumpy', 'bumpy', 'smooth', 'rough',
  'soft', 'hard', 'stiff', 'floppy', 'limp', 'bouncy', 'squishy', 'rubbery', 'stretchy',
  'moist', 'damp', 'soggy', 'dripping', 'slimy', 'gooey', 'sticky', 'greasy', 'oily',
  'crusty', 'crispy', 'crunchy', 'chewy', 'creamy', 'juicy', 'saucy', 'spicy', 'salty',
  'sour', 'sweet', 'bitter', 'stale', 'rotten', 'moldy', 'expired', 'fermented', 'raw',
  'burnt', 'melted', 'frozen', 'cold', 'lukewarm', 'warm', 'hot', 'steamy', 'boiling',
  'clean', 'dirty', 'filthy', 'grimy', 'sweaty', 'stinky', 'smelly', 'foul', 'fresh',
  'new', 'old', 'ancient', 'vintage', 'broken', 'cracked', 'torn', 'ruined', 'destroyed',
  'haunted', 'cursed', 'blessed', 'sacred', 'evil', 'wicked', 'feral', 'wild', 'unhinged',
  'crazy', 'insane', 'chaotic', 'suspicious', 'sketchy', 'shady', 'illegal', 'forbidden',
  'secret', 'hidden', 'invisible', 'obvious', 'awkward', 'embarrassing', 'cringe', 'weird',
  'bizarre', 'ridiculous', 'absurd', 'stupid', 'dumb', 'smart', 'brilliant', 'genius',
  'good', 'bad', 'terrible', 'horrible', 'awful', 'worst', 'best', 'great', 'perfect',
  'supreme', 'deluxe', 'premium', 'fancy', 'cheap', 'free', 'expensive', 'bankrupt',
  'rich', 'poor', 'hungry', 'starving', 'full', 'drunk', 'tipsy', 'sober', 'high', 'tired',
  'sleepy', 'awake', 'angry', 'furious', 'mad', 'sad', 'depressed', 'happy', 'excited',
  'nervous', 'scared', 'terrified', 'brave', 'bold', 'shy', 'desperate', 'pathetic',
  'lonely', 'single', 'married', 'divorced', 'pregnant', 'naked', 'nude', 'shirtless',
  'bald', 'hairy', 'fuzzy', 'furry', 'toothless', 'blind', 'deaf', 'loud', 'quiet', 'silent',
  'fast', 'slow', 'quick', 'sudden', 'gentle', 'rough', 'violent', 'aggressive', 'intense',
  'tender', 'sweet', 'romantic', 'sensual', 'sexy', 'hot', 'ugly', 'gross', 'disgusting',
  'majestic', 'glorious', 'epic', 'legendary', 'iconic', 'historic', 'tactical', 'official',
  'certified', 'professional', 'amateur', 'homemade', 'organic', 'boneless', 'edible',
  'inflatable', 'waterproof', 'radioactive', 'electric', 'magnetic', 'magical', 'fake',
  'real', 'extra', 'double', 'triple', 'maximum', 'minimum', 'total', 'complete', 'absolute',
  'unemployed', 'homeless', 'unwanted', 'accidental', 'mysterious', 'dramatic', 'tragic',
];

export const NSFW_ADJECTIVES: string[] = [
  'horny', 'thirsty', 'kinky', 'naughty', 'freaky', 'dirty', 'filthy', 'steamy', 'sultry',
  'erotic', 'aroused', 'turned on', 'brick hard', 'rock hard', 'soppin', 'dripping',
  'throbbing', 'pulsing', 'girthy', 'veiny', 'meaty', 'juicy', 'plump', 'perky', 'saggy',
  'bouncy', 'lubed', 'oiled', 'sweaty', 'breathless', 'panting', 'naked', 'topless',
  'bottomless', 'bareback', 'unprotected', 'consensual', 'taboo', 'risque', 'vulgar',
  'obscene', 'raunchy', 'spicy', 'curious', 'submissive', 'dominant', 'feral', 'rabid',
  'desperate', 'shameless', 'regrettable', 'questionable', 'sticky', 'crusty', 'moist',
  'sloppy', 'messy', 'vigorous', 'relentless', 'frantic', 'passionate', 'clumsy',
];

function pickRandom<T>(arr: T[], count: number): T[] {
  const result: T[] = [];
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(Math.random() * arr.length);
    result.push(arr[idx]);
  }
  return result;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

let tileCounter = 0;
function makeTile(text: string, category: WordTile['category']): WordTile {
  tileCounter += 1;
  return {
    id: `tile-${Date.now().toString(36)}-${tileCounter}-${Math.random().toString(36).slice(2, 6)}`,
    text,
    category,
  };
}

/**
 * Deals a balanced pool of word magnets for a player.
 * Ensures a playable, funny ratio of glue words, suffixes, verbs, nouns, and adjectives.
 */
export function dealWordPool(size: number, includeNsfw: boolean): WordTile[] {
  const glueCount = Math.max(8, Math.round(size * 0.24));
  const suffixCount = Math.max(5, Math.round(size * 0.11));
  const verbCount = Math.max(8, Math.round(size * 0.22));
  const nounCount = Math.max(10, Math.round(size * 0.27));
  const adjCount = Math.max(6, size - glueCount - suffixCount - verbCount - nounCount);

  const nounPool = includeNsfw
    ? [...STANDARD_NOUNS, ...NSFW_NOUNS, ...NSFW_NOUNS]
    : STANDARD_NOUNS;
  const adjPool = includeNsfw
    ? [...STANDARD_ADJECTIVES, ...NSFW_ADJECTIVES, ...NSFW_ADJECTIVES]
    : STANDARD_ADJECTIVES;

  // Pick unique words within each category where possible (except suffixes where duplicates like 's' are great)
  const pickUnique = (source: string[], count: number): string[] => {
    const shuffled = shuffle(source);
    const chosen: string[] = [];
    const seen = new Set<string>();
    for (const w of shuffled) {
      if (chosen.length >= count) break;
      if (!seen.has(w)) {
        seen.add(w);
        chosen.push(w);
      }
    }
    while (chosen.length < count) {
      chosen.push(source[Math.floor(Math.random() * source.length)]);
    }
    return chosen;
  };

  const tiles: WordTile[] = [
    ...pickUnique(GLUE_WORDS, glueCount).map((w) => makeTile(w, 'glue')),
    ...pickRandom(SUFFIX_WORDS, suffixCount).map((w) => makeTile(w, 'suffix')),
    ...pickUnique(VERB_WORDS, verbCount).map((w) => makeTile(w, 'verb')),
    ...pickUnique(nounPool, nounCount).map((w) => makeTile(w, 'noun')),
    ...pickUnique(adjPool, adjCount).map((w) => makeTile(w, 'adj')),
  ];

  return shuffle(tiles);
}

/**
 * Replaces specific used tiles with fresh ones of the same categories
 * so a player's pool stays well-balanced across rounds.
 */
export function refillWords(
  existingPool: WordTile[],
  usedTileIds: Set<string>,
  targetSize: number,
  includeNsfw: boolean
): WordTile[] {
  const remaining: WordTile[] = [];
  const usedCategories: WordTile['category'][] = [];

  for (const tile of existingPool) {
    if (usedTileIds.has(tile.id)) {
      usedCategories.push(tile.category);
    } else {
      remaining.push(tile);
    }
  }

  const nounPool = includeNsfw
    ? [...STANDARD_NOUNS, ...NSFW_NOUNS, ...NSFW_NOUNS]
    : STANDARD_NOUNS;
  const adjPool = includeNsfw
    ? [...STANDARD_ADJECTIVES, ...NSFW_ADJECTIVES, ...NSFW_ADJECTIVES]
    : STANDARD_ADJECTIVES;

  const pickByCategory = (cat: WordTile['category']): WordTile => {
    switch (cat) {
      case 'glue':
        return makeTile(GLUE_WORDS[Math.floor(Math.random() * GLUE_WORDS.length)], 'glue');
      case 'suffix':
        return makeTile(SUFFIX_WORDS[Math.floor(Math.random() * SUFFIX_WORDS.length)], 'suffix');
      case 'verb':
        return makeTile(VERB_WORDS[Math.floor(Math.random() * VERB_WORDS.length)], 'verb');
      case 'noun':
        return makeTile(nounPool[Math.floor(Math.random() * nounPool.length)], 'noun');
      case 'adj':
        return makeTile(adjPool[Math.floor(Math.random() * adjPool.length)], 'adj');
    }
  };

  const needed = Math.max(0, targetSize - remaining.length);
  const replacements: WordTile[] = [];
  for (let i = 0; i < needed; i++) {
    const cat = usedCategories[i] ?? (['glue', 'verb', 'noun', 'adj', 'suffix'][i % 5] as WordTile['category']);
    replacements.push(pickByCategory(cat));
  }

  return [...remaining, ...replacements];
}
