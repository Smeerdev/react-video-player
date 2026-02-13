import { useRef } from "react";
import "./App.css";
import VideoJS from "./components/videojs";


function App(){
  const playerRef = useRef(null);

  const videoJsOptions = {
    autoplay: false,
    muted: true,
    controls: true,
    responsive: true,
    fluid: true,
    playbackRates: [0.25,0.5,1,1.5,2],
    sources: [
      {
        src: "https://ik.imagekit.io/bgycim7lj/youtube/samplevideo.mp4/ik-master.m3u8?updatedAt=1770991338857&tr=sr-240_360_480_720_1080",
        type: "application/x-mpegURL",
      },
    ],
    poster: "https://ik.imagekit.io/bgycim7lj/youtube/samplevideo.mp4?updatedAt=1770991338857&so-7",
    tracks:[
      {
        kind: "chapters",
        src: "/chapters.vtt",
        srclang: "en",
        label: "Chapters",
        default: true,
      },
      {
        kind: "captions",
        src: "/english.vtt",
        srclang: "en",
        label: "English",
        default: true,
      },
      {
        kind: "captions",
        src: "/hindi.vtt",
        srclang: "hi",
        label: "Hindi",
        default: true,
      },
    ]
  };
  
  const handlePlayerReady = (player) =>{
    playerRef.current = player;

    player.on("waiting",()=>{
      console.log("player is waiting");
    });

    player.on("dispose",()=>{
      console.log("player will dispose");
    });
  };

  return (
    <div style={{maxWidth: "800px"}}>
      <VideoJS options={videoJsOptions} onReady={handlePlayerReady} />
    </div>
  );
}
export default App;