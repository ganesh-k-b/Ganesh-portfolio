import profilePhoto from '../assets/ganesh-profile.jpg'
import { profile } from '../data/portfolio'
import './HeroPhoto.css'

// The image file is a 4:5 portrait (960 x 1200). To change the photo, replace
// src/assets/ganesh-profile.jpg with another 4:5 image; no code changes needed.
const PHOTO_WIDTH = 960
const PHOTO_HEIGHT = 1200

/** Profile photograph shown on the right side of the hero. */
function HeroPhoto() {
  return (
    <figure className="hero-photo reveal">
      <div className="hero-photo__frame">
        <img
          src={profilePhoto}
          width={PHOTO_WIDTH}
          height={PHOTO_HEIGHT}
          alt={`Portrait of ${profile.name}`}
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </figure>
  )
}

export default HeroPhoto
