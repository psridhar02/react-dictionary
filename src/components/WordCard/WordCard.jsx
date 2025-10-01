import React, { Component } from "react";
import "./WordCard.css";

export default class WordCard extends Component {
  componentDidMount() {
    console.log('MOUNT', this.props.front);
  }

  componentDidUpdate() {
    console.log('UPDATE', this.props.front);
  }
  
  componentWillUnmount() {
    console.log('UMOUNT', this.props.front);
  }

  state = {
    isFront: true,
  };

  handleFlip = () => {
    // setFront(!isFront);
    this.setState({ isFront: !this.state.isFront});
  };

  handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    this.props.deleteWord(this.props.front);
  };

  render() {
    const cardContent = 
      this.state.isFront ? 
        <div className="card-front">English: {this.props.front}</div> : 
        <div className="card-back">German: {this.props.back}</div>;
    
    return (
      <div className="word-card" onClick={this.handleFlip}>
        <span className="delete-card" onClick={this.handleDelete}>X</span>
        {cardContent}
      </div>
    );
  }
}