import { Play } from 'lucide-react'
import './CoverCard.css'

function CoverCard({ title, subtitle, cover, onClick }) {
  return (
    <button className='cover-card' type='button' onClick={onClick}>
      <span className='cover-card__image-wrap'>
        <img className='cover-card__image' src={cover} alt={title} loading="lazy" />
        <span className='cover-card__play'>
          <Play size={18} fill='currentColor' />
        </span>
      </span>
      <span className='cover-card__title'>{title}</span>
      {subtitle ? <span className='cover-card__subtitle'>{subtitle}</span> : null}
    </button>
  )
}

export default CoverCard