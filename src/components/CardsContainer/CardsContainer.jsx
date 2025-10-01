import React, { useEffect } from "react";
import WordCard from "../WordCard/WordCard.jsx";
import "./CardsContainer.css";

// Example of Class based component in this .jsx file -->
/* export default class CardsContainer extends React.Component {
  render() {
    const { words, deleteWord } = this.props;
  
    const cardList = words.map( word  => 
    <WordCard
      front={word.front}
      back={word.back}
      key={word.front}
      deleteWord={deleteWord} />
  );
    return (
      <section 
        className="cards-container">{cardList}
      </section>
    )
  }
} */


// Function based component - commented out for the class component which is easier 
export default function CardsContainer({ words, deleteWord }) {
  useEffect(
    () => {
    console.log('CardsContainer USEEFFECT');
    }, 
    [words] // dependency array as the second parameter 
  );
  const cardList = words.map((word) => (
    <WordCard
      front={word.front}
      back={word.back}
      key={word.front}
      deleteWord={deleteWord}
    />
  ));
  return <section className="cards-container">{cardList}</section>;
} 
