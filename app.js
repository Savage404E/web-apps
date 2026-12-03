const websites = [
  { name: "Notion", category: "Productivity", description: "One workspace for your notes, plans, and big ideas.", rating: "4.9", visits: "2.4k", icon: "N", colors: ["#eeeaff", "#6957c8"], url: "https://www.notion.so", tag: "Popular", added: 1 },
  { name: "Figma", category: "Design", description: "Bring your best ideas to life, together.", rating: "4.9", visits: "1.9k", icon: "F", colors: ["#fff0e9", "#e77758"], url: "https://www.figma.com", tag: "Popular", added: 2 },
  { name: "Duolingo", category: "Learning", description: "A tiny daily lesson goes a long way.", rating: "4.8", visits: "1.6k", icon: "D", colors: ["#e8f7e9", "#59ad4b"], url: "https://www.duolingo.com", tag: "Popular", added: 3 },
  { name: "Spotify", category: "Entertainment", description: "The right soundtrack for whatever today is.", rating: "4.8", visits: "1.4k", icon: "◉", colors: ["#e6f7ed", "#1a9c59"], url: "https://open.spotify.com", tag: "Popular", added: 4 },
  { name: "Canva", category: "Design", description: "Make something lovely, without starting from scratch.", rating: "4.7", visits: "1.2k", icon: "C", colors: ["#e9f4ff", "#4784cf"], url: "https://www.canva.com", tag: "Popular", added: 5 },
  { name: "Linear", category: "Productivity", description: "A clearer, calmer way to keep projects moving.", rating: "4.8", visits: "980", icon: "◈", colors: ["#f0ebff", "#7761d5"], url: "https://linear.app", tag: "Popular", added: 6 },
  { name: "Are.na", category: "Design", description: "Collect ideas and make unexpected connections.", rating: "4.6", visits: "864", icon: "A", colors: ["#f4f0e9", "#59564d"], url: "https://www.are.na", tag: "New", added: 7 },
  { name: "Khan Academy", category: "Learning", description: "Free lessons for a lifetime of curiosity.", rating: "4.9", visits: "820", icon: "K", colors: ["#e8f5f2", "#2e927f"], url: "https://www.khanacademy.org", tag: "Popular", added: 8 },
  { name: "Unsplash", category: "Design", description: "Find the photo that makes your idea click.", rating: "4.7", visits: "760", icon: "U", colors: ["#edf0f3", "#414752"], url: "https://unsplash.com", tag: "New", added: 9 },
  { name: "Letterboxd", category: "Entertainment", description: "Keep a diary of the films you watch and love.", rating: "4.7", visits: "730", icon: "▣", colors: ["#eaf2ff", "#4772bc"], url: "https://letterboxd.com", tag: "Popular", added: 10 },
  { name: "A Soft Murmur", category: "Lifestyle", description: "Mix gentle sounds to find your little pocket of calm.", rating: "4.6", visits: "688", icon: "♫", colors: ["#f5eefe", "#9273ba"], url: "https://asoftmurmur.com", tag: "New", added: 11 },
  { name: "Ray.so", category: "Developer tools", description: "Turn code snippets into beautiful images.", rating: "4.8", visits: "640", icon: "R", colors: ["#e9e9ef", "#343445"], url: "https://ray.so", tag: "New", added: 12 },
  { name: "Read.cv", category: "Productivity", description: "A more human home for your work and ideas.", rating: "4.5", visits: "590", icon: "r", colors: ["#fff0e8", "#df8561"], url: "https://read.cv", tag: "New", added: 13 },
  { name: "Scribd", category: "Learning", description: "Books, audiobooks, and ideas worth your time.", rating: "4.5", visits: "540", icon: "S", colors: ["#fcebed", "#bf5263"], url: "https://www.scribd.com", tag: "Popular", added: 14 },
  { name: "Photopea", category: "Design", description: "A surprisingly capable photo editor in your browser.", rating: "4.5", visits: "505", icon: "P", colors: ["#e7f3ff", "#5a9bd2"], url: "https://www.photopea.com", tag: "New", added: 15 },
  { name: "CodePen", category: "Developer tools", description: "A friendly place to experiment with front-end code.", rating: "4.7", visits: "480", icon: "✳", colors: ["#e9f7f2", "#379c7f"], url: "https://codepen.io", tag: "Popular", added: 16 },
  { name: "FutureMe", category: "Lifestyle", description: "Write a letter today. Let your future self open it.", rating: "4.4", visits: "452", icon: "✉", colors: ["#fff3df", "#d19e48"], url: "https://www.futureme.org", tag: "New", added: 17 },
  { name: "Radio Garden", category: "Entertainment", description: "Spin the globe and listen to radio from everywhere.", rating: "4.8", visits: "430", icon: "◉", colors: ["#e7f4ed", "#318b65"], url: "https://radio.garden", tag: "New", added: 18 },
  { name: "Google", category: "Productivity", description: "Find what you need across the web.", rating: "4.9", visits: "3.7k", icon: "G", colors: ["#eef3ff", "#4285f4"], url: "https://www.google.com", tag: "Popular", added: 19 },
  { name: "Gmail", category: "Productivity", description: "Email that keeps your day moving.", rating: "4.8", visits: "3.2k", icon: "M", colors: ["#fff0ef", "#df554b"], url: "https://mail.google.com", tag: "Popular", added: 20 },
  { name: "Google Drive", category: "Productivity", description: "Keep your files together and ready to share.", rating: "4.8", visits: "2.9k", icon: "△", colors: ["#edf7ef", "#40a867"], url: "https://drive.google.com", tag: "Popular", added: 21 },
  { name: "Google Calendar", category: "Productivity", description: "Make time for what matters.", rating: "4.7", visits: "1.8k", icon: "31", colors: ["#edf3ff", "#5087dc"], url: "https://calendar.google.com", tag: "Popular", added: 22 },
  { name: "Microsoft 365", category: "Productivity", description: "Work across Word, Excel, PowerPoint, and more.", rating: "4.8", visits: "2.8k", icon: "▦", colors: ["#eef3ff", "#526cca"], url: "https://www.microsoft365.com", tag: "Popular", added: 23 },
  { name: "Outlook", category: "Productivity", description: "Email, calendar, and contacts in one place.", rating: "4.7", visits: "2.1k", icon: "O", colors: ["#eaf3ff", "#2878c7"], url: "https://outlook.live.com", tag: "Popular", added: 24 },
  { name: "YouTube", category: "Entertainment", description: "Watch, learn, and discover videos from around the world.", rating: "4.9", visits: "3.4k", icon: "▶", colors: ["#fff0f0", "#e32d2d"], url: "https://www.youtube.com", tag: "Popular", added: 25 },
  { name: "Netflix", category: "Entertainment", description: "Explore series, films, and documentaries.", rating: "4.8", visits: "2.7k", icon: "N", colors: ["#fff0f0", "#db202c"], url: "https://www.netflix.com", tag: "Popular", added: 26 },
  { name: "Twitch", category: "Gaming", description: "Watch live gaming, esports, and creator streams.", rating: "4.8", visits: "2.5k", icon: "▣", colors: ["#f1ebff", "#7650d8"], url: "https://www.twitch.tv", tag: "Popular", added: 27 },
  { name: "YouTube Gaming", category: "Gaming", description: "Find gaming livestreams and videos on YouTube.", rating: "4.7", visits: "1.8k", icon: "▶", colors: ["#fff0f0", "#e32d2d"], url: "https://www.youtube.com/gaming", tag: "Popular", added: 28 },
  { name: "Steam", category: "Gaming", description: "Browse and play games from the Steam library.", rating: "4.8", visits: "2.3k", icon: "S", colors: ["#eaf0f7", "#315475"], url: "https://store.steampowered.com", tag: "Popular", added: 29 },
  { name: "Epic Games Store", category: "Gaming", description: "Discover PC games, new releases, and free games.", rating: "4.6", visits: "1.4k", icon: "E", colors: ["#eeeeef", "#303039"], url: "https://store.epicgames.com", tag: "Popular", added: 30 },
  { name: "Xbox Cloud Gaming", category: "Gaming", description: "Play a selection of games by streaming in your browser.", rating: "4.6", visits: "1.2k", icon: "X", colors: ["#eaf6ed", "#2c9b4b"], url: "https://www.xbox.com/play", tag: "New", added: 31 },
  { name: "Trello", category: "Productivity", description: "Organize projects and keep your next steps in view.", rating: "4.7", visits: "1.7k", icon: "T", colors: ["#eaf1ff", "#3478c8"], url: "https://trello.com", tag: "Popular", added: 32 },
  { name: "Slack", category: "Productivity", description: "Bring team conversations and collaboration together.", rating: "4.7", visits: "2.2k", icon: "#", colors: ["#f3edff", "#8153b7"], url: "https://slack.com", tag: "Popular", added: 33 },
  { name: "Dropbox", category: "Productivity", description: "Store, share, and work on files from anywhere.", rating: "4.6", visits: "1.5k", icon: "D", colors: ["#eaf3ff", "#2875d2"], url: "https://www.dropbox.com", tag: "Popular", added: 34 },
  { name: "Todoist", category: "Productivity", description: "Capture tasks and make a plan for your day.", rating: "4.7", visits: "1.3k", icon: "✓", colors: ["#fff0ef", "#df5148"], url: "https://todoist.com", tag: "Popular", added: 35 },
  { name: "Zoom", category: "Productivity", description: "Meet and collaborate with people from anywhere.", rating: "4.6", visits: "1.9k", icon: "Z", colors: ["#eaf3ff", "#3978d4"], url: "https://zoom.us", tag: "Popular", added: 36 },
  { name: "Behance", category: "Design", description: "Discover creative work and share your portfolio.", rating: "4.6", visits: "940", icon: "Bē", colors: ["#eaf1ff", "#1769ff"], url: "https://www.behance.net", tag: "Popular", added: 37 },
  { name: "Dribbble", category: "Design", description: "Explore work and ideas from creative professionals.", rating: "4.5", visits: "880", icon: "●", colors: ["#fff0f4", "#e34c85"], url: "https://dribbble.com", tag: "Popular", added: 38 },
  { name: "Adobe Express", category: "Design", description: "Create graphics, videos, and social content online.", rating: "4.6", visits: "1.1k", icon: "A", colors: ["#fff0ef", "#df3e36"], url: "https://www.adobe.com/express", tag: "New", added: 39 },
  { name: "Coursera", category: "Learning", description: "Learn new skills with courses from universities and companies.", rating: "4.7", visits: "1.6k", icon: "C", colors: ["#edf3ff", "#2c64bc"], url: "https://www.coursera.org", tag: "Popular", added: 40 },
  { name: "edX", category: "Learning", description: "Explore online courses from leading institutions.", rating: "4.6", visits: "1.2k", icon: "edX", colors: ["#f0edff", "#5635a4"], url: "https://www.edx.org", tag: "Popular", added: 41 },
  { name: "Wikipedia", category: "Learning", description: "Explore a free encyclopedia of knowledge.", rating: "4.8", visits: "2.6k", icon: "W", colors: ["#f0f0f2", "#34343a"], url: "https://www.wikipedia.org", tag: "Popular", added: 42 },
  { name: "Disney+", category: "Entertainment", description: "Stream stories from Disney, Pixar, Marvel, and more.", rating: "4.7", visits: "1.8k", icon: "D+", colors: ["#edf2ff", "#3857b7"], url: "https://www.disneyplus.com", tag: "Popular", added: 43 },
  { name: "Prime Video", category: "Entertainment", description: "Discover movies, series, and live entertainment.", rating: "4.6", visits: "1.7k", icon: "▶", colors: ["#eaf5ff", "#168ac2"], url: "https://www.primevideo.com", tag: "Popular", added: 44 },
  { name: "SoundCloud", category: "Entertainment", description: "Find music and audio from creators around the world.", rating: "4.6", visits: "1.4k", icon: "☁", colors: ["#fff1e8", "#eb7a2c"], url: "https://soundcloud.com", tag: "Popular", added: 45 },
  { name: "Pinterest", category: "Lifestyle", description: "Collect ideas and inspiration for your next project.", rating: "4.6", visits: "1.9k", icon: "P", colors: ["#fff0f1", "#c82335"], url: "https://www.pinterest.com", tag: "Popular", added: 46 },
  { name: "Headspace", category: "Lifestyle", description: "Explore meditation and mindfulness for everyday life.", rating: "4.5", visits: "920", icon: "H", colors: ["#fff2e5", "#e9884b"], url: "https://www.headspace.com", tag: "Popular", added: 47 },
  { name: "GitHub", category: "Developer tools", description: "Build, collaborate, and share software projects.", rating: "4.9", visits: "2.9k", icon: "⌘", colors: ["#efeff2", "#292a31"], url: "https://github.com", tag: "Popular", added: 48 },
  { name: "Stack Overflow", category: "Developer tools", description: "Find answers and share knowledge about programming.", rating: "4.8", visits: "2.2k", icon: "S", colors: ["#fff1e6", "#db7432"], url: "https://stackoverflow.com", tag: "Popular", added: 49 },
  { name: "Replit", category: "Developer tools", description: "Write, run, and share code in your browser.", rating: "4.6", visits: "1.1k", icon: "R", colors: ["#f2edff", "#7248c7"], url: "https://replit.com", tag: "Popular", added: 50 },
  { name: "Roblox", category: "Gaming", description: "Play and create games in a shared online world.", rating: "4.6", visits: "2.1k", icon: "◇", colors: ["#f0f0f2", "#34343b"], url: "https://www.roblox.com", tag: "Popular", added: 51 },
  { name: "itch.io", category: "Gaming", description: "Discover independent games from creators.", rating: "4.5", visits: "780", icon: "i", colors: ["#fff0ef", "#d34b50"], url: "https://itch.io", tag: "New", added: 52 }
];

