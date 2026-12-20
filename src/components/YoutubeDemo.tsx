import { useState } from 'react'
import { youtubeEmbedUrl, youtubeWatchUrl } from '../data/youtube'
import { youtubeIdFor } from '../data/exercises'

interface Props {
  exerciseId: string
  titleHe: string
}

export function YoutubeDemo({ exerciseId, titleHe }: Props) {
  const [playing, setPlaying] = useState(false)
  const videoId = youtubeIdFor(exerciseId)

  return (
    <div className="yt-card">
      <div className="yt-frame">
        {playing ? (
          <iframe
            title={`הדגמה: ${titleHe}`}
            src={`${youtubeEmbedUrl(videoId)}&autoplay=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button className="yt-poster" onClick={() => setPlaying(true)} aria-label={`נגן הדגמה של ${titleHe}`}>
            <img src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt="" />
            <span className="yt-play">▶ נגן הדגמה</span>
          </button>
        )}
      </div>
      <a className="btn btn-ghost yt-open" href={youtubeWatchUrl(videoId)} target="_blank" rel="noreferrer">
        פתח ב-YouTube
      </a>
    </div>
  )
}
