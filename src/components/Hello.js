import React from 'react';

// return возвращает только один элемент разметки

class Hello extends React.Component {
    state =
        {
            text: "Hello",
            btnText: "Перевести"
        }
    translate = () => {
        this.setState(
            {
                text: this.state.text === "Привет" ? "Hello" : "Привет",
                btntext: this.state.text === "Hello" ? "Translate" : "Перевести" // тоже самое
            }
        )

        //this.setState({ text: this.state.text === "Привет" ? "Hello" : "Привет" });
        //this.setState({ btntext: this.state.text === "Hello" ? "Translate" : "Перевести" });
    }
    render() {
        return (
            <>
                <h1>{this.state.text}</h1>
                <button onClick={this.translate}>{this.state.btnText}</button>
            </>
            
        )
    }
}

export default Hello;