const catalogStyles = {
  Productivity: ["#eef3ff", "#557fc2"],
  Design: ["#fff0e8", "#db8059"],
  Learning: ["#eaf3ff", "#5784c9"],
  Entertainment: ["#fff0f2", "#db697c"],
  Gaming: ["#f0ebff", "#7655cf"],
  Lifestyle: ["#fff5df", "#c49338"],
  "Developer tools": ["#f1edfc", "#7965bd"],
  "Anime & Manga": ["#fff0f4", "#d95785"],
  "Movies & TV": ["#edf2ff", "#536fc4"],
  Music: ["#f4edff", "#8a58c8"],
  "Social & Community": ["#eaf7f6", "#328f87"],
  "News & Media": ["#fff4e8", "#ca7b36"],
  Shopping: ["#fff0eb", "#d76e4e"],
  Travel: ["#eaf5ff", "#4288bd"],
  "Food & Drink": ["#f4f6e8", "#81923c"]
};

const categorySiteCounts = {
  Productivity: 34,
  Design: 35,
  Learning: 36,
  Entertainment: 33,
  Gaming: 50,
  Lifestyle: 32,
  "Developer tools": 45,
  "Anime & Manga": 30,
  "Movies & TV": 38,
  Music: 35,
  "Social & Community": 40,
  "News & Media": 32,
  Shopping: 36,
  Travel: 39,
  "Food & Drink": 44
};

function addWebsites(category, entries) {
  const existingCount = websites.filter((site) => site.category === category).length;
  const entriesToAdd = entries.slice(0, Math.max(0, categorySiteCounts[category] - existingCount));
  entriesToAdd.forEach(([name, description, url, icon], index) => {
    websites.push({
      name,
      category,
      description,
      rating: (4.4 + (index % 6) * 0.1).toFixed(1),
      visits: String(520 + ((index * 137) % 1900)),
      icon,
      colors: catalogStyles[category],
      url,
      tag: index < 3 ? "New" : "Popular",
      added: websites.length + 1
    });
  });
}

addWebsites("Productivity", [
  ["Asana", "Plan projects, assign work, and keep teams moving.", "https://asana.com", "A"],
  ["monday.com", "Coordinate projects and workflows with your team.", "https://monday.com", "m"],
  ["ClickUp", "Bring tasks, docs, and goals together in one workspace.", "https://clickup.com", "C"],
  ["Evernote", "Capture notes, research, and to-dos in one place.", "https://evernote.com", "E"],
  ["Google Docs", "Create and collaborate on documents online.", "https://docs.google.com", "D"],
  ["Google Sheets", "Build spreadsheets and work with data together.", "https://sheets.google.com", "S"],
  ["Google Slides", "Create presentations and share them with anyone.", "https://slides.google.com", "S"],
  ["Microsoft Teams", "Chat, meet, and collaborate with your organization.", "https://www.microsoft.com/microsoft-teams", "T"],
  ["OneDrive", "Save files and access them across your devices.", "https://onedrive.live.com", "O"],
  ["Calendly", "Make scheduling meetings simple for everyone.", "https://calendly.com", "C"],
  ["Airtable", "Organize projects with flexible, connected databases.", "https://airtable.com", "A"],
  ["Miro", "Map ideas and collaborate on a shared visual board.", "https://miro.com", "M"],
  ["Basecamp", "Keep project conversations, files, and tasks together.", "https://basecamp.com", "B"],
  ["Clockify", "Track work hours and understand where time goes.", "https://clockify.me", "C"],
  ["Grammarly", "Write clearly with help for spelling and tone.", "https://www.grammarly.com", "G"],
  ["Proton Mail", "Send private, encrypted email from your browser.", "https://mail.proton.me", "P"],
  ["Proton Drive", "Store and share files with end-to-end encryption.", "https://drive.proton.me", "P"],
  ["Zoho Workplace", "Use email, documents, and team tools together.", "https://www.zoho.com/workplace", "Z"]
]);

addWebsites("Design", [
  ["Adobe Creative Cloud", "Explore creative apps for images, video, and design.", "https://www.adobe.com/creativecloud.html", "A"],
  ["Adobe Color", "Build color palettes and explore color combinations.", "https://color.adobe.com", "A"],
  ["Pixlr", "Edit photos and create designs right in your browser.", "https://pixlr.com", "P"],
  ["Krita", "Create digital paintings with a free art application.", "https://krita.org", "K"],
  ["Inkscape", "Make vector illustrations with a free design editor.", "https://inkscape.org", "I"],
  ["Lunacy", "Design interfaces and work with graphics and icons.", "https://icons8.com/lunacy", "L"],
  ["Framer", "Design and publish interactive websites visually.", "https://www.framer.com", "F"],
  ["Webflow", "Design, build, and launch responsive websites.", "https://webflow.com", "W"],
  ["Wix", "Create a website with flexible templates and tools.", "https://www.wix.com", "W"],
  ["Squarespace", "Build a polished website for a brand or portfolio.", "https://www.squarespace.com", "S"],
  ["Affinity", "Explore professional tools for photo and graphic design.", "https://www.affinity.studio", "A"],
  ["Sketch", "Design and prototype interfaces for digital products.", "https://www.sketch.com", "S"],
  ["Penpot", "Create open-source designs and prototypes together.", "https://penpot.app", "P"],
  ["LottieFiles", "Find and create lightweight animations for interfaces.", "https://lottiefiles.com", "L"],
  ["Pexels", "Find free photos and videos for creative projects.", "https://www.pexels.com", "P"],
  ["Pixabay", "Browse free images, illustrations, and video clips.", "https://pixabay.com", "P"],
  ["DeviantArt", "Discover artwork and share your creative work.", "https://www.deviantart.com", "D"],
  ["ArtStation", "Explore portfolios from artists across the world.", "https://www.artstation.com", "A"],
  ["Creative Market", "Find fonts, graphics, templates, and design assets.", "https://creativemarket.com", "C"],
  ["Envato Elements", "Browse creative templates, graphics, and media.", "https://elements.envato.com", "E"],
  ["Coolors", "Generate palettes and organize colors for your projects.", "https://coolors.co", "C"],
  ["Fontshare", "Discover quality typefaces for personal projects.", "https://www.fontshare.com", "F"],
  ["Google Fonts", "Browse open-source typefaces for web and design.", "https://fonts.google.com", "G"],
  ["Flaticon", "Find icons and illustrations for your next design.", "https://www.flaticon.com", "F"]
]);

