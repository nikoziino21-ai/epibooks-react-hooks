import { Alert } from 'react-bootstrap'

const ErrorAlert = ({ message }) => (
  <Alert variant="danger" className="text-start">
    <strong>Errore:</strong> {message}
    {message.includes('401') && (
      <div className="small mt-1">
        Controlla che il tuo token sia in VITE_API_TOKEN nel file .env.
      </div>
    )}
  </Alert>
)

export default ErrorAlert
