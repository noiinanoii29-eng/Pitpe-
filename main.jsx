import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, ArrowUpRight, Menu, X, LockKeyhole, Plus, Trash2, Pencil, LogOut, Disc3, Radio, Globe2 } from "lucide-react";
import "./style.css";

function ArtistPhoto({ name, fallback, alt, className, loading = "lazy", enabled = false }) {
  const [src, setSrc] = useState(fallback);
  useEffect(() => {
    let cancelled = false;
    if (!enabled || !name) { setSrc(fallback); return () => { cancelled = true; }; }
    const page = encodeURIComponent(String(name).trim().replace(/\s+/g, "_"));
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${page}`, { headers: { Accept: "application/json" } })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => { if (!cancelled && data?.thumbnail?.source) setSrc(data.thumbnail.source); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [name, fallback, enabled]);
  return <img src={src || fallback} alt={alt || name || "Artist"} className={className} loading={loading} onError={() => setSrc(fallback)} />;
}

const starterArtists = [
  {
    "id": "pitpe-artist-1",
    "name": "Playboi Carti",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Playboi%20Carti&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Playboi Carti is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-1-verified-1",
        "title": "Timeless (feat. Playboi Carti)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Playboi%20Carti%20Timeless%20%28feat.%20Playboi%20Carti%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Playboi%20Carti%20Timeless%20%28feat.%20Playboi%20Carti%29",
        "verified": true
      },
      {
        "id": "pitpe-artist-1-verified-2",
        "title": "FE!N (feat. Playboi Carti)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Playboi%20Carti%20FE%21N%20%28feat.%20Playboi%20Carti%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Playboi%20Carti%20FE%21N%20%28feat.%20Playboi%20Carti%29",
        "verified": true
      },
      {
        "id": "pitpe-artist-1-verified-3",
        "title": "Popular (with Playboi Carti & Madonna)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Playboi%20Carti%20Popular%20%28with%20Playboi%20Carti%20%26%20Madonna%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Playboi%20Carti%20Popular%20%28with%20Playboi%20Carti%20%26%20Madonna%29",
        "verified": true
      },
      {
        "id": "pitpe-artist-1-verified-4",
        "title": "Magnolia",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Playboi%20Carti%20Magnolia",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Playboi%20Carti%20Magnolia",
        "verified": true
      },
      {
        "id": "pitpe-artist-1-verified-5",
        "title": "Sky",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Playboi%20Carti%20Sky",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Playboi%20Carti%20Sky",
        "verified": true
      }
    ]
  },
  {
    "id": "pitpe-artist-2",
    "name": "Yeat",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Yeat&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Yeat is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-2-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Yeat%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Yeat%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-3",
    "name": "Ken Carson",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Ken%20Carson&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Ken Carson is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-3-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Ken%20Carson%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Ken%20Carson%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-4",
    "name": "Destroy Lonely",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Destroy%20Lonely&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Destroy Lonely is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-4-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Destroy%20Lonely%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Destroy%20Lonely%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-5",
    "name": "Lazer Dim 700",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Lazer%20Dim%20700&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Lazer Dim 700 is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-5-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Lazer%20Dim%20700%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lazer%20Dim%20700%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-6",
    "name": "Glokk40Spaz",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Glokk40Spaz&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Glokk40Spaz is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-6-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Glokk40Spaz%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Glokk40Spaz%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-7",
    "name": "OsamaSon",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=OsamaSon&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "OsamaSon is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-7-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/OsamaSon%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=OsamaSon%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-8",
    "name": "Nettspend",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Nettspend&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Nettspend is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-8-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Nettspend%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Nettspend%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-9",
    "name": "xaviersobased",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=xaviersobased&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "xaviersobased is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-9-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/xaviersobased%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=xaviersobased%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-10",
    "name": "Che",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Che&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Che is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-10-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Che%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-11",
    "name": "Slayr",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Slayr&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Slayr is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-11-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Slayr%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Slayr%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-12",
    "name": "Hardrock",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Hardrock&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Hardrock is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-12-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Hardrock%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Hardrock%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-13",
    "name": "Tana",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Tana&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Tana is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-13-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Tana%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Tana%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-14",
    "name": "Summrs",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Summrs&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Summrs is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-14-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Summrs%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Summrs%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-15",
    "name": "Autumn!",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Autumn%21&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Autumn! is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-15-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Autumn%21%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Autumn%21%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-16",
    "name": "KanKan",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=KanKan&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "KanKan is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-16-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/KanKan%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=KanKan%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-17",
    "name": "SoFaygo",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=SoFaygo&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "SoFaygo is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-17-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/SoFaygo%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=SoFaygo%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-18",
    "name": "SSGKobe",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=SSGKobe&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "SSGKobe is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-18-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/SSGKobe%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=SSGKobe%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-19",
    "name": "Dom Corleo",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Dom%20Corleo&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Dom Corleo is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-19-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Dom%20Corleo%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Dom%20Corleo%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-20",
    "name": "Duwap Kaine",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Duwap%20Kaine&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Duwap Kaine is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-20-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Duwap%20Kaine%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Duwap%20Kaine%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-21",
    "name": "Lucki",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Lucki&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Lucki is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-21-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Lucki%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lucki%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-22",
    "name": "Lil B",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Lil%20B&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Lil B is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-22-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20B%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lil%20B%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-23",
    "name": "Black Kray",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Black%20Kray&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Black Kray is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-23-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Black%20Kray%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Black%20Kray%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-24",
    "name": "SpaceGhostPurrp",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=SpaceGhostPurrp&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "SpaceGhostPurrp is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-24-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/SpaceGhostPurrp%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=SpaceGhostPurrp%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-25",
    "name": "Hi-C",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Hi-C&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Hi-C is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-25-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Hi-C%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Hi-C%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-26",
    "name": "2hollis",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=2hollis&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "2hollis is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-26-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/2hollis%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=2hollis%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-27",
    "name": "Frost Children",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Frost%20Children&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Frost Children is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-27-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Frost%20Children%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Frost%20Children%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-28",
    "name": "Bloodz Boi",
    "tag": "CHINA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Bloodz%20Boi&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Bloodz Boi is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-28-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Bloodz%20Boi%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Bloodz%20Boi%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-29",
    "name": "Billionhappy",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Billionhappy&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Billionhappy is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-29-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Billionhappy%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Billionhappy%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-30",
    "name": "Jackzebra",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Jackzebra&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Jackzebra is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-30-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Jackzebra%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Jackzebra%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-31",
    "name": "Keith Ape",
    "tag": "SOUTH KOREA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Keith%20Ape&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Keith Ape is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-31-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Keith%20Ape%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Keith%20Ape%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-32",
    "name": "Yung Hurn",
    "tag": "AUSTRIA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Yung%20Hurn&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Yung Hurn is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-32-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Hurn%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Yung%20Hurn%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-33",
    "name": "Eric Reprid",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Eric%20Reprid&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Eric Reprid is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-33-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Eric%20Reprid%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Eric%20Reprid%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-34",
    "name": "AgusFortnite2008",
    "tag": "ARGENTINA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=AgusFortnite2008&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "AgusFortnite2008 is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-34-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/AgusFortnite2008%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=AgusFortnite2008%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-35",
    "name": "Stiffy",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Stiffy&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Stiffy is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-35-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Stiffy%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Stiffy%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-36",
    "name": "Illslick",
    "tag": "THAILAND",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Illslick&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Illslick is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-36-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Illslick%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Illslick%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-37",
    "name": "Youngohm",
    "tag": "THAILAND",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=Youngohm&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Youngohm is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-37-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Youngohm%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Youngohm%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-38",
    "name": "Nine Vicious",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Nine%20Vicious&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Nine Vicious is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-38-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Nine%20Vicious%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Nine%20Vicious%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-39",
    "name": "Tony Shhnow",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Tony%20Shhnow&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Tony Shhnow is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-39-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Tony%20Shhnow%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Tony%20Shhnow%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-40",
    "name": "Diorvsyou",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=Diorvsyou&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Diorvsyou is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-40-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Diorvsyou%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Diorvsyou%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-41",
    "name": "King Von",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=King%20Von&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "King Von is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-41-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/King%20Von%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=King%20Von%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-42",
    "name": "Foolio",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Foolio&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Foolio is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-42-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Foolio%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Foolio%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-43",
    "name": "YNW Melly",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=YNW%20Melly&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "YNW Melly is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-43-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/YNW%20Melly%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=YNW%20Melly%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-44",
    "name": "Lil Loaded",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Lil%20Loaded&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Lil Loaded is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-44-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Loaded%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lil%20Loaded%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-45",
    "name": "Polo Perks",
    "tag": "USA",
    "genre": "PLUGGNB · CLOUD RAP",
    "image": "https://ui-avatars.com/api/?name=Polo%20Perks&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Polo Perks is an artist associated with the pluggnb · cloud rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-45-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Polo%20Perks%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Polo%20Perks%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-46",
    "name": "BabyTron",
    "tag": "USA",
    "genre": "ALTERNATIVE HIP-HOP",
    "image": "https://ui-avatars.com/api/?name=BabyTron&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "BabyTron is an artist associated with the alternative hip-hop scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-46-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/BabyTron%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=BabyTron%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-47",
    "name": "Veeze",
    "tag": "USA",
    "genre": "DRILL · STREET RAP",
    "image": "https://ui-avatars.com/api/?name=Veeze&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Veeze is an artist associated with the drill · street rap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-47-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Veeze%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Veeze%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-48",
    "name": "Sada Baby",
    "tag": "USA",
    "genre": "CLOUD RAP · EXPERIMENTAL",
    "image": "https://ui-avatars.com/api/?name=Sada%20Baby&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Sada Baby is an artist associated with the cloud rap · experimental scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-48-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Sada%20Baby%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Sada%20Baby%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-49",
    "name": "VonOff1700",
    "tag": "USA",
    "genre": "UNDERGROUND RAP · TRAP",
    "image": "https://ui-avatars.com/api/?name=VonOff1700&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "VonOff1700 is an artist associated with the underground rap · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-49-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/VonOff1700%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=VonOff1700%20top%20songs",
        "verified": false
      }
    ]
  },
  {
    "id": "pitpe-artist-50",
    "name": "Nino Paid",
    "tag": "USA",
    "genre": "RAGE · TRAP",
    "image": "https://ui-avatars.com/api/?name=Nino%20Paid&background=111111&color=eeeeee&size=512&bold=true",,
    "photoLookup": true
    "bio": "Nino Paid is an artist associated with the rage · trap scene. This profile is a PITPE directory entry; biography details should be verified before publication.",
    "tracks": [
      {
        "id": "pitpe-artist-50-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Nino%20Paid%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Nino%20Paid%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-51-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Juice%20WRLD%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Juice%20WRLD%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-52-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/XXXTENTACION%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=XXXTENTACION%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-53-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Peep%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lil%20Peep%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-54-verified-1",
        "title": "Fuck Love",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Trippie%20Redd%20Fuck%20Love",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Trippie%20Redd%20Fuck%20Love",
        "verified": true
      },
      {
        "id": "pitpe-artist-54-verified-2",
        "title": "Miss The Rage",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Trippie%20Redd%20Miss%20The%20Rage",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Trippie%20Redd%20Miss%20The%20Rage",
        "verified": true
      },
      {
        "id": "pitpe-artist-54-verified-3",
        "title": "Taking A Walk",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Trippie%20Redd%20Taking%20A%20Walk",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Trippie%20Redd%20Taking%20A%20Walk",
        "verified": true
      },
      {
        "id": "pitpe-artist-54-verified-4",
        "title": "Dark Knight Dummo (feat. Travis Scott)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Trippie%20Redd%20Dark%20Knight%20Dummo%20%28feat.%20Travis%20Scott%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Trippie%20Redd%20Dark%20Knight%20Dummo%20%28feat.%20Travis%20Scott%29",
        "verified": true
      },
      {
        "id": "pitpe-artist-54-verified-5",
        "title": "1400 / 999 Freestyle (feat. Juice WRLD)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Trippie%20Redd%201400%20/%20999%20Freestyle%20%28feat.%20Juice%20WRLD%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Trippie%20Redd%201400%20/%20999%20Freestyle%20%28feat.%20Juice%20WRLD%29",
        "verified": true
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
        "id": "pitpe-artist-55-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Bans%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Yung%20Bans%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-56-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Tracy%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lil%20Tracy%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-57-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Wicca%20Phase%20Springs%20Eternal%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Wicca%20Phase%20Springs%20Eternal%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-58-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/nothing%2Cnowhere.%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=nothing%2Cnowhere.%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-59-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Guardin%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Guardin%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-60-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/shinigami%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=shinigami%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-61-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Fakemink%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Fakemink%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-62-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/EsDeeKid%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=EsDeeKid%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-63-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Lancey%20Foux%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lancey%20Foux%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-64-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/FIMIGUERRERO%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=FIMIGUERRERO%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-65-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Ace%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Rico%20Ace%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-66-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Jim%20Legxacy%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Jim%20Legxacy%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-67-verified-1",
        "title": "Ginseng Strip 2002",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Lean%20Ginseng%20Strip%202002",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Yung%20Lean%20Ginseng%20Strip%202002",
        "verified": true
      },
      {
        "id": "pitpe-artist-67-verified-2",
        "title": "STORM II",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Lean%20STORM%20II",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Yung%20Lean%20STORM%20II",
        "verified": true
      },
      {
        "id": "pitpe-artist-67-verified-3",
        "title": "Kyoto",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Lean%20Kyoto",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Yung%20Lean%20Kyoto",
        "verified": true
      },
      {
        "id": "pitpe-artist-67-verified-4",
        "title": "Agony",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Lean%20Agony",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Yung%20Lean%20Agony",
        "verified": true
      },
      {
        "id": "pitpe-artist-67-verified-5",
        "title": "PARASAIL (feat. Yung Lean & Dave Chappelle)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Yung%20Lean%20PARASAIL%20%28feat.%20Yung%20Lean%20%26%20Dave%20Chappelle%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Yung%20Lean%20PARASAIL%20%28feat.%20Yung%20Lean%20%26%20Dave%20Chappelle%29",
        "verified": true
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
        "id": "pitpe-artist-68-verified-1",
        "title": "Be Nice 2 Me",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Bladee%20Be%20Nice%202%20Me",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Bladee%20Be%20Nice%202%20Me",
        "verified": true
      },
      {
        "id": "pitpe-artist-68-verified-2",
        "title": "Girls Just Want to Have Fun",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Bladee%20Girls%20Just%20Want%20to%20Have%20Fun",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Bladee%20Girls%20Just%20Want%20to%20Have%20Fun",
        "verified": true
      },
      {
        "id": "pitpe-artist-68-verified-3",
        "title": "Western Union",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Bladee%20Western%20Union",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Bladee%20Western%20Union",
        "verified": true
      },
      {
        "id": "pitpe-artist-68-verified-4",
        "title": "Hennessy & Sailor Moon",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Bladee%20Hennessy%20%26%20Sailor%20Moon",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Bladee%20Hennessy%20%26%20Sailor%20Moon",
        "verified": true
      },
      {
        "id": "pitpe-artist-68-verified-5",
        "title": "Reality Surf",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Bladee%20Reality%20Surf",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Bladee%20Reality%20Surf",
        "verified": true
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
        "id": "pitpe-artist-69-verified-1",
        "title": "Girls Just Want to Have Fun",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Ecco2k%20Girls%20Just%20Want%20to%20Have%20Fun",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Ecco2k%20Girls%20Just%20Want%20to%20Have%20Fun",
        "verified": true
      },
      {
        "id": "pitpe-artist-69-verified-2",
        "title": "Western Union",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Ecco2k%20Western%20Union",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Ecco2k%20Western%20Union",
        "verified": true
      },
      {
        "id": "pitpe-artist-69-verified-3",
        "title": "Peroxide",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Ecco2k%20Peroxide",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Ecco2k%20Peroxide",
        "verified": true
      },
      {
        "id": "pitpe-artist-69-verified-4",
        "title": "Obedient",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Ecco2k%20Obedient",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Ecco2k%20Obedient",
        "verified": true
      },
      {
        "id": "pitpe-artist-69-verified-5",
        "title": "The Flag is Raised",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Ecco2k%20The%20Flag%20is%20Raised",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Ecco2k%20The%20Flag%20is%20Raised",
        "verified": true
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
        "id": "pitpe-artist-70-verified-1",
        "title": "Western Union",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Thaiboy%20Digital%20Western%20Union",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Thaiboy%20Digital%20Western%20Union",
        "verified": true
      },
      {
        "id": "pitpe-artist-70-verified-2",
        "title": "Side by Side",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Thaiboy%20Digital%20Side%20by%20Side",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Thaiboy%20Digital%20Side%20by%20Side",
        "verified": true
      },
      {
        "id": "pitpe-artist-70-verified-3",
        "title": "Diamonds",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Thaiboy%20Digital%20Diamonds",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Thaiboy%20Digital%20Diamonds",
        "verified": true
      },
      {
        "id": "pitpe-artist-70-verified-4",
        "title": "Victim",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Thaiboy%20Digital%20Victim",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Thaiboy%20Digital%20Victim",
        "verified": true
      },
      {
        "id": "pitpe-artist-70-verified-5",
        "title": "1:1",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Thaiboy%20Digital%201%3A1",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Thaiboy%20Digital%201%3A1",
        "verified": true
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
        "id": "pitpe-artist-71-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Niko%20B%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Niko%20B%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-72-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Skaiwater%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Skaiwater%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-73-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Feng%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Feng%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-74-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/BXKS%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=BXKS%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-75-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Chy%20Cartier%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Chy%20Cartier%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-76-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Len%20Lucci%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Len%20Lucci%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-77-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Phreshboyswag%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Phreshboyswag%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-78-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Jawnino%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Jawnino%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-79-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Young%20Eman%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Young%20Eman%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-80-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Wraith9%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Wraith9%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-81-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Bktherula%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Bktherula%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-82-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Molly%20Santana%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Molly%20Santana%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-83-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Babyxsosa%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Babyxsosa%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-84-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Karrahbooo%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Karrahbooo%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-85-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/TiaCorine%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=TiaCorine%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-86-verified-1",
        "title": "Tia Tamera (feat. Rico Nasty)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Nasty%20Tia%20Tamera%20%28feat.%20Rico%20Nasty%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Rico%20Nasty%20Tia%20Tamera%20%28feat.%20Rico%20Nasty%29",
        "verified": true
      },
      {
        "id": "pitpe-artist-86-verified-2",
        "title": "SHOOTING STAR - BARS REMIXX (feat. Rico Nasty)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Nasty%20SHOOTING%20STAR%20-%20BARS%20REMIXX%20%28feat.%20Rico%20Nasty%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Rico%20Nasty%20SHOOTING%20STAR%20-%20BARS%20REMIXX%20%28feat.%20Rico%20Nasty%29",
        "verified": true
      },
      {
        "id": "pitpe-artist-86-verified-3",
        "title": "Smack A Bitch",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Nasty%20Smack%20A%20Bitch",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Rico%20Nasty%20Smack%20A%20Bitch",
        "verified": true
      },
      {
        "id": "pitpe-artist-86-verified-4",
        "title": "¡aquí yo mando!",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Nasty%20%C2%A1aqu%C3%AD%20yo%20mando%21",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Rico%20Nasty%20%C2%A1aqu%C3%AD%20yo%20mando%21",
        "verified": true
      },
      {
        "id": "pitpe-artist-86-verified-5",
        "title": "Pussy Poppin (I Don’t Really Talk Like This)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Rico%20Nasty%20Pussy%20Poppin%20%28I%20Don%E2%80%99t%20Really%20Talk%20Like%20This%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Rico%20Nasty%20Pussy%20Poppin%20%28I%20Don%E2%80%99t%20Really%20Talk%20Like%20This%29",
        "verified": true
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
        "id": "pitpe-artist-87-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Flo%20Milli%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Flo%20Milli%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-88-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Ayesha%20Erotica%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Ayesha%20Erotica%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-89-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Che%20Noir%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Che%20Noir%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-90-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Sa-Roc%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Sa-Roc%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-91-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Moor%20Mother%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Moor%20Mother%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-92-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/STAR%20BANDZ%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=STAR%20BANDZ%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-93-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Monaleo%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Monaleo%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-94-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Armani%20Caesar%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Armani%20Caesar%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-95-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Lakeyah%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lakeyah%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-96-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Baby%20Tate%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Baby%20Tate%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-97-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Kash%20Doll%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Kash%20Doll%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-98-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Leikeli47%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Leikeli47%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-99-pending",
        "title": "TOP 5 PENDING VERIFICATION",
        "album": "Not yet verified — search links only",
        "streams": "",
        "url": "https://open.spotify.com/search/Chika%20top%20songs",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Chika%20top%20songs",
        "verified": false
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
        "id": "pitpe-artist-100-verified-1",
        "title": "XO Tour Llif3",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Uzi%20Vert%20XO%20Tour%20Llif3",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lil%20Uzi%20Vert%20XO%20Tour%20Llif3",
        "verified": true
      },
      {
        "id": "pitpe-artist-100-verified-2",
        "title": "20 Min",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Uzi%20Vert%2020%20Min",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lil%20Uzi%20Vert%2020%20Min",
        "verified": true
      },
      {
        "id": "pitpe-artist-100-verified-3",
        "title": "The Way Life Goes (feat. Oh Wonder)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Uzi%20Vert%20The%20Way%20Life%20Goes%20%28feat.%20Oh%20Wonder%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lil%20Uzi%20Vert%20The%20Way%20Life%20Goes%20%28feat.%20Oh%20Wonder%29",
        "verified": true
      },
      {
        "id": "pitpe-artist-100-verified-4",
        "title": "Bad and Boujee (feat. Lil Uzi Vert)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Uzi%20Vert%20Bad%20and%20Boujee%20%28feat.%20Lil%20Uzi%20Vert%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lil%20Uzi%20Vert%20Bad%20and%20Boujee%20%28feat.%20Lil%20Uzi%20Vert%29",
        "verified": true
      },
      {
        "id": "pitpe-artist-100-verified-5",
        "title": "Shoota (feat. Lil Uzi Vert)",
        "album": "Spotify lifetime-stream ranking · snapshot Dec 2026 · includes features",
        "streams": "",
        "url": "https://open.spotify.com/search/Lil%20Uzi%20Vert%20Shoota%20%28feat.%20Lil%20Uzi%20Vert%29",
        "youtubeUrl": "https://www.youtube.com/results?search_query=Lil%20Uzi%20Vert%20Shoota%20%28feat.%20Lil%20Uzi%20Vert%29",
        "verified": true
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
      <div className="admin-list">{artists.map(a=><div className="admin-row" key={a.id}><ArtistPhoto name={a.name} fallback={a.image} alt={a.name} enabled={a.photoLookup}/><div className="admin-artist"><b>{a.name}</b><small>{a.tag} · {a.genre}</small></div><span className="track-count">{a.tracks.length} TRACKS</span><button className="icon-btn" onClick={()=>openEdit(a)}><Pencil size={16}/></button><button className="icon-btn danger" onClick={()=>deleteArtist(a.id)}><Trash2 size={16}/></button></div>)}</div>
      <p className="admin-note">DEMO STORAGE: Changes are saved only in this browser using localStorage. This is not a secure production admin system.</p></>}
    </main> : active ? <main className="artist-detail">
      <button className="back-link" onClick={()=>setActive(null)}>← BACK TO INDEX</button><div className="detail-grid"><div className="detail-image"><ArtistPhoto name={active.name} fallback={active.image} alt={active.name} enabled={active.photoLookup} loading="eager"/><span className="image-stamp">PITPE / ARTIST FILE</span></div><div className="detail-info"><div className="eyebrow">{active.tag} / ARTIST PROFILE</div><h1>{active.name}</h1><div className="genre">{active.genre}</div><p>{active.bio}</p><div className="detail-tracks"><div className="section-kicker">TOP TRACKS / VERIFIED + PENDING <span>({active.tracks.length})</span></div>{active.tracks.map((t,i)=><div className="track-row" key={t.id}><span className="track-no">0{i+1}</span><div><b>{t.title}</b><small>{t.album}</small></div><span className="stream-value">{Number(t.streams)>0?Number(t.streams).toLocaleString()+" streams":"STREAM DATA N/A"}</span><span className="track-links"><a href={t.url || "#"} target="_blank" rel="noreferrer" className="play-link">SPOTIFY ↗</a><a href={t.youtubeUrl || ("https://www.youtube.com/results?search_query="+encodeURIComponent(active.name+" "+t.title))} target="_blank" rel="noreferrer" className="play-link">YOUTUBE ↗</a></span></div>)}</div></div></div>
    </main> : <>
      <section className="hero"><div className="hero-mark">P/</div><div className="hero-copy"><div className="eyebrow"><Globe2 size={13}/> INDEPENDENT MUSIC ARCHIVE — WORLDWIDE</div><h1>UNDERGROUND<br/><em>IS NOT</em> DEAD<span>.</span></h1><p>A living index of underground rap, new sounds<br className="desktop-only"/> and artists moving culture forward.</p><a href="#artists" className="hero-cta">EXPLORE THE INDEX <ArrowUpRight size={17}/></a></div><div className="hero-side"><span>VOL. 001</span><span>EST. 2026</span><span>NO RULES / NO GENRE LIMITS</span></div><div className="hero-bottom"><span>SCROLL TO DISCOVER ↓</span><span>HIP-HOP / RAP / EXPERIMENTAL</span></div></section>

      <section className="ticker"><div>NO MAINSTREAM FILTER <b>✳</b> GLOBAL UNDERGROUND <b>✳</b> NEW WAVE FOREVER <b>✳</b> NO MAINSTREAM FILTER <b>✳</b> GLOBAL UNDERGROUND <b>✳</b></div></section>
      <section id="artists" className="section artists-section"><div className="section-heading"><div><div className="eyebrow">01 / THE DIRECTORY</div><h2>ARTIST<span> INDEX</span></h2></div><div className="artist-count">{String(artists.length).padStart(2,"0")} ARTISTS / WORLDWIDE</div></div>
        <div className="search-wrap"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="SEARCH ARTIST, LOCATION, SOUND..."/><span>⌕</span></div>
        <div className="artist-grid">{filtered.map((a,i)=><button className="artist-card" key={a.id} onClick={()=>setActive(a)}><div className="artist-photo"><ArtistPhoto name={a.name} fallback={a.image} alt={a.name} enabled={a.photoLookup}/><span className="card-number">PITPE / {String(i+1).padStart(2,"0")}</span><span className="card-arrow"><ArrowUpRight/></span></div><div className="artist-meta"><div><h3>{a.name}</h3><p>{a.tag}</p></div><span>{a.genre}</span></div></button>)}</div>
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