addWebsites("Learning", [
  ["Udemy", "Learn practical skills through online video courses.", "https://www.udemy.com", "U"],
  ["Udacity", "Build job-ready skills with technology programs.", "https://www.udacity.com", "U"],
  ["FutureLearn", "Explore online courses from universities and experts.", "https://www.futurelearn.com", "F"],
  ["OpenLearn", "Take free courses from The Open University.", "https://www.open.edu/openlearn", "O"],
  ["MIT OpenCourseWare", "Study course materials shared by MIT.", "https://ocw.mit.edu", "M"],
  ["Stanford Online", "Explore online learning from Stanford University.", "https://online.stanford.edu", "S"],
  ["Harvard Online", "Find courses and learning resources from Harvard.", "https://pll.harvard.edu", "H"],
  ["Brilliant", "Learn math, science, and computer science interactively.", "https://brilliant.org", "B"],
  ["Codecademy", "Practice programming with interactive lessons.", "https://www.codecademy.com", "C"],
  ["freeCodeCamp", "Learn web development through hands-on projects.", "https://www.freecodecamp.org", "f"],
  ["Pluralsight", "Develop technology skills with guided courses.", "https://www.pluralsight.com", "P"],
  ["LinkedIn Learning", "Build career skills with expert-led lessons.", "https://www.linkedin.com/learning", "L"],
  ["Skillshare", "Take creative classes from working practitioners.", "https://www.skillshare.com", "S"],
  ["MasterClass", "Learn creative and professional skills from experts.", "https://www.masterclass.com", "M"],
  ["TED", "Watch talks that share ideas from many fields.", "https://www.ted.com", "T"],
  ["TED-Ed", "Explore animated lessons and educational videos.", "https://ed.ted.com", "T"],
  ["Britannica", "Research topics with an online encyclopedia.", "https://www.britannica.com", "B"],
  ["Project Gutenberg", "Read thousands of free public-domain books.", "https://www.gutenberg.org", "G"],
  ["Internet Archive", "Explore a digital library of books and media.", "https://archive.org", "I"],
  ["OpenStax", "Read free, peer-reviewed educational textbooks.", "https://openstax.org", "O"],
  ["Wolfram Alpha", "Explore answers and computations across many subjects.", "https://www.wolframalpha.com", "W"],
  ["Quizlet", "Practice with flashcards and study activities.", "https://quizlet.com", "Q"],
  ["AnkiWeb", "Review topics with customizable digital flashcards.", "https://ankiweb.net", "A"],
  ["Memrise", "Practice languages with short interactive lessons.", "https://www.memrise.com", "M"],
  ["Busuu", "Learn a language with structured lessons and practice.", "https://www.busuu.com", "B"],
  ["BBC Bitesize", "Find approachable study guides across school subjects.", "https://www.bbc.co.uk/bitesize", "B"]
]);

addWebsites("Entertainment", [
  ["Hulu", "Stream television series, films, and original shows.", "https://www.hulu.com", "H"],
  ["Max", "Watch series, films, and documentaries in one place.", "https://www.max.com", "M"],
  ["Apple TV+", "Discover original series, films, and documentaries.", "https://tv.apple.com", "A"],
  ["Paramount+", "Stream films, series, and live entertainment.", "https://www.paramountplus.com", "P"],
  ["Peacock", "Watch shows, movies, and live sports.", "https://www.peacocktv.com", "P"],
  ["Crunchyroll", "Explore anime series, films, and manga.", "https://www.crunchyroll.com", "C"],
  ["MUBI", "Discover hand-picked films from around the world.", "https://mubi.com", "M"],
  ["Tubi", "Browse a free collection of films and television.", "https://tubitv.com", "T"],
  ["Pluto TV", "Watch free live channels and on-demand shows.", "https://pluto.tv", "P"],
  ["Plex", "Discover films, shows, and live TV online.", "https://www.plex.tv", "P"],
  ["Vimeo", "Watch and share creative videos from filmmakers.", "https://vimeo.com", "V"],
  ["Dailymotion", "Explore videos, news, sports, and entertainment.", "https://www.dailymotion.com", "D"],
  ["Bandcamp", "Discover music and support independent artists.", "https://bandcamp.com", "B"],
  ["Deezer", "Stream music, playlists, and podcasts.", "https://www.deezer.com", "D"],
  ["Tidal", "Explore music, videos, and artist-curated playlists.", "https://tidal.com", "T"],
  ["Apple Music", "Listen to songs, albums, and curated radio.", "https://music.apple.com", "A"],
  ["Pandora", "Find music and create stations around your taste.", "https://www.pandora.com", "P"],
  ["Audible", "Listen to audiobooks, podcasts, and audio stories.", "https://www.audible.com", "A"],
  ["Goodreads", "Track books, discover recommendations, and share reviews.", "https://www.goodreads.com", "G"],
  ["IMDb", "Browse information and ratings for films and series.", "https://www.imdb.com", "I"],
  ["Fandom", "Explore community wikis about shows, games, and stories.", "https://www.fandom.com", "F"],
  ["IGN", "Read gaming and entertainment news, reviews, and guides.", "https://www.ign.com", "I"],
  ["NPR", "Listen to programs and explore reporting and stories.", "https://www.npr.org", "N"],
  ["The Movie Database", "Explore film and television titles and credits.", "https://www.themoviedb.org", "T"],
  ["The Roku Channel", "Stream free television, movies, and live channels.", "https://therokuchannel.roku.com", "R"]
]);

addWebsites("Gaming", [
  ["PlayStation Store", "Browse games and add-ons for PlayStation.", "https://store.playstation.com", "P"],
  ["Nintendo eShop", "Explore digital games for Nintendo systems.", "https://www.nintendo.com/us/store", "N"],
  ["GOG", "Discover PC games, including DRM-free releases.", "https://www.gog.com", "G"],
  ["Battle.net", "Find PC games and services from Blizzard.", "https://www.battle.net", "B"],
  ["EA", "Explore games and services from Electronic Arts.", "https://www.ea.com", "E"],
  ["Ubisoft Connect", "Browse Ubisoft games, news, and player rewards.", "https://www.ubisoft.com", "U"],
  ["Riot Games", "Explore games, esports, and updates from Riot.", "https://www.riotgames.com", "R"],
  ["Minecraft", "Explore the world of Minecraft and its community.", "https://www.minecraft.net", "M"],
  ["Fortnite", "Find Fortnite news, creative experiences, and updates.", "https://www.fortnite.com", "F"],
  ["Armor Games", "Play browser games across many genres.", "https://armorgames.com", "A"],
  ["Kongregate", "Discover web games and community challenges.", "https://www.kongregate.com", "K"],
  ["Poki", "Play a large collection of free browser games.", "https://poki.com", "P"],
  ["CrazyGames", "Find casual and multiplayer games to play online.", "https://www.crazygames.com", "C"],
  ["Miniclip", "Play online games and explore casual entertainment.", "https://www.miniclip.com", "M"],
  ["Game Jolt", "Discover indie games, updates, and creator communities.", "https://gamejolt.com", "G"],
  ["GameFAQs", "Find walkthroughs, guides, and game discussions.", "https://gamefaqs.gamespot.com", "G"],
  ["GameSpot", "Read game reviews, news, and release coverage.", "https://www.gamespot.com", "G"],
  ["Liquipedia", "Browse community-maintained esports wikis.", "https://liquipedia.net", "L"],
  ["HLTV", "Follow Counter-Strike matches, teams, and news.", "https://www.hltv.org", "H"],
  ["FACEIT", "Join competitive matches and gaming communities.", "https://www.faceit.com", "F"],
  ["Challengermode", "Compete in online gaming tournaments.", "https://www.challengermode.com", "C"],
  ["Speedrun.com", "Explore speedrun leaderboards and game records.", "https://www.speedrun.com", "S"],
  ["Chess.com", "Play chess online, solve puzzles, and learn strategy.", "https://www.chess.com", "C"],
  ["Board Game Arena", "Play board games online with friends.", "https://boardgamearena.com", "B"],
  ["GeForce NOW", "Stream supported PC games from the cloud.", "https://www.nvidia.com/geforce-now", "G"]
]);

addWebsites("Lifestyle", [
  ["Calm", "Explore sleep stories, meditation, and relaxation.", "https://www.calm.com", "C"],
  ["Insight Timer", "Find guided meditations and mindfulness practices.", "https://insighttimer.com", "I"],
  ["Strava", "Track activities and connect with an active community.", "https://www.strava.com", "S"],
  ["AllTrails", "Find hiking trails and plan your next outdoor trip.", "https://www.alltrails.com", "A"],
  ["Komoot", "Plan hiking and cycling routes with local maps.", "https://www.komoot.com", "K"],
  ["Medium", "Read personal stories and ideas from independent writers.", "https://medium.com", "M"],
  ["Substack", "Discover newsletters, podcasts, and independent writing.", "https://substack.com", "S"],
  ["Etsy", "Shop handmade goods, vintage finds, and craft supplies.", "https://www.etsy.com", "E"],
  ["Airbnb", "Explore places to stay and experiences around the world.", "https://www.airbnb.com", "A"],
  ["Tripadvisor", "Research destinations, hotels, and things to do.", "https://www.tripadvisor.com", "T"],
  ["Booking.com", "Search accommodation and plan trips around the world.", "https://www.booking.com", "B"],
  ["Yelp", "Find local businesses, restaurants, and customer reviews.", "https://www.yelp.com", "Y"],
  ["Zillow", "Browse homes, rentals, and real estate information.", "https://www.zillow.com", "Z"],
  ["Realtor.com", "Explore homes for sale and rental listings.", "https://www.realtor.com", "R"],
  ["Weather.com", "Check forecasts, radar, and weather reports.", "https://weather.com", "W"],
  ["AccuWeather", "View local forecasts and severe weather updates.", "https://www.accuweather.com", "A"],
  ["MyFitnessPal", "Log meals and track personal nutrition goals.", "https://www.myfitnesspal.com", "M"],
  ["Nike Training Club", "Explore workouts and guided training plans.", "https://www.nike.com/ntc-app", "N"],
  ["Fitbod", "Plan strength workouts around your training goals.", "https://fitbod.me", "F"],
  ["Cookpad", "Find recipes and share ideas from home cooks.", "https://cookpad.com", "C"],
  ["Allrecipes", "Browse recipes, cooking tips, and meal ideas.", "https://www.allrecipes.com", "A"],
  ["BBC Good Food", "Find recipes and practical cooking inspiration.", "https://www.bbcgoodfood.com", "B"],
  ["The Spruce", "Explore helpful ideas for home, food, and everyday living.", "https://www.thespruce.com", "S"],
  ["OpenTable", "Find restaurants and book a table online.", "https://www.opentable.com", "O"],
  ["RecipeTin Eats", "Discover approachable recipes for home cooking.", "https://www.recipetineats.com", "R"],
  ["Yoga with Adriene", "Follow free yoga practices for different needs.", "https://yogawithadriene.com", "Y"],
  ["Well+Good", "Read about wellness, fitness, and everyday health.", "https://www.wellandgood.com", "W"],
  ["The Kitchn", "Find cooking guidance, recipes, and kitchen ideas.", "https://www.thekitchn.com", "K"]
]);

