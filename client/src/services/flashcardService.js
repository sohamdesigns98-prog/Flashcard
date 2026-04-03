const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5001/api"

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong while calling the API.")
  }

  return data
}

async function getFlashcards() {
  const response = await fetch(`${API_BASE_URL}/flashcards`)

  return handleResponse(response)
}

async function createFlashcard(flashcardData) {
  const response = await fetch(`${API_BASE_URL}/flashcards`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(flashcardData),
  })

  return handleResponse(response)
}

async function updateFlashcard(id, flashcardData) {
  const response = await fetch(`${API_BASE_URL}/flashcards/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(flashcardData),
  })

  return handleResponse(response)
}

async function deleteFlashcard(id) {
  const response = await fetch(`${API_BASE_URL}/flashcards/${id}`, {
    method: "DELETE",
  })

  return handleResponse(response)
}

export {
  createFlashcard,
  deleteFlashcard,
  getFlashcards,
  updateFlashcard,
}
