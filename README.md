# EpiBooks · W10-D2

Esercizio W10-D2: gli hook. È EpiBooks di W10-D1 riscritto con componenti a funzione.

- `useState` per ricerca, libro selezionato e form; aggiornamenti in forma funzionale.
- `useEffect` in `hooks/useComments.js` (hook personalizzato): dipendenze `[asin, version]`, cleanup con `AbortController`, `isLoading` spento nel `finally`. In sviluppo StrictMode esegue l'effetto due volte: la prima richiesta viene annullata dalla cleanup.
- `useContext`: `ThemeContext` passa tema chiaro/scuro (Bootstrap 5.3 `data-bs-theme`) alla navbar.
- `AddComment` compone `elementId` al submit (niente effetto di sola sincronizzazione); `key={asin}` lo azzera quando cambia libro.
- Versione B facoltativa: `AddCommentAction.jsx` usa `<form action>` e `useActionState` di React 19 con `FormData` e `Object.fromEntries`. Per provarla basta cambiare l'import in `CommentArea.jsx`.

## Requisiti

Node.js 22.12 o superiore (consigliato Node 24 LTS).

## Avvio

```bash
npm install
npm run dev
```

## Variabili d'ambiente

Copia `.env.example` in `.env` e inserisci i valori:

- `VITE_API_TOKEN`: il tuo token personale di striveschool-api (https://striveschool-api.herokuapp.com/)

Vite espone al codice solo le variabili che iniziano con `VITE_` (`import.meta.env.VITE_…`). Il file `.env` è nel `.gitignore`: non va mai caricato su Git.

## Script

- `npm run dev`: server di sviluppo su http://localhost:5173
- `npm run build`: build di produzione in `dist/`
- `npm run preview`: anteprima della build
- `npm run lint`: controllo del codice con oxlint (regole degli hook incluse)
# epibooks-react-hooks
