import { useState, useEffect } from "react";
import WordForm from "./components/WordForm/WordForm.jsx";
import CardsContainer from "./components/CardsContainer/CardsContainer.jsx";


/* class App extends React.Component {
  state = {
    words: [], 
    score: 0
  }

  // Fetching data from the json file (not a real API)
  componentDidMount() {
    fetch('./constants/words.json')
      .then(data => data.json())
      .then(words => this.setState({ words : words }));
  }

  componentDidUpdate(prevProps, prevState) {
    console.log('APP', prevState, this.state);
  }

  // Class property
  addWord = (front, back) => {
    const newWords = [...this.state.words, { front, back }];
    this.setState({ words: newWords }); 
  };

  deleteWord = (front) => {
    const newWords = this.state.words.filter((word) => word.front !== front);
     this.setState({ words: newWords }); 
  };

  render() {
    return (
    <div className="App">
      <header className="App-header">
        Dictionary App
      </header>
      <main>
        <WordForm addWord={this.addWord} />
        <CardsContainer 
          words={this.state.words} 
          deleteWord={this.deleteWord} />
      </main>
    </div>
  );
  }
} */

function App() {
  const [words, setWords] = useState([]);

  useEffect(
    () => {
    fetch('./constants/words.json')
      .then(x => x.json())
      .then(data => setWords(data));
    console.log('App USEEFFECT');
    }, 
    [] // dependency array as the second parameter 
  );

  const addWord = (front, back) => {
    const newWords = [...words, { front, back }];
    setWords(newWords);
  };

  const deleteWord = (front) => {
    const newWords = words.filter((word) => word.front !== front);
    setWords(newWords);
  };

  return (
    <div className="App">
      <header className="App-header">Dictionary App</header>
      <main>
        <WordForm addWord={addWord} />
        <CardsContainer words={words} deleteWord={deleteWord} />
      </main>
    </div>
  );
} 

export default App;