addWebsites("Developer tools", [
  ["MDN Web Docs", "Read practical documentation for web technologies.", "https://developer.mozilla.org", "M"],
  ["npm", "Discover and manage packages for JavaScript projects.", "https://www.npmjs.com", "N"],
  ["jsDelivr", "Use a fast public CDN for open-source packages.", "https://www.jsdelivr.com", "J"],
  ["StackBlitz", "Build and share full-stack projects in your browser.", "https://stackblitz.com", "S"],
  ["CodeSandbox", "Prototype and collaborate on web applications online.", "https://codesandbox.io", "C"],
  ["JSFiddle", "Experiment with HTML, CSS, and JavaScript snippets.", "https://jsfiddle.net", "J"],
  ["Glitch", "Create and share small web apps with a community.", "https://glitch.com", "G"],
  ["GitLab", "Plan, build, and deliver software in one platform.", "https://gitlab.com", "G"],
  ["Bitbucket", "Host Git repositories and collaborate on code.", "https://bitbucket.org", "B"],
  ["SourceForge", "Find and manage open-source software projects.", "https://sourceforge.net", "S"],
  ["Vercel", "Deploy frontend projects and serverless applications.", "https://vercel.com", "V"],
  ["Netlify", "Build and deploy modern websites and web applications.", "https://www.netlify.com", "N"],
  ["Render", "Deploy websites, APIs, and databases in the cloud.", "https://render.com", "R"],
  ["DigitalOcean", "Explore cloud infrastructure and developer services.", "https://www.digitalocean.com", "D"],
  ["AWS", "Find cloud computing services and developer resources.", "https://aws.amazon.com", "A"],
  ["Google Cloud", "Explore cloud tools for building and scaling apps.", "https://cloud.google.com", "G"],
  ["Microsoft Azure", "Explore cloud services for application development.", "https://azure.microsoft.com", "A"],
  ["Docker Hub", "Find and share container images and tools.", "https://hub.docker.com", "D"],
  ["Kubernetes", "Learn about container orchestration and its ecosystem.", "https://kubernetes.io", "K"],
  ["Postman", "Design, test, and document APIs collaboratively.", "https://www.postman.com", "P"],
  ["Insomnia", "Create and test API requests in a focused workspace.", "https://insomnia.rest", "I"],
  ["Swagger Editor", "Design and document APIs with OpenAPI tools.", "https://editor.swagger.io", "S"],
  ["DevDocs", "Browse developer documentation in one interface.", "https://devdocs.io", "D"],
  ["Can I use", "Check browser support for web platform features.", "https://caniuse.com", "C"],
  ["Regex101", "Write, explain, and test regular expressions.", "https://regex101.com", "R"],
  ["W3Schools", "Learn web development with concise tutorials.", "https://www.w3schools.com", "W"],
  ["Sentry", "Monitor application errors and performance.", "https://sentry.io", "S"]
]);

addWebsites("Anime & Manga", [
  ["MyAnimeList", "Track anime and manga, write reviews, and find recommendations.", "https://myanimelist.net", "M"],
  ["AniList", "Organize anime and manga lists and discover new series.", "https://anilist.co", "A"],
  ["Kitsu", "Keep track of anime and manga with a community-powered catalog.", "https://kitsu.app", "K"],
  ["AniDB", "Browse detailed information about anime releases and titles.", "https://anidb.net", "A"],
  ["Anime-Planet", "Discover anime and manga recommendations from fans.", "https://www.anime-planet.com", "A"],
  ["Anime News Network", "Read anime and manga reporting, reviews, and features.", "https://www.animenewsnetwork.com", "A"],
  ["Anime Corner", "Find seasonal anime news, polls, and episode features.", "https://animecorner.me", "A"],
  ["Anime Trending", "Follow seasonal anime charts and community rankings.", "https://anitrendz.com", "A"],
  ["Anime Feminist", "Read thoughtful perspectives on anime and manga.", "https://www.animefeminist.com", "A"],
  ["Otaku USA", "Explore anime, manga, and Japanese pop-culture coverage.", "https://otakuusamagazine.com", "O"],
  ["Anime UK News", "Read anime and manga news from the United Kingdom.", "https://animeuknews.net", "A"],
  ["MANGA Plus", "Read official manga chapters from Shueisha.", "https://mangaplus.shueisha.co.jp", "M"],
  ["VIZ Manga", "Browse manga titles and releases from VIZ Media.", "https://www.viz.com/manga", "V"],
  ["Shonen Jump", "Read popular Shonen Jump manga in a digital library.", "https://www.viz.com/shonenjump", "S"],
  ["WEBTOON", "Read and share digital comics from global creators.", "https://www.webtoons.com", "W"],
  ["Tapas", "Discover comics and novels from independent creators.", "https://tapas.io", "T"],
  ["Comikey", "Read licensed manga, webtoons, and comics online.", "https://comikey.com", "C"],
  ["Azuki", "Read digital manga from a growing licensed catalog.", "https://www.azuki.co", "A"],
  ["BookWalker", "Browse digital manga, light novels, and ebooks.", "https://global.bookwalker.jp", "B"],
  ["Yen Press", "Explore manga, graphic novels, and light novels.", "https://yenpress.com", "Y"],
  ["Kodansha", "Discover manga and books from Kodansha USA.", "https://kodansha.us", "K"],
  ["Seven Seas Entertainment", "Browse manga, novels, and comics from Seven Seas.", "https://sevenseasentertainment.com", "7"],
  ["J-Novel Club", "Read digital light novels and manga from Japan.", "https://j-novel.club", "J"],
  ["Manga UP!", "Read officially published manga from Square Enix.", "https://global.manga-up.com", "M"],
  ["MangaPlaza", "Explore a digital library of licensed manga.", "https://mangaplaza.com", "M"],
  ["Manga Planet", "Read manga from a catalog of Japanese publishers.", "https://mangaplanet.com", "M"],
  ["GlobalComix", "Discover digital comics, manga, and graphic novels.", "https://globalcomix.com", "G"],
  ["Hiveworks Comics", "Read independent webcomics from creator-owned studios.", "https://www.hiveworkscomics.com", "H"],
  ["NamiComi", "Discover manga and webcomics from creators worldwide.", "https://namicomi.com", "N"],
  ["HIDIVE", "Stream anime series, films, and seasonal simulcasts.", "https://www.hidive.com", "H"],
  ["RetroCrush", "Watch classic anime films and series online.", "https://www.retrocrush.tv", "R"],
  ["Anime Expo", "Explore North America's largest anime convention.", "https://www.anime-expo.org", "A"]
]);

addWebsites("Movies & TV", [
  ["Rotten Tomatoes", "Browse film and television reviews and audience scores.", "https://www.rottentomatoes.com", "R"],
  ["JustWatch", "Find where films and shows are available to stream.", "https://www.justwatch.com", "J"],
  ["MovieLens", "Discover films through ratings and personalized recommendations.", "https://movielens.org", "M"],
  ["FilmAffinity", "Discover films through ratings and recommendations.", "https://www.filmaffinity.com", "F"],
  ["Metacritic", "Compare critic reviews and scores for entertainment.", "https://www.metacritic.com", "M"],
  ["TV Guide", "Browse television schedules, reviews, and entertainment news.", "https://www.tvguide.com", "T"],
  ["TV Tropes", "Explore storytelling patterns in film and television.", "https://tvtropes.org", "T"],
  ["MovieWeb", "Read movie and television news, features, and reviews.", "https://movieweb.com", "M"],
  ["Collider", "Explore film, television, and entertainment coverage.", "https://collider.com", "C"],
  ["Screen Rant", "Read news and features about movies and television.", "https://screenrant.com", "S"],
  ["The Numbers", "Explore movie industry data and box office analysis.", "https://www.the-numbers.com", "N"],
  ["Box Office Mojo", "Track film releases and worldwide box office results.", "https://www.boxofficemojo.com", "B"],
  ["Variety", "Read coverage of film, television, and the entertainment business.", "https://variety.com", "V"],
  ["Deadline", "Follow film, television, and Hollywood industry news.", "https://deadline.com", "D"],
  ["The Hollywood Reporter", "Explore entertainment news, reviews, and interviews.", "https://www.hollywoodreporter.com", "H"],
  ["IndieWire", "Read independent film and television news and reviews.", "https://www.indiewire.com", "I"],
  ["RogerEbert.com", "Find film reviews, interviews, and cinema features.", "https://www.rogerebert.com", "R"],
  ["Screen Daily", "Follow international film industry news and reviews.", "https://www.screendaily.com", "S"],
  ["BFI", "Explore British cinema, films, and the BFI archive.", "https://www.bfi.org.uk", "B"],
  ["The Criterion Channel", "Stream a curated collection of classic and contemporary cinema.", "https://www.criterionchannel.com", "C"],
  ["Kanopy", "Watch films and documentaries through participating libraries.", "https://www.kanopy.com", "K"],
  ["FilmRise", "Explore free films, series, and documentary collections.", "https://filmrise.com", "F"],
  ["Shudder", "Stream horror, thriller, and supernatural films.", "https://www.shudder.com", "S"],
  ["BritBox", "Watch British television series and films.", "https://www.britbox.com", "B"],
  ["Acorn TV", "Stream British and international television series.", "https://acorn.tv", "A"],
  ["AMC+", "Watch series, films, and exclusive entertainment.", "https://www.amcplus.com", "A"],
  ["STARZ", "Stream original series and a library of films.", "https://www.starz.com", "S"],
  ["Sling TV", "Watch live television and on-demand entertainment.", "https://www.sling.com", "S"],
  ["Fubo", "Stream live television, sports, and entertainment.", "https://www.fubo.tv", "F"],
  ["DIRECTV Stream", "Browse live TV and on-demand programming online.", "https://streamtv.directv.com", "D"],
  ["Fandango at Home", "Rent or buy films and television shows digitally.", "https://athome.fandango.com", "F"],
  ["Turner Classic Movies", "Explore classic films, schedules, and movie features.", "https://www.tcm.com", "T"],
  ["TV Insider", "Browse television news, interviews, and show guides.", "https://www.tvinsider.com", "T"]
]);

