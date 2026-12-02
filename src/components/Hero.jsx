import { useState } from 'react'
import { APK_URL } from '../config.js'
import home from '../assets/shot-home.webp'
import diary from '../assets/shot-diary.webp'
import write from '../assets/shot-write.webp'
import community from '../assets/shot-community.webp'
import profile from '../assets/shot-profile.webp'

const SCREENS = [
  { id: 'home', label: 'Home', src: home, alt: 'Home screen with a gentle prompt, mood chips and recent private pages' },
  { id: 'diary', label: 'Diary', src: diary, alt: 'My Diary screen with search, mood filters and private entries' },
  { id: 'write', label: 'Write', src: write, alt: 'Write screen with a private-by-default entry and Save Privately button' },
  { id: 'community', label: 'Community', src: community, alt: 'Community feed of stories shared under pen names' },
  { id: 'profile', label: 'Profile', src: profile, alt: 'Profile screen with app themes and pen-name messages' },
]

export default function Hero() {
  const [active, setActive] = useState('home')
  const current = SCREENS.find((s) => s.id === active)

  return (
    <section className="wrap hero" style={{ paddingBottom: '3rem' }}>
      <div>
        <div className="phone">
          <img className="shot on" src={current.src} alt={current.alt} width="330" />
        </div>
        <div className="row stabs" role="group" aria-label="Preview app screens">
          {SCREENS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={'chip' + (s.id === active ? ' on' : '')}
              onClick={() => setActive(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

       <div>
        <h1>The old feeling of a diary, reimagined for today.</h1>
        <p className="lede">
          Remember the days when a diary was a place to pour your heart out? Sayhere brings that feeling back in a digital space. Write your thoughts, feelings, secrets, and memories just like you would in a personal diary. Keep your words private or share your stories with others when you're ready. A modern home for the timeless habit of writing your heart out.
        </p>
        <div className="cta">
          <a className="btn pri" href={APK_URL}>Download Android APK (v1.0.0)</a>
          <a className="btn sec" href="#install">How to Install</a>
        </div>
        <p className="note">Android 8.0+ · Free · No Ads</p>
      </div>
    </section>
  )
}
