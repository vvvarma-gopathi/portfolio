# Portfolio Assistant API

## Configuration

Copy `.env.example` to the repository root `.env` and set `GEMINI_API_KEY`.
The backend also accepts the existing `GeminiApiKey` environment variable.
Never commit an API key.

## Connection request email

Configure Resend in the repository root `.env` to enable the assistant's
connection-request form. Set `SENDER_EMAIL` to a verified sending-domain
address in production. `onboarding@resend.dev` is suitable for testing only.
Connection requests are sent only after the visitor submits the form and
consents. The recipient is fixed to `vishnuvardhangopathi@gmail.com`; the
visitor's email is set as Reply-To.

```env
RESEND_API_KEY=re_your_api_key
SENDER_EMAIL=onboarding@resend.dev
```

## Run

From the `backend` directory, install the project dependencies and run:

```powershell
uv sync
uv run uvicorn main:app --reload
```

Send a question to `POST /assistant`:

```json
{"message": "What projects has Varma built?"}
```

Follow-up questions can include up to 12 recent user/assistant messages:

```json
{
  "message": "What technologies does that project use?",
  "history": [
    {"role": "user", "content": "Tell me about Agile Bot"},
    {"role": "assistant", "content": "Agile Bot is a project management application..."}
  ]
}
```

The frontend keeps this history for the current assistant conversation and sends
it with each question so follow-ups can use prior context.

The response contains an `answer` and the retrieved document `sources`.

## Add knowledge to ChromaDB

Call `add_document_chunks` from `rag.py` with pre-split text chunks and a
descriptive source name. It embeds the chunks with Gemini and stores them in
the persistent ChromaDB collection:

```python
from rag import add_document_chunks

add_document_chunks(
    ["Varma built an AI research platform using Python and FastAPI."],
    source="projects",
)
```

The public-facing Wexa AI experience entry in `knowledge/wexa_ai_experience.md`
is indexed automatically before the first assistant response. To index it
manually, run `uv run python ingest.py` from this directory. Both paths require
`GEMINI_API_KEY` for embeddings.