addWebsites("Music", [
  ["Qobuz", "Stream high-resolution music and discover editorial picks.", "https://www.qobuz.com", "Q"],
  ["Napster", "Listen to music and explore curated playlists.", "https://napster.com", "N"],
  ["iHeart", "Listen to live radio, podcasts, and music stations.", "https://www.iheart.com", "i"],
  ["Audiomack", "Discover music, mixtapes, and emerging artists.", "https://audiomack.com", "A"],
  ["Mixcloud", "Listen to radio shows, DJ mixes, and podcasts.", "https://www.mixcloud.com", "M"],
  ["Discogs", "Catalog music releases and explore a global record marketplace.", "https://www.discogs.com", "D"],
  ["Last.fm", "Track listening habits and discover music recommendations.", "https://www.last.fm", "L"],
  ["Genius", "Explore song lyrics, annotations, and artist stories.", "https://genius.com", "G"],
  ["Musixmatch", "Find lyrics and synced words for songs you love.", "https://www.musixmatch.com", "M"],
  ["AllMusic", "Browse music reviews, biographies, and album guides.", "https://www.allmusic.com", "A"],
  ["MusicBrainz", "Explore and contribute to an open music database.", "https://musicbrainz.org", "M"],
  ["Rate Your Music", "Rate albums and find music through community charts.", "https://rateyourmusic.com", "R"],
  ["Songkick", "Find concerts and track upcoming live shows.", "https://www.songkick.com", "S"],
  ["Bandsintown", "Discover live music and follow artists on tour.", "https://www.bandsintown.com", "B"],
  ["Resident Advisor", "Find electronic music events, artists, and venues.", "https://ra.co", "R"],
  ["Setlist.fm", "Browse concert setlists and live performance history.", "https://www.setlist.fm", "S"],
  ["Jamendo", "Discover independent music and creative commons tracks.", "https://www.jamendo.com", "J"],
  ["Free Music Archive", "Explore free music curated for listening and sharing.", "https://freemusicarchive.org", "F"],
  ["ReverbNation", "Discover independent artists and music opportunities.", "https://www.reverbnation.com", "R"],
  ["Audius", "Explore a community-powered music streaming platform.", "https://audius.co", "A"],
  ["Beatport", "Browse electronic music releases and DJ charts.", "https://www.beatport.com", "B"],
  ["Traxsource", "Discover dance music releases and DJ selections.", "https://www.traxsource.com", "T"],
  ["Juno Download", "Find digital music releases across many genres.", "https://www.junodownload.com", "J"],
  ["Bleep", "Shop independent electronic music and physical releases.", "https://bleep.com", "B"],
  ["NTS Radio", "Listen to global radio shows and music discovery.", "https://www.nts.live", "N"],
  ["BBC Sounds", "Listen to radio, music mixes, and audio programs.", "https://www.bbc.co.uk/sounds", "B"],
  ["KEXP", "Listen to live radio sessions and music discovery.", "https://www.kexp.org", "K"],
  ["Songsterr", "Learn songs with interactive guitar, bass, and drum tabs.", "https://www.songsterr.com", "S"],
  ["Ultimate Guitar", "Find guitar tabs, chords, and music lessons.", "https://www.ultimate-guitar.com", "U"],
  ["BandLab", "Create music and collaborate with artists in your browser.", "https://www.bandlab.com", "B"],
  ["YouTube Music", "Listen to songs, live performances, and music videos.", "https://music.youtube.com", "Y"],
  ["AccuRadio", "Listen to curated radio channels across many music genres.", "https://www.accuradio.com", "A"],
  ["Shazam", "Identify songs and explore music charts and discoveries.", "https://www.shazam.com", "S"],
  ["MuseScore", "Discover sheet music and share musical arrangements.", "https://musescore.com", "M"]
]);

addWebsites("Social & Community", [
  ["Reddit", "Join communities and conversations about nearly any topic.", "https://www.reddit.com", "R"],
  ["Discord", "Chat, voice call, and build communities around shared interests.", "https://discord.com", "D"],
  ["Mastodon", "Join decentralized social networks and public conversations.", "https://mastodon.social", "M"],
  ["Bluesky", "Share posts and connect through an open social network.", "https://bsky.app", "B"],
  ["Threads", "Follow conversations and share updates with your community.", "https://www.threads.net", "T"],
  ["Facebook", "Connect with friends, groups, and local communities.", "https://www.facebook.com", "F"],
  ["Instagram", "Share photos, videos, and stories with your community.", "https://www.instagram.com", "I"],
  ["LinkedIn", "Connect with professionals and explore work communities.", "https://www.linkedin.com", "L"],
  ["TikTok", "Discover short videos and creators from around the world.", "https://www.tiktok.com", "T"],
  ["Snapchat", "Share moments and messages with friends.", "https://www.snapchat.com", "S"],
  ["Tumblr", "Explore creative blogs, fandoms, and personal posts.", "https://www.tumblr.com", "T"],
  ["Quora", "Ask questions and learn from community answers.", "https://www.quora.com", "Q"],
  ["Lemmy", "Join community forums across a federated network.", "https://join-lemmy.org", "L"],
  ["Flipboard", "Follow topics and share stories with interest communities.", "https://flipboard.com", "F"],
  ["Nextdoor", "Connect with neighbors and discover local updates.", "https://nextdoor.com", "N"],
  ["Meetup", "Find local groups and events around your interests.", "https://www.meetup.com", "M"],
  ["Geneva", "Create group chats and plan activities with communities.", "https://www.geneva.com", "G"],
  ["Patreon", "Support creators and join their member communities.", "https://www.patreon.com", "P"],
  ["Ko-fi", "Support independent creators and discover their work.", "https://ko-fi.com", "K"],
  ["Buy Me a Coffee", "Connect with creators and support their projects.", "https://www.buymeacoffee.com", "B"],
  ["Product Hunt", "Discover new products and meet their maker communities.", "https://www.producthunt.com", "P"],
  ["Hacker News", "Discuss technology, startups, and interesting links.", "https://news.ycombinator.com", "H"],
  ["Lobsters", "Share and discuss technology and programming stories.", "https://lobste.rs", "L"],
  ["DEV Community", "Share software development stories and meet other developers.", "https://dev.to", "D"],
  ["Hashnode", "Publish technical writing and connect with developers.", "https://hashnode.com", "H"],
  ["PeerTube", "Discover community-hosted videos across a federated network.", "https://joinpeertube.org", "P"],
  ["Rumble", "Watch videos and follow independent creators.", "https://rumble.com", "R"],
  ["Kick", "Watch live streams and connect with creators.", "https://kick.com", "K"],
  ["Vero", "Share photos, links, and updates with your network.", "https://vero.co", "V"],
  ["BeReal", "Share spontaneous daily moments with friends.", "https://bereal.com", "B"],
  ["Indie Hackers", "Meet founders and learn from independent businesses.", "https://www.indiehackers.com", "I"],
  ["The Dots", "Connect with creative professionals and discover projects.", "https://the-dots.com", "D"],
  ["Minds", "Share posts and join open communities online.", "https://www.minds.com", "M"]
]);

addWebsites("News & Media", [
  ["Associated Press", "Read independent reporting from journalists worldwide.", "https://apnews.com", "A"],
  ["BBC News", "Follow breaking news and reporting from around the world.", "https://www.bbc.com/news", "B"],
  ["Reuters", "Explore international news, business, and current affairs.", "https://www.reuters.com", "R"],
  ["Al Jazeera", "Read global reporting and watch news coverage.", "https://www.aljazeera.com", "A"],
  ["The Guardian", "Browse independent journalism and international news.", "https://www.theguardian.com", "G"],
  ["The New York Times", "Read reporting, analysis, and features across topics.", "https://www.nytimes.com", "N"],
  ["The Washington Post", "Follow national news, investigations, and analysis.", "https://www.washingtonpost.com", "W"],
  ["CBC News", "Read Canadian news and international reporting.", "https://www.cbc.ca/news", "C"],
  ["ABC News", "Follow breaking news, reports, and video coverage.", "https://abcnews.go.com", "A"],
  ["DW", "Explore German and international news in multiple languages.", "https://www.dw.com", "D"],
  ["France 24", "Watch and read international news from France.", "https://www.france24.com", "F"],
  ["The Hindu", "Read Indian and international news and analysis.", "https://www.thehindu.com", "H"],
  ["The Times of India", "Follow news, opinion, and features from India.", "https://timesofindia.indiatimes.com", "T"],
  ["The Economic Times", "Read business, finance, and market news.", "https://economictimes.indiatimes.com", "E"],
  ["Bloomberg", "Follow business, finance, and global market coverage.", "https://www.bloomberg.com", "B"],
  ["Financial Times", "Read international business and economic reporting.", "https://www.ft.com", "F"],
  ["Forbes", "Explore business, entrepreneurship, and financial news.", "https://www.forbes.com", "F"],
  ["Axios", "Read concise reporting on politics, business, and technology.", "https://www.axios.com", "A"],
  ["POLITICO", "Follow politics, policy, and government news.", "https://www.politico.com", "P"],
  ["ProPublica", "Read investigative journalism on public interest issues.", "https://www.propublica.org", "P"],
  ["Rest of World", "Explore technology stories from outside the usual headlines.", "https://restofworld.org", "R"],
  ["The Verge", "Read news and features about technology and culture.", "https://www.theverge.com", "V"],
  ["Ars Technica", "Explore technology, science, and policy reporting.", "https://arstechnica.com", "A"],
  ["TechCrunch", "Follow technology startups, products, and industry news.", "https://techcrunch.com", "T"],
  ["Engadget", "Read consumer technology news, reviews, and guides.", "https://www.engadget.com", "E"],
  ["WIRED", "Explore technology, science, culture, and ideas.", "https://www.wired.com", "W"],
  ["404 Media", "Read independent reporting on technology and internet culture.", "https://www.404media.co", "4"],
  ["The Intercept", "Explore investigative reporting and political coverage.", "https://theintercept.com", "I"],
  ["Semafor", "Read global news and perspectives across major topics.", "https://www.semafor.com", "S"],
  ["The Conversation", "Explore news analysis from academic experts.", "https://theconversation.com", "T"],
  ["The Marshall Project", "Read journalism about the U.S. criminal justice system.", "https://www.themarshallproject.org", "M"],
  ["The Markup", "Explore investigative reporting about technology and society.", "https://themarkup.org", "M"]
]);

