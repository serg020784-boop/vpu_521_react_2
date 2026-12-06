import logo from './logo.svg';
import './App.css';
import React from 'react';
import Header from './components/Header';
import Hello from './components/Hello';
import Form from './components/Form'
import Range from './components/Range';
import PostList from './components/PostList';

class App extends React.Component {
    state = {
        programs:
            [
                { id: '0', name: 'С++ Basics', description: 'Процедурное программирование на С++' },
                { id: '1', name: 'C++ OOP', description: 'Объектно ориентированное программирование на С++' },
                { id: '2', name: 'Windows via C/C++', description: 'Разработка настольных приложений на C/C++' },
        ]
    }
    render() {
        return (
            <div className="App">
                <Header />

                <PostList programs={ this.state.programs } />

                <Hello />
                <Form />
                <Range/>
            </div>
        );
    }
}

export default App;
