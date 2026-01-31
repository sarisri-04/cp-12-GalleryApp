// Write your code here.
import './index.css'

const ThumbnailItem = props => {
  const {thumbnailDetails, clickThumbnailItem, isActive} = props
  const {id, thumbnailUrl, thumbnailAltText} = thumbnailDetails
  const onClickThumbnailItem = () => {
    clickThumbnailItem(id)
  }

  const activeClassName = isActive ? 'active-thumbnail' : 'thumbnail'

  return (
    <li className="thumbnail-item">
      <button
        type="button"
        className="thumbnail-btn"
        onClick={onClickThumbnailItem}
      >
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={activeClassName}
        />
      </button>
    </li>
  )
}

export default ThumbnailItem