addWebsites("Shopping", [
  ["Amazon", "Shop a broad selection of products across many categories.", "https://www.amazon.com", "A"],
  ["eBay", "Buy and sell new, used, and collectible items.", "https://www.ebay.com", "e"],
  ["Walmart", "Browse groceries, home goods, electronics, and more.", "https://www.walmart.com", "W"],
  ["Target", "Shop home, clothing, electronics, and everyday essentials.", "https://www.target.com", "T"],
  ["Alibaba", "Explore wholesale products from suppliers around the world.", "https://www.alibaba.com", "A"],
  ["AliExpress", "Browse products from sellers across a global marketplace.", "https://www.aliexpress.com", "A"],
  ["Temu", "Discover products across fashion, home, and everyday categories.", "https://www.temu.com", "T"],
  ["SHEIN", "Browse fashion, accessories, and home products.", "https://www.shein.com", "S"],
  ["Best Buy", "Shop electronics, appliances, and technology accessories.", "https://www.bestbuy.com", "B"],
  ["Newegg", "Find computer hardware, electronics, and gaming products.", "https://www.newegg.com", "N"],
  ["B&H Photo Video", "Shop cameras, computers, and professional equipment.", "https://www.bhphotovideo.com", "B"],
  ["Costco", "Browse member deals on groceries, home, and electronics.", "https://www.costco.com", "C"],
  ["IKEA", "Explore furniture, home accessories, and room inspiration.", "https://www.ikea.com", "I"],
  ["Wayfair", "Shop furniture, decor, and home improvement products.", "https://www.wayfair.com", "W"],
  ["UNIQLO", "Browse everyday clothing and seasonal collections.", "https://www.uniqlo.com", "U"],
  ["Nike", "Shop athletic footwear, apparel, and sports equipment.", "https://www.nike.com", "N"],
  ["adidas", "Browse sportswear, footwear, and accessories.", "https://www.adidas.com", "a"],
  ["Zara", "Explore clothing, accessories, and new fashion collections.", "https://www.zara.com", "Z"],
  ["H&M", "Shop fashion, basics, and home collections.", "https://www2.hm.com", "H"],
  ["ASOS", "Discover clothing, shoes, and accessories from many brands.", "https://www.asos.com", "A"],
  ["Sephora", "Browse beauty, skincare, fragrance, and makeup products.", "https://www.sephora.com", "S"],
  ["Ulta Beauty", "Shop cosmetics, skincare, fragrance, and haircare.", "https://www.ulta.com", "U"],
  ["Chewy", "Find pet food, supplies, and products for animals.", "https://www.chewy.com", "C"],
  ["The Home Depot", "Shop tools, building supplies, and home improvement products.", "https://www.homedepot.com", "H"],
  ["Lowe's", "Browse appliances, tools, and home improvement supplies.", "https://www.lowes.com", "L"],
  ["REI", "Shop outdoor gear, clothing, and equipment for adventures.", "https://www.rei.com", "R"],
  ["Decathlon", "Explore sporting goods and equipment for many activities.", "https://www.decathlon.com", "D"],
  ["Back Market", "Shop refurbished electronics and renewed devices.", "https://www.backmarket.com", "B"],
  ["StockX", "Explore verified sneakers, streetwear, and collectibles.", "https://stockx.com", "S"],
  ["Poshmark", "Buy and sell fashion, home goods, and accessories.", "https://poshmark.com", "P"],
  ["Mercari", "Discover secondhand goods and peer-to-peer listings.", "https://www.mercari.com", "M"],
  ["Vinted", "Buy and sell pre-loved clothing and accessories.", "https://www.vinted.com", "V"]
]);

addWebsites("Travel", [
  ["Google Flights", "Compare flight prices and explore travel dates.", "https://www.google.com/travel/flights", "G"],
  ["Rome2Rio", "Plan routes between destinations by multiple transport modes.", "https://www.rome2rio.com", "R"],
  ["Hostelworld", "Find hostels and connect with fellow travelers.", "https://www.hostelworld.com", "H"],
  ["Agoda", "Search accommodation and travel deals around the world.", "https://www.agoda.com", "A"],
  ["Hotels.com", "Browse hotels and plan stays at destinations worldwide.", "https://www.hotels.com", "H"],
  ["Vrbo", "Find vacation rentals, cabins, and whole-home stays.", "https://www.vrbo.com", "V"],
  ["HomeToGo", "Compare vacation rentals from multiple booking sites.", "https://www.hometogo.com", "H"],
  ["Priceline", "Search flights, hotels, rental cars, and travel packages.", "https://www.priceline.com", "P"],
  ["Orbitz", "Plan trips with flight, hotel, and car rental searches.", "https://www.orbitz.com", "O"],
  ["Travelocity", "Browse trip options and organize travel bookings.", "https://www.travelocity.com", "T"],
  ["Hopper", "Track travel prices and plan flights and hotel stays.", "https://hopper.com", "H"],
  ["trivago", "Compare hotel prices from many booking providers.", "https://www.trivago.com", "T"],
  ["Trainline", "Search and book train and bus journeys across Europe.", "https://www.thetrainline.com", "T"],
  ["Rail Europe", "Plan and book train travel across Europe.", "https://www.raileurope.com", "R"],
  ["Eurail", "Explore rail passes and train travel across Europe.", "https://www.eurail.com", "E"],
  ["Omio", "Compare train, bus, and flight routes in one search.", "https://www.omio.com", "O"],
  ["FlixBus", "Find intercity bus routes and book trips online.", "https://www.flixbus.com", "F"],
  ["Wanderu", "Compare bus and train travel across North America.", "https://www.wanderu.com", "W"],
  ["Amtrak", "Plan rail journeys and explore train routes in the U.S.", "https://www.amtrak.com", "A"],
  ["National Rail", "Check train times and plan rail journeys in Britain.", "https://www.nationalrail.co.uk", "N"],
  ["The Man in Seat 61", "Find independent advice for train travel worldwide.", "https://www.seat61.com", "6"],
  ["FlightAware", "Track flights and explore live aviation activity.", "https://www.flightaware.com", "F"],
  ["Flightradar24", "Follow live aircraft positions on a global map.", "https://www.flightradar24.com", "F"],
  ["GetYourGuide", "Discover tours, activities, and attractions at destinations.", "https://www.getyourguide.com", "G"],
  ["Viator", "Browse tours and things to do around the world.", "https://www.viator.com", "V"],
  ["Klook", "Find activities, attraction tickets, and local experiences.", "https://www.klook.com", "K"],
  ["Culture Trip", "Explore destination guides and cultural travel ideas.", "https://theculturetrip.com", "C"],
  ["Roadtrippers", "Plan road trips and discover stops along the way.", "https://roadtrippers.com", "R"],
  ["Atlas Obscura", "Discover unusual places and curious travel destinations.", "https://www.atlasobscura.com", "A"],
  ["Lonely Planet", "Explore destination guides, travel advice, and inspiration.", "https://www.lonelyplanet.com", "L"],
  ["Wikivoyage", "Use a community-written guide to plan your travels.", "https://www.wikivoyage.org", "W"],
  ["Recreation.gov", "Find and reserve U.S. campsites and outdoor activities.", "https://www.recreation.gov", "R"],
  ["Skyscanner", "Compare flight, hotel, and car rental prices.", "https://www.skyscanner.com", "S"],
  ["Trip.com", "Plan flights, hotels, trains, and travel activities.", "https://www.trip.com", "T"]
]);

addWebsites("Food & Drink", [
  ["Serious Eats", "Explore tested recipes, cooking guides, and food science.", "https://www.seriouseats.com", "S"],
  ["Food Network", "Find recipes, cooking videos, and food inspiration.", "https://www.foodnetwork.com", "F"],
  ["Food52", "Discover recipes, kitchen ideas, and food community stories.", "https://food52.com", "F"],
  ["Epicurious", "Browse recipes, meal ideas, and cooking techniques.", "https://www.epicurious.com", "E"],
  ["Taste of Home", "Find home-style recipes and practical cooking tips.", "https://www.tasteofhome.com", "T"],
  ["Bon Appetit", "Explore recipes, restaurant stories, and cooking advice.", "https://www.bonappetit.com", "B"],
  ["NYT Cooking", "Discover recipes and guidance from New York Times Cooking.", "https://cooking.nytimes.com", "N"],
  ["King Arthur Baking", "Find baking recipes, techniques, and expert guidance.", "https://www.kingarthurbaking.com", "K"],
  ["Simply Recipes", "Browse approachable recipes for everyday cooking.", "https://www.simplyrecipes.com", "S"],
  ["Delish", "Find recipes, food trends, and kitchen inspiration.", "https://www.delish.com", "D"],
  ["EatingWell", "Explore nutritious recipes and practical wellness advice.", "https://www.eatingwell.com", "E"],
  ["Minimalist Baker", "Discover simple plant-based recipes and cooking ideas.", "https://minimalistbaker.com", "M"],
  ["Love and Lemons", "Find fresh vegetarian recipes and seasonal inspiration.", "https://www.loveandlemons.com", "L"],
  ["Smitten Kitchen", "Explore home-cooking recipes and kitchen stories.", "https://smittenkitchen.com", "S"],
  ["Cookie and Kate", "Browse wholesome vegetarian recipes and food guides.", "https://cookieandkate.com", "C"],
  ["Budget Bytes", "Find affordable recipes and meal planning inspiration.", "https://www.budgetbytes.com", "B"],
  ["Damn Delicious", "Discover quick recipes and everyday cooking ideas.", "https://damndelicious.net", "D"],
  ["The Woks of Life", "Explore Chinese recipes and family cooking traditions.", "https://thewoksoflife.com", "W"],
  ["Maangchi", "Learn Korean recipes and cooking techniques.", "https://www.maangchi.com", "M"],
  ["Just One Cookbook", "Find Japanese recipes and cooking guides.", "https://www.justonecookbook.com", "J"],
  ["Omnivore's Cookbook", "Discover approachable Chinese recipes and techniques.", "https://omnivorescookbook.com", "O"],
  ["Hot Thai Kitchen", "Learn Thai recipes and build confidence in the kitchen.", "https://hot-thai-kitchen.com", "H"],
  ["Cafe Delites", "Browse comfort-food recipes and easy meal ideas.", "https://cafedelites.com", "C"],
  ["Gimme Some Oven", "Find approachable recipes for meals and gatherings.", "https://www.gimmesomeoven.com", "G"],
  ["Pinch of Yum", "Explore recipes, cooking tips, and food inspiration.", "https://pinchofyum.com", "P"],
  ["Feasting at Home", "Discover seasonal recipes inspired by global cuisine.", "https://www.feastingathome.com", "F"],
  ["The Mediterranean Dish", "Find Mediterranean recipes and cooking guides.", "https://www.themediterraneandish.com", "M"],
  ["Food & Wine", "Explore recipes, restaurants, and drink recommendations.", "https://www.foodandwine.com", "F"],
  ["TasteAtlas", "Discover traditional dishes and food from around the world.", "https://www.tasteatlas.com", "T"],
  ["Tasting Table", "Read food news, recipes, and restaurant features.", "https://www.tastingtable.com", "T"],
  ["Liquor.com", "Explore cocktail recipes, spirits, and bartending guides.", "https://www.liquor.com", "L"],
  ["Difford's Guide", "Browse cocktail recipes and learn about spirits.", "https://www.diffordsguide.com", "D"],
  ["America's Test Kitchen", "Find thoroughly tested recipes and cooking advice.", "https://www.americastestkitchen.com", "A"],
  ["Cooking Classy", "Discover approachable recipes for everyday meals.", "https://www.cookingclassy.com", "C"]
]);

addWebsites("Productivity", [
  ["Any.do", "Organize tasks, reminders, and plans in one place.", "https://www.any.do", "A"],
  ["Remember The Milk", "Manage tasks and reminders across your devices.", "https://www.rememberthemilk.com", "R"],
  ["Sunsama", "Plan a focused day by bringing tasks and calendars together.", "https://www.sunsama.com", "S"]
]);

addWebsites("Design", [
  ["Fotor", "Edit photos and create visual designs online.", "https://www.fotor.com", "F"],
  ["VistaCreate", "Make social graphics, presentations, and marketing designs.", "https://create.vista.com", "V"],
  ["PhotoRoom", "Edit product photos and create images for online shops.", "https://www.photoroom.com", "P"],
  ["remove.bg", "Remove image backgrounds automatically in your browser.", "https://www.remove.bg", "R"]
]);

