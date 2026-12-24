import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, ArrowUpRight, Menu, X, Disc3, Globe2, Music2 } from "lucide-react";
import "./style.css";

const STARTERS = [
  {
    "id": "artist-001",
    "name": "Playboi Carti",
    "country": "USA",
    "genre": "TRAP · OPium",
    "songs": [
      "Magnolia",
      "Sky",
      "Shoota",
      "Location",
      "FE!N"
    ]
  },
  {
    "id": "artist-002",
    "name": "Yeat",
    "country": "USA",
    "genre": "RAGE · TRAP",
    "songs": [
      "Money So Big",
      "Sorry Bout That",
      "Out thë way",
      "Breathe",
      "If We Being Rëal"
    ]
  },
  {
    "id": "artist-003",
    "name": "Ken Carson",
    "country": "USA",
    "genre": "RAGE · OPium",
    "songs": [
      "Yale",
      "Fighting My Demons",
      "Jennifer's Body",
      "Freestyle 2",
      "Overseas"
    ]
  },
  {
    "id": "artist-004",
    "name": "Destroy Lonely",
    "country": "USA",
    "genre": "ALTERNATIVE TRAP",
    "songs": [
      "if looks could kill",
      "NOSTYLIST",
      "Bane",
      "VTMNTSCOAT",
      "how u feel?"
    ]
  },
  {
    "id": "artist-005",
    "name": "Lil Uzi Vert",
    "country": "USA",
    "genre": "MELODIC RAP",
    "songs": [
      "XO TOUR Llif3",
      "Just Wanna Rock",
      "20 Min",
      "The Way Life Goes",
      "Money Longer"
    ]
  },
  {
    "id": "artist-006",
    "name": "SoFaygo",
    "country": "USA",
    "genre": "RAGE · MELODIC",
    "songs": [
      "Knock Knock",
      "Off The Map",
      "Everyday",
      "Hell Yeah",
      "CANT COMPLAIN"
    ]
  },
  {
    "id": "artist-007",
    "name": "SSGKobe",
    "country": "USA",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "Thrax",
      "MIA",
      "Calabasas",
      "Noahs Ark",
      "Don't Miss"
    ]
  },
  {
    "id": "artist-008",
    "name": "Summrs",
    "country": "USA",
    "genre": "PLUGG · UNDERGROUND",
    "songs": [
      "Swing Ya Pole",
      "So Much Cheese",
      "Back 2 Da Basics",
      " ballet",
      " rns"
    ]
  },
  {
    "id": "artist-009",
    "name": "Autumn!",
    "country": "USA",
    "genre": "PLUGG · UNDERGROUND",
    "songs": [
      "One Way!",
      "Still the Same",
      "Mia",
      "Can't Rent",
      "Glock 19"
    ]
  },
  {
    "id": "artist-010",
    "name": "KanKan",
    "country": "USA",
    "genre": "PLUGG · UNDERGROUND",
    "songs": [
      "Wokeup",
      "Goin To Hell",
      "Nun To Me",
      "Get Trolled",
      "Gorgeous"
    ]
  },
  {
    "id": "artist-011",
    "name": "Lucki",
    "country": "USA",
    "genre": "ALTERNATIVE RAP",
    "songs": [
      "More Than Ever",
      "New Drank",
      "Sunset",
      "Super Urus",
      "Faith"
    ]
  },
  {
    "id": "artist-012",
    "name": "Lil B",
    "country": "USA",
    "genre": "CLOUD RAP · HIP-HOP",
    "songs": [
      "Wonton Soup",
      "I'm God",
      "Ellen DeGeneres",
      "Pretty Boy",
      "Like a Martian"
    ]
  },
  {
    "id": "artist-013",
    "name": "Black Kray",
    "country": "USA",
    "genre": "CLOUD RAP",
    "songs": [
      "Hydrocodone",
      "Yung 6 Speed",
      "7 Roses",
      "Codeine Tears in Her Fanta",
      "Crack Clouds Over Arts Kitchen"
    ]
  },
  {
    "id": "artist-014",
    "name": "SpaceGhostPurrp",
    "country": "USA",
    "genre": "CLOUD RAP · PHONK",
    "songs": [
      "Mysterious Phonk",
      "Suck a Dick 2011",
      "Osiris of the East",
      "Bringin' the Phonk",
      "Pheel tha Phonk"
    ]
  },
  {
    "id": "artist-015",
    "name": "Hi-C",
    "country": "USA",
    "genre": "HYPERTRAP",
    "songs": [
      "Swing Ya Pole",
      "Bbycakes",
      "LSD on My Tongue",
      "Mochi",
      "No Emotionzzz"
    ]
  },
  {
    "id": "artist-016",
    "name": "2hollis",
    "country": "USA",
    "genre": "ELECTRONIC · RAP",
    "songs": [
      "jeans",
      "crush",
      "trauma",
      "gold",
      "poster boy"
    ]
  },
  {
    "id": "artist-017",
    "name": "Frost Children",
    "country": "USA",
    "genre": "ELECTRONIC · HYPERPOP",
    "songs": [
      "FLATLINE",
      "Lethal",
      "All I Got",
      "Shake It Like a",
      "SISTER"
    ]
  },
  {
    "id": "artist-018",
    "name": "Bloodz Boi",
    "country": "China",
    "genre": "CLOUD RAP",
    "songs": [
      "浪漫",
      "Love Is a Drug",
      "Molly",
      "Boys Don't Cry",
      "Angel"
    ]
  },
  {
    "id": "artist-019",
    "name": "Billionhappy",
    "country": "China",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "Molly",
      "Angel",
      "No Love",
      "Lost",
      "Star"
    ]
  },
  {
    "id": "artist-020",
    "name": "Jackzebra",
    "country": "China",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "Zebra",
      "No Sleep",
      "Runaway",
      "Ghost",
      "Love Song"
    ]
  },
  {
    "id": "artist-021",
    "name": "Keith Ape",
    "country": "South Korea",
    "genre": "TRAP · K-HIP-HOP",
    "songs": [
      "It G Ma",
      " 잊지마",
      "Diamonds",
      "My Wrist Clearer Than Water",
      "Achoo"
    ]
  },
  {
    "id": "artist-022",
    "name": "Yung Lean",
    "country": "Sweden",
    "genre": "CLOUD RAP",
    "songs": [
      "Ginseng Strip 2002",
      " Kyoto",
      "Agony",
      "Red Bottom Sky",
      "Yoshi City"
    ]
  },
  {
    "id": "artist-023",
    "name": "Bladee",
    "country": "Sweden",
    "genre": "DRAIN GANG",
    "songs": [
      "Be Nice 2 Me",
      "Reality Surf",
      "Obedient",
      "Western Union",
      "Hotel Breakfast"
    ]
  },
  {
    "id": "artist-024",
    "name": "Ecco2k",
    "country": "Sweden",
    "genre": "DRAIN GANG",
    "songs": [
      "Peroxide",
      "AAA Powerline",
      "真っ白",
      "Calcium",
      "Fruit Bleed Juice"
    ]
  },
  {
    "id": "artist-025",
    "name": "Thaiboy Digital",
    "country": "Sweden",
    "genre": "DRAIN GANG",
    "songs": [
      " ეგoblin",
      "Lip Service",
      "Legendary Member",
      "IDGAF",
      "Kit Kat"
    ]
  },
  {
    "id": "artist-026",
    "name": "Denzel Curry",
    "country": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "songs": [
      "Ultimate",
      "Walkin",
      "RICKY",
      "Clout Cobain",
      "Melt Session #1"
    ]
  },
  {
    "id": "artist-027",
    "name": "JPEGMAFIA",
    "country": "USA",
    "genre": "EXPERIMENTAL RAP",
    "songs": [
      "1539 N. Calvert",
      "BALD!",
      "Hazard Duty Pay!",
      "Baby I'm Bleeding",
      "Lean Beef Patty"
    ]
  },
  {
    "id": "artist-028",
    "name": "Danny Brown",
    "country": "USA",
    "genre": "EXPERIMENTAL RAP",
    "songs": [
      "Ain't It Funny",
      "Really Doe",
      "Grown Up",
      "Dip",
      "When It Rain"
    ]
  },
  {
    "id": "artist-029",
    "name": "MIKE",
    "country": "USA",
    "genre": "UNDERGROUND HIP-HOP",
    "songs": [
      "Evil Eye",
      "Hunger",
      "No Curse",
      "Crystal Ball",
      "Aww (Zaza)"
    ]
  },
  {
    "id": "artist-030",
    "name": "Earl Sweatshirt",
    "country": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "songs": [
      "Chum",
      "The Mint",
      "2010",
      "Azucar",
      "Grief"
    ]
  },
  {
    "id": "artist-031",
    "name": "Mavi",
    "country": "USA",
    "genre": "UNDERGROUND HIP-HOP",
    "songs": [
      "Self Love",
      "Love, Of Money",
      "Time Travel",
      "Sense",
      "Reason"
    ]
  },
  {
    "id": "artist-032",
    "name": "Redveil",
    "country": "USA",
    "genre": "UNDERGROUND HIP-HOP",
    "songs": [
      "Drown",
      "Weight",
      "pg baby",
      "Niagara",
      "Working on It"
    ]
  },
  {
    "id": "artist-033",
    "name": "Nettspend",
    "country": "USA",
    "genre": "RAGE · UNDERGROUND",
    "songs": [
      "Shine n Peace",
      "We Not Like You",
      "Nothing Like Uuu",
      "2024 Freestyle",
      "Withdrawals"
    ]
  },
  {
    "id": "artist-034",
    "name": "Osamason",
    "country": "USA",
    "genre": "RAGE · UNDERGROUND",
    "songs": [
      "Troops",
      "Werkin",
      "KUTTA",
      "All Star",
      "Nothing"
    ]
  },
  {
    "id": "artist-035",
    "name": "Hardrock",
    "country": "USA",
    "genre": "RAGE · UNDERGROUND",
    "songs": [
      "Feel Alive",
      "Pop Out",
      "King Tut",
      "Bleh",
      "Goin' M.I.A."
    ]
  },
  {
    "id": "artist-036",
    "name": "Tana",
    "country": "USA",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "Antisocial",
      "Stuck In My Ways",
      "Dior",
      "Can't Go Back",
      "No Friends"
    ]
  },
  {
    "id": "artist-037",
    "name": "Dom Corleo",
    "country": "USA",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "Battery",
      "Come As You Are",
      "Toxic",
      "On My Own",
      "No Way"
    ]
  },
  {
    "id": "artist-038",
    "name": "Duwap Kaine",
    "country": "USA",
    "genre": "CLOUD RAP",
    "songs": [
      "Santa",
      "Pouring Codeine",
      "Life Around the World",
      "Gucci Bag",
      "I'm Da Shit"
    ]
  },
  {
    "id": "artist-039",
    "name": "UnoTheActivist",
    "country": "USA",
    "genre": "UNDERGROUND TRAP",
    "songs": [
      "Parkin Lot Pimpin",
      "What",
      "Now",
      "Five Toes Down",
      "Das Him"
    ]
  },
  {
    "id": "artist-040",
    "name": "Thouxanbanfauni",
    "country": "USA",
    "genre": "UNDERGROUND TRAP",
    "songs": [
      "Ultra Violet",
      "Wish The Worst",
      "R.I.P. Shah",
      "See You Again",
      "Time of My Life"
    ]
  },
  {
    "id": "artist-041",
    "name": "Warhol.SS",
    "country": "USA",
    "genre": "UNDERGROUND TRAP",
    "songs": [
      "Speed Racer",
      "Came From",
      "Wrist",
      "Helluva",
      "Chill Bill"
    ]
  },
  {
    "id": "artist-042",
    "name": "Fauni",
    "country": "USA",
    "genre": "UNDERGROUND TRAP",
    "songs": [
      "Tears",
      "For Real",
      "Callin",
      "See You Again",
      "R.I.P. Shah"
    ]
  },
  {
    "id": "artist-043",
    "name": "Chief Keef",
    "country": "USA",
    "genre": "DRILL · TRAP",
    "songs": [
      "Love Sosa",
      "Faneto",
      "I Don't Like",
      "Hate Bein' Sober",
      "Earned It"
    ]
  },
  {
    "id": "artist-044",
    "name": "A$AP Rocky",
    "country": "USA",
    "genre": "ALTERNATIVE RAP",
    "songs": [
      "Peso",
      "L$D",
      "Praise The Lord",
      "Everyday",
      "Fashion Killa"
    ]
  },
  {
    "id": "artist-045",
    "name": "Travis Scott",
    "country": "USA",
    "genre": "PSYCHEDELIC TRAP",
    "songs": [
      "90210",
      "goosebumps",
      "SICKO MODE",
      "MY EYES",
      "FE!N"
    ]
  },
  {
    "id": "artist-046",
    "name": "Future",
    "country": "USA",
    "genre": "TRAP",
    "songs": [
      "Codeine Crazy",
      "March Madness",
      "Mask Off",
      "WAIT FOR U",
      "712PM"
    ]
  },
  {
    "id": "artist-047",
    "name": "Young Thug",
    "country": "USA",
    "genre": "TRAP",
    "songs": [
      "Digits",
      "Check",
      "Best Friend",
      "Lifestyle",
      "Hot"
    ]
  },
  {
    "id": "artist-048",
    "name": "Gunna",
    "country": "USA",
    "genre": "TRAP",
    "songs": [
      "fukumean",
      "pushin P",
      "Drip Too Hard",
      "wunna",
      "DOLLAZ ON MY HEAD"
    ]
  },
  {
    "id": "artist-049",
    "name": "Lil Baby",
    "country": "USA",
    "genre": "TRAP",
    "songs": [
      "Freestyle",
      "Yes Indeed",
      "The Bigger Picture",
      "Drip Too Hard",
      "Emotionally Scarred"
    ]
  },
  {
    "id": "artist-050",
    "name": "21 Savage",
    "country": "UK/USA",
    "genre": "TRAP",
    "songs": [
      "a lot",
      "Bank Account",
      "redrum",
      "Runnin",
      "X"
    ]
  },
  {
    "id": "artist-051",
    "name": "Metro Boomin",
    "country": "USA",
    "genre": "PRODUCER · TRAP",
    "songs": [
      "Superhero",
      "Creepin'",
      "Space Cadet",
      "Too Many Nights",
      "Am I Dreaming"
    ]
  },
  {
    "id": "artist-052",
    "name": "Ye",
    "country": "USA",
    "genre": "HIP-HOP · EXPERIMENTAL",
    "songs": [
      "Flashing Lights",
      "Runaway",
      "POWER",
      "Heartless",
      "Ghost Town"
    ]
  },
  {
    "id": "artist-053",
    "name": "Kid Cudi",
    "country": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "songs": [
      "Day 'n' Nite",
      "Pursuit of Happiness",
      "Mr. Rager",
      "Erase Me",
      "Tequila Shots"
    ]
  },
  {
    "id": "artist-054",
    "name": "Frank Ocean",
    "country": "USA",
    "genre": "ALT R&B",
    "songs": [
      "Nights",
      "Pyramids",
      "Thinkin Bout You",
      "Pink + White",
      "Lost"
    ]
  },
  {
    "id": "artist-055",
    "name": "The Weeknd",
    "country": "Canada",
    "genre": "ALT R&B · POP",
    "songs": [
      "The Hills",
      "Wicked Games",
      "After Hours",
      "Starboy",
      "House of Balloons"
    ]
  },
  {
    "id": "artist-056",
    "name": "Lil Peep",
    "country": "USA",
    "genre": "EMO RAP",
    "songs": [
      "Star Shopping",
      "Save That Shit",
      "Awful Things",
      "Beamer Boy",
      "Benz Truck"
    ]
  },
  {
    "id": "artist-057",
    "name": "XXXTENTACION",
    "country": "USA",
    "genre": "EMO RAP",
    "songs": [
      "Jocelyn Flores",
      "SAD!",
      "Moonlight",
      "Look at Me!",
      "Revenge"
    ]
  },
  {
    "id": "artist-058",
    "name": "Juice WRLD",
    "country": "USA",
    "genre": "MELODIC RAP",
    "songs": [
      "Lucid Dreams",
      "All Girls Are the Same",
      "Robbery",
      "Wishing Well",
      "Armed and Dangerous"
    ]
  },
  {
    "id": "artist-059",
    "name": "Trippie Redd",
    "country": "USA",
    "genre": "MELODIC RAP",
    "songs": [
      "Love Scars",
      "Dark Knight Dummo",
      "Taking a Walk",
      "Miss The Rage",
      "Topanga"
    ]
  },
  {
    "id": "artist-060",
    "name": "Cochise",
    "country": "USA",
    "genre": "RAGE · TRAP",
    "songs": [
      "Hatchback",
      "Tell Em",
      "Pocket Rocket",
      "Yoshimitsu",
      "Do It Again"
    ]
  },
  {
    "id": "artist-061",
    "name": "BabySantana",
    "country": "USA",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "Antisocial",
      "Antisocial 2",
      "Prada",
      "14",
      "Cap"
    ]
  },
  {
    "id": "artist-062",
    "name": "Lil Tecca",
    "country": "USA",
    "genre": "MELODIC RAP",
    "songs": [
      "Ransom",
      "Love Me",
      "500lbs",
      "Never Left",
      "DID IT AGAIN"
    ]
  },
  {
    "id": "artist-063",
    "name": "iann dior",
    "country": "USA",
    "genre": "MELODIC RAP",
    "songs": [
      "emotions",
      "Mood",
      "Prospect",
      "gone girl",
      "Holding On"
    ]
  },
  {
    "id": "artist-064",
    "name": "Polo G",
    "country": "USA",
    "genre": "MELODIC RAP",
    "songs": [
      "Rapstar",
      "Martin & Gina",
      "Pop Out",
      "Finer Things",
      "Epidemic"
    ]
  },
  {
    "id": "artist-065",
    "name": "Roddy Ricch",
    "country": "USA",
    "genre": "MELODIC RAP",
    "songs": [
      "The Box",
      "Die Young",
      "High Fashion",
      "Ballin'",
      "Down Below"
    ]
  },
  {
    "id": "artist-066",
    "name": "Don Toliver",
    "country": "USA",
    "genre": "MELODIC TRAP",
    "songs": [
      "No Idea",
      "After Party",
      "Private Landing",
      "Lemonade",
      "Cardigan"
    ]
  },
  {
    "id": "artist-067",
    "name": "Sheck Wes",
    "country": "USA",
    "genre": "TRAP",
    "songs": [
      "Mo Bamba",
      "Live SheckWes",
      "YKTS",
      "Chippi Chippi",
      "Gmail"
    ]
  },
  {
    "id": "artist-068",
    "name": "Famous Dex",
    "country": "USA",
    "genre": "TRAP",
    "songs": [
      "Japan",
      "Pick It Up",
      "Drip from My Walk",
      "Hoes Mad",
      "With Yo B"
    ]
  },
  {
    "id": "artist-069",
    "name": "Smokepurpp",
    "country": "USA",
    "genre": "TRAP",
    "songs": [
      "Audi",
      "Nephew",
      "Bless Yo Trap",
      "123",
      "Phantom"
    ]
  },
  {
    "id": "artist-070",
    "name": "Wifisfuneral",
    "country": "USA",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "Wya",
      "Knots",
      "JoeBuddenProbablyThinksICantRap",
      "Juveniles",
      "Lil Jeff"
    ]
  },
  {
    "id": "artist-071",
    "name": "Pouya",
    "country": "USA",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "Suicidal Thoughts in the Back of the Cadillac",
      "Void",
      "Get Buck",
      "Florida Thang",
      "1000 Rounds"
    ]
  },
  {
    "id": "artist-072",
    "name": "Ramirez",
    "country": "USA",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "The Fo Five",
      "Be a Witness",
      "Lane Switching",
      "Grey Gods",
      "100 Bars"
    ]
  },
  {
    "id": "artist-073",
    "name": "$uicideboy$",
    "country": "USA",
    "genre": "SHADOW RAP",
    "songs": [
      "...And to Those I Love",
      "Paris",
      "Kill Yourself (Part III)",
      "Antarctica",
      "1000 Blunts"
    ]
  },
  {
    "id": "artist-074",
    "name": "Ghostemane",
    "country": "USA",
    "genre": "INDUSTRIAL RAP",
    "songs": [
      "Mercury",
      "Nihil",
      "Andromeda",
      "Fed Up",
      "Venom"
    ]
  },
  {
    "id": "artist-075",
    "name": "Bones",
    "country": "USA",
    "genre": "UNDERGROUND RAP",
    "songs": [
      " HDMI",
      "Dirt",
      "RestInPeace",
      "Air",
      "Calcium"
    ]
  },
  {
    "id": "artist-076",
    "name": "Xavier Wulf",
    "country": "USA",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "Psycho Pass",
      "Thunder Man",
      "Request Refused",
      "Akina Speed Star",
      "The Hollow Squad"
    ]
  },
  {
    "id": "artist-077",
    "name": "Night Lovell",
    "country": "Canada",
    "genre": "DARK TRAP",
    "songs": [
      "Dark Light",
      "Still Cold",
      "Joan of Arc",
      "Contraband",
      "Deira City Centre"
    ]
  },
  {
    "id": "artist-078",
    "name": "Germ",
    "country": "USA",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "Han Solo",
      "HELLCAT",
      "KNOCK KNOCK",
      "AWKWARD CAR DRIVE",
      "Dirt"
    ]
  },
  {
    "id": "artist-079",
    "name": "Shakewell",
    "country": "USA",
    "genre": "UNDERGROUND RAP",
    "songs": [
      "5 Ways",
      "Terminal Sex",
      "Late Night",
      "Big Juice Tha Sip",
      "Leglock"
    ]
  },
  {
    "id": "artist-080",
    "name": "Lil Tracy",
    "country": "USA",
    "genre": "EMO RAP",
    "songs": [
      "Witchblades",
      "Like a Farmer",
      "Beautiful Nightmare",
      "Heart",
      "Pictures"
    ]
  },
  {
    "id": "artist-081",
    "name": "Cold Hart",
    "country": "USA",
    "genre": "EMO RAP",
    "songs": [
      "Eyes",
      "Me and You",
      "Spyro",
      "Drowning",
      "Thru the Screen"
    ]
  },
  {
    "id": "artist-082",
    "name": "Wicca Phase Springs Eternal",
    "country": "USA",
    "genre": "EMO RAP",
    "songs": [
      "Rest",
      "Crushed",
      "I Fell",
      "Secret Boy",
      "Just One Thing"
    ]
  },
  {
    "id": "artist-083",
    "name": "Yung Bans",
    "country": "USA",
    "genre": "MELODIC TRAP",
    "songs": [
      "4Tspoon",
      "Right Through You",
      "Lonely",
      "Dresser",
      "Ridin"
    ]
  },
  {
    "id": "artist-084",
    "name": "Lil Yachty",
    "country": "USA",
    "genre": "PSYCHEDELIC RAP",
    "songs": [
      "Poland",
      "One Night",
      "Minnesota",
      "drive ME crazy!",
      "Strike"
    ]
  },
  {
    "id": "artist-085",
    "name": "Aminé",
    "country": "USA",
    "genre": "ALTERNATIVE RAP",
    "songs": [
      "Caroline",
      "REEL IT IN",
      "Charmander",
      "Woodlawn",
      "BLACKJACK"
    ]
  },
  {
    "id": "artist-086",
    "name": "Vince Staples",
    "country": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "songs": [
      "Norf Norf",
      "Big Fish",
      "FUN!",
      "ARE YOU WITH THAT?",
      "Yeah Right"
    ]
  },
  {
    "id": "artist-087",
    "name": "Kenny Mason",
    "country": "USA",
    "genre": "ALTERNATIVE RAP",
    "songs": [
      "Hit",
      "Firestarter",
      "Rih",
      "Pup",
      "Partments"
    ]
  },
  {
    "id": "artist-088",
    "name": "Paris Texas",
    "country": "USA",
    "genre": "ALTERNATIVE RAP",
    "songs": [
      "FORCE OF HABIT",
      "HEAVY METAL",
      "girls like drugs",
      "PANIC!!!",
      "BULLET MAN"
    ]
  },
  {
    "id": "artist-089",
    "name": "Jean Dawson",
    "country": "USA",
    "genre": "ALTERNATIVE RAP",
    "songs": [
      "Power Freaks",
      "Menthol",
      "Pirate Radio",
      "Clear Bones",
      "Three Heads"
    ]
  },
  {
    "id": "artist-090",
    "name": "AG Club",
    "country": "USA",
    "genre": "ALTERNATIVE RAP",
    "songs": [
      "Memphis",
      "Columbia",
      "HNGOVER",
      "Trippy",
      "Brass"
    ]
  },
  {
    "id": "artist-091",
    "name": "BbyMutha",
    "country": "USA",
    "genre": "EXPERIMENTAL RAP",
    "songs": [
      "Rules",
      "Spooky",
      "Heavy Metal",
      "Sick",
      "Muthaleficent"
    ]
  },
  {
    "id": "artist-092",
    "name": "Rico Nasty",
    "country": "USA",
    "genre": "RAGE · PUNK RAP",
    "songs": [
      "Smack a Bitch",
      "OHFR?",
      "Rage",
      "iPhone",
      "STFU"
    ]
  },
  {
    "id": "artist-093",
    "name": "Ashnikko",
    "country": "USA",
    "genre": "ALT POP · RAP",
    "songs": [
      "Daisy",
      "Slumber Party",
      "STUPID",
      "You Make Me Sick!",
      "Worms"
    ]
  },
  {
    "id": "artist-094",
    "name": "FKA twigs",
    "country": "UK",
    "genre": "EXPERIMENTAL R&B",
    "songs": [
      "Two Weeks",
      "Cellophane",
      "Tears In The Club",
      "Papi Pacify",
      "Eusexua"
    ]
  },
  {
    "id": "artist-095",
    "name": "Arca",
    "country": "Venezuela",
    "genre": "EXPERIMENTAL",
    "songs": [
      "Prada",
      "Mequetrefe",
      "KLK",
      "Nonbinary",
      "Desafío"
    ]
  },
  {
    "id": "artist-096",
    "name": "SOPHIE",
    "country": "UK",
    "genre": "HYPERPOP · ELECTRONIC",
    "songs": [
      "Immaterial",
      "Ponyboy",
      "Faceshopping",
      "Is It Cold in the Water?",
      "BIPP"
    ]
  },
  {
    "id": "artist-097",
    "name": "100 gecs",
    "country": "USA",
    "genre": "HYPERPOP",
    "songs": [
      "money machine",
      "Hollywood Baby",
      "stupid horse",
      "hand crushed by a mallet",
      "mememe"
    ]
  },
  {
    "id": "artist-098",
    "name": "underscores",
    "country": "USA",
    "genre": "HYPERPOP",
    "songs": [
      "Spoiled little brat",
      "Locals (Girls like us)",
      "Your favorite sidekick",
      "Kinko's Field Trip 2006",
      "Geez Louise"
    ]
  },
  {
    "id": "artist-099",
    "name": "8485",
    "country": "USA",
    "genre": "HYPERPOP",
    "songs": [
      "1:15",
      "Hangar",
      "Southview",
      "Plague Town",
      "Pure"
    ]
  },
  {
    "id": "artist-100",
    "name": "Lil Ugly Mane",
    "country": "USA",
    "genre": "EXPERIMENTAL HIP-HOP",
    "songs": [
      "Uneven Compromise",
      "Headboard",
      "Porcelain Slightly"
    ]
  }
];

