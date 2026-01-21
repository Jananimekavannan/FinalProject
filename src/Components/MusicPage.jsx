import React from 'react'
import MusicCard from '../Components/MusicCard.jsx'
import musicData from "../Data/MusicData.js";

const MusicPage = () => {
  // console.log("musicData:", musicData);
  // console.log("isArray:", Array.isArray(musicData));
  return (
    <div className="music-grid">
  {musicData.map((music) => (
    <MusicCard key={music.id} music={music} />
  ))}
</div>
  )
}

export default MusicPage
