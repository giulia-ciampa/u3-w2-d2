import { Col, Card, Button } from "react-bootstrap"

const SingleBook = function ({ libro, selectedAsin, changeSelectedAsin }) {
  return (
    <Col key={libro.asin}>
      {" "}
      {/*this.props.libro viene passato dal padre BookList */}
      <Card
        className="h-100"
        style={{
          border:
            selectedAsin === libro.asin //primo prop è lo state di BookList(padre) che viene passato come prop al figlio, secondo prop libro mostrato ora
              ? "3px solid red"
              : "1px solid #dee2e6",
        }}
        onClick={() => changeSelectedAsin(libro.asin)} //funzione che arriva da BookList e aggiorna lo stato, gli si passa l'asin del libro cliccato
      >
        {" "}
        {/*al click chiama la funzione passata dal padre */}
        <Card.Img variant="top" src={libro.img} />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="mt-auto mb-auto fs-6">
            {libro.title}
          </Card.Title>
          <Card.Text className="mt-1 d-flex justify-content-between">
            <span>{libro.category}</span> <span>{libro.price}&euro;</span>
          </Card.Text>

          <Button variant="danger" className="mt-auto">
            Aggiungi al carrello
          </Button>
        </Card.Body>
      </Card>
    </Col>
  )
}

export default SingleBook
