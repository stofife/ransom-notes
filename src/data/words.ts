import { WordTile } from '../types/game';

/**
 * Rich, balanced word bank inspired by the tabletop Ransom Notes game (1,250+ words).
 * Categorized so every player's dealt pool always has enough glue words,
 * suffixes, punchy verbs, hilarious nouns, and expressive adjectives.
 */

/**
 * High-frequency essential short words that form the backbone of funny sentences.
 * Ultra-common words appear multiple times so they show up reliably on deal and refill.
 */
export const CORE_SHORT_WORDS: string[] = [
  // Ultra-high frequency essentials (weighted)
  'I', 'I', 'I', 'I',
  'it', 'it', 'it', 'it',
  'the', 'the', 'the', 'the',
  'a', 'a', 'a', 'a',
  'to', 'to', 'to', 'to',
  'is', 'is', 'is',
  'you', 'you', 'you',
  'my', 'my', 'my',
  'in', 'in', 'in',
  'of', 'of', 'of',
  'and', 'and', 'and',
  'on', 'on', 'on',
  'for', 'for', 'for',
  'me', 'me', 'me',
  'we', 'we', 'we',
  'not', 'not', 'not',
  'with', 'with',
  'this', 'this',
  'that', 'that',
  'your', 'your',
  'no', 'no',
  'so', 'so',
  'be', 'be',
  'do', 'do',
  'up', 'up',
  'at', 'at',
  'or', 'or',
  'if', 'if',
  'he', 'he',
  'she', 'she',
  'can', 'can',
  'are', 'are',
  'was', 'was',
  'all', 'all',
  'but', 'but',
  'out', 'out',
  'off', 'off',
  'by', 'by',
  'as', 'as',
  'an', 'an',
  'am', 'am',
  'us', 'us',
  'his', 'his',
  'her', 'her',
  'our', 'our',
  'they', 'them', 'him',
  'have', 'has', 'had', 'got', 'get', 'will', 'just', 'like', 'from', 'into',
  'too', 'now', 'how', 'why', 'who', 'yes',
  "I'm", "it's", "don't", "can't", "you're", "we're", "that's", "let's",
];

/**
 * Flavorful & longer connecting words that add personality without crowding out short words.
 */
export const EXTRA_GLUE_WORDS: string[] = [
  'these', 'those', 'some', 'any', 'every', 'each', 'both',
  'about', 'under', 'onto', 'upon', 'over', 'above', 'below', 'between', 'behind',
  'along', 'through', 'without', 'around', 'toward', 'against',
  'were', 'been', 'would', 'could', 'shall', 'should', 'must', 'might', 'may', 'does', 'did',
  'never', 'always', 'maybe', 'probably', 'definitely', 'barely', 'hardly', 'nearly',
  'because', 'when', 'while', 'until', 'then', 'than', 'unless', 'though',
  'only', 'very', 'more', 'most', 'less', 'much', 'many', 'enough', 'quite', 'rather',
  'here', 'there', 'today', 'tonight', 'tomorrow', 'yesterday', 'again', 'soon', 'still', 'almost',
  'please', 'sorry', 'oops', 'hey', 'hello', 'goodbye', 'wait', 'stop', 'listen', 'behold', 'alas', 'yikes',
  'what', 'where', 'whose', 'which', 'whoever', 'whatever', 'whenever', 'wherever',
  'my guy', "y'all", 'dude', 'bro', 'bruh', 'bestie', 'fam', 'sir', "ma'am", 'boss', 'buddy', 'pal', 'babe', 'chief',
  'down', 'away', 'back', 'inside', 'outside', 'instead', 'actually', 'literally',
  'honestly', 'technically', 'basically', 'allegedly', 'suddenly', 'finally', 'unfortunately', 'obviously',
  'supposedly', 'lowkey', 'highkey', 'meanwhile', 'therefore', 'however', 'anyway', 'forever',
  "won't", "didn't", "doesn't", "isn't", "aren't", "wasn't", "haven't", "shouldn't", "wouldn't", "couldn't", "ain't", 'cannot',
  'everybody', 'nobody', 'someone', 'anyone', 'nothing', 'everything', 'something', 'somewhere', 'nowhere',
  'myself', 'yourself', 'himself', 'herself', 'ourselves', 'themselves',
  'uh', 'um', 'shh', 'psst', 'ayo', 'oof', 'ew', 'yum', 'whoa', 'dang', 'heck', 'welp', 'nope', 'yep', 'nah',
  'next',
];

