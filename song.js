const songs = [
   {
    index:0,
    name: "STARGAZING",
    artist: "Travis Scott",
    src: "songs/Travis Scott - STARGAZING (Audio) [2a8PgqWrc_4].mp3",
    cover: "covers/astroworld.jpg",
    duration: " "
  },
  {
    index:1,
    name: "CAROUSEL",
    artist: "Travis Scott",
    src: "songs/Travis Scott - CAROUSEL (Audio) [qe-gnV-lvfE].mp3",
    cover: "covers/astroworld.jpg",
    duration: " "
  },
  {
    index:2,
    name: "SICKO MODE",
    artist: "Travis Scott",
    src: "songs/Travis Scott - SICKO MODE ft. Drake [6ONRf7h3Mdk].mp3",
    cover: "covers/astroworld.jpg",
    duration: " "
  },
  {
    index:3,
    name: "R.I.P SCREW",
    artist: "Travis Scott",
    src: "songs/Travis Scott - R.I.P. SCREW (Audio) [oBOmHWo14Xk].mp3",
    cover: "covers/astroworld.jpg",
    duration: " "
  },
  {
    index:4,
    name: "STOP TRYING TO BE GOD",
    artist: "Travis Scott",
    src: "songs/Travis Scott - STOP TRYING TO BE GOD [YqvCptqhHfs].mp3",
    cover: "covers/astroworld.jpg",
    duration: " "
  },
  {
    index:5,
    name: "We Still Don't Trust You",
    artist: "Future, Metro Boomin, The Weeknd",
    src: "songs/Future, Metro Boomin, The Weeknd - We Still Don't Trust You (Official Music Video) [_mSYQ1kadYg].mp3",
    cover: "covers/we-still-dont-trust-you.png",
    duration: " "
  },
  
  {
    index:6,
    name: "Drink N Dance",
    artist: "Future, Metro Boomin",
    src: "songs/Future, Metro Boomin - Drink N Dance (Official Music Video) [2NrnbUCY_-M].mp3",
    cover: "covers/we-still-dont-trust-you.png",
    duration: " "
  },
  {
    index:7,
    name: "Out Of My Hands",
    artist: "Future, Metro Boomin",
    src: "songs/Future, Metro Boomin - Out Of My Hands (Official Audio) [VYbgh2yCWLA].mp3",
    cover: "covers/we-still-dont-trust-you.png",
    duration: " "
  },
  {
    index:8,
    name: "Jealous",
    artist: "Future, Metro Boomin",
    src: "songs/Future, Metro Boomin - Jealous (Official Audio) [l6Fj1rGIEX4].mp3",
    cover: "covers/we-still-dont-trust-you.png",
    duration: " "
  },
  {
    index:9,
    name: "This Sunday",
    artist: "Future, Metro Boomin",
    src: "songs/Future, Metro Boomin - This Sunday (Official Audio) [9_xcqC2ftTc].mp3",
    cover: "covers/we-still-dont-trust-you.png",
    duration: " "
  },
  {
    index:10,
    name: "GEEK TIMË",
    artist: "Yeat",
    src: "songs/GEEK TIMË [OFFICIAL AUDIO] [ry-6RvkH880].mp3",
    cover: "covers/lyfestyle.jpg",
    duration: " "
  },
  {
    index:11,
    name: "STFU",
    artist: "Yeat",
    src: "songs/STFU, Yeat (Lyric Video) [Nro_H2cyN1M].mp3",
    cover: "covers/lyfestyle.jpg",
    duration: " "
  },

  {
    index:12,
    name: "THEY TELL MË",
    artist: "Yeat",
    src: "songs/THEY TELL MË [OFFICIAL AUDIO] [SxoD5Cq6eJQ].mp3",
    cover: "covers/lyfestyle.jpg",
    duration: " "
  },
  {
    index:13,
    name: "HEARD OF MË",
    artist: "Yeat",
    src: "songs/HEARD OF MË [OFFICIAL AUDIO] [5hWjHIYLhNk].mp3",
    cover: "covers/lyfestyle.jpg",
    duration: " "
  },
  {
    index:14,
    name: "SPEEDBALL",
    artist: "Yeat",
    src: "songs/SPEEDBALL [OFFICIAL AUDIO] [U1JPo_0hoI8].mp3",
    cover: "covers/lyfestyle.jpg",
    duration: " "
  },
  {
    index:15,
    name: "Psycho CEO",
    artist: "Yeat",
    src: "songs/Psycho CEO [Official Audio] [mJgpzJpodk8].mp3",
    cover: "covers/2093.png",
    duration: " "
  },
  {
    index:16,
    name: "Power Trip",
    artist: "Yeat",
    src: "songs/Power Trip [Official Audio] [cVEa5o9W77U].mp3",
    cover: "covers/2093.png",
    duration: " "
  },
  {
    index:17,
    name: "Breathe",
    artist: "Yeat",
    src: "songs/Breathe [Official Music Video] [zWaVz9m3S_k].mp3",
    cover: "covers/2093.png",
    duration: " "
  },

  {
    index:18,
    name: "More",
    artist: "Yeat",
    src: "songs/Morë [Official Audio] [L4U1ByXfHGo].mp3",
    cover: "covers/2093.png",
    duration: " "
  },
  {
    index:19,
    name: "Bought The Earth",
    artist: "Yeat",
    src: "songs/Bought The Earth [Official Audio] [NuZoznmvo88].mp3",
    cover: "covers/2093.png",
    duration: " "
  },
  {
    index:20,
    name: "712PM",
    artist: "Future",
    src: "songs/Future - 712PM (Directed by Travis Scott) (Official Music Video) [G6xgMW7U0aY].mp3",
    cover: "covers/i-never-liked-you.jpg",
    duration: " "
  },
  {
    index:21,
    name: "I'M DAT N****",
    artist: "Future",
    src: "songs/Future - I'M DAT N____ (Official Music Video) [PqvN421JBdc].mp3",
    cover: "covers/i-never-liked-you.jpg",
    duration: " "
  },
  {
    index:22,
    name: "KEEP IT BURNING (feat. Kanye West)",
    artist: "Future",
    src: "songs/Future - KEEP IT BURNIN (Official Music Video) ft. Kanye West [fV5NzrTmqZM].mp3",
    cover: "covers/i-never-liked-you.jpg",
    duration: " "
  },
  {
    index:23,
    name: "FOR A NUT (feat. Gunna & Young Thug)",
    artist: "Future",
    src: "songs/Future - FOR A NUT (Official Audio) ft. Gunna, Young Thug [ZK61QeMqrtU].mp3",
    cover: "covers/i-never-liked-you.jpg",
    duration: " "
  },
  {
    index:24,
    name: "PUFFIN ON ZOOTIEZ",
    artist: "Future",
    src: "songs/Future - PUFFIN ON ZOOTIEZ (Official Audio) [8c6jIwNpG00].mp3",
    cover: "covers/i-never-liked-you.jpg",
    duration: " "
  },

];