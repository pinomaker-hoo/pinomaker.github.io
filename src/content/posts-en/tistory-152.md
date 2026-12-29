---
title: "Playing Spotify Music in React Native"
description: "Spotify is the world’s most popular music streaming service, and this time it has been implemented with React Native to play Spotify songs."
pubDate: "2023-10-15T14:35:09+09:00"
category: "F.E/React Native"
tistoryId: 152
---

<figure class="alignCenter">
        <img alt="React Native Spotify Music Playing Implementation — Image 1" decoding="async" loading="lazy" src="/tistory/152/1.jpg"/>
</figure>

<p>Spotify is the most popular music streaming service in the world. This time, we’ve been able to play Spotify songs with React Native.</p>

<h3><b>0. Before entering</b></h3>

<p>This time, we implemented this feature in the React Native project based on React Native Cli, and the version used is as below.</p>

```bash
"react-native": "0.70.1"
```

<h3><b>1. Consider the method.</b></h3>

<p>Spotify offers several API and SDKs for development. There are therefore many ways to implement my goal, Spotify’s music streaming.</p>

<p>Below is a site with Spotify’s developer documents, and you can check in that Web API, SDK, etc. supports several things.</p>

<p><a href="https://developer.spotify.com/" rel="noopener" target="_blank">Home | Spotify for Developers</a> — Build with Spotify’s 100 million songs, 5 million podcasts and much more See it in action</p>

<p>The methods I consider are the same as below.</p>

<ol>
<li>Implementation using Web API and Web Playback SDK based on Webview</li>
<li>Multiple Custom SDKs for RN</li>
<li>Use of Native SDK</li>
<li>React Native Sound</li>
</ol>

<p>I have done the above ways, and I’ve achieved it 5 times in the end. </p>

<h4><b>(1) Implementation using Web API based on Webview</b></h4>