/**
 * "Meth" — all numbers, digits, fractions, measurements, and numerical/math words.
 */
export const METH_WORDS: string[] = [
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '20', '24',
  '42', '50', '69', '99', '100', '420', '1000',
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fifteen', 'twenty', 'thirty', 'forty', 'fifty', 'sixty',
  'sixty-nine', 'seventy', 'eighty', 'ninety', 'hundred', 'thousand', 'million', 'billion',
  'trillion', 'gazillion', 'infinity',
  'first', 'second', 'third', 'fourth', 'fifth', 'tenth', 'last',
  'half', 'quarter', 'double', 'triple', 'quadruple', 'single', 'twice', 'thrice', 'once',
  'dozen', 'couple', 'pair', 'few', 'several', 'countless', 'infinite', 'multiple',
  'percent', '%', '+', '=', 'minus', 'plus', 'equals', 'divided', 'multiplied', 'times',
  'average', 'total', 'sum', 'fraction', 'decimal', 'negative', 'positive', 'odd', 'even',
  'prime', 'square', 'cube', 'pi', 'ratio', 'angle', 'degree', 'radius', 'diameter',
  'volume', 'equation', 'calculate', 'count', 'math',
  'inch', 'inches', 'feet', 'mile', 'pound', 'ton', 'gallon', 'liter', 'gram', 'ounce',
  'minute', 'hour', 'day', 'week', 'month', 'year', 'decade', 'century', 'bucks', 'cents',
];

export const GLUE_WORDS: string[] = [...CORE_SHORT_WORDS, ...EXTRA_GLUE_WORDS];

export const CORE_SUFFIX_WORDS: string[] = [
  's', 's', 's', 's', 's',
  'ed', 'ed', 'ed', 'ed',
  'ing', 'ing', 'ing', 'ing',
  'er', 'er', 'er',
  'ly', 'ly', 'ly',
  'y', 'y',
  "'s", "'s",
  'es', 'es',
  'est', 'ness', 'ful', 'less', 'ish', 'able', 'un', 're',
];

export const EXTRA_SUFFIX_WORDS: string[] = [
  'ion', 'ment', 'ology', 'ity', 'ist', 'ism', 'ize', 'ous', 'ive', 'al',
  'zilla', 'gate', 'core', 'mega', 'ultra', 'mini', 'super', 'hyper',
  'micro', 'anti', 'non', 'over', 'under', 'pseudo', 'semi', 'pro', 'max',
];

export const SUFFIX_WORDS: string[] = [...CORE_SUFFIX_WORDS, ...EXTRA_SUFFIX_WORDS];

/**
 * Punctuation marks — every hand guarantees ?, !, ,, . plus extra comedic marks.
 */
export const ESSENTIAL_PUNCT_WORDS: string[] = ['?', '!', ',', '.'];

export const EXTRA_PUNCT_WORDS: string[] = [
  '~', '~', '~', '~',
  ':)', ':)', ':)', ':)', ':)',
  ':(', ':(', ':(', ':(', ':(',
  '?', '?', '!', '!',
  '...', '...',
  '!!', '!!!', '???',
  ':', '-', '/', '#',
];

