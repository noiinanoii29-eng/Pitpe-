import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, ArrowUpRight, Menu, X, LockKeyhole, Plus, Trash2, Pencil, LogOut, Disc3, Radio, Globe2 } from "lucide-react";
import "./style.css";

const starterArtists = [
  {
    "id": "pitpe-artist-1",
    "name": "Playboi Carti",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Playboi%20Carti&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Playboi Carti is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-1-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Playboi%20Carti%20top%20songs"
      },
      {
        "id": "pitpe-1-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Playboi%20Carti%20top%20songs"
      },
      {
        "id": "pitpe-1-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Playboi%20Carti%20top%20songs"
      },
      {
        "id": "pitpe-1-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Playboi%20Carti%20top%20songs"
      },
      {
        "id": "pitpe-1-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Playboi%20Carti%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-2",
    "name": "Yeat",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Yeat&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Yeat is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-2-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yeat%20top%20songs"
      },
      {
        "id": "pitpe-2-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yeat%20top%20songs"
      },
      {
        "id": "pitpe-2-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yeat%20top%20songs"
      },
      {
        "id": "pitpe-2-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yeat%20top%20songs"
      },
      {
        "id": "pitpe-2-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yeat%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-3",
    "name": "Ken Carson",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Ken%20Carson&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Ken Carson is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-3-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ken%20Carson%20top%20songs"
      },
      {
        "id": "pitpe-3-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ken%20Carson%20top%20songs"
      },
      {
        "id": "pitpe-3-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ken%20Carson%20top%20songs"
      },
      {
        "id": "pitpe-3-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ken%20Carson%20top%20songs"
      },
      {
        "id": "pitpe-3-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ken%20Carson%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-4",
    "name": "Destroy Lonely",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Destroy%20Lonely&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Destroy Lonely is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-4-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Destroy%20Lonely%20top%20songs"
      },
      {
        "id": "pitpe-4-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Destroy%20Lonely%20top%20songs"
      },
      {
        "id": "pitpe-4-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Destroy%20Lonely%20top%20songs"
      },
      {
        "id": "pitpe-4-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Destroy%20Lonely%20top%20songs"
      },
      {
        "id": "pitpe-4-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Destroy%20Lonely%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-5",
    "name": "Lazer Dim 700",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Lazer%20Dim%20700&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Lazer Dim 700 is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-5-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lazer%20Dim%20700%20top%20songs"
      },
      {
        "id": "pitpe-5-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lazer%20Dim%20700%20top%20songs"
      },
      {
        "id": "pitpe-5-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lazer%20Dim%20700%20top%20songs"
      },
      {
        "id": "pitpe-5-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lazer%20Dim%20700%20top%20songs"
      },
      {
        "id": "pitpe-5-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lazer%20Dim%20700%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-6",
    "name": "Glokk40Spaz",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Glokk40Spaz&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Glokk40Spaz is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-6-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Glokk40Spaz%20top%20songs"
      },
      {
        "id": "pitpe-6-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Glokk40Spaz%20top%20songs"
      },
      {
        "id": "pitpe-6-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Glokk40Spaz%20top%20songs"
      },
      {
        "id": "pitpe-6-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Glokk40Spaz%20top%20songs"
      },
      {
        "id": "pitpe-6-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Glokk40Spaz%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-7",
    "name": "OsamaSon",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=OsamaSon&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "OsamaSon is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-7-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/OsamaSon%20top%20songs"
      },
      {
        "id": "pitpe-7-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/OsamaSon%20top%20songs"
      },
      {
        "id": "pitpe-7-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/OsamaSon%20top%20songs"
      },
      {
        "id": "pitpe-7-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/OsamaSon%20top%20songs"
      },
      {
        "id": "pitpe-7-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/OsamaSon%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-8",
    "name": "Nettspend",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Nettspend&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Nettspend is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-8-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nettspend%20top%20songs"
      },
      {
        "id": "pitpe-8-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nettspend%20top%20songs"
      },
      {
        "id": "pitpe-8-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nettspend%20top%20songs"
      },
      {
        "id": "pitpe-8-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nettspend%20top%20songs"
      },
      {
        "id": "pitpe-8-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nettspend%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-9",
    "name": "xaviersobased",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=xaviersobased&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "xaviersobased is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-9-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/xaviersobased%20top%20songs"
      },
      {
        "id": "pitpe-9-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/xaviersobased%20top%20songs"
      },
      {
        "id": "pitpe-9-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/xaviersobased%20top%20songs"
      },
      {
        "id": "pitpe-9-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/xaviersobased%20top%20songs"
      },
      {
        "id": "pitpe-9-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/xaviersobased%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-10",
    "name": "Che",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Che&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Che is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-10-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20top%20songs"
      },
      {
        "id": "pitpe-10-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20top%20songs"
      },
      {
        "id": "pitpe-10-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20top%20songs"
      },
      {
        "id": "pitpe-10-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20top%20songs"
      },
      {
        "id": "pitpe-10-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-11",
    "name": "Slayr",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Slayr&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Slayr is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-11-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Slayr%20top%20songs"
      },
      {
        "id": "pitpe-11-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Slayr%20top%20songs"
      },
      {
        "id": "pitpe-11-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Slayr%20top%20songs"
      },
      {
        "id": "pitpe-11-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Slayr%20top%20songs"
      },
      {
        "id": "pitpe-11-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Slayr%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-12",
    "name": "Hardrock",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Hardrock&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Hardrock is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-12-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Hardrock%20top%20songs"
      },
      {
        "id": "pitpe-12-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Hardrock%20top%20songs"
      },
      {
        "id": "pitpe-12-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Hardrock%20top%20songs"
      },
      {
        "id": "pitpe-12-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Hardrock%20top%20songs"
      },
      {
        "id": "pitpe-12-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Hardrock%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-13",
    "name": "Tana",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Tana&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Tana is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-13-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Tana%20top%20songs"
      },
      {
        "id": "pitpe-13-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Tana%20top%20songs"
      },
      {
        "id": "pitpe-13-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Tana%20top%20songs"
      },
      {
        "id": "pitpe-13-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Tana%20top%20songs"
      },
      {
        "id": "pitpe-13-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Tana%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-14",
    "name": "Summrs",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Summrs&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Summrs is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-14-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Summrs%20top%20songs"
      },
      {
        "id": "pitpe-14-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Summrs%20top%20songs"
      },
      {
        "id": "pitpe-14-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Summrs%20top%20songs"
      },
      {
        "id": "pitpe-14-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Summrs%20top%20songs"
      },
      {
        "id": "pitpe-14-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Summrs%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-15",
    "name": "Autumn!",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Autumn%21&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Autumn! is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-15-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Autumn%21%20top%20songs"
      },
      {
        "id": "pitpe-15-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Autumn%21%20top%20songs"
      },
      {
        "id": "pitpe-15-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Autumn%21%20top%20songs"
      },
      {
        "id": "pitpe-15-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Autumn%21%20top%20songs"
      },
      {
        "id": "pitpe-15-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Autumn%21%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-16",
    "name": "KanKan",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=KanKan&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "KanKan is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-16-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/KanKan%20top%20songs"
      },
      {
        "id": "pitpe-16-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/KanKan%20top%20songs"
      },
      {
        "id": "pitpe-16-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/KanKan%20top%20songs"
      },
      {
        "id": "pitpe-16-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/KanKan%20top%20songs"
      },
      {
        "id": "pitpe-16-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/KanKan%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-17",
    "name": "SoFaygo",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=SoFaygo&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "SoFaygo is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-17-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SoFaygo%20top%20songs"
      },
      {
        "id": "pitpe-17-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SoFaygo%20top%20songs"
      },
      {
        "id": "pitpe-17-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SoFaygo%20top%20songs"
      },
      {
        "id": "pitpe-17-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SoFaygo%20top%20songs"
      },
      {
        "id": "pitpe-17-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SoFaygo%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-18",
    "name": "SSGKobe",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=SSGKobe&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "SSGKobe is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-18-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SSGKobe%20top%20songs"
      },
      {
        "id": "pitpe-18-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SSGKobe%20top%20songs"
      },
      {
        "id": "pitpe-18-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SSGKobe%20top%20songs"
      },
      {
        "id": "pitpe-18-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SSGKobe%20top%20songs"
      },
      {
        "id": "pitpe-18-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SSGKobe%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-19",
    "name": "Dom Corleo",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Dom%20Corleo&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Dom Corleo is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-19-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Dom%20Corleo%20top%20songs"
      },
      {
        "id": "pitpe-19-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Dom%20Corleo%20top%20songs"
      },
      {
        "id": "pitpe-19-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Dom%20Corleo%20top%20songs"
      },
      {
        "id": "pitpe-19-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Dom%20Corleo%20top%20songs"
      },
      {
        "id": "pitpe-19-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Dom%20Corleo%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-20",
    "name": "Duwap Kaine",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Duwap%20Kaine&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Duwap Kaine is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-20-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Duwap%20Kaine%20top%20songs"
      },
      {
        "id": "pitpe-20-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Duwap%20Kaine%20top%20songs"
      },
      {
        "id": "pitpe-20-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Duwap%20Kaine%20top%20songs"
      },
      {
        "id": "pitpe-20-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Duwap%20Kaine%20top%20songs"
      },
      {
        "id": "pitpe-20-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Duwap%20Kaine%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-21",
    "name": "Lucki",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Lucki&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Lucki is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-21-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lucki%20top%20songs"
      },
      {
        "id": "pitpe-21-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lucki%20top%20songs"
      },
      {
        "id": "pitpe-21-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lucki%20top%20songs"
      },
      {
        "id": "pitpe-21-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lucki%20top%20songs"
      },
      {
        "id": "pitpe-21-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lucki%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-22",
    "name": "Lil B",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Lil%20B&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Lil B is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-22-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20B%20top%20songs"
      },
      {
        "id": "pitpe-22-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20B%20top%20songs"
      },
      {
        "id": "pitpe-22-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20B%20top%20songs"
      },
      {
        "id": "pitpe-22-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20B%20top%20songs"
      },
      {
        "id": "pitpe-22-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20B%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-23",
    "name": "Black Kray",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Black%20Kray&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Black Kray is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-23-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Black%20Kray%20top%20songs"
      },
      {
        "id": "pitpe-23-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Black%20Kray%20top%20songs"
      },
      {
        "id": "pitpe-23-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Black%20Kray%20top%20songs"
      },
      {
        "id": "pitpe-23-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Black%20Kray%20top%20songs"
      },
      {
        "id": "pitpe-23-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Black%20Kray%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-24",
    "name": "SpaceGhostPurrp",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=SpaceGhostPurrp&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "SpaceGhostPurrp is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-24-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SpaceGhostPurrp%20top%20songs"
      },
      {
        "id": "pitpe-24-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SpaceGhostPurrp%20top%20songs"
      },
      {
        "id": "pitpe-24-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SpaceGhostPurrp%20top%20songs"
      },
      {
        "id": "pitpe-24-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SpaceGhostPurrp%20top%20songs"
      },
      {
        "id": "pitpe-24-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/SpaceGhostPurrp%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-25",
    "name": "Hi-C",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Hi-C&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Hi-C is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-25-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Hi-C%20top%20songs"
      },
      {
        "id": "pitpe-25-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Hi-C%20top%20songs"
      },
      {
        "id": "pitpe-25-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Hi-C%20top%20songs"
      },
      {
        "id": "pitpe-25-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Hi-C%20top%20songs"
      },
      {
        "id": "pitpe-25-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Hi-C%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-26",
    "name": "2hollis",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=2hollis&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "2hollis is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-26-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/2hollis%20top%20songs"
      },
      {
        "id": "pitpe-26-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/2hollis%20top%20songs"
      },
      {
        "id": "pitpe-26-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/2hollis%20top%20songs"
      },
      {
        "id": "pitpe-26-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/2hollis%20top%20songs"
      },
      {
        "id": "pitpe-26-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/2hollis%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-27",
    "name": "Frost Children",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Frost%20Children&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Frost Children is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-27-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Frost%20Children%20top%20songs"
      },
      {
        "id": "pitpe-27-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Frost%20Children%20top%20songs"
      },
      {
        "id": "pitpe-27-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Frost%20Children%20top%20songs"
      },
      {
        "id": "pitpe-27-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Frost%20Children%20top%20songs"
      },
      {
        "id": "pitpe-27-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Frost%20Children%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-28",
    "name": "Bloodz Boi",
    "tag": "CHINA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Bloodz%20Boi&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Bloodz Boi is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-28-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bloodz%20Boi%20top%20songs"
      },
      {
        "id": "pitpe-28-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bloodz%20Boi%20top%20songs"
      },
      {
        "id": "pitpe-28-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bloodz%20Boi%20top%20songs"
      },
      {
        "id": "pitpe-28-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bloodz%20Boi%20top%20songs"
      },
      {
        "id": "pitpe-28-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bloodz%20Boi%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-29",
    "name": "Billionhappy",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Billionhappy&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Billionhappy is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-29-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Billionhappy%20top%20songs"
      },
      {
        "id": "pitpe-29-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Billionhappy%20top%20songs"
      },
      {
        "id": "pitpe-29-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Billionhappy%20top%20songs"
      },
      {
        "id": "pitpe-29-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Billionhappy%20top%20songs"
      },
      {
        "id": "pitpe-29-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Billionhappy%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-30",
    "name": "Jackzebra",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Jackzebra&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Jackzebra is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-30-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jackzebra%20top%20songs"
      },
      {
        "id": "pitpe-30-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jackzebra%20top%20songs"
      },
      {
        "id": "pitpe-30-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jackzebra%20top%20songs"
      },
      {
        "id": "pitpe-30-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jackzebra%20top%20songs"
      },
      {
        "id": "pitpe-30-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jackzebra%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-31",
    "name": "Keith Ape",
    "tag": "SOUTH KOREA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Keith%20Ape&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Keith Ape is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-31-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Keith%20Ape%20top%20songs"
      },
      {
        "id": "pitpe-31-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Keith%20Ape%20top%20songs"
      },
      {
        "id": "pitpe-31-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Keith%20Ape%20top%20songs"
      },
      {
        "id": "pitpe-31-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Keith%20Ape%20top%20songs"
      },
      {
        "id": "pitpe-31-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Keith%20Ape%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-32",
    "name": "Yung Hurn",
    "tag": "AUSTRIA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Yung%20Hurn&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Yung Hurn is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-32-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Hurn%20top%20songs"
      },
      {
        "id": "pitpe-32-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Hurn%20top%20songs"
      },
      {
        "id": "pitpe-32-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Hurn%20top%20songs"
      },
      {
        "id": "pitpe-32-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Hurn%20top%20songs"
      },
      {
        "id": "pitpe-32-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Hurn%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-33",
    "name": "Eric Reprid",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Eric%20Reprid&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Eric Reprid is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-33-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Eric%20Reprid%20top%20songs"
      },
      {
        "id": "pitpe-33-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Eric%20Reprid%20top%20songs"
      },
      {
        "id": "pitpe-33-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Eric%20Reprid%20top%20songs"
      },
      {
        "id": "pitpe-33-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Eric%20Reprid%20top%20songs"
      },
      {
        "id": "pitpe-33-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Eric%20Reprid%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-34",
    "name": "AgusFortnite2008",
    "tag": "ARGENTINA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=AgusFortnite2008&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "AgusFortnite2008 is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-34-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/AgusFortnite2008%20top%20songs"
      },
      {
        "id": "pitpe-34-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/AgusFortnite2008%20top%20songs"
      },
      {
        "id": "pitpe-34-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/AgusFortnite2008%20top%20songs"
      },
      {
        "id": "pitpe-34-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/AgusFortnite2008%20top%20songs"
      },
      {
        "id": "pitpe-34-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/AgusFortnite2008%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-35",
    "name": "Stiffy",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Stiffy&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Stiffy is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-35-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Stiffy%20top%20songs"
      },
      {
        "id": "pitpe-35-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Stiffy%20top%20songs"
      },
      {
        "id": "pitpe-35-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Stiffy%20top%20songs"
      },
      {
        "id": "pitpe-35-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Stiffy%20top%20songs"
      },
      {
        "id": "pitpe-35-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Stiffy%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-36",
    "name": "Illslick",
    "tag": "THAILAND",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Illslick&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Illslick is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-36-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Illslick%20top%20songs"
      },
      {
        "id": "pitpe-36-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Illslick%20top%20songs"
      },
      {
        "id": "pitpe-36-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Illslick%20top%20songs"
      },
      {
        "id": "pitpe-36-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Illslick%20top%20songs"
      },
      {
        "id": "pitpe-36-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Illslick%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-37",
    "name": "Youngohm",
    "tag": "THAILAND",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Youngohm&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Youngohm is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-37-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Youngohm%20top%20songs"
      },
      {
        "id": "pitpe-37-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Youngohm%20top%20songs"
      },
      {
        "id": "pitpe-37-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Youngohm%20top%20songs"
      },
      {
        "id": "pitpe-37-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Youngohm%20top%20songs"
      },
      {
        "id": "pitpe-37-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Youngohm%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-38",
    "name": "Nine Vicious",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Nine%20Vicious&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Nine Vicious is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-38-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nine%20Vicious%20top%20songs"
      },
      {
        "id": "pitpe-38-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nine%20Vicious%20top%20songs"
      },
      {
        "id": "pitpe-38-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nine%20Vicious%20top%20songs"
      },
      {
        "id": "pitpe-38-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nine%20Vicious%20top%20songs"
      },
      {
        "id": "pitpe-38-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nine%20Vicious%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-39",
    "name": "Tony Shhnow",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Tony%20Shhnow&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Tony Shhnow is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-39-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Tony%20Shhnow%20top%20songs"
      },
      {
        "id": "pitpe-39-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Tony%20Shhnow%20top%20songs"
      },
      {
        "id": "pitpe-39-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Tony%20Shhnow%20top%20songs"
      },
      {
        "id": "pitpe-39-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Tony%20Shhnow%20top%20songs"
      },
      {
        "id": "pitpe-39-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Tony%20Shhnow%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-40",
    "name": "Diorvsyou",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Diorvsyou&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Diorvsyou is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-40-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Diorvsyou%20top%20songs"
      },
      {
        "id": "pitpe-40-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Diorvsyou%20top%20songs"
      },
      {
        "id": "pitpe-40-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Diorvsyou%20top%20songs"
      },
      {
        "id": "pitpe-40-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Diorvsyou%20top%20songs"
      },
      {
        "id": "pitpe-40-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Diorvsyou%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-41",
    "name": "King Von",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=King%20Von&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "King Von is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-41-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/King%20Von%20top%20songs"
      },
      {
        "id": "pitpe-41-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/King%20Von%20top%20songs"
      },
      {
        "id": "pitpe-41-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/King%20Von%20top%20songs"
      },
      {
        "id": "pitpe-41-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/King%20Von%20top%20songs"
      },
      {
        "id": "pitpe-41-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/King%20Von%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-42",
    "name": "Foolio",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Foolio&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Foolio is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-42-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Foolio%20top%20songs"
      },
      {
        "id": "pitpe-42-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Foolio%20top%20songs"
      },
      {
        "id": "pitpe-42-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Foolio%20top%20songs"
      },
      {
        "id": "pitpe-42-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Foolio%20top%20songs"
      },
      {
        "id": "pitpe-42-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Foolio%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-43",
    "name": "YNW Melly",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=YNW%20Melly&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "YNW Melly is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-43-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/YNW%20Melly%20top%20songs"
      },
      {
        "id": "pitpe-43-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/YNW%20Melly%20top%20songs"
      },
      {
        "id": "pitpe-43-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/YNW%20Melly%20top%20songs"
      },
      {
        "id": "pitpe-43-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/YNW%20Melly%20top%20songs"
      },
      {
        "id": "pitpe-43-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/YNW%20Melly%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-44",
    "name": "Lil Loaded",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Lil%20Loaded&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Lil Loaded is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-44-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Loaded%20top%20songs"
      },
      {
        "id": "pitpe-44-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Loaded%20top%20songs"
      },
      {
        "id": "pitpe-44-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Loaded%20top%20songs"
      },
      {
        "id": "pitpe-44-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Loaded%20top%20songs"
      },
      {
        "id": "pitpe-44-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Loaded%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-45",
    "name": "Polo Perks",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Polo%20Perks&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Polo Perks is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-45-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Polo%20Perks%20top%20songs"
      },
      {
        "id": "pitpe-45-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Polo%20Perks%20top%20songs"
      },
      {
        "id": "pitpe-45-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Polo%20Perks%20top%20songs"
      },
      {
        "id": "pitpe-45-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Polo%20Perks%20top%20songs"
      },
      {
        "id": "pitpe-45-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Polo%20Perks%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-46",
    "name": "BabyTron",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=BabyTron&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "BabyTron is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-46-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/BabyTron%20top%20songs"
      },
      {
        "id": "pitpe-46-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/BabyTron%20top%20songs"
      },
      {
        "id": "pitpe-46-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/BabyTron%20top%20songs"
      },
      {
        "id": "pitpe-46-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/BabyTron%20top%20songs"
      },
      {
        "id": "pitpe-46-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/BabyTron%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-47",
    "name": "Veeze",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Veeze&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Veeze is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-47-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Veeze%20top%20songs"
      },
      {
        "id": "pitpe-47-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Veeze%20top%20songs"
      },
      {
        "id": "pitpe-47-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Veeze%20top%20songs"
      },
      {
        "id": "pitpe-47-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Veeze%20top%20songs"
      },
      {
        "id": "pitpe-47-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Veeze%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-48",
    "name": "Sada Baby",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Sada%20Baby&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Sada Baby is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-48-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Sada%20Baby%20top%20songs"
      },
      {
        "id": "pitpe-48-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Sada%20Baby%20top%20songs"
      },
      {
        "id": "pitpe-48-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Sada%20Baby%20top%20songs"
      },
      {
        "id": "pitpe-48-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Sada%20Baby%20top%20songs"
      },
      {
        "id": "pitpe-48-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Sada%20Baby%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-49",
    "name": "VonOff1700",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=VonOff1700&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "VonOff1700 is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-49-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/VonOff1700%20top%20songs"
      },
      {
        "id": "pitpe-49-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/VonOff1700%20top%20songs"
      },
      {
        "id": "pitpe-49-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/VonOff1700%20top%20songs"
      },
      {
        "id": "pitpe-49-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/VonOff1700%20top%20songs"
      },
      {
        "id": "pitpe-49-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/VonOff1700%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-50",
    "name": "Nino Paid",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Nino%20Paid&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Nino Paid is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-50-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nino%20Paid%20top%20songs"
      },
      {
        "id": "pitpe-50-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nino%20Paid%20top%20songs"
      },
      {
        "id": "pitpe-50-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nino%20Paid%20top%20songs"
      },
      {
        "id": "pitpe-50-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nino%20Paid%20top%20songs"
      },
      {
        "id": "pitpe-50-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Nino%20Paid%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-51",
    "name": "Juice WRLD",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Juice%20WRLD&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Juice WRLD is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-51-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Juice%20WRLD%20top%20songs"
      },
      {
        "id": "pitpe-51-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Juice%20WRLD%20top%20songs"
      },
      {
        "id": "pitpe-51-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Juice%20WRLD%20top%20songs"
      },
      {
        "id": "pitpe-51-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Juice%20WRLD%20top%20songs"
      },
      {
        "id": "pitpe-51-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Juice%20WRLD%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-52",
    "name": "XXXTENTACION",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=XXXTENTACION&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "XXXTENTACION is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-52-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/XXXTENTACION%20top%20songs"
      },
      {
        "id": "pitpe-52-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/XXXTENTACION%20top%20songs"
      },
      {
        "id": "pitpe-52-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/XXXTENTACION%20top%20songs"
      },
      {
        "id": "pitpe-52-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/XXXTENTACION%20top%20songs"
      },
      {
        "id": "pitpe-52-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/XXXTENTACION%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-53",
    "name": "Lil Peep",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Lil%20Peep&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Lil Peep is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-53-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Peep%20top%20songs"
      },
      {
        "id": "pitpe-53-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Peep%20top%20songs"
      },
      {
        "id": "pitpe-53-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Peep%20top%20songs"
      },
      {
        "id": "pitpe-53-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Peep%20top%20songs"
      },
      {
        "id": "pitpe-53-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Peep%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-54",
    "name": "Trippie Redd",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Trippie%20Redd&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Trippie Redd is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-54-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Trippie%20Redd%20top%20songs"
      },
      {
        "id": "pitpe-54-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Trippie%20Redd%20top%20songs"
      },
      {
        "id": "pitpe-54-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Trippie%20Redd%20top%20songs"
      },
      {
        "id": "pitpe-54-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Trippie%20Redd%20top%20songs"
      },
      {
        "id": "pitpe-54-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Trippie%20Redd%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-55",
    "name": "Yung Bans",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Yung%20Bans&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Yung Bans is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-55-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Bans%20top%20songs"
      },
      {
        "id": "pitpe-55-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Bans%20top%20songs"
      },
      {
        "id": "pitpe-55-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Bans%20top%20songs"
      },
      {
        "id": "pitpe-55-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Bans%20top%20songs"
      },
      {
        "id": "pitpe-55-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Bans%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-56",
    "name": "Lil Tracy",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Lil%20Tracy&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Lil Tracy is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-56-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Tracy%20top%20songs"
      },
      {
        "id": "pitpe-56-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Tracy%20top%20songs"
      },
      {
        "id": "pitpe-56-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Tracy%20top%20songs"
      },
      {
        "id": "pitpe-56-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Tracy%20top%20songs"
      },
      {
        "id": "pitpe-56-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Tracy%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-57",
    "name": "Wicca Phase Springs Eternal",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Wicca%20Phase%20Springs%20Eternal&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Wicca Phase Springs Eternal is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-57-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Wicca%20Phase%20Springs%20Eternal%20top%20songs"
      },
      {
        "id": "pitpe-57-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Wicca%20Phase%20Springs%20Eternal%20top%20songs"
      },
      {
        "id": "pitpe-57-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Wicca%20Phase%20Springs%20Eternal%20top%20songs"
      },
      {
        "id": "pitpe-57-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Wicca%20Phase%20Springs%20Eternal%20top%20songs"
      },
      {
        "id": "pitpe-57-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Wicca%20Phase%20Springs%20Eternal%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-58",
    "name": "nothing,nowhere.",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=nothing%2Cnowhere.&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "nothing,nowhere. is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-58-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/nothing%2Cnowhere.%20top%20songs"
      },
      {
        "id": "pitpe-58-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/nothing%2Cnowhere.%20top%20songs"
      },
      {
        "id": "pitpe-58-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/nothing%2Cnowhere.%20top%20songs"
      },
      {
        "id": "pitpe-58-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/nothing%2Cnowhere.%20top%20songs"
      },
      {
        "id": "pitpe-58-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/nothing%2Cnowhere.%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-59",
    "name": "Guardin",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Guardin&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Guardin is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-59-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Guardin%20top%20songs"
      },
      {
        "id": "pitpe-59-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Guardin%20top%20songs"
      },
      {
        "id": "pitpe-59-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Guardin%20top%20songs"
      },
      {
        "id": "pitpe-59-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Guardin%20top%20songs"
      },
      {
        "id": "pitpe-59-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Guardin%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-60",
    "name": "shinigami",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=shinigami&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "shinigami is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-60-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/shinigami%20top%20songs"
      },
      {
        "id": "pitpe-60-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/shinigami%20top%20songs"
      },
      {
        "id": "pitpe-60-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/shinigami%20top%20songs"
      },
      {
        "id": "pitpe-60-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/shinigami%20top%20songs"
      },
      {
        "id": "pitpe-60-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/shinigami%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-61",
    "name": "Fakemink",
    "tag": "UK",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Fakemink&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Fakemink is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-61-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Fakemink%20top%20songs"
      },
      {
        "id": "pitpe-61-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Fakemink%20top%20songs"
      },
      {
        "id": "pitpe-61-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Fakemink%20top%20songs"
      },
      {
        "id": "pitpe-61-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Fakemink%20top%20songs"
      },
      {
        "id": "pitpe-61-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Fakemink%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-62",
    "name": "EsDeeKid",
    "tag": "UK",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=EsDeeKid&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "EsDeeKid is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-62-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/EsDeeKid%20top%20songs"
      },
      {
        "id": "pitpe-62-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/EsDeeKid%20top%20songs"
      },
      {
        "id": "pitpe-62-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/EsDeeKid%20top%20songs"
      },
      {
        "id": "pitpe-62-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/EsDeeKid%20top%20songs"
      },
      {
        "id": "pitpe-62-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/EsDeeKid%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-63",
    "name": "Lancey Foux",
    "tag": "UK",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Lancey%20Foux&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Lancey Foux is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-63-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lancey%20Foux%20top%20songs"
      },
      {
        "id": "pitpe-63-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lancey%20Foux%20top%20songs"
      },
      {
        "id": "pitpe-63-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lancey%20Foux%20top%20songs"
      },
      {
        "id": "pitpe-63-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lancey%20Foux%20top%20songs"
      },
      {
        "id": "pitpe-63-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lancey%20Foux%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-64",
    "name": "FIMIGUERRERO",
    "tag": "UK",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=FIMIGUERRERO&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "FIMIGUERRERO is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-64-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/FIMIGUERRERO%20top%20songs"
      },
      {
        "id": "pitpe-64-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/FIMIGUERRERO%20top%20songs"
      },
      {
        "id": "pitpe-64-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/FIMIGUERRERO%20top%20songs"
      },
      {
        "id": "pitpe-64-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/FIMIGUERRERO%20top%20songs"
      },
      {
        "id": "pitpe-64-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/FIMIGUERRERO%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-65",
    "name": "Rico Ace",
    "tag": "UK",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Rico%20Ace&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Rico Ace is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-65-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Ace%20top%20songs"
      },
      {
        "id": "pitpe-65-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Ace%20top%20songs"
      },
      {
        "id": "pitpe-65-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Ace%20top%20songs"
      },
      {
        "id": "pitpe-65-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Ace%20top%20songs"
      },
      {
        "id": "pitpe-65-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Ace%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-66",
    "name": "Jim Legxacy",
    "tag": "UK",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Jim%20Legxacy&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Jim Legxacy is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-66-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jim%20Legxacy%20top%20songs"
      },
      {
        "id": "pitpe-66-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jim%20Legxacy%20top%20songs"
      },
      {
        "id": "pitpe-66-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jim%20Legxacy%20top%20songs"
      },
      {
        "id": "pitpe-66-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jim%20Legxacy%20top%20songs"
      },
      {
        "id": "pitpe-66-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jim%20Legxacy%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-67",
    "name": "Yung Lean",
    "tag": "SWEDEN",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Yung%20Lean&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Yung Lean is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-67-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Lean%20top%20songs"
      },
      {
        "id": "pitpe-67-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Lean%20top%20songs"
      },
      {
        "id": "pitpe-67-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Lean%20top%20songs"
      },
      {
        "id": "pitpe-67-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Lean%20top%20songs"
      },
      {
        "id": "pitpe-67-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Lean%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-68",
    "name": "Bladee",
    "tag": "SWEDEN",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Bladee&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Bladee is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-68-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bladee%20top%20songs"
      },
      {
        "id": "pitpe-68-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bladee%20top%20songs"
      },
      {
        "id": "pitpe-68-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bladee%20top%20songs"
      },
      {
        "id": "pitpe-68-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bladee%20top%20songs"
      },
      {
        "id": "pitpe-68-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bladee%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-69",
    "name": "Ecco2k",
    "tag": "SWEDEN",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Ecco2k&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Ecco2k is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-69-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ecco2k%20top%20songs"
      },
      {
        "id": "pitpe-69-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ecco2k%20top%20songs"
      },
      {
        "id": "pitpe-69-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ecco2k%20top%20songs"
      },
      {
        "id": "pitpe-69-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ecco2k%20top%20songs"
      },
      {
        "id": "pitpe-69-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ecco2k%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-70",
    "name": "Thaiboy Digital",
    "tag": "THAILAND / SWEDEN",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Thaiboy%20Digital&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Thaiboy Digital is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-70-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Thaiboy%20Digital%20top%20songs"
      },
      {
        "id": "pitpe-70-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Thaiboy%20Digital%20top%20songs"
      },
      {
        "id": "pitpe-70-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Thaiboy%20Digital%20top%20songs"
      },
      {
        "id": "pitpe-70-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Thaiboy%20Digital%20top%20songs"
      },
      {
        "id": "pitpe-70-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Thaiboy%20Digital%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-71",
    "name": "Niko B",
    "tag": "UK",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Niko%20B&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Niko B is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-71-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Niko%20B%20top%20songs"
      },
      {
        "id": "pitpe-71-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Niko%20B%20top%20songs"
      },
      {
        "id": "pitpe-71-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Niko%20B%20top%20songs"
      },
      {
        "id": "pitpe-71-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Niko%20B%20top%20songs"
      },
      {
        "id": "pitpe-71-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Niko%20B%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-72",
    "name": "Skaiwater",
    "tag": "UK",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Skaiwater&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Skaiwater is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-72-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Skaiwater%20top%20songs"
      },
      {
        "id": "pitpe-72-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Skaiwater%20top%20songs"
      },
      {
        "id": "pitpe-72-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Skaiwater%20top%20songs"
      },
      {
        "id": "pitpe-72-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Skaiwater%20top%20songs"
      },
      {
        "id": "pitpe-72-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Skaiwater%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-73",
    "name": "Feng",
    "tag": "UK",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Feng&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Feng is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-73-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Feng%20top%20songs"
      },
      {
        "id": "pitpe-73-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Feng%20top%20songs"
      },
      {
        "id": "pitpe-73-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Feng%20top%20songs"
      },
      {
        "id": "pitpe-73-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Feng%20top%20songs"
      },
      {
        "id": "pitpe-73-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Feng%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-74",
    "name": "BXKS",
    "tag": "UK",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=BXKS&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "BXKS is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-74-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/BXKS%20top%20songs"
      },
      {
        "id": "pitpe-74-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/BXKS%20top%20songs"
      },
      {
        "id": "pitpe-74-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/BXKS%20top%20songs"
      },
      {
        "id": "pitpe-74-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/BXKS%20top%20songs"
      },
      {
        "id": "pitpe-74-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/BXKS%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-75",
    "name": "Chy Cartier",
    "tag": "UK",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Chy%20Cartier&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Chy Cartier is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-75-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Chy%20Cartier%20top%20songs"
      },
      {
        "id": "pitpe-75-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Chy%20Cartier%20top%20songs"
      },
      {
        "id": "pitpe-75-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Chy%20Cartier%20top%20songs"
      },
      {
        "id": "pitpe-75-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Chy%20Cartier%20top%20songs"
      },
      {
        "id": "pitpe-75-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Chy%20Cartier%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-76",
    "name": "Len Lucci",
    "tag": "UK",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Len%20Lucci&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Len Lucci is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-76-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Len%20Lucci%20top%20songs"
      },
      {
        "id": "pitpe-76-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Len%20Lucci%20top%20songs"
      },
      {
        "id": "pitpe-76-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Len%20Lucci%20top%20songs"
      },
      {
        "id": "pitpe-76-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Len%20Lucci%20top%20songs"
      },
      {
        "id": "pitpe-76-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Len%20Lucci%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-77",
    "name": "Phreshboyswag",
    "tag": "UK",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Phreshboyswag&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Phreshboyswag is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-77-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Phreshboyswag%20top%20songs"
      },
      {
        "id": "pitpe-77-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Phreshboyswag%20top%20songs"
      },
      {
        "id": "pitpe-77-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Phreshboyswag%20top%20songs"
      },
      {
        "id": "pitpe-77-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Phreshboyswag%20top%20songs"
      },
      {
        "id": "pitpe-77-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Phreshboyswag%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-78",
    "name": "Jawnino",
    "tag": "UK",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Jawnino&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Jawnino is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-78-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jawnino%20top%20songs"
      },
      {
        "id": "pitpe-78-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jawnino%20top%20songs"
      },
      {
        "id": "pitpe-78-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jawnino%20top%20songs"
      },
      {
        "id": "pitpe-78-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jawnino%20top%20songs"
      },
      {
        "id": "pitpe-78-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Jawnino%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-79",
    "name": "Young Eman",
    "tag": "UK",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Young%20Eman&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Young Eman is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-79-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Young%20Eman%20top%20songs"
      },
      {
        "id": "pitpe-79-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Young%20Eman%20top%20songs"
      },
      {
        "id": "pitpe-79-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Young%20Eman%20top%20songs"
      },
      {
        "id": "pitpe-79-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Young%20Eman%20top%20songs"
      },
      {
        "id": "pitpe-79-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Young%20Eman%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-80",
    "name": "Wraith9",
    "tag": "UK",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Wraith9&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Wraith9 is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-80-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Wraith9%20top%20songs"
      },
      {
        "id": "pitpe-80-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Wraith9%20top%20songs"
      },
      {
        "id": "pitpe-80-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Wraith9%20top%20songs"
      },
      {
        "id": "pitpe-80-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Wraith9%20top%20songs"
      },
      {
        "id": "pitpe-80-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Wraith9%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-81",
    "name": "Bktherula",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Bktherula&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Bktherula is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-81-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bktherula%20top%20songs"
      },
      {
        "id": "pitpe-81-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bktherula%20top%20songs"
      },
      {
        "id": "pitpe-81-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bktherula%20top%20songs"
      },
      {
        "id": "pitpe-81-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bktherula%20top%20songs"
      },
      {
        "id": "pitpe-81-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Bktherula%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-82",
    "name": "Molly Santana",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Molly%20Santana&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Molly Santana is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-82-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Molly%20Santana%20top%20songs"
      },
      {
        "id": "pitpe-82-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Molly%20Santana%20top%20songs"
      },
      {
        "id": "pitpe-82-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Molly%20Santana%20top%20songs"
      },
      {
        "id": "pitpe-82-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Molly%20Santana%20top%20songs"
      },
      {
        "id": "pitpe-82-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Molly%20Santana%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-83",
    "name": "Babyxsosa",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Babyxsosa&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Babyxsosa is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-83-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Babyxsosa%20top%20songs"
      },
      {
        "id": "pitpe-83-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Babyxsosa%20top%20songs"
      },
      {
        "id": "pitpe-83-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Babyxsosa%20top%20songs"
      },
      {
        "id": "pitpe-83-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Babyxsosa%20top%20songs"
      },
      {
        "id": "pitpe-83-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Babyxsosa%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-84",
    "name": "Karrahbooo",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Karrahbooo&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Karrahbooo is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-84-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Karrahbooo%20top%20songs"
      },
      {
        "id": "pitpe-84-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Karrahbooo%20top%20songs"
      },
      {
        "id": "pitpe-84-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Karrahbooo%20top%20songs"
      },
      {
        "id": "pitpe-84-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Karrahbooo%20top%20songs"
      },
      {
        "id": "pitpe-84-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Karrahbooo%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-85",
    "name": "TiaCorine",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=TiaCorine&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "TiaCorine is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-85-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/TiaCorine%20top%20songs"
      },
      {
        "id": "pitpe-85-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/TiaCorine%20top%20songs"
      },
      {
        "id": "pitpe-85-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/TiaCorine%20top%20songs"
      },
      {
        "id": "pitpe-85-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/TiaCorine%20top%20songs"
      },
      {
        "id": "pitpe-85-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/TiaCorine%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-86",
    "name": "Rico Nasty",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Rico%20Nasty&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Rico Nasty is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-86-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Nasty%20top%20songs"
      },
      {
        "id": "pitpe-86-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Nasty%20top%20songs"
      },
      {
        "id": "pitpe-86-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Nasty%20top%20songs"
      },
      {
        "id": "pitpe-86-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Nasty%20top%20songs"
      },
      {
        "id": "pitpe-86-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Nasty%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-87",
    "name": "Flo Milli",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Flo%20Milli&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Flo Milli is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-87-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Flo%20Milli%20top%20songs"
      },
      {
        "id": "pitpe-87-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Flo%20Milli%20top%20songs"
      },
      {
        "id": "pitpe-87-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Flo%20Milli%20top%20songs"
      },
      {
        "id": "pitpe-87-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Flo%20Milli%20top%20songs"
      },
      {
        "id": "pitpe-87-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Flo%20Milli%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-88",
    "name": "Ayesha Erotica",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Ayesha%20Erotica&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Ayesha Erotica is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-88-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ayesha%20Erotica%20top%20songs"
      },
      {
        "id": "pitpe-88-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ayesha%20Erotica%20top%20songs"
      },
      {
        "id": "pitpe-88-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ayesha%20Erotica%20top%20songs"
      },
      {
        "id": "pitpe-88-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ayesha%20Erotica%20top%20songs"
      },
      {
        "id": "pitpe-88-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Ayesha%20Erotica%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-89",
    "name": "Che Noir",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Che%20Noir&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Che Noir is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-89-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20Noir%20top%20songs"
      },
      {
        "id": "pitpe-89-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20Noir%20top%20songs"
      },
      {
        "id": "pitpe-89-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20Noir%20top%20songs"
      },
      {
        "id": "pitpe-89-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20Noir%20top%20songs"
      },
      {
        "id": "pitpe-89-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20Noir%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-90",
    "name": "Sa-Roc",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Sa-Roc&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Sa-Roc is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-90-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Sa-Roc%20top%20songs"
      },
      {
        "id": "pitpe-90-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Sa-Roc%20top%20songs"
      },
      {
        "id": "pitpe-90-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Sa-Roc%20top%20songs"
      },
      {
        "id": "pitpe-90-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Sa-Roc%20top%20songs"
      },
      {
        "id": "pitpe-90-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Sa-Roc%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-91",
    "name": "Moor Mother",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Moor%20Mother&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Moor Mother is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-91-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Moor%20Mother%20top%20songs"
      },
      {
        "id": "pitpe-91-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Moor%20Mother%20top%20songs"
      },
      {
        "id": "pitpe-91-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Moor%20Mother%20top%20songs"
      },
      {
        "id": "pitpe-91-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Moor%20Mother%20top%20songs"
      },
      {
        "id": "pitpe-91-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Moor%20Mother%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-92",
    "name": "STAR BANDZ",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=STAR%20BANDZ&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "STAR BANDZ is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-92-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/STAR%20BANDZ%20top%20songs"
      },
      {
        "id": "pitpe-92-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/STAR%20BANDZ%20top%20songs"
      },
      {
        "id": "pitpe-92-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/STAR%20BANDZ%20top%20songs"
      },
      {
        "id": "pitpe-92-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/STAR%20BANDZ%20top%20songs"
      },
      {
        "id": "pitpe-92-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/STAR%20BANDZ%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-93",
    "name": "Monaleo",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Monaleo&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Monaleo is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-93-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Monaleo%20top%20songs"
      },
      {
        "id": "pitpe-93-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Monaleo%20top%20songs"
      },
      {
        "id": "pitpe-93-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Monaleo%20top%20songs"
      },
      {
        "id": "pitpe-93-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Monaleo%20top%20songs"
      },
      {
        "id": "pitpe-93-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Monaleo%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-94",
    "name": "Armani Caesar",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Armani%20Caesar&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Armani Caesar is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-94-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Armani%20Caesar%20top%20songs"
      },
      {
        "id": "pitpe-94-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Armani%20Caesar%20top%20songs"
      },
      {
        "id": "pitpe-94-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Armani%20Caesar%20top%20songs"
      },
      {
        "id": "pitpe-94-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Armani%20Caesar%20top%20songs"
      },
      {
        "id": "pitpe-94-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Armani%20Caesar%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-95",
    "name": "Lakeyah",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Lakeyah&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Lakeyah is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-95-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lakeyah%20top%20songs"
      },
      {
        "id": "pitpe-95-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lakeyah%20top%20songs"
      },
      {
        "id": "pitpe-95-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lakeyah%20top%20songs"
      },
      {
        "id": "pitpe-95-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lakeyah%20top%20songs"
      },
      {
        "id": "pitpe-95-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lakeyah%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-96",
    "name": "Baby Tate",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Baby%20Tate&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Baby Tate is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-96-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Baby%20Tate%20top%20songs"
      },
      {
        "id": "pitpe-96-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Baby%20Tate%20top%20songs"
      },
      {
        "id": "pitpe-96-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Baby%20Tate%20top%20songs"
      },
      {
        "id": "pitpe-96-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Baby%20Tate%20top%20songs"
      },
      {
        "id": "pitpe-96-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Baby%20Tate%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-97",
    "name": "Kash Doll",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Kash%20Doll&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Kash Doll is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-97-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Kash%20Doll%20top%20songs"
      },
      {
        "id": "pitpe-97-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Kash%20Doll%20top%20songs"
      },
      {
        "id": "pitpe-97-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Kash%20Doll%20top%20songs"
      },
      {
        "id": "pitpe-97-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Kash%20Doll%20top%20songs"
      },
      {
        "id": "pitpe-97-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Kash%20Doll%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-98",
    "name": "Leikeli47",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Leikeli47&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Leikeli47 is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-98-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Leikeli47%20top%20songs"
      },
      {
        "id": "pitpe-98-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Leikeli47%20top%20songs"
      },
      {
        "id": "pitpe-98-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Leikeli47%20top%20songs"
      },
      {
        "id": "pitpe-98-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Leikeli47%20top%20songs"
      },
      {
        "id": "pitpe-98-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Leikeli47%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-99",
    "name": "Chika",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · ALTERNATIVE",
    "image": "https://ui-avatars.com/api/?name=Chika&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Chika is an artist associated with the underground rap · alternative scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-99-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Chika%20top%20songs"
      },
      {
        "id": "pitpe-99-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Chika%20top%20songs"
      },
      {
        "id": "pitpe-99-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Chika%20top%20songs"
      },
      {
        "id": "pitpe-99-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Chika%20top%20songs"
      },
      {
        "id": "pitpe-99-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Chika%20top%20songs"
      }
    ]
  },
  {
    "id": "pitpe-artist-100",
    "name": "Lil Uzi Vert",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Lil%20Uzi%20Vert&background=111111&color=eeeeee&size=512&bold=true",
    "bio": "Lil Uzi Vert is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-100-1",
        "title": "Find popular song 1",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Uzi%20Vert%20top%20songs"
      },
      {
        "id": "pitpe-100-2",
        "title": "Find popular song 2",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Uzi%20Vert%20top%20songs"
      },
      {
        "id": "pitpe-100-3",
        "title": "Find popular song 3",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Uzi%20Vert%20top%20songs"
      },
      {
        "id": "pitpe-100-4",
        "title": "Find popular song 4",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Uzi%20Vert%20top%20songs"
      },
      {
        "id": "pitpe-100-5",
        "title": "Find popular song 5",
        "album": "Spotify search — verify track title",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Uzi%20Vert%20top%20songs"
      }
    ]
  }
];

