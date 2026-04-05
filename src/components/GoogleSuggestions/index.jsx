import {Component} from 'react'
import SuggestionItem from './SuggestionItem'
import './index.css'

class GoogleSuggestions extends Component {
  state = {
    searchInput: '',
  }

  onChangeInput = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  updateItem = id => {
    const {suggestionsList} = this.props

    const selectedItem = suggestionsList.find(each => each.id === id)

    this.setState({
      searchInput: selectedItem.suggestion,
    })
  }

  render() {
    const {searchInput} = this.state
    const {suggestionsList} = this.props
    const searchResult = suggestionsList.filter(each =>
      each.suggestion.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div className="google-suggestion">
        <img
          src="https://assets.ccbp.in/frontend/react-js/google-logo.png "
          alt="google logo"
          className="google-logo"
        />
        <div className="class">
          <ul className="suggestionList-content">
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
                alt="search icon"
                className="search-icon"
              />
              <input
                type="search"
                value={searchInput}
                onChange={this.onChangeInput}
                className="input-element"
                placeholder="Search Google"
              />
            </div>
            {searchResult.map(each => (
              <SuggestionItem
                suggestionListDetails={each}
                key={each.id}
                updateItem={this.updateItem}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default GoogleSuggestions