export const PUNCT_WORDS: string[] = [...ESSENTIAL_PUNCT_WORDS, ...EXTRA_PUNCT_WORDS];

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
  // Expanded action & comedy verbs
  'slather', 'marinate', 'ferment', 'detonate', 'obliterate', 'bamboozle', 'gaslight',
  'gatekeep', 'manifest', 'exorcise', 'embalm', 'mummify', 'interrogate', 'blackmail',
  'extort', 'embezzle', 'launder', 'vandalize', 'trespass', 'loiter', 'heckle', 'roast',
  'catfish', 'simp', 'flex', 'vibe', 'spiral', 'dissociate', 'flail', 'wobble', 'squelch',
  'fester', 'curdle', 'congeal', 'evaporate', 'implode', 'combust', 'ricochet', 'catapult',
  'harpoon', 'lasso', 'tackle', 'suplex', 'dropkick', 'headbutt', 'boop', 'bonk', 'honk',
  'quack', 'hiss', 'growl', 'howl', 'screech', 'squawk', 'croak', 'squeak', 'rattle',
  'sizzle', 'simmer', 'baste', 'whisk', 'knead', 'tenderize', 'deep fry', 'microwave',
  'blend', 'compost', 'recycle', 'hoard', 'binge', 'doomscroll', 'procrastinate', 'overthink',
  'overshare', 'traumatize', 'baffle', 'horrify', 'delight', 'enchant', 'hypnotize', 'brainwash',
  'resurrect', 'ascend', 'teleport', 'levitate', 'summon', 'banish', 'smite', 'smother',
  'dunk', 'toss', 'hurl', 'fling', 'launch', 'punt', 'slingshot', 'scoop', 'scrape',
  'peel', 'slice', 'dice', 'chop', 'mince', 'grind', 'mash', 'whip', 'stir', 'mix',
  'dip', 'dunk', 'coat', 'glaze', 'sprinkle', 'season', 'garnish', 'ferment', 'rot',
  'spoil', 'stain', 'bleach', 'iron', 'steam', 'vacuum', 'mop', 'polish', 'buff',
  'paint', 'sketch', 'sculpt', 'carve', 'knit', 'sew', 'stitch', 'patch', 'staple',
  'charge', 'zap', 'shock', 'electrocute', 'radiate', 'mutate', 'evolve', 'devolve',
  'shrink', 'expand', 'swell', 'bloat', 'deflate', 'burst', 'rupture', 'fracture',
  'sprain', 'dislocate', 'bruise', 'scar', 'heal', 'cure', 'infect', 'contaminate',
  'quarantine', 'evacuate', 'abandon', 'rescue', 'kidnap', 'ransom', 'bargain', 'haggle',
  'gamble', 'bet', 'wager', 'cheat', 'scam', 'con', 'trick', 'prank', 'troll',
  'sabotage', 'boycott', 'strike', 'rebel', 'overthrow', 'conquer', 'invade', 'colonize',
  'defend', 'protect', 'guard', 'patrol', 'spy', 'eavesdrop', 'snitch', 'tattle',
  'gossip', 'brag', 'boast', 'whine', 'complain', 'nag', 'scold', 'lecture', 'preach',
  'debate', 'argue', 'bicker', 'fight', 'brawl', 'wrestle', 'duel', 'joust', 'fencing',
  'park', 'drive', 'drift', 'reverse', 'accelerate', 'brake', 'honk', 'swerve', 'tow',
  'fly', 'soar', 'glide', 'dive', 'swim', 'float', 'sink', 'drown', 'paddle', 'row',
  'camp', 'hike', 'climb', 'jump', 'leap', 'hop', 'skip', 'stumble', 'skid', 'slide',
  'nap', 'sleep', 'dream', 'wake', 'yawn', 'stretch', 'sneeze', 'cough', 'hiccup',
  'faint', 'collapse', 'recover', 'celebrate', 'party', 'toast', 'cheer', 'applaud', 'boo',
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
  // Expanded people, places, objects, animals, foods & pop-culture chaos
  'florida man', 'karen', 'boomer', 'influencer', 'podcaster', 'dj', 'barista', 'bartender',
  'bouncer', 'lifeguard', 'plumber', 'mechanic', 'barber', 'accountant', 'realtor', 'hr',
  'fbi', 'cia', 'irs', 'tsa', 'hoa', 'dmv', 'airbnb', 'uber', 'costco', 'ikea', 'walmart',
  'waffle house', 'taco bell', 'las vegas', 'florida', 'ohio', 'crawlspace', 'septic tank',
  'porta potty', 'hot tub', 'waterbed', 'trampoline', 'bouncy castle', 'ball pit', 'jet ski',
  'kayak', 'minivan', 'prius', 'limousine', 'hearse', 'forklift', 'bulldozer', 'submarine',
  'blimp', 'ufo', 'time machine', 'ouija board', 'tarot', 'crystal', 'horoscope', 'manifesto',
  'pyramid scheme', 'crypto', 'spreadsheet', 'powerpoint', 'zoom', 'group chat', 'voicemail',
  'receipt', 'alibi', 'warrant', 'bail', 'parole', 'mugshot', 'autopsy', 'inheritance',
  'prenup', 'alimony', 'mortgage', 'credit score', 'coupon', 'gift card', 'tip jar', 'ransom',
  'hostage', 'accomplice', 'snitch', 'scapegoat', 'nemesis', 'sidekick', 'henchman', 'minion',
  'troll', 'cryptid', 'bigfoot', 'mothman', 'kraken', 'yeti', 'centaur', 'mermaid', 'gnome',
  'gargoyle', 'scarecrow', 'mannequin', 'puppet', 'furby', 'kazoo', 'accordion', 'bagpipes',
  'trombone', 'banjo', 'gong', 'glitter', 'confetti', 'duct tape', 'zip tie', 'bubble wrap',
  'tupperware', 'crocs', 'fanny pack', 'mullet', 'unibrow', 'mustache', 'toupee', 'dentures',
  'monocle', 'trench coat', 'bathrobe', 'onesie', 'speedo', 'jorts', 'tuxedo', 'tiara', 'cape',
  'casserole', 'meatloaf', 'spam', 'baloney', 'sardine', 'anchovy', 'oyster', 'squid', 'eel',
  'alligator', 'capybara', 'platypus', 'sloth', 'llama', 'alpaca', 'ostrich', 'emu', 'flamingo',
  'pelican', 'seagull', 'crow', 'owl', 'bat', 'skunk', 'badger', 'hyena', 'hippo', 'walrus',
  'manatee', 'narwhal', 'blobfish', 'jellyfish', 'leech', 'tapeworm', 'maggot', 'flea', 'tick',
  'mosquito', 'wasp', 'hornet', 'ant', 'termite', 'slug', 'snail', 'roomba', 'blender',
  'toaster', 'microwave', 'fridge', 'freezer', 'dishwasher', 'laundry', 'mattress', 'futon',
  'hammock', 'tent', 'sleeping bag', 'cooler', 'grill', 'fireworks', 'dynamite', 'grenade',
  'laser', 'sword', 'katana', 'crossbow', 'catapult', 'shield', 'armor', 'helmet', 'crown',
  'throne', 'castle', 'dungeon', 'tower', 'bridge', 'tunnel', 'highway', 'parking lot',
  'buffet', 'bakery', 'pharmacy', 'casino', 'bowling alley', 'arcade', 'museum', 'library',
  'stadium', 'concert', 'festival', 'carnival', 'parade', 'funeral home', 'daycare', 'sauna',
  'spa', 'salon', 'laundromat', 'pawn shop', 'thrift store', 'garage sale', 'flea market',
  'pancake', 'waffle', 'muffin', 'bagel', 'pretzel', 'popcorn', 'nachos', 'guacamole', 'salsa',
  'chili', 'curry', 'ramen', 'sushi', 'dumpling', 'meatball', 'rib', 'wing', 'brisket',
  'pudding', 'jello', 'ice cream', 'milkshake', 'smoothie', 'espresso', 'margarita', 'mimosa',
  'champagne', 'whiskey', 'moonshine', 'energy drink', 'pickle juice', 'hot sauce', 'syrup',
  'peanut butter', 'frosting', 'whipped cream', 'sprinkles', 'marshmallow', 'caramel',
  'belly button', 'kneecap', 'shin', 'ankle', 'heel', 'knuckle', 'wrist', 'shoulder', 'spine',
  'ribcage', 'jaw', 'chin', 'forehead', 'eyebrow', 'eyelash', 'nostril', 'cheekbone', 'gum',
  'uvula', 'appendix', 'spleen', 'pancreas', 'vein', 'artery', 'muscle', 'tendon', 'cartilage',
  'dandruff', 'plaque', 'phlegm', 'bile', 'pus', 'blister', 'callus', 'bruise', 'hickey',
  'tattoo', 'piercing', 'scar', 'wrinkle', 'dimple', 'freckle', 'pimple', 'zit', 'blackhead',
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
  'fluid', 'juice', 'cream', 'load', 'cum', 'jizz', 'spit', 'sweat', 'musk',
  'hangover', 'walk of shame', 'pregnancy', 'std', 'herpes', 'chlamydia', 'rash', 'itch',
  'colon', 'bowel', 'rectum', 'anus', 'sphincter', 'enema', 'diarrhea', 'constipation',
  'shart', 'queef', 'bonk', 'smash', 'bang', 'boink', 'hump', 'grind', 'thrust', 'spank',
  'choke', 'fondle', 'grope', 'strip', 'tease', 'moan', 'pant', 'edge', 'squirt',
  'tentacle', 'udder', 'teat', 'rump', 'loins', 'bosom', 'cleavage', 'jiggle', 'bounce',
  'nude', 'sext', 'dick pic', 'onlyfans', 'tinder', 'grindr', 'pornhub',
  'bedroom', 'dungeon', 'hot tub', 'backseat', 'janitor closet', 'motel room',
  // Expanded spicy nouns
  'whiskey dick', 'blue balls', 'morning wood', 'happy ending', 'mile high', 'one night stand',
  'friends with benefits', 'hall pass', 'side piece', 'homewrecker', 'cougar', 'toyboy',
  'sugar baby', 'escort', 'camgirl', 'peep show', 'glory hole', 'sex swing', 'sybian',
  'fleshlight', 'buttplug', 'beads', 'nipple clamp', 'riding crop', 'flogger', 'spreader bar',
  'latex', 'leather', 'fishnets', 'choker', 'pasties', 'corset', 'boxers', 'briefs',
  'headboard', 'bedpost', 'mattress', 'wet spot', 'love stain', 'hickey', 'bite mark',
  'claw mark', 'tan line', 'tramp stamp', 'brazilian', 'bush', 'landing strip', 'pubes',
  'scrotum', 'testicle', 'gonad', 'prostate', 'g-spot', 'cervix', 'labia', 'areola',
  'titty', 'jugs', 'melons', 'knockers', 'badonkadonk', 'dumptruck', 'cake', 'glutes',
  'schlong', 'hog', 'anaconda', 'meat stick', 'trouser snake', 'chode', 'tip', 'foreskin',
  'vasectomy', 'plan b', 'viagra', 'cialis', 'poppers', 'tequila', 'body shot', 'keg stand',
  'beer goggles', 'drunk text', 'red flag', 'ick', 'body count', 'dry spell', 'rebound',
  'ghosting', 'breadcrumbing', 'love bombing', 'cuffing season', 'hoe phase', 'roleplay',
  'cosplay', 'foot pic', 'feet', 'armpit', 'sweatpants', 'grey sweatpants', 'playlist',
  'incognito', 'browser history', 'camera roll', 'burner phone', 'whisper', 'dirty talk',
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
  'secret', 'hidden', 'invisible', 'obvious', 'awkward', 'embarrassing', 'cringe',
  'bizarre', 'ridiculous', 'absurd', 'stupid', 'dumb', 'smart', 'brilliant', 'genius',
  'good', 'bad', 'terrible', 'horrible', 'awful', 'worst', 'best', 'great', 'perfect',
  'supreme', 'deluxe', 'premium', 'fancy', 'cheap', 'free', 'expensive', 'bankrupt',
  'rich', 'poor', 'hungry', 'starving', 'full', 'drunk', 'tipsy', 'sober', 'high', 'tired',
  'sleepy', 'awake', 'angry', 'furious', 'mad', 'sad', 'depressed', 'happy', 'excited',
  'nervous', 'scared', 'terrified', 'brave', 'bold', 'shy', 'desperate', 'pathetic',
  'lonely', 'single', 'married', 'divorced', 'pregnant', 'naked', 'nude', 'shirtless',
  'bald', 'hairy', 'fuzzy', 'furry', 'toothless', 'blind', 'deaf', 'loud', 'quiet', 'silent',
  'fast', 'slow', 'quick', 'sudden', 'gentle', 'rough', 'violent', 'aggressive', 'intense',
  'tender', 'romantic', 'sensual', 'sexy', 'ugly', 'gross', 'disgusting',
  'majestic', 'glorious', 'epic', 'legendary', 'iconic', 'historic', 'tactical', 'official',
  'certified', 'professional', 'amateur', 'homemade', 'organic', 'boneless', 'edible',
  'inflatable', 'waterproof', 'radioactive', 'electric', 'magnetic', 'magical', 'fake',
  'real', 'extra', 'double', 'triple', 'maximum', 'minimum', 'total', 'complete', 'absolute',
  'unemployed', 'homeless', 'unwanted', 'accidental', 'mysterious', 'dramatic', 'tragic',
  // Expanded hilarious adjectives
  'artisanal', 'gluten-free', 'deep-fried', 'microwaved', 'pickled', 'smoked', 'candied',
  'caffeinated', 'unfiltered', 'unsupervised', 'unlicensed', 'uninsured', 'unwashed',
  'untamed', 'undercover', 'underground', 'overpriced', 'overcooked', 'overqualified',
  'underdressed', 'underpaid', 'mediocre', 'subpar', 'questionable', 'dubious', 'bogus',
  'janky', 'wonky', 'crooked', 'lopsided', 'hollow', 'dense', 'heavy', 'weightless',
  'slippery', 'prickly', 'spiky', 'fuzzy', 'itchy', 'tingly', 'numb', 'sore', 'swollen',
  'bloated', 'gassy', 'queasy', 'dizzy', 'delirious', 'paranoid', 'obsessed', 'petty',
  'salty', 'dramatic', 'toxic', 'wholesome', 'cursed', 'blursed', 'medieval', 'victorian',
  'futuristic', 'prehistoric', 'cosmic', 'galactic', 'interdimensional', 'demonic', 'angelic',
  'ghostly', 'vampiric', 'robotic', 'atomic', 'nuclear', 'explosive', 'flammable', 'volatile',
  'biodegradable', 'reusable', 'disposable', 'portable', 'foldable', 'wearable', 'edible',
  'glow-in-the-dark', 'bluetooth', 'wireless', 'manual', 'automatic', 'industrial', 'commercial',
  'residential', 'corporate', 'executive', 'royal', 'imperial', 'federal', 'local', 'regional',
  'seasonal', 'limited-edition', 'collectible', 'secondhand', 'refurbished', 'knockoff',
  'bootleg', 'discount', 'clearance', 'budget', 'luxury', 'boujee', 'classy', 'trashy',
  'tacky', 'gaudy', 'neon', 'glittery', 'sparkly', 'shiny', 'rusty', 'dusty', 'crusty',
  'musty', 'damp', 'swampy', 'tropical', 'arctic', 'volcanic', 'soggy', 'drizzly', 'windy',
  'clumsy', 'graceful', 'nimble', 'sluggish', 'hyper', 'manic', 'chill', 'zen', 'chaotic',
  'rogue', 'feral', 'rabid', 'venomous', 'poisonous', 'contagious', 'terminal', 'chronic',
  'acute', 'mild', 'severe', 'extreme', 'radical', 'gnarly', 'tubular', 'groovy', 'spooky',
  'creepy', 'eerie', 'ominous', 'sinister', 'menacing', 'threatening', 'hostile', 'passive',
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
  // Expanded spicy adjectives
  'seductive', 'flirty', 'handsy', 'frisky', 'randy', 'rowdy', 'saucy', 'scandalous',
  'sinful', 'wicked', 'depraved', 'unhinged', 'down bad', 'touch-starved', 'hungover',
  'blackout', 'wasted', 'trashed', 'sloshed', 'buzzed', 'reckless', 'impulsive', 'toxic',
  'caked up', 'thick', 'curvy', 'voluptuous', 'busty', 'ripped', 'shredded', 'dad-bod',
  'hairless', 'bushy', 'trimmed', 'waxed', 'prickly', 'chafed', 'sore', 'bruised',
  'tied up', 'blindfolded', 'gagged', 'spanked', 'choked', 'bitten', 'scratched', 'pinned',
  'arched', 'bent', 'spread', 'straddled', 'mounted', 'pounded', 'railed', 'blasted',
  'glazed', 'frosted', 'soaked', 'drenched', 'steaming', 'swollen', 'engorged', 'stiff',
  'limp', 'flaccid', 'premature', 'marathon', 'acrobatic', 'flexible', 'stamina-free',
  'squeaky', 'creaky', 'loud', 'muffled', 'echoing', 'public', 'secret', 'forbidden',
  'anonymous', 'casual', 'exclusive', 'open', 'poly', 'bi-curious', 'experimental',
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
 * Strongly favors essential short glue words (I, it, a, the, to, is, you, my, etc.)
 * and common suffixes (-s, -ed, -ing) so sentences are always easy and fun to assemble.
 */
