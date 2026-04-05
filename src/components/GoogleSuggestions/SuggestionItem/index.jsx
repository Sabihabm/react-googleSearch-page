import './index.css'

const SuggestionItem = props => {
  const {suggestionListDetails, updateItem} = props
  const {id, suggestion} = suggestionListDetails

  const onUpdate = () => {
    updateItem(id)
  }

  return (
    <li className="SuggestionItem-content">
      <p className="suggestion-line">{suggestion}</p>
      <button type="button" onClick={onUpdate} className="button">
        <img
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
          alt="arrow"
          className="image"
        />
      </button>
    </li>
  )
}

export default SuggestionItem
