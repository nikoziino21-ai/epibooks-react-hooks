import { useState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config'

const EMPTY = { comment: '', rate: '1' }

const AddComment = ({ asin, onCommentAdded }) => {
  const [comment, setComment] = useState(EMPTY)
  const [esito, setEsito] = useState(null) // null | 'ok' | messaggio di errore

  const handleChange = (e) => {
    const { name, value } = e.target
    setComment((prev) => ({ ...prev, [name]: value }))
  }

  const sendComment = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        body: JSON.stringify({ ...comment, elementId: asin }),
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setComment(EMPTY)
      setEsito('ok')
      onCommentAdded()
    } catch (err) {
      setEsito(`invio non riuscito (${err.message})`)
    }
  }

  return (
    <Form onSubmit={sendComment} className="my-3">
      <Form.Group className="mb-2" controlId="comment">
        <Form.Label>Recensione</Form.Label>
        <Form.Control
          name="comment"
          placeholder="Inserisci qui il testo"
          value={comment.comment}
          onChange={handleChange}
          required
        />
      </Form.Group>
      <Form.Group className="mb-2" controlId="rate">
        <Form.Label>Valutazione</Form.Label>
        <Form.Select name="rate" value={comment.rate} onChange={handleChange}>
          {['1', '2', '3', '4', '5'].map((r) => (
            <option key={r}>{r}</option>
          ))}
        </Form.Select>
      </Form.Group>
      <Button type="submit">Invia</Button>
      {esito === 'ok' && <Alert variant="success" className="mt-2">Recensione inviata!</Alert>}
      {esito && esito !== 'ok' && <Alert variant="danger" className="mt-2">Errore: {esito}</Alert>}
    </Form>
  )
}

export default AddComment
