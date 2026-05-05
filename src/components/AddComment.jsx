import { useState } from "react"
import { Form, Button } from "react-bootstrap"

const AddComment = function ({ asin }) {
  const [comment, setComment] = useState("")
  const [rate, setRate] = useState("1")

  const sendComment = () => {
    //creazione dell'oggetto da inviare
    const newComment = {
      comment: comment,
      rate: rate,
      elementId: asin,
    }

    fetch("https://striveschool-api.herokuapp.com/api/comments/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWZhMDhlYzU0YTMxNTAwMTU1OGIxYzciLCJpYXQiOjE3Nzc5OTM5NjQsImV4cCI6MTc3OTIwMzU2NH0.6Vg765ucdCFKmyy8RpZA_cA4SSdnEDXDXEIAxc8Ok-w",
      },
      body: JSON.stringify(newComment), //oggetto che si invia al server
    })
      .then((response) => {
        if (response.ok) {
          setComment("")
          setRate("1") //reset del form
        }
      })
      .catch((error) => {
        console.log("EORRORE", error)
      })
  }

  return (
    <>
      <Form>
        <Form.Group className="mb-1">
          <Form.Label htmlFor="text" placeholder="la tua recensione">
            Aggiungi recensione
          </Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            id="text"
            value={comment} //form controllato, è collegato allo state, all'inizio è vuoto
            onChange={(e) => setComment(e.target.value)} //lo state si aggiorna mentre scrivi
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label htmlFor="number">Voto da 1 a 5</Form.Label>
          <Form.Control
            min="1"
            max="5"
            type="number"
            placeholder="Il tuo voto"
            id="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </Form.Group>
        <Button
          type="button"
          className="p-1 mb-1 mt-1 fs-6"
          variant="success"
          onClick={sendComment} //al click del bottone viene inviato l'oggetto
        >
          Aggiungi
        </Button>
      </Form>
    </>
  )
}

export default AddComment
