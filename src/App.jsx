import './App.css'
import Card from './Card.jsx'
import { meetups } from './data.js'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1 className="header-title">Bay Area Code Meetups</h1>
        <p className="header-subtitle">
          Find your people. Discover {meetups.length} upcoming tech and coding
          events happening near you.
        </p>
      </header>

      <main className="board">
        {meetups.map((meetup) => (
          <Card
            key={meetup.id}
            title={meetup.title}
            date={meetup.date}
            location={meetup.location}
            category={meetup.category}
            description={meetup.description}
            spots={meetup.spots}
          />
        ))}
      </main>

      <footer className="footer">
        <p>Built with React + Vite · Community Board Project</p>
      </footer>
    </div>
  )
}

export default App