addWebsites("Learning", [
  ["Saylor Academy", "Study free online courses across a range of subjects.", "https://www.saylor.org", "S"],
  ["Alison", "Explore online courses and career learning pathways.", "https://alison.com", "A"],
  ["CK-12", "Learn science and math with free digital resources.", "https://www.ck12.org", "C"],
  ["O'Reilly Learning", "Build technology skills with books, courses, and live events.", "https://www.oreilly.com/online-learning", "O"],
  ["Academic Earth", "Explore free courses and lectures from universities.", "https://academicearth.org", "A"]
]);

addWebsites("Gaming", [
  ["BoardGameGeek", "Browse board game ratings, collections, and community guides.", "https://boardgamegeek.com", "B"],
  ["Tabletopia", "Play a library of tabletop games in your browser.", "https://tabletopia.com", "T"],
  ["Newgrounds", "Discover indie games, animations, and creator projects.", "https://www.newgrounds.com", "N"],
  ["Addicting Games", "Play casual browser games across many genres.", "https://www.addictinggames.com", "A"],
  ["Y8 Games", "Find browser games, multiplayer challenges, and puzzles.", "https://www.y8.com", "Y"],
  ["Coolmath Games", "Play logic, strategy, and skill games online.", "https://www.coolmathgames.com", "C"],
  ["GamePix", "Explore free online games for desktop and mobile.", "https://www.gamepix.com", "G"],
  ["Lagged", "Play casual games and compete in online challenges.", "https://lagged.com", "L"],
  ["Humble Bundle", "Discover games and bundles that support good causes.", "https://www.humblebundle.com", "H"],
  ["Fanatical", "Browse PC games, bundles, and digital deals.", "https://www.fanatical.com", "F"],
  ["Green Man Gaming", "Shop PC games and explore gaming news and guides.", "https://www.greenmangaming.com", "G"],
  ["GamersGate", "Find downloadable PC games and gaming offers.", "https://www.gamersgate.com", "G"],
  ["Nuuvem", "Browse digital games and deals for PC players.", "https://www.nuuvem.com", "N"],
  ["PlayStation Blog", "Read PlayStation announcements, updates, and stories.", "https://blog.playstation.com", "P"],
  ["Xbox Wire", "Follow Xbox news, game releases, and platform updates.", "https://news.xbox.com", "X"],
  ["Nintendo Life", "Read Nintendo game reviews, news, and features.", "https://www.nintendolife.com", "N"],
  ["PC Gamer", "Explore PC gaming news, reviews, and hardware guides.", "https://www.pcgamer.com", "P"],
  ["Eurogamer", "Read video game reviews, news, and features.", "https://www.eurogamer.net", "E"],
  ["Rock Paper Shotgun", "Find PC game coverage, reviews, and recommendations.", "https://www.rockpapershotgun.com", "R"],
  ["Polygon", "Explore video game news, reviews, and culture.", "https://www.polygon.com", "P"]
]);

addWebsites("Developer tools", [
  ["Codeberg", "Host open-source projects and collaborate with developers.", "https://codeberg.org", "C"],
  ["SourceHut", "Use a lightweight suite of tools for software projects.", "https://sr.ht", "S"],
  ["Gitpod", "Launch ready-to-code development environments in the cloud.", "https://www.gitpod.io", "G"],
  ["Deno", "Explore a secure runtime for JavaScript and TypeScript.", "https://deno.com", "D"],
  ["Bun", "Build and run JavaScript applications with an all-in-one toolkit.", "https://bun.sh", "B"],
  ["Rust", "Learn about the Rust language and its developer ecosystem.", "https://www.rust-lang.org", "R"],
  ["Svelte", "Build web interfaces with the Svelte framework.", "https://svelte.dev", "S"],
  ["Vue.js", "Explore the progressive JavaScript framework and its guides.", "https://vuejs.org", "V"],
  ["React", "Build user interfaces with the React library.", "https://react.dev", "R"],
  ["Angular", "Develop web applications with the Angular framework.", "https://angular.dev", "A"],
  ["Astro", "Build fast content-focused websites with Astro.", "https://astro.build", "A"],
  ["Tailwind CSS", "Style websites with a utility-first CSS framework.", "https://tailwindcss.com", "T"],
  ["Railway", "Deploy applications and manage infrastructure online.", "https://railway.app", "R"]
]);

addWebsites("Movies & TV", [
  ["TVmaze", "Explore television shows, episodes, and cast information.", "https://www.tvmaze.com", "T"],
  ["TV Time", "Track shows and movies and share what you are watching.", "https://www.tvtime.com", "T"],
  ["TVLine", "Read television news, casting updates, and show coverage.", "https://tvline.com", "T"],
  ["The A.V. Club", "Explore reviews and features on film and television.", "https://www.avclub.com", "A"],
  ["Film at Lincoln Center", "Discover independent cinema, screenings, and film events.", "https://www.filmlinc.org", "F"]
]);

addWebsites("Music", [
  ["SoundHound", "Identify music and explore songs, lyrics, and artists.", "https://www.soundhound.com", "S"]
]);

addWebsites("Social & Community", [
  ["Discourse", "Join discussion forums built around shared interests.", "https://www.discourse.org", "D"],
  ["Circle", "Build and join communities with discussions and events.", "https://circle.so", "C"],
  ["Mighty Networks", "Connect with communities, creators, and online events.", "https://www.mightynetworks.com", "M"],
  ["Guilded", "Create group chats and communities for gaming teams.", "https://www.guilded.gg", "G"],
  ["Ravelry", "Connect with makers and explore knitting and crochet projects.", "https://www.ravelry.com", "R"],
  ["Groups.io", "Join mailing lists and communities around shared topics.", "https://groups.io", "G"],
  ["Stack Exchange", "Ask questions and share knowledge across topic communities.", "https://stackexchange.com", "S"]
]);

addWebsites("News & Media", [
  ["The Atlantic", "Read reporting, essays, and analysis on current events.", "https://www.theatlantic.com", "A"],
  ["The Economist", "Explore international news, business, and global analysis.", "https://www.economist.com", "E"]
]);

addWebsites("Shopping", [
  ["Macy's", "Shop clothing, home goods, beauty, and gifts.", "https://www.macys.com", "M"],
  ["Nordstrom", "Browse fashion, shoes, beauty, and accessories.", "https://www.nordstrom.com", "N"],
  ["Kohl's", "Find clothing, home products, and everyday deals.", "https://www.kohls.com", "K"],
  ["Reverb", "Buy and sell musical instruments and audio equipment.", "https://reverb.com", "R"]
]);

addWebsites("Travel", [
  ["KAYAK", "Compare flights, hotels, and rental cars for your trip.", "https://www.kayak.com", "K"],
  ["DiscoverCars", "Compare rental car options at destinations worldwide.", "https://www.discovercars.com", "D"],
  ["AirAsia", "Explore flights and travel services across Asia and beyond.", "https://www.airasia.com", "A"],
  ["Worldpackers", "Find travel experiences and volunteer opportunities.", "https://www.worldpackers.com", "W"],
  ["Cruise Critic", "Research cruises, ships, and passenger reviews.", "https://www.cruisecritic.com", "C"]
]);

addWebsites("Food & Drink", [
  ["Skinnytaste", "Find lighter recipes and practical meal ideas.", "https://www.skinnytaste.com", "S"],
  ["Half Baked Harvest", "Explore seasonal recipes and cooking inspiration.", "https://www.halfbakedharvest.com", "H"],
  ["The Pioneer Woman", "Browse comfort-food recipes and home cooking ideas.", "https://www.thepioneerwoman.com", "P"],
  ["Natasha's Kitchen", "Discover family-friendly recipes and cooking guides.", "https://natashaskitchen.com", "N"],
  ["Sally's Baking Addiction", "Find baking recipes and step-by-step tutorials.", "https://sallysbakingaddiction.com", "S"],
  ["Great British Chefs", "Explore recipes and cooking advice from chefs.", "https://www.greatbritishchefs.com", "G"],
  ["Jamie Oliver", "Browse recipes and cooking inspiration from Jamie Oliver.", "https://www.jamieoliver.com", "J"],
  ["Martha Stewart", "Find recipes, entertaining ideas, and kitchen tips.", "https://www.marthastewart.com", "M"],
  ["MyRecipes", "Explore recipes and ideas for everyday meals.", "https://www.myrecipes.com", "M"],
  ["Recipe Runner", "Discover fresh recipes and practical cooking tips.", "https://reciperunner.com", "R"]
]);

function getRandomWebsites(count) {
  const shuffled = [...websites];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled.slice(0, count);
}

const featuredWebsites = getRandomWebsites(4);
const grid = document.querySelector("#website-grid");
const discoverySections = document.querySelector("#discovery-sections");
const websiteSection = document.querySelector("#websites");
const viewAllWrap = document.querySelector(".view-all-wrap");
const categorySection = document.querySelector(".category-section");
const searchInput = document.querySelector("#search-input");
const emptyState = document.querySelector("#empty-state");
const savedCount = document.querySelector("#saved-count");
const listTitle = document.querySelector("#list-title");
const breadcrumb = document.querySelector("#breadcrumb-current");
const sortSelect = document.querySelector("#sort-select");
const featuredLabel = document.querySelector("#featured-label");
const featuredTitle = document.querySelector("#featured-title");
const featuredDescription = document.querySelector("#featured-description");
const featuredLink = document.querySelector("#featured-link");
const featuredLogo = document.querySelector("#featured-logo");
const featuredInitial = document.querySelector("#featured-initial");
const featuredRating = document.querySelector("#featured-rating");
const featuredVisits = document.querySelector("#featured-visits");
const hero = document.querySelector(".hero");
const featuredSlide = document.querySelector("#feature-slide");
const featuredCurrent = document.querySelector("#featured-current");
const featuredDots = document.querySelectorAll(".hero-dot");
let currentFeatureIndex = 0;
let featureRotation;

featuredLogo.addEventListener("load", () => featuredLogo.classList.add("loaded"));
featuredLogo.addEventListener("error", () => featuredLogo.classList.remove("loaded"));

