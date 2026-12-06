
 const songs = [

  // 1. SAD
  {
    title: 'Another Love',
    artist: 'Tom Odell',
    duration: '4:33',
    cover: 'assets/images/Another love.jpg',
    mood: 'sad',
    keywords: ['sad','lonely', 'crying', 'pain', 'memories', 'miss someone']
  },
  {
    title: 'The Night We Met',
    artist: 'Lord Huron',
    duration: '3:28',
    cover: 'assets/images/The night we met.jpg',
    mood: 'sad',
    keywords: ['memories', 'past', 'lonely', 'nostalgia', 'missing']
  },
  {
    title: 'Fix You',
    artist: 'Coldplay',
    duration: '4:55',
    cover: 'assets/images/Fix you.jpg',
    mood: 'sad',
    keywords: ['pain', 'struggling', 'comfort', 'emotional', 'crying']
  },
  {
    title: "When the Party's Over",
    artist: 'Billie Eilish',
    duration: '3:16',
    cover: 'assets/images/When Parties Over.jpg',
    mood: 'sad',
    keywords: ['alone', 'empty', 'quiet', 'lonely', 'emotional']
  },
  {
    title: 'Jealous',
    artist: 'Labrinth',
    duration: '4:47',
    cover: 'assets/images/Jealous.jpg',
    mood: 'sad',
    keywords: ['missing', 'loss', 'loneliness', 'emotional', 'crying']
  },

  // 2. HAPPY
  {
    title: 'Happy',
    artist: 'Pharrell Williams',
    duration: '3:53',
    cover: 'assets/images/Happy.jpg',
    mood: 'happy',
    keywords: ['joy', 'positive', 'celebration', 'good day', 'excited']
  },
  {
    title: "Can't Stop the Feeling!",
    artist: 'Justin Timberlake',
    duration: '3:56',
    cover: 'assets/images/Cant stop the feeling.jpg',
    mood: 'happy',
    keywords: ['dance', 'party', 'fun', 'energy', 'excited']
  },
  {
    title: 'Good Life',
    artist: 'OneRepublic',
    duration: '4:12',
    cover: 'assets/images/Good life.jpg',
    mood: 'happy',
    keywords: ['freedom', 'travel', 'positive', 'enjoy life', 'adventure']
  },
  {
    title: 'Walking on Sunshine',
    artist: 'Katrina and the Waves',
    duration: '3:58',
    cover: 'assets/images/Walking on sunshine.jpg',
    mood: 'happy',
    keywords: ['sunshine', 'joy', 'summer', 'positive', 'cheerful']
  },
  {
    title: 'Best Day of My Life',
    artist: 'American Authors',
    duration: '3:14',
    cover: 'assets/images/Best day of my life.jpg',
    mood: 'happy',
    keywords: ['celebration', 'adventure', 'success', 'positive', 'fun']
  },

  // 3. LOVE
  {
    title: 'Perfect',
    artist: 'Ed Sheeran',
    duration: '4:23',
    cover: 'assets/images/Perfect.jpg',
    mood: 'love',
    keywords: ['romance', 'relationship', 'girlfriend', 'boyfriend', 'wedding']
  },
  {
    title: 'All of Me',
    artist: 'John Legend',
    duration: '4:29',
    cover: 'assets/images/All of me.jpg',
    mood: 'love',
    keywords: ['romantic', 'deep love', 'partner', 'relationship', 'forever']
  },
  {
    title: 'Lover',
    artist: 'Taylor Swift',
    duration: '3:41',
    cover: 'assets/images/Lover.jpg',
    mood: 'love',
    keywords: ['romance', 'date', 'couple', 'affection', 'relationship']
  },
  {
    title: 'Just the Way You Are',
    artist: 'Bruno Mars',
    duration: '3:40',
    cover: 'assets/images/Just the way you are.jpg',
    mood: 'love',
    keywords: ['beautiful', 'romance', 'crush', 'admiration', 'relationship']
  },
  {
    title: 'Until I Found You',
    artist: 'Stephen Sanchez',
    duration: '2:57',
    cover: 'assets/images/Until I found you.jpg',
    mood: 'love',
    keywords: ['true love', 'romance', 'soulmate', 'couple', 'affection']
  },

  // 4. HEARTBREAK
  {
    title: 'Let Her Go',
    artist: 'Passenger',
    duration: '4:12',
    cover: 'assets/images/Let her go.jpg',
    mood: 'heartbreak',
    keywords: ['ex', 'breakup', 'regret', 'lost love', 'missing her']
  },
  {
    title: 'Someone Like You',
    artist: 'Adele',
    duration: '4:45',
    cover: 'assets/images/Someone like you.jpg',
    mood: 'heartbreak',
    keywords: ['ex', 'breakup', 'moving on', 'memories', 'lost love']
  },
  {
    title: "drivers license",
    artist: 'Olivia Rodrigo',
    duration: '4:02',
    cover: 'assets/images/Drivers license.jpg',
    mood: 'heartbreak',
    keywords: ['ex', 'first love', 'breakup', 'jealousy', 'missing someone','missing ','someone']
  },
  {
    title: 'We Are Never Ever Getting Back Together',
    artist: 'Taylor Swift',
    duration: '3:13',
    cover: 'assets/images/We are never getting back together.jpg',
    mood: 'heartbreak',
    keywords: ['toxic relationship', 'ex', 'breakup', 'moving on', 'anger']
  },
  {
    title: 'traitor',
    artist: 'Olivia Rodrigo',
    duration: '3:49',
    cover: 'assets/images/Traitor.jpg',
    mood: 'heartbreak',
    keywords: ['betrayal', 'cheating', 'ex', 'broken trust', 'breakup']
  },

  // 5. MOTIVATION
  {
    title: 'Hall of Fame',
    artist: 'The Script ft. will.i.am',
    duration: '3:22',
    cover: 'assets/images/Hall of fame.jpg',
    mood: 'motivation',
    keywords: ['success', 'dreams', 'ambition', 'goals', 'hard work']
  },
  {
    title: 'The Climb',
    artist: 'Miley Cyrus',
    duration: '3:55',
    cover: 'assets/images/The climb.jpg',
    mood: 'motivation',
    keywords: ['struggle', 'journey', 'never give up', 'hope', 'perseverance']
  },
  {
    title: 'Unstoppable',
    artist: 'Sia',
    duration: '3:37',
    cover: 'assets/images/Unstoppable.jpg',
    mood: 'motivation',
    keywords: ['confidence', 'strength', 'power', 'ambition', 'determination']
  },
  {
    title: 'The Nights',
    artist: 'Avicii',
    duration: '2:56',
    cover: 'assets/images/The nights.jpg',
    mood: 'motivation',
    keywords: ['life', 'adventure', 'dreams', 'memories', 'live fully']
  },
  {
    title: 'Rise Up',
    artist: 'Andra Day',
    duration: '4:13',
    cover: 'assets/images/Rise up.jpg',
    mood: 'motivation',
    keywords: ['resilience', 'hope', 'struggle', 'strength', 'keep going']
  },

  // 6. GYM
  {
    title: 'Till I Collapse',
    artist: 'Eminem ft. Nate Dogg',
    duration: '4:57',
    cover: 'assets/images/Till I collapse.jpg',
    mood: 'gym',
    keywords: ['workout', 'lifting', 'training', 'intense', 'strength']
  },
  {
    title: 'Eye of the Tiger',
    artist: 'Survivor',
    duration: '4:05',
    cover: 'assets/images/Eye of the tiger.jpg',
    mood: 'gym',
    keywords: ['boxing', 'fighting', 'training', 'discipline', 'workout']
  },
  {
    title: 'Believer',
    artist: 'Imagine Dragons',
    duration: '3:24',
    cover: 'assets/images/Believer.jpg',
    mood: 'gym',
    keywords: ['workout', 'energy', 'power', 'intensity', 'training']
  },
  {
    title: 'Stronger',
    artist: 'Kanye West',
    duration: '5:12',
    cover: 'assets/images/Stronger.jpg',
    mood: 'gym',
    keywords: ['fitness', 'lifting', 'strength', 'gym', 'confidence']
  },
  {
    title: 'Remember the Name',
    artist: 'Fort Minor',
    duration: '3:50',
    cover: 'assets/images/remember.png',
    mood: 'gym',
    keywords: ['discipline', 'hard work', 'training', 'ambition', 'focus']
  }

];

export default songs;
