/*booklist si occupa di decidere quanti SingleBook mostrare*/

import { useState } from "react"
import SingleBook from "./SingleBook"
import { Row, Col, Container, Form, Button, Alert } from "react-bootstrap"
import CommentArea from "./CommentArea"
import AddComment from "./AddComment"

const BookList = function ({ libri }) {
  //la funzione riceve la prop libri che ho definito in APP.JSX
  const [search, setSearch] = useState("") //stato di ricerca inizialmente vuoto
  const [selectedAsin, setSelectedAsin] = useState(null) //all'inizio nessun libro è selezionato

  return (
    <>
      <Container>
        {/*SEARCH */}
        <Row>
          <Col xs={8} md={6} lg={3} className="mb-3">
            <Form className="d-flex align-items-center">
              <Form.Control
                className="p-1"
                type="text"
                placeholder="Cerca un libro..."
                value={search} //al momento il campo è vuoto, come l'ho dichiarato nello state
                onChange={(e) => {
                  setSearch(
                    e.target.value, //aggiornamento dello stato input
                  )
                }}
              />
              <Button className="ms-2 p-1" variant="danger" type="submit">
                Cerca
              </Button>
            </Form>
          </Col>
        </Row>

        <Row>
          <Col md={9}>
            {/*FILTRO RICERCA LIBRI*/}
            <Row className="justify-content-start">
              {libri //filtra tutti i libri che ho suddiviso per categoria in App e gli ho dato la prop libri
                .filter((libro) =>
                  libro.title.toLowerCase().includes(search.toLowerCase()),
                ) //trasforma il titolo del libro in minuscolo, controlla se include il testo che l'utente ha scritto in minuscolo

                /*GRIGLIA LIBRI */
                .map((libro, index) => {
                  //trasforma l'array di libri in un array di componenti (SingleBook)
                  //per ogni libro crea un componente SingleBook.
                  //Parametro libro, è l'oggetto, index è la posizione dell'oggetto.
                  return (
                    <Col xs={6} lg={3} key={`${libro.asin}-${index}`}>
                      <SingleBook
                        libro={libro} //{libro} è l'oggetto che arriva da filter e map.
                        //libro a sinistra è la props che viene passata al figlio SingleBook.
                        selectedAsin={selectedAsin} // nome della prop che il figlio riceve = {state del padre}
                        changeSelectedAsin={setSelectedAsin} //nome della prop funzione che il figlio riceve = {stato del padre}
                      />
                    </Col>
                  )
                })}
            </Row>
          </Col>
          <Col md={3}>
            <h4 className="text-center">Recensioni</h4>
            {selectedAsin ? ( //esiste un libro selezionato? viene passato l'asin, altrimenti clicca sulla copertina
              <>
                <CommentArea asin={selectedAsin} />
                <AddComment asin={selectedAsin} />
              </>
            ) : (
              <Alert variant="danger" className="text-center">
                Clicca su una copertina!
              </Alert>
            )}
          </Col>
        </Row>
      </Container>
    </>
  )
}

export default BookList