function artistImageUrl(name) {
  const page = encodeURIComponent(name.trim().replace(/\s+/g, "_"));
  return `https://en.wikipedia.org/api/rest_v1/page/summary/${page}`;
}
function ArtistPhoto({ artist, className = "" }) {
  const [src, setSrc] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    setSrc(""); setFailed(false);
    fetch(artistImageUrl(artist.name), {headers:{Accept:"application/json"}})
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (live && d?.thumbnail?.source) setSrc(d.thumbnail.source); else if(live) setFailed(true); })
      .catch(() => { if(live) setFailed(true); });
    return () => { live = false; };
  }, [artist.name]);
  const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(artist.name)}&background=071b35&color=d8eaff&size=600&bold=true`;
  return <div className={`photo-frame ${className}`}>
    <img src={failed ? fallback : (src || fallback)} alt={artist.name} loading="lazy" onError={(e)=>{ if(!failed){setFailed(true); e.currentTarget.src=fallback;} }} />
    <span className="photo-shade"/>
  </div>;
}
function songSearch(artist, song, service) {
  const q = encodeURIComponent(`${artist} ${song}`);
  return service === "spotify" ? `https://open.spotify.com/search/${q}` : `https://www.youtube.com/results?search_query=${q}`;
}
function App() {
  const [artists] = useState(() => {
    try { const saved = localStorage.getItem("pitpe-artists-v2"); return saved ? JSON.parse(saved) : STARTERS; }
    catch { return STARTERS; }
  });
  const [query,setQuery] = useState("");
  const [active,setActive] = useState(null);
  const [menu,setMenu] = useState(false);
  const [service,setService] = useState("spotify");
  const filtered = useMemo(() => artists.filter(a => `${a.name} ${a.country} ${a.genre}`.toLowerCase().includes(query.toLowerCase())),[artists,query]);
  return <div className="app">
    <header className="topbar">
      <a className="logo" href="#" onClick={()=>setActive(null)}>PITPE<span>®</span></a>
      <nav className={menu?"nav open":"nav"}>
        <a href="#artists" onClick={()=>setMenu(false)}>ARTISTS</a>
        <a href="#about" onClick={()=>setMenu(false)}>ABOUT</a>
      </nav>
      <div className="header-right"><span className="status"><i/> GLOBAL UNDERGROUND INDEX</span>
        <button className="menu-btn" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      </div>
    </header>
    {active ? <main className="profile">
      <button className="back" onClick={()=>setActive(null)}>← BACK TO INDEX</button>
      <div className="profile-grid">
        <ArtistPhoto artist={active} className="profile-photo"/>
        <div className="profile-info">
          <div className="eyebrow">{active.country} / ARTIST PROFILE</div>
          <h1>{active.name}</h1><p className="genre">{active.genre}</p>
          <p className="bio">PITPE artist directory entry. Discover tracks and releases by {active.name}.</p>
          <div className="track-head">TRACK DISCOVERY <span>({active.songs.length})</span></div>
          {active.songs.map((song,i)=><div className="track-row" key={`${active.id}-${i}`}>
            <span className="track-no">{String(i+1).padStart(2,"0")}</span>
            <b>{song}</b>
            <a href={songSearch(active.name,song,"spotify")} target="_blank" rel="noreferrer">SPOTIFY ↗</a>
            <a href={songSearch(active.name,song,"youtube")} target="_blank" rel="noreferrer">YOUTUBE ↗</a>
          </div>)}
        </div>
      </div>
    </main> : <>
      <section className="hero">
        <div className="hero-mark">P/</div>
        <div className="hero-copy">
          <div className="eyebrow"><Globe2 size={14}/> INDEPENDENT MUSIC ARCHIVE — WORLDWIDE</div>
          <h1>UNDERGROUND<br/><em>IS NOT</em> DEAD<span>.</span></h1>
          <p>A living index of underground rap, new sounds<br className="desktop"/> and artists moving culture forward.</p>
          <a className="cta" href="#artists">EXPLORE THE INDEX <ArrowUpRight size={17}/></a>
        </div>
        <div className="hero-side"><span>VOL. 001</span><span>EST. 2026</span><span>NO RULES / NO GENRE LIMITS</span></div>
        <div className="hero-bottom"><span>SCROLL TO DISCOVER ↓</span><span>HIP-HOP / RAP / EXPERIMENTAL</span></div>
      </section>
      <div className="ticker"><div>NO MAINSTREAM FILTER ✳ GLOBAL UNDERGROUND ✳ NEW WAVE FOREVER ✳ NO MAINSTREAM FILTER ✳</div></div>
      <section id="artists" className="section">
        <div className="section-heading"><div><div className="eyebrow">01 / THE DIRECTORY</div><h2>ARTIST <span>INDEX</span></h2></div><div className="count">{artists.length} ARTISTS / WORLDWIDE</div></div>
        <div className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="SEARCH ARTIST, LOCATION, SOUND..."/><span>{filtered.length} FOUND</span></div>
        <div className="artist-grid">{filtered.map((a,i)=><button className="artist-card" key={a.id} onClick={()=>setActive(a)}>
          <ArtistPhoto artist={a}/><span className="card-number">PITPE / {String(i+1).padStart(2,"0")}</span><span className="card-arrow"><ArrowUpRight/></span>
          <div className="artist-meta"><div><h3>{a.name}</h3><p>{a.country}</p></div><span>{a.genre}</span></div>
        </button>)}</div>
        {!filtered.length && <div className="empty">NO ARTISTS FOUND — TRY ANOTHER SEARCH.</div>}
      </section>
      <section id="about" className="about"><div className="eyebrow">02 / ABOUT PITPE</div><h2>BUILT FOR THE<br/><em>OUTSIDE</em> SOUND.</h2><p>PITPE documents artists, tracks and movements shaping underground rap around the world. No gatekeeping. Just discovery.</p></section>
    </>}
    <footer><a className="logo" href="#">PITPE<span>®</span></a><span>UNDERGROUND IS NOT DEAD.</span><span>© 2026 PITPE — INDEPENDENT MUSIC INDEX</span></footer>
  </div>;
}
createRoot(document.getElementById("root")).render(<App/>);
