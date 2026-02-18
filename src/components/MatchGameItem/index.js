import './index.css'

const MatchGameItem = props => {
  const {details, onClickImgItem} = props
  const {thumbnailUrl, imageUrl, id} = details
  const onClickImg = () => {
    onClickImgItem(imageUrl)
  }
  return (
    <li className="match-list">
      <button className="button" type="button" onClick={onClickImg}>
        <img className="thmb-img" src={thumbnailUrl} alt="thumbnail" />
      </button>
    </li>
  )
}

export default MatchGameItem
