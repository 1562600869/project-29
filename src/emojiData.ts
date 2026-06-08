export interface EmojiItem {
  emoji: string;
  name: string;
  category: string;
  keywords: string[];
}

const emojiList: EmojiItem[] = [
  // Smileys & Emotion
  { emoji: "😀", name: "grinning face", category: "Smileys", keywords: ["happy", "smile", "grin"] },
  { emoji: "😃", name: "grinning face with big eyes", category: "Smileys", keywords: ["happy", "smile"] },
  { emoji: "😄", name: "grinning face with smiling eyes", category: "Smileys", keywords: ["happy", "joy"] },
  { emoji: "😁", name: "beaming face", category: "Smileys", keywords: ["grin", "happy"] },
  { emoji: "😆", name: "grinning squinting face", category: "Smileys", keywords: ["laugh", "happy"] },
  { emoji: "😅", name: "grinning face with sweat", category: "Smileys", keywords: ["nervous", "laugh"] },
  { emoji: "🤣", name: "rolling on the floor laughing", category: "Smileys", keywords: ["laugh", "lol"] },
  { emoji: "😂", name: "face with tears of joy", category: "Smileys", keywords: ["laugh", "cry", "happy"] },
  { emoji: "🙂", name: "slightly smiling face", category: "Smileys", keywords: ["smile"] },
  { emoji: "😉", name: "winking face", category: "Smileys", keywords: ["wink", "flirt"] },
  { emoji: "😊", name: "smiling face with smiling eyes", category: "Smileys", keywords: ["blush", "happy"] },
  { emoji: "😇", name: "smiling face with halo", category: "Smileys", keywords: ["angel", "innocent"] },
  { emoji: "🥰", name: "smiling face with hearts", category: "Smileys", keywords: ["love", "adore"] },
  { emoji: "😍", name: "heart eyes", category: "Smileys", keywords: ["love", "crush"] },
  { emoji: "🤩", name: "star struck", category: "Smileys", keywords: ["star", "excited"] },
  { emoji: "😘", name: "face blowing a kiss", category: "Smileys", keywords: ["kiss", "love"] },
  { emoji: "😜", name: "winking face with tongue", category: "Smileys", keywords: ["tongue", "playful"] },
  { emoji: "🤔", name: "thinking face", category: "Smileys", keywords: ["think", "hmm"] },
  { emoji: "🤗", name: "hugging face", category: "Smileys", keywords: ["hug", "warm"] },
  { emoji: "😎", name: "smiling face with sunglasses", category: "Smileys", keywords: ["cool", "sunglasses"] },
  { emoji: "🥳", name: "partying face", category: "Smileys", keywords: ["party", "celebrate"] },
  { emoji: "😢", name: "crying face", category: "Smileys", keywords: ["sad", "cry", "tear"] },
  { emoji: "😭", name: "loudly crying face", category: "Smileys", keywords: ["cry", "sad", "sob"] },
  { emoji: "😤", name: "face with steam from nose", category: "Smileys", keywords: ["angry", "frustrated"] },
  { emoji: "😡", name: "pouting face", category: "Smileys", keywords: ["angry", "mad", "rage"] },
  { emoji: "🤯", name: "exploding head", category: "Smileys", keywords: ["mind blown", "shocked"] },
  { emoji: "😱", name: "face screaming in fear", category: "Smileys", keywords: ["scared", "shocked"] },
  { emoji: "😴", name: "sleeping face", category: "Smileys", keywords: ["sleep", "zzz", "tired"] },
  { emoji: "🤮", name: "face vomiting", category: "Smileys", keywords: ["sick", "vomit"] },
  { emoji: "🥺", name: "pleading face", category: "Smileys", keywords: ["please", "puppy eyes"] },

  // Gestures
  { emoji: "👍", name: "thumbs up", category: "Gestures", keywords: ["like", "approve", "yes"] },
  { emoji: "👎", name: "thumbs down", category: "Gestures", keywords: ["dislike", "no"] },
  { emoji: "👏", name: "clapping hands", category: "Gestures", keywords: ["clap", "bravo"] },
  { emoji: "🙌", name: "raising hands", category: "Gestures", keywords: ["celebrate", "hooray"] },
  { emoji: "🤝", name: "handshake", category: "Gestures", keywords: ["deal", "agree"] },
  { emoji: "👋", name: "waving hand", category: "Gestures", keywords: ["wave", "hello", "bye"] },
  { emoji: "✌️", name: "victory hand", category: "Gestures", keywords: ["peace", "victory"] },
  { emoji: "🤞", name: "crossed fingers", category: "Gestures", keywords: ["luck", "hope"] },
  { emoji: "💪", name: "flexed biceps", category: "Gestures", keywords: ["strong", "muscle", "power"] },
  { emoji: "🙏", name: "folded hands", category: "Gestures", keywords: ["pray", "please", "thanks"] },

  // Hearts & Symbols
  { emoji: "❤️", name: "red heart", category: "Hearts", keywords: ["love", "heart", "red"] },
  { emoji: "🧡", name: "orange heart", category: "Hearts", keywords: ["love", "heart", "orange"] },
  { emoji: "💛", name: "yellow heart", category: "Hearts", keywords: ["love", "heart", "yellow"] },
  { emoji: "💚", name: "green heart", category: "Hearts", keywords: ["love", "heart", "green"] },
  { emoji: "💙", name: "blue heart", category: "Hearts", keywords: ["love", "heart", "blue"] },
  { emoji: "💜", name: "purple heart", category: "Hearts", keywords: ["love", "heart", "purple"] },
  { emoji: "🖤", name: "black heart", category: "Hearts", keywords: ["love", "heart", "black"] },
  { emoji: "💔", name: "broken heart", category: "Hearts", keywords: ["heartbreak", "sad"] },
  { emoji: "💯", name: "hundred points", category: "Hearts", keywords: ["perfect", "score", "100"] },
  { emoji: "🔥", name: "fire", category: "Hearts", keywords: ["hot", "fire", "lit"] },

  // Animals & Nature
  { emoji: "🐶", name: "dog face", category: "Animals", keywords: ["dog", "puppy", "pet"] },
  { emoji: "🐱", name: "cat face", category: "Animals", keywords: ["cat", "kitten", "pet"] },
  { emoji: "🐻", name: "bear", category: "Animals", keywords: ["bear", "animal"] },
  { emoji: "🐼", name: "panda", category: "Animals", keywords: ["panda", "bear"] },
  { emoji: "🦊", name: "fox", category: "Animals", keywords: ["fox", "animal"] },
  { emoji: "🦁", name: "lion", category: "Animals", keywords: ["lion", "king"] },
  { emoji: "🐸", name: "frog", category: "Animals", keywords: ["frog", "toad"] },
  { emoji: "🦋", name: "butterfly", category: "Animals", keywords: ["butterfly", "insect"] },
  { emoji: "🌸", name: "cherry blossom", category: "Animals", keywords: ["flower", "spring"] },
  { emoji: "🌻", name: "sunflower", category: "Animals", keywords: ["flower", "sun"] },

  // Food & Drink
  { emoji: "🍎", name: "red apple", category: "Food", keywords: ["apple", "fruit"] },
  { emoji: "🍕", name: "pizza", category: "Food", keywords: ["pizza", "food"] },
  { emoji: "🍔", name: "hamburger", category: "Food", keywords: ["burger", "food"] },
  { emoji: "🍟", name: "french fries", category: "Food", keywords: ["fries", "food"] },
  { emoji: "🍩", name: "doughnut", category: "Food", keywords: ["donut", "sweet"] },
  { emoji: "🍦", name: "ice cream", category: "Food", keywords: ["ice cream", "dessert"] },
  { emoji: "☕", name: "hot beverage", category: "Food", keywords: ["coffee", "tea", "drink"] },
  { emoji: "🍺", name: "beer mug", category: "Food", keywords: ["beer", "drink"] },
  { emoji: "🍷", name: "wine glass", category: "Food", keywords: ["wine", "drink"] },
  { emoji: "🧋", name: "bubble tea", category: "Food", keywords: ["boba", "tea", "drink"] },

  // Activities & Objects
  { emoji: "⚽", name: "soccer ball", category: "Activities", keywords: ["soccer", "football", "sport"] },
  { emoji: "🏀", name: "basketball", category: "Activities", keywords: ["basketball", "sport"] },
  { emoji: "🎮", name: "video game", category: "Activities", keywords: ["game", "controller"] },
  { emoji: "🎵", name: "musical note", category: "Activities", keywords: ["music", "note"] },
  { emoji: "🎬", name: "clapper board", category: "Activities", keywords: ["movie", "film"] },
  { emoji: "📚", name: "books", category: "Activities", keywords: ["book", "read", "study"] },
  { emoji: "💻", name: "laptop", category: "Activities", keywords: ["computer", "laptop", "code"] },
  { emoji: "📱", name: "mobile phone", category: "Activities", keywords: ["phone", "mobile"] },
  { emoji: "🚀", name: "rocket", category: "Activities", keywords: ["rocket", "launch", "space"] },
  { emoji: "✈️", name: "airplane", category: "Activities", keywords: ["plane", "travel", "fly"] },

  // Weather & Sky
  { emoji: "☀️", name: "sun", category: "Weather", keywords: ["sun", "sunny", "bright"] },
  { emoji: "🌙", name: "crescent moon", category: "Weather", keywords: ["moon", "night"] },
  { emoji: "⭐", name: "star", category: "Weather", keywords: ["star", "shine"] },
  { emoji: "🌈", name: "rainbow", category: "Weather", keywords: ["rainbow", "colors"] },
  { emoji: "⚡", name: "lightning", category: "Weather", keywords: ["lightning", "thunder", "electric"] },
];

/** Simulates an async fetch of emoji data with a network delay */
export function fetchEmojiData(): Promise<EmojiItem[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(emojiList), 600);
  });
}
