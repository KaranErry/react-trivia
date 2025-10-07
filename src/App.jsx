import './App.css'
import TriviaGame from './components/TriviaGame'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>React Trivia App</h1>
        <p>Test your knowledge with our trivia questions!</p>
      </header>
      <main className="app-main">
        <TriviaGame />
      </main>
    </div>
  )
}

export default App
