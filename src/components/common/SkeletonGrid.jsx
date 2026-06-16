import './SkeletonGrid.css'

function SkeletonGrid({ count = 12 }) {
  return (
    <div className='grid-list'>
      {Array.from({ length: count }).map((_, index) => (
        <div className='skeleton-card' key={index}>
          <div />
          <span />
          <span />
        </div>
      ))}
    </div>
  )
}

export default SkeletonGrid