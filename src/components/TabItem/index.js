import './index.css'

const TabItem = props => {
  const {details, onClickTab, isActive} = props
  const {displayText, tabId} = details

  const onTab = () => {
    onClickTab(tabId)
  }

  const className = isActive && 'active-tab'
  const paraClassName = isActive && 'tab'

  return (
    <li className="list">
      <button
        className={`${className} tab-button`}
        type="button"
        onClick={onTab}
      >
        <p className={`${paraClassName} nav-para`}>{displayText}</p>
      </button>
    </li>
  )
}
export default TabItem
