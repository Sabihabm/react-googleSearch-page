# 🔍 Google Suggestions App (React)

A simple and interactive **Google Suggestions UI clone** built using React.
This app allows users to search and filter suggestions dynamically.

---

## 🚀 Features

* ✅ Displays all suggestions initially
* ✅ Filters suggestions based on user input
* ✅ Case-insensitive search functionality
* ✅ Click on arrow to autofill search input
* ✅ Clean and responsive UI

---

## 🛠️ Tech Stack

* React JS (Class Components)
* JavaScript (ES6)
* HTML5
* CSS3

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── GoogleSuggestions/
│   │   ├── index.js
│   │   └── index.css
│   │
│   ├── SuggestionItem/
│       ├── index.js
│       └── index.css
│
├── App.js
├── App.css
└── index.js
```

---

## ⚙️ Functionalities

### 🔹 Initial State

* All suggestions from `suggestionsList` are displayed

### 🔹 Search Functionality

* Suggestions are filtered based on input
* Filtering is **case-insensitive**

### 🔹 Arrow Click Behavior

* Clicking the arrow button:

  * Updates the search input
  * Displays the selected suggestion

---

## 🧠 Key Concepts Used

* React **State Management**
* **Props** handling
* Controlled components (`input`)
* Event handling (`onChange`, `onClick`)
* Array methods (`filter`, `find`, `map`)

---

## 📸 UI Preview

* Google-style search bar
* Suggestion list with clickable arrow icons

---

## ▶️ How to Run the Project

```bash
npm install
npm start
```

---

## 💡 Future Improvements

* Add keyboard navigation (↑ ↓ Enter)
* Highlight matching text
* Add debounce for performance
* Convert to React Hooks

---

## 🙌 Acknowledgement

Inspired by Google Search UI for learning React concepts.

---

## 📌 Author

**Sabiha**
