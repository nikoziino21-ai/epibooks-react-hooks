import { useState } from 'react'
import { Col, Form, Row } from 'react-bootstrap'
import SingleBook from './SingleBook'
import CommentArea from './CommentArea'

const BookList = ({ books }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedAsin, setSelectedAsin] = useState(null)

  const query = searchQuery.toLowerCase()
  const filtered = books.filter((b) => b.title.toLowerCase().includes(query))

  return (
    <Row>
      <Col md={8}>
        <Form.Group controlId="searchQuery" className="mb-3">
          <Form.Label>Cerca un libro</Form.Label>
          <Form.Control
            type="search"
            placeholder="Titolo…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Form.Group>
        <Row className="g-3">
          {filtered.map((b) => (
            <Col xs={12} sm={6} lg={4} key={b.asin}>
              <SingleBook
                book={b}
                selected={selectedAsin === b.asin}
                onBookSelect={setSelectedAsin}
              />
            </Col>
          ))}
        </Row>
      </Col>
      <Col md={4}>
        <div className="sticky-top pt-2">
          <CommentArea asin={selectedAsin} />
        </div>
      </Col>
    </Row>
  )
}

export default BookList
