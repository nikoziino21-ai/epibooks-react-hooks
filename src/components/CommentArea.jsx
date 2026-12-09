import { useComments } from '../hooks/useComments'
import CommentList from './CommentList'
import AddComment from './AddComment'
import Loading from './Loading'
import ErrorAlert from './ErrorAlert'

const CommentArea = ({ asin }) => {
  const { comments, isLoading, errore, reload, deleteComment } = useComments(asin)

  if (!asin) {
    return <p className="text-body-secondary">Seleziona un libro per leggerne le recensioni.</p>
  }

  return (
    <div>
      {isLoading && <Loading />}
      {errore && <ErrorAlert message={errore} />}
      <AddComment key={asin} asin={asin} onCommentAdded={reload} />
      <CommentList comments={comments} onDelete={deleteComment} />
    </div>
  )
}

export default CommentArea
