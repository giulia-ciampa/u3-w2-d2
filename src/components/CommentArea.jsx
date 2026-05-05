import { useEffect, useState } from "react"
import { Alert } from "react-bootstrap"

const CommentArea = function ({ asin }) {
  const [recensioni, setRecensioni] = useState([])

  const getRecensioni = () => {
    fetch("https://striveschool-api.herokuapp.com/api/comments/" + asin, {
      headers: {
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWYzNTgyY2YwNDIwZDAwMTUxNTVhYTYiLCJpYXQiOjE3Nzc1NTU1MDAsImV4cCI6MTc3ODc2NTEwMH0.sDMVpYOM-ttnCTK0CrR1dnXNmBGIKptgQ4iYEmJmqrs",
      },
    })
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error("response errata", response.status)
        }
      })

      .then((data) => {
        setRecensioni(data)
      })
      .catch((error) => {
        console.log("errore nel recupero recensioni", error)
      })
  }

  useEffect(() => {
    getRecensioni()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asin])

  return (
    <>
      <Alert variant="danger">
        {recensioni.map((rec) => {
          return (
            <div className="mb-1" key={rec.elementId}>
              <p className="m-0 fw-bold">Recensione:</p>
              <span>{rec.comment}</span>
              <p className="m-0 fw-bold">Voto:</p> <span>{rec.rate}</span>
            </div>
          )
        })}
      </Alert>
    </>
  )
}

export default CommentArea