const STORE = "pitpe-data-v2-100";
function loadData() {
  try { const v = JSON.parse(localStorage.getItem(STORE)); if (v?.artists) return v; } catch {}
  return { artists: starterArtists };
}
function saveData(data) { localStorage.setItem(STORE, JSON.stringify(data)); }

function App() {
  const [data, setData] = useState(loadData);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(null);
  const [admin, setAdmin] = useState(false);
  const [logged, setLogged] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({name:"",tag:"",genre:"",image:"",bio:"",track:"",album:"",streams:"",url:""});
  const [password, setPassword] = useState("");

  const artists = data.artists;
  const filtered = useMemo(() => artists.filter(a => `${a.name} ${a.tag} ${a.genre}`.toLowerCase().includes(query.toLowerCase())), [artists, query]);
  const allTracks = artists.flatMap(a => a.tracks.map(t => ({...t, artist:a.name})));
  const ranked = [...allTracks].filter(t => Number(t.streams) > 0).sort((a,b) => Number(b.streams)-Number(a.streams)).slice(0,8);

  function update(next) { setData(next); saveData(next); }
  function openNew() { setEditing("new"); setForm({name:"",tag:"",genre:"",image:"",bio:"",track:"",album:"",streams:"",url:""}); }
  function openEdit(a) { setEditing(a.id); setForm({name:a.name,tag:a.tag,genre:a.genre,image:a.image,bio:a.bio,track:a.tracks?.[0]?.title || "",album:a.tracks?.[0]?.album || "",streams:a.tracks?.[0]?.streams || "",url:a.tracks?.[0]?.url || ""}); }
  function saveArtist(e) {
    e.preventDefault();
    const track = form.track.trim() ? [{id: editing === "new" ? crypto.randomUUID() : (artists.find(a=>a.id===editing)?.tracks?.[0]?.id || crypto.randomUUID()), title:form.track, album:form.album, streams:form.streams, url:form.url}] : [];
    const item = {id: editing === "new" ? crypto.randomUUID() : editing, name:form.name, tag:form.tag, genre:form.genre, image:form.image, bio:form.bio, tracks:track};
    const next = editing === "new" ? {...data, artists:[...artists,item]} : {...data, artists:artists.map(a=>a.id===editing ? item : a)};
    update(next); setEditing(null);
  }
  function deleteArtist(id) { if (confirm("Delete this artist and their tracks?")) update({...data, artists:artists.filter(a=>a.id!==id)}); }
  function login(e) { e.preventDefault(); if (password === (localStorage.getItem("pitpe-admin-password") || "pitpe-change-me")) { setLogged(true); setPassword(""); } else alert("Incorrect password."); }
  function setAdminPassword() { const p = prompt("Set a new demo admin password (at least 10 characters):"); if (p && p.length >= 10) { localStorage.setItem("pitpe-admin-password",p); alert("Password changed in this browser."); } else if (p) alert("Password must be at least 10 characters."); }

  return <div className="app">
    <header className="topbar">
      <a className="logo" href="#" onClick={()=>{setAdmin(false);setActive(null)}}>PITPE<span>®</span></a>
      <nav className={mobileMenu?"nav open":"nav"}>
        <a href="#artists" onClick={()=>setMobileMenu(false)}>ARTISTS</a><a href="#charts" onClick={()=>setMobileMenu(false)}>CHARTS</a><a href="#about" onClick={()=>setMobileMenu(false)}>ABOUT</a>
      </nav>
      <div className="header-right"><span className="status"><i/> GLOBAL UNDERGROUND INDEX</span><button className="icon-btn mobile-toggle" onClick={()=>setMobileMenu(!mobileMenu)}>{mobileMenu?<X/>:<Menu/>}</button><button className="admin-link" onClick={()=>{setAdmin(true);setActive(null)}}>ADMIN <ArrowUpRight size={14}/></button></div>
    </header>

    {admin ? <main className="admin-page">
      <div className="admin-head"><div><div className="eyebrow">PITPE / CONTROL ROOM</div><h1>ADMIN<span>ISTRATION</span></h1></div><button className="outline-btn" onClick={()=>{setAdmin(false);setLogged(false)}}>BACK TO SITE ↗</button></div>
      {!logged ? <form className="login-box" onSubmit={login}><LockKeyhole size={24}/><h2>RESTRICTED ACCESS</h2><p>Enter your admin password to manage the directory.</p><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Admin password" autoComplete="current-password"/><button className="solid-btn">ENTER CONTROL ROOM</button><small>Demo password: <b>pitpe-change-me</b>. Change it after first login.</small></form> :
      <><div className="admin-toolbar"><div><span className="eyebrow">DATABASE OVERVIEW</span><h2>{artists.length} ARTISTS <span>/ {allTracks.length} TRACKS</span></h2></div><div className="toolbar-actions"><button className="outline-btn" onClick={setAdminPassword}>CHANGE PASSWORD</button><button className="solid-btn" onClick={openNew}><Plus size={16}/> ADD ARTIST</button><button className="icon-btn" title="Log out" onClick={()=>setLogged(false)}><LogOut/></button></div></div>
      {editing && <form className="editor" onSubmit={saveArtist}><div className="editor-head"><h3>{editing==="new"?"ADD NEW ARTIST":"EDIT ARTIST"}</h3><button type="button" className="icon-btn" onClick={()=>setEditing(null)}><X/></button></div><div className="form-grid">
        {[["name","Artist name"],["tag","Location / country"],["genre","Genre / tags"],["image","Image URL"],["track","Featured track"],["album","Album / project"],["streams","Stream count (number)"],["url","Listen URL"]].map(([key,label])=><label key={key}>{label}<input required={["name","tag","genre"].includes(key)} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} placeholder={label}/></label>)}
        <label className="wide">Artist bio<textarea value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})} rows="3"/></label>
      </div><div className="editor-actions"><button type="button" className="outline-btn" onClick={()=>setEditing(null)}>CANCEL</button><button className="solid-btn">SAVE ARTIST</button></div></form>}
      <div className="admin-list">{artists.map(a=><div className="admin-row" key={a.id}><img src={a.image} alt=""/><div className="admin-artist"><b>{a.name}</b><small>{a.tag} · {a.genre}</small></div><span className="track-count">{a.tracks.length} TRACKS</span><button className="icon-btn" onClick={()=>openEdit(a)}><Pencil size={16}/></button><button className="icon-btn danger" onClick={()=>deleteArtist(a.id)}><Trash2 size={16}/></button></div>)}</div>
      <p className="admin-note">DEMO STORAGE: Changes are saved only in this browser using localStorage. This is not a secure production admin system.</p></>}
    </main> : active ? <main className="artist-detail">
      <button className="back-link" onClick={()=>setActive(null)}>← BACK TO INDEX</button><div className="detail-grid"><div className="detail-image"><img src={active.image} alt={active.name}/><span className="image-stamp">PITPE / ARTIST FILE</span></div><div className="detail-info"><div className="eyebrow">{active.tag} / ARTIST PROFILE</div><h1>{active.name}</h1><div className="genre">{active.genre}</div><p>{active.bio}</p><div className="detail-tracks"><div className="section-kicker">TOP TRACK DISCOVERY <span>({active.tracks.length})</span></div>{active.tracks.map((t,i)=><div className="track-row" key={t.id}><span className="track-no">0{i+1}</span><div><b>{t.title}</b><small>{t.album}</small></div><span className="stream-value">{Number(t.streams)>0?Number(t.streams).toLocaleString()+" streams":"STREAM DATA N/A"}</span><a href={t.url || "#"} target="_blank" rel="noreferrer" className="play-link">OPEN ↗</a></div>)}</div></div></div>
    </main> : <>
      <section className="hero"><div className="hero-mark">P/</div><div className="hero-copy"><div className="eyebrow"><Globe2 size={13}/> INDEPENDENT MUSIC ARCHIVE — WORLDWIDE</div><h1>UNDERGROUND<br/><em>IS NOT</em> DEAD<span>.</span></h1><p>A living index of underground rap, new sounds<br className="desktop-only"/> and artists moving culture forward.</p><a href="#artists" className="hero-cta">EXPLORE THE INDEX <ArrowUpRight size={17}/></a></div><div className="hero-side"><span>VOL. 001</span><span>EST. 2026</span><span>NO RULES / NO GENRE LIMITS</span></div><div className="hero-bottom"><span>SCROLL TO DISCOVER ↓</span><span>HIP-HOP / RAP / EXPERIMENTAL</span></div></section>

      <section className="ticker"><div>NO MAINSTREAM FILTER <b>✳</b> GLOBAL UNDERGROUND <b>✳</b> NEW WAVE FOREVER <b>✳</b> NO MAINSTREAM FILTER <b>✳</b> GLOBAL UNDERGROUND <b>✳</b></div></section>
      <section id="artists" className="section artists-section"><div className="section-heading"><div><div className="eyebrow">01 / THE DIRECTORY</div><h2>ARTIST<span> INDEX</span></h2></div><div className="artist-count">{String(artists.length).padStart(2,"0")} ARTISTS / WORLDWIDE</div></div>
        <div className="search-wrap"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="SEARCH ARTIST, LOCATION, SOUND..."/><span>⌕</span></div>
        <div className="artist-grid">{filtered.map((a,i)=><button className="artist-card" key={a.id} onClick={()=>setActive(a)}><div className="artist-photo"><img src={a.image} alt={a.name} loading="lazy"/><span className="card-number">PITPE / {String(i+1).padStart(2,"0")}</span><span className="card-arrow"><ArrowUpRight/></span></div><div className="artist-meta"><div><h3>{a.name}</h3><p>{a.tag}</p></div><span>{a.genre}</span></div></button>)}</div>
        {filtered.length===0 && <div className="empty">NO ARTISTS FOUND — TRY ANOTHER SEARCH.</div>}
      </section>
      <section id="charts" className="section charts-section"><div className="section-heading"><div><div className="eyebrow">02 / MOST PLAYED</div><h2>STREAM<span> CHART</span></h2></div><div className="artist-count">EDITORIAL RANKING</div></div>
        {ranked.length ? <div className="chart-list">{ranked.map((t,i)=><div className="chart-row" key={t.id}><span className="chart-rank">{String(i+1).padStart(2,"0")}</span><div className="chart-track"><b>{t.title}</b><small>{t.artist}</small></div><span className="chart-streams">{Number(t.streams).toLocaleString()}</span><a href={t.url||"#"} target="_blank" rel="noreferrer">LISTEN ↗</a></div>)}</div> : <div className="chart-empty"><Disc3 size={28}/><div><b>CHART DATA AWAITING INPUT</b><p>Verified stream counts will appear here once added through the admin dashboard.</p></div></div>}
        <p className="data-note">Stream counts are not invented. Add verified figures and source details in the admin panel.</p>
      </section>
      <section id="about" className="about-section"><div className="eyebrow">03 / ABOUT PITPE</div><h2>BUILT FOR THE<br/><em>OUTSIDE</em> SOUND.</h2><p>PITPE documents the artists, tracks and movements shaping underground rap around the world. No gatekeeping. Just discovery.</p><span className="about-sign">PITPE® — 2026</span></section>
    </>}
    <footer><a className="logo" href="#">PITPE<span>®</span></a><span>UNDERGROUND IS NOT DEAD.</span><span>© 2026 PITPE — INDEPENDENT MUSIC INDEX</span></footer>
  </div>;
}
createRoot(document.getElementById("root")).render(<App/>);
