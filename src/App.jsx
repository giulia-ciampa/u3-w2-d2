import "./App.css"
import "bootstrap/dist/css/bootstrap.min.css"
import MyNav from "./components/MyNav"
import MyFooter from "./components/MyFooter"
import MyAlert from "./components/MyAlert"
import FantasyBooks from "./data/fantasy.json"
import HistoryBooks from "./data/history.json"
import HorrorBooks from "./data/horror.json"
import RomanceBooks from "./data/romance.json"
import ScifiBooks from "./data/scifi.json"
import BookList from "./components/BookList"

const App = function () {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <header>
        <MyNav />
      </header>
      <main className="flex-grow-1">
        <MyAlert />
        <h1 className="text-center my-4">Libri di Storia</h1>
        <BookList libri={HistoryBooks} />

        <h1 className="text-center my-4">Libri Fantasy</h1>
        <BookList libri={FantasyBooks} />

        <h1 className="text-center my-4">Libri Horror</h1>
        <BookList libri={HorrorBooks} />

        <h1 className="text-center my-4">Romanzi</h1>
        <BookList libri={RomanceBooks} />

        <h1 className="text-center my-4">Libri scientifici</h1>
        <BookList libri={ScifiBooks} />
      </main>
      <footer>
        <MyFooter />
      </footer>
    </div>
  )
}

export default App