function showFeaturedWebsite(index, direction = 1, animate = true) {
  currentFeatureIndex = index;
  const site = featuredWebsites[currentFeatureIndex];
  if (animate) {
    featuredSlide.classList.remove("slide-next", "slide-previous");
    void featuredSlide.offsetWidth;
    featuredSlide.classList.add(direction < 0 ? "slide-previous" : "slide-next");
  }
  featuredLabel.textContent = `${site.category.toUpperCase()} PICK`;
  featuredTitle.textContent = site.name;
  featuredDescription.textContent = site.description;
  featuredInitial.textContent = site.icon;
  featuredLogo.classList.remove("loaded");
  featuredLogo.src = `https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(site.url)}&sz=128`;
  featuredRating.textContent = site.rating;
  featuredVisits.textContent = `${site.visits} visits`;
  featuredLink.href = site.url;
  featuredLink.setAttribute("aria-label", `Visit ${site.name}`);
  hero.style.setProperty("--hero-color", site.colors[1]);
  hero.style.setProperty("--hero-highlight", site.colors[0]);
  featuredCurrent.textContent = String(currentFeatureIndex + 1).padStart(2, "0");
  featuredDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === currentFeatureIndex;
    dot.classList.toggle("pagination-active", isActive);
    dot.setAttribute("aria-pressed", String(isActive));
  });
}

function startFeatureRotation() {
  window.clearInterval(featureRotation);
  featureRotation = window.setInterval(() => {
    showFeaturedWebsite((currentFeatureIndex + 1) % featuredWebsites.length);
  }, 5000);
}

function getVisitCount(visits) {
  const count = Number.parseFloat(visits);
  return visits.toLowerCase().includes("k") ? count * 1000 : count;
}

let selectedCategory = "All";
let currentView = "For you";
let query = "";
let limit = 6;
let showHomeSections = true;
const savedSites = new Set(JSON.parse(localStorage.getItem("webapps-saved") || "[]"));

function renderWebsiteCards(sites) {
  return sites.map((site) => `
    <article class="website-card">
      <a class="website-card-link" href="${site.url}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${site.name}">
        <div class="site-identity">
          <span class="site-icon" style="background:${site.colors[0]};color:${site.colors[1]}"><span>${site.icon}</span><img class="site-logo" src="https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(site.url)}&amp;sz=128" alt="" loading="lazy"></span>
          <span class="site-name">${site.name}</span>
        </div>
        <div class="site-details">
          <div class="site-rating"><span>★</span> ${site.rating}</div>
          <div class="site-category">${site.category}</div>
          <div class="site-visits">↗ ${site.visits} visits</div>
        </div>
      </a>
      <button class="save-button ${savedSites.has(site.name) ? "saved" : ""}" data-save="${site.name}" aria-label="${savedSites.has(site.name) ? "Remove" : "Save"} ${site.name}" title="${savedSites.has(site.name) ? "Remove saved site" : "Save site"}">${savedSites.has(site.name) ? "♥" : "♡"}</button>
    </article>
  `).join("");
}

function attachLogoLoadListeners(container) {
  container.querySelectorAll(".site-logo").forEach((logo) => {
    logo.addEventListener("load", () => logo.classList.add("loaded"), { once: true });
  });
}

function getPopularWebsites(sites) {
  return [...sites].sort((a, b) => getVisitCount(b.visits) - getVisitCount(a.visits));
}

function renderDiscoverySections(view = currentView) {
  const popular = getPopularWebsites(websites);
  const categoryNames = [...new Set(websites.map((site) => site.category))].sort((a, b) => a.localeCompare(b));
  const sections = [
    { title: "Trending this week", view: "Trending", sites: [...websites].filter((site) => site.tag === "New").sort((a, b) => b.added - a.added).slice(0, 4) },
    { title: "All time Trending", view: "Trending", sites: popular.slice(0, 4) },
    { title: "All websites", category: "All", sites: popular.slice(0, 4) },
    ...categoryNames.map((category) => ({
      title: category,
      category,
      sites: popular.filter((site) => site.category === category).slice(0, 4)
    }))
  ];
  const visibleSections = view === "Trending" ? sections.slice(0, 3) : sections;

  discoverySections.innerHTML = visibleSections.map((section) => {
    const action = section.category === undefined
      ? `data-discovery-view="${section.view}"`
      : `data-discovery-category="${section.category}"`;
    return `
      <section class="discovery-row">
        <div class="discovery-row-heading">
          <button class="discovery-row-title" type="button" ${action}>${section.title} <span>↗</span></button>
        </div>
        <div class="website-grid">${renderWebsiteCards(section.sites)}</div>
      </section>
    `;
  }).join("");
  attachLogoLoadListeners(discoverySections);
}

function renderWebsites() {
  let results = websites.filter((site) => {
    const matchesCategory = selectedCategory === "All" || site.category === selectedCategory;
    const matchesQuery = `${site.name} ${site.category} ${site.description}`.toLowerCase().includes(query.toLowerCase());
    const matchesView = currentView !== "New & notable" || site.tag === "New";
    const matchesSaved = currentView !== "Saved" || savedSites.has(site.name);
    return matchesCategory && matchesQuery && matchesView && matchesSaved;
  });

  if (sortSelect.value === "newest" || currentView === "New & notable") {
    results.sort((a, b) => b.added - a.added);
  } else if (sortSelect.value === "az") {
    results.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    results.sort((a, b) => getVisitCount(b.visits) - getVisitCount(a.visits));
  }

  const visible = results.slice(0, limit);
  grid.innerHTML = renderWebsiteCards(visible);
  attachLogoLoadListeners(grid);
  const showDiscovery = showHomeSections && (currentView === "For you" || currentView === "Trending") && selectedCategory === "All" && query === "";
  discoverySections.hidden = !showDiscovery;
  websiteSection.hidden = showDiscovery;
  if (showDiscovery) renderDiscoverySections();
  emptyState.hidden = results.length !== 0;
  grid.hidden = results.length === 0;
  viewAllWrap.hidden = showDiscovery || results.length <= limit;
  savedCount.textContent = savedSites.size;
}

function updateCategoryCounts() {
  document.querySelector("#category-total").textContent =
    `- ${new Set(websites.map((site) => site.category)).size}`;
  document.querySelectorAll(".category-count").forEach((count) => {
    const category = count.dataset.countCategory;
    count.textContent = category === "All"
      ? websites.length
      : websites.filter((site) => site.category === category).length;
  });
  document.querySelectorAll(".mood-card").forEach((card) => {
    const count = websites.filter((site) => site.category === card.dataset.category).length;
    card.querySelector(".mood-count-value").textContent = count;
  });
}

function updateHeading() {
  const title = selectedCategory !== "All" ? selectedCategory : currentView === "For you" ? "Trending this week" : currentView;
  listTitle.innerHTML = `${title} <span class="trending-spark">${currentView === "Trending" || (selectedCategory === "All" && currentView === "For you") ? "↗" : "✳"}</span>`;
  breadcrumb.textContent = selectedCategory !== "All" ? selectedCategory : currentView;
}

function selectCategory(category, showAll = false) {
  selectedCategory = category;
  currentView = "For you";
  showHomeSections = false;
  categorySection.hidden = false;
  limit = showAll ? websites.length : 6;
  document.querySelectorAll(".category-link").forEach((button) => button.classList.toggle("selected", button.dataset.category === category));
  document.querySelectorAll(".nav-link").forEach((button) => button.classList.toggle("active", button.dataset.view === "For you"));
  updateHeading();
  renderWebsites();
  document.querySelector("#websites").scrollIntoView({ behavior: "smooth", block: "start" });
}

function selectView(view, showAll = false) {
  currentView = view;
  selectedCategory = "All";
  showHomeSections = view === "For you" || (view === "Trending" && !showAll);
  limit = showAll ? websites.length : 6;
  categorySection.hidden = view === "Saved" || view === "New & notable";
  document.querySelectorAll(".nav-link").forEach((link) => link.classList.toggle("active", link.dataset.view === view));
  document.querySelectorAll(".category-link").forEach((link) => link.classList.toggle("selected", link.dataset.category === "All"));
  updateHeading();
  renderWebsites();
}

document.querySelectorAll(".category-link, .mood-card").forEach((button) => {
  button.addEventListener("click", () => selectCategory(button.dataset.category));
});

document.querySelectorAll(".nav-link").forEach((button) => {
  button.addEventListener("click", () => selectView(button.dataset.view));
});

document.querySelector("#hero-pagination").addEventListener("click", (event) => {
  const arrow = event.target.closest("[data-step]");
  if (arrow) {
    const direction = Number(arrow.dataset.step);
    showFeaturedWebsite((currentFeatureIndex + direction + featuredWebsites.length) % featuredWebsites.length, direction);
    startFeatureRotation();
    return;
  }
  const dot = event.target.closest("[data-index]");
  if (dot) {
    const index = Number(dot.dataset.index);
    showFeaturedWebsite(index, index < currentFeatureIndex ? -1 : 1);
    startFeatureRotation();
  }
});

searchInput.addEventListener("input", () => {
  query = searchInput.value.trim();
  limit = websites.length;
  renderWebsites();
});

sortSelect.addEventListener("change", renderWebsites);
function toggleSavedSite(event) {
  const button = event.target.closest("[data-save]");
  if (!button) return;
  const name = button.dataset.save;
  if (savedSites.has(name)) savedSites.delete(name);
  else savedSites.add(name);
  localStorage.setItem("webapps-saved", JSON.stringify([...savedSites]));
  renderWebsites();
}

grid.addEventListener("click", toggleSavedSite);
discoverySections.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    toggleSavedSite(event);
    return;
  }
  const categoryButton = event.target.closest("[data-discovery-category]");
  if (categoryButton) {
    selectCategory(categoryButton.dataset.discoveryCategory, true);
    return;
  }
  const viewButton = event.target.closest("[data-discovery-view]");
  if (viewButton) {
    selectView(viewButton.dataset.discoveryView, true);
    document.querySelector("#websites").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

document.querySelector("#view-all").addEventListener("click", () => {
  limit = websites.length;
  renderWebsites();
});
document.querySelector("#random-website-link").addEventListener("click", (event) => {
  const site = websites[Math.floor(Math.random() * websites.length)];
  event.currentTarget.href = site.url;
  event.currentTarget.setAttribute("aria-label", `Discover ${site.name}`);
});
document.querySelector("#all-categories").addEventListener("click", () => selectCategory("All"));
document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  query = "";
  selectView("For you");
});
document.querySelector("#theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("webapps-dark-mode", document.body.classList.contains("dark-mode") ? "on" : "off");
});
document.querySelector("#scroll-to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
if (localStorage.getItem("webapps-dark-mode") === "on") document.body.classList.add("dark-mode");

document.querySelector("#mobile-menu").addEventListener("click", () => {
  document.querySelector("#sidebar").classList.toggle("open");
});
document.addEventListener("click", (event) => {
  const sidebar = document.querySelector("#sidebar");
  if (window.innerWidth <= 760 && sidebar.classList.contains("open") && !sidebar.contains(event.target) && !event.target.closest("#mobile-menu")) {
    sidebar.classList.remove("open");
  }
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector("#copyright-year").textContent = new Date().getFullYear();
showFeaturedWebsite(currentFeatureIndex, 1, false);
startFeatureRotation();
updateCategoryCounts();
updateHeading();
renderWebsites();