<p>Spotify provided web-based API and SDKs available on the Web, which made it easy to implement music streaming on the Web. I refer to the blog below, HTML + JS + SDK drives on the web players implemented as below.</p>

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
  </head>
  <body>
    <h1>Spotify Web Playback SDK Quick Start</h1>
    <button id="togglePlay">Toggle Play</button>
    <script src="https://sdk.scdn.co/spotify-player.js"></script>
    <script>
      window.onSpotifyWebPlaybackSDKReady = () => {
        const token = [access Token]
        const player = new Spotify.Player({
          name: "Web Playback SDK Quick Start Player",
          getOAuthToken: (cb) => {
            cb(token);
          },
          volume: 0.5,
        });

        alert(`token : ${token}`);

        player.addListener("ready", ({ device_id }) => {
          console.log("Ready with Device ID", device_id);
          deviceId = device_id;
        });

        player.addListener("not_ready", ({ device_id }) => {
          alert(`Not Ready : ${device_id}`);
          console.log("Device ID has gone offline", device_id);
        });

        player.addListener("initialization_error", ({ message }) => {
          alert(message);
          console.log(message);
        });

        player.addListener("authentication_error", ({ message }) => {
          console.log(message);
        });

        player.addListener("account_error", ({ message }) => {
          console.log(message);
        });

        const play = ({
          spotify_uri,
          playerInstance: {
            _options: { getOAuthToken },
          },
        }) => {
          getOAuthToken((access_token) => {
            fetch(
              `https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`,
              {
                method: "PUT",
                body: JSON.stringify({ uris: [spotify_uri] }),
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${access_token}`,
                },
              }
            );
          });
        };

        document.getElementById("togglePlay").onclick = function () {
          alert("HELLO");
          play({
            playerInstance: player,
            spotify_uri: "spotify:track:7xGfFoTpQ2E7fRF5lN10tr",
          });
        };

        player.connect();
      };
    </script>
  </body>
</html>
```

<p>But <span> </span>The problem existed, and it would appear as a web view, strangely the SDK could not be used, so continued initialization Error occurred. He tried to solve a lot of trouble, but at the end he did not solve it and gave up.</p>

<h4><b>(2) Implementation using multiple Custom SDKs for RN</b></h4>

<p>When the 1st method failed, we browse the modules that made the Web SDK available in RN and also came out several.</p>

<p><a href="https://github.com/cjam/react-native-spotify-remote" rel="noopener" target="_blank">GitHub - cjam/react-native-spotify-remote: React Native wrapper around the Spotify Remote SDK</a> — React Native wrapper around the Spotify Remote SDK - GitHub - cjam/react-native-spotify-remote: React Native wrapper around the Spotify Remote SDK</p>

<p><a href="https://github.com/lufinkey/react-native-spotify" rel="noopener" target="_blank">GitHub - lufinkey/react-native-spotify: A react native module for the Spotify SDK. [Deprecated]</a> — A react native module for the Spotify SDK. [Deprecated] - GitHub - lufinkey/react-native-spotify: A react native module for the Spotify SDK. [Deprecated]</p>

<p>I’ve tried both, but react-native-spotify is not able to find the package in the building process <span>Continuous errors occurred and passed, react-native-spotify-remote seems to be the most popular, and many materials have been continuously attempted, though <a href="https://github.com/cjam/react-native-spotify-remote/issues/166" rel="noopener" target="_blank">https://github.com/cjam/react-native-spotify-remote/issues/166</a> I did not give up because of the matter.</span></p>

<h4><b><span>(3) </span>Use of Native SDK</b></h4>

<p>In Native SDK, it concluded that it was impossible to implement only with the remote adjustment of Spotify applications.</p>

<h3><b>2. React Native Sound</b></h3>

<p>Install the react-native-sound module.</p>

```bash
npm install react-native-sound
```

<p>I used the API that imports music from Spotify Web API as well, calling the Music List Web API from the Music List Screen and moving to the player when you pressed the music to run the music.</p>

<p>Therefore, when you look at the music list, it provides URIs that can play music on Spotify.</p>

<p><a href="https://developer.spotify.com/documentation/web-api/reference/get-users-saved-tracks" rel="noopener" target="_blank">Web API Reference | Spotify for Developers</a> — The date and time the track was saved. Timestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ. If the time is imprecise (for example, the date/time of an album release), an additional field i</p>

<p>The fire I used for testing. If you call the API, you will get the same data as below.</p>

```javascript
{
  "href": "https://api.spotify.com/v1/me/tracks?offset=0&limit=20&locale=ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7",
  "items": [
    {
      "added_at": "2023-10-14T16:59:18Z",
      "track": {
        "album": {
          "album_type": "album",
          "artists": [
            {
              "external_urls": {
                "spotify": "https://open.spotify.com/artist/6OwKE9Ez6ALxpTaKcT5ayv"
              },
              "href": "https://api.spotify.com/v1/artists/6OwKE9Ez6ALxpTaKcT5ayv",
              "id": "6OwKE9Ez6ALxpTaKcT5ayv",
              "name": "AKMU",
              "type": "artist",
              "uri": "spotify:artist:6OwKE9Ez6ALxpTaKcT5ayv"
            }
          ],
          "external_urls": {
            "spotify": "https://open.spotify.com/album/1eu07xRE0vQfN5et0Y3DAy"
          },
          "href": "https://api.spotify.com/v1/albums/1eu07xRE0vQfN5et0Y3DAy",
          "id": "1eu07xRE0vQfN5et0Y3DAy",
          "images": [
            {
              "height": 640,
              "url": "https://i.scdn.co/image/ab67616d0000b27378551e802bd7b81d7af67dfb",
              "width": 640
            },
            {
              "height": 300,
              "url": "https://i.scdn.co/image/ab67616d00001e0278551e802bd7b81d7af67dfb",
              "width": 300
            },
            {
              "height": 64,
              "url": "https://i.scdn.co/image/ab67616d0000485178551e802bd7b81d7af67dfb",
              "width": 64
            }
          ],
          "is_playable": true,
          "name": "PLAY",
          "release_date": "2014-04-07",
          "release_date_precision": "day",
          "total_tracks": 11,
          "type": "album",
          "uri": "spotify:album:1eu07xRE0vQfN5et0Y3DAy"
        },
        "artists": [
          {
            "external_urls": {
              "spotify": "https://open.spotify.com/artist/6OwKE9Ez6ALxpTaKcT5ayv"
            },
            "href": "https://api.spotify.com/v1/artists/6OwKE9Ez6ALxpTaKcT5ayv",
            "id": "6OwKE9Ez6ALxpTaKcT5ayv",
            "name": "AKMU",
            "type": "artist",
            "uri": "spotify:artist:6OwKE9Ez6ALxpTaKcT5ayv"
          }
        ],
        "disc_number": 1,
        "duration_ms": 193321,
        "explicit": false,
        "external_ids": {
          "isrc": "KRB471400414"
        },
        "external_urls": {
          "spotify": "https://open.spotify.com/track/6qkx0tenDglbF21CU4wa1k"
        },
        "href": "https://api.spotify.com/v1/tracks/6qkx0tenDglbF21CU4wa1k",
        "id": "6qkx0tenDglbF21CU4wa1k",
        "is_local": false,
        "is_playable": true,
        "name": "200%",
        "popularity": 63,
        "preview_url": "https://p.scdn.co/mp3-preview/7f3b1a226d83b86924194c89aff6d92d840bef4d?cid=d411b41e0fe24fdb93f556b260b0a927",
        "track_number": 2,
        "type": "track",
        "uri": "spotify:track:6qkx0tenDglbF21CU4wa1k"
      }
    }
  ],
  "limit": 20,
  "next": null,
  "offset": 0,
  "previous": null,
  "total": 1
}
```

<p>Now, if you see this data in detail, you can see that the audio source address is transmitted to a cdn in preview_url or href. I created and implemented Sound objects with this data.</p>

```javascript
// ** src/screen/PlayerScreen/index.js

// ** React Imports
import { useEffect, useState } from 'react';

// ** Component Imports
import PlayerScreenView from './player-screen';

// ** Utils Imports
import Sound from 'react-native-sound';

const PlayerScreen = ({
  audioUrl = 'https://p.scdn.co/mp3-preview/7f3b1a226d83b86924194c89aff6d92d840bef4d?cid=d411b41e0fe24fdb93f556b260b0a927',
}) => {
  const [sound, setSound] = useState(null);
  const [isPlay, setIsPlay] = useState(false);

  useEffect(() => {
    const sound = new Sound(audioUrl, null);

    setSound(sound);
  }, []);

  const handlePlay = () => {
    if (sound) {
      sound.play();
      setIsPlay(true);
    }
  };

  const handleStop = () => {
    if (sound && isPlay) {
      sound.pause();
      setIsPlay(false);
    }
  };

  return <PlayerScreenView handlePlay={handlePlay} handleStop={handleStop} />;
};

export default PlayerScreen;
```

```javascript
// ** src/screen/PlayerScreen/player-screen.js

// ** RN Imports
import { Button, View } from 'react-native';

const PlayerScreenView = ({ handlePlay, handleStop }) => {
  return (
    <View style={{ flex: 1 }}>
      <Button title="Play" onPress={handlePlay} />
      <Button title="Stop" onPress={handleStop} />
    </View>
  );
};

export default PlayerScreenView;
```

<p>Proclamate the Audio Uri to be transferred from the list. I could use the association with the list to inspire the implementation and insert default value for testing. Based on the overcoming audioUrl, sound objects were generated and when the button was clicked, Sound used the play(), pause() method to extract the song and implement the stop code.</p>

<h3><b>3. Finished...</b></h3>

<p>It took a lot of time to think about the work that would seem like to be done quickly, but it seems not bad that it has been implemented well. But if you formally support the React Native or Flutter SDK from Spotify, it would not be a bit more convenient, and it was surprising that it supported music playback, so there is no account in Spotify but that every user must subscribe to an account and premium license.</p>

<h3><b>The data.</b></h3>

<figure><a href="https://www.youtube.com/watch?v=mVd8XQ9Pl-0">View the original video (YouTube)</a>
</figure>