export function dealWordPool(size: number, includeNsfw: boolean): WordTile[] {
  const glueCount = Math.max(12, Math.round(size * 0.27));
  const suffixCount = Math.max(5, Math.round(size * 0.09));
  const punctCount = Math.max(6, Math.round(size * 0.10));
  const methCount = Math.max(4, Math.round(size * 0.07));
  const verbCount = Math.max(7, Math.round(size * 0.16));
  const nounCount = Math.max(9, Math.round(size * 0.20));
  const adjCount = Math.max(
    5,
    size - glueCount - suffixCount - punctCount - methCount - verbCount - nounCount
  );

  const coreGlueCount = Math.round(glueCount * 0.72);
  const extraGlueCount = Math.max(0, glueCount - coreGlueCount);

  const coreSuffixCount = Math.max(4, Math.round(suffixCount * 0.8));
  const extraSuffixCount = Math.max(0, suffixCount - coreSuffixCount);

  const extraPunctCount = Math.max(0, punctCount - ESSENTIAL_PUNCT_WORDS.length);

  const nounPool = includeNsfw
    ? [...STANDARD_NOUNS, ...NSFW_NOUNS, ...NSFW_NOUNS]
    : STANDARD_NOUNS;
  const adjPool = includeNsfw
    ? [...STANDARD_ADJECTIVES, ...NSFW_ADJECTIVES, ...NSFW_ADJECTIVES]
    : STANDARD_ADJECTIVES;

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

  // Weighted draw for core short words allowing up to 2 copies of ultra-essential words
  const pickWeightedCore = (source: string[], count: number, maxDuplicates = 2): string[] => {
    const shuffled = shuffle(source);
    const chosen: string[] = [];
    const counts = new Map<string, number>();
    for (const w of shuffled) {
      if (chosen.length >= count) break;
      const cur = counts.get(w) ?? 0;
      if (cur < maxDuplicates) {
        counts.set(w, cur + 1);
        chosen.push(w);
      }
    }
    while (chosen.length < count) {
      chosen.push(source[Math.floor(Math.random() * source.length)]);
    }
    return chosen;
  };

  const tiles: WordTile[] = [
    ...pickWeightedCore(CORE_SHORT_WORDS, coreGlueCount, 2).map((w) => makeTile(w, 'glue')),
    ...pickUnique(EXTRA_GLUE_WORDS, extraGlueCount).map((w) => makeTile(w, 'glue')),
    ...pickRandom(CORE_SUFFIX_WORDS, coreSuffixCount).map((w) => makeTile(w, 'suffix')),
    ...pickUnique(EXTRA_SUFFIX_WORDS, extraSuffixCount).map((w) => makeTile(w, 'suffix')),
    ...ESSENTIAL_PUNCT_WORDS.map((w) => makeTile(w, 'punct')),
    ...pickWeightedCore(EXTRA_PUNCT_WORDS, extraPunctCount, 2).map((w) => makeTile(w, 'punct')),
    ...pickUnique(METH_WORDS, methCount).map((w) => makeTile(w, 'meth')),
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
      case 'glue': {
        const useCore = Math.random() < 0.75;
        const src = useCore ? CORE_SHORT_WORDS : EXTRA_GLUE_WORDS;
        return makeTile(src[Math.floor(Math.random() * src.length)], 'glue');
      }
      case 'suffix': {
        const useCore = Math.random() < 0.8;
        const src = useCore ? CORE_SUFFIX_WORDS : EXTRA_SUFFIX_WORDS;
        return makeTile(src[Math.floor(Math.random() * src.length)], 'suffix');
      }
      case 'verb':
        return makeTile(VERB_WORDS[Math.floor(Math.random() * VERB_WORDS.length)], 'verb');
      case 'noun':
        return makeTile(nounPool[Math.floor(Math.random() * nounPool.length)], 'noun');
      case 'adj':
        return makeTile(adjPool[Math.floor(Math.random() * adjPool.length)], 'adj');
      case 'meth':
        return makeTile(METH_WORDS[Math.floor(Math.random() * METH_WORDS.length)], 'meth');
      case 'punct':
        return makeTile(PUNCT_WORDS[Math.floor(Math.random() * PUNCT_WORDS.length)], 'punct');
    }
  };

  const needed = Math.max(0, targetSize - remaining.length);
  const replacements: WordTile[] = [];
  for (let i = 0; i < needed; i++) {
    const cat =
      usedCategories[i] ??
      (['glue', 'verb', 'noun', 'adj', 'suffix', 'meth', 'punct'][i % 7] as WordTile['category']);
    replacements.push(pickByCategory(cat));
  }

  return [...remaining, ...replacements];
}
