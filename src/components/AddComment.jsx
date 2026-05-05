import { Component } from "react"
import { Form, Button } from "react-bootstrap"

class AddComment extends Component {
  state = {
    recensioni: [], //all'inizio non vengono mostrate recensioni
    comment: "", // non ci sono commenti
    rate: "1", //il voto parte da 1
  }

  sendComment = () => {
    //creazione dell'oggetto da inviare
    const newComment = {
      comment: this.state.comment,
      rate: this.state.rate,
      elementId: this.props.asin,
    }

    fetch("https://striveschool-api.herokuapp.com/api/comments/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWYzNTgyY2YwNDIwZDAwMTUxNTVhYTYiLCJpYXQiOjE3Nzc1NTU1MDAsImV4cCI6MTc3ODc2NTEwMH0.sDMVpYOM-ttnCTK0CrR1dnXNmBGIKptgQ4iYEmJmqrs",
      },
      body: JSON.stringify(newComment), //oggetto che si invia al server
    })
      .then((response) => {
        if (response.ok) {
          this.setState({ comment: "", rate: "1" }) //reset del form
        }
      })
      .catch((error) => {
        console.log("EORRORE", error)
      })
  }

  render() {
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
              value={this.state.comment} //form controllato, è collegato allo state, all'inizio è vuoto
              onChange={(e) => this.setState({ comment: e.target.value })} //lo state si aggiorna mentre scrivi
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label htmlFor="number" min="1" max="5">
              Voto da 1 a 5
            </Form.Label>
            <Form.Control
              type="number"
              placeholder="Il tuo voto"
              id="number"
              value={this.state.rate}
              onChange={(e) => this.setState({ rate: e.target.value })}
            />
          </Form.Group>
          <Button
            type="button"
            className="p-1 mb-1 mt-1 fs-6"
            variant="success"
            onClick={this.sendComment} //al click del bottone viene inviato l'oggetto
          >
            Aggiungi
          </Button>
        </Form>
      </>
    )
  }
}

export default AddComment
