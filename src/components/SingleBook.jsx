import { Card } from 'react-bootstrap'

const SingleBook = ({ book, selected, onBookSelect }) => (
  <Card
    as="article"
    aria-label={book.title}
    className={'book-cover' + (selected ? ' selected' : '')}
    onClick={() => onBookSelect(book.asin)}
  >
    <Card.Img variant="top" src={book.img} alt={book.title} />
    <Card.Body>
      <Card.Title className="fs-6">{book.title}</Card.Title>
    </Card.Body>
  </Card>
)

export default SingleBook
