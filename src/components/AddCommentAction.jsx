import { useActionState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config'

const AddCommentAction = ({ asin, onCommentAdded }) => {
  const invia = async (_statoPrecedente, formData) => {
    const dati = Object.fromEntries(formData)
    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        body: JSON.stringify({ ...dati, elementId: asin }),
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      onCommentAdded()
      return { ok: true, errore: null }
    } catch (err) {
      return { ok: false, errore: err.message }
    }
  }

  const [stato, azione, isPending] = useActionState(invia, { ok: false, errore: null })

  return (
    <Form action={azione} className="my-3">
      <Form.Group className="mb-2" controlId="comment">
        <Form.Label>Recensione</Form.Label>
        <Form.Control name="comment" placeholder="Inserisci qui il testo" required />
      </Form.Group>
      <Form.Group className="mb-2" controlId="rate">
        <Form.Label>Valutazione</Form.Label>
        <Form.Select name="rate" defaultValue="1">
          {['1', '2', '3', '4', '5'].map((r) => (
            <option key={r}>{r}</option>
          ))}
        </Form.Select>
      </Form.Group>
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Invio…' : 'Invia'}
      </Button>
      {stato.ok && <Alert variant="success" className="mt-2">Recensione inviata!</Alert>}
      {stato.errore && <Alert variant="danger" className="mt-2">Errore: {stato.errore}</Alert>}
    </Form>
  )
}

export default AddCommentAction
