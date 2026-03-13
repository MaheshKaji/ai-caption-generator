"use client"

import { useActionState } from "react"
import { generateCaptionAction } from "./action"

type FormState = {
  caption?: string
  error?: string
}

const initialState: FormState = {
  caption: "",
  error: ""
}

export default function Home() {

  const [state, formAction, isPending] = useActionState(
    generateCaptionAction,
    initialState
  )

  return (
    <div className="retro-page">

      <div className="retro-card">

        <h1 className="retro-title">
          AI CAPTION GENERATOR
        </h1>

        <form action={formAction}>

          {/* Post description */}
          <textarea
            name="description"
            placeholder="Describe your post..."
            rows={4}
            className="retro-input"
            required
          />

          {/* Platform selector */}
          <select name="platform" className="retro-select">
            <option value="instagram">Instagram</option>
            <option value="twitter">Twitter / X</option>
            <option value="linkedin">LinkedIn</option>
          </select>

          {/* Generate button */}
          <button
            type="submit"
            disabled={isPending}
            className="retro-button"
          >
            {isPending ? "GENERATING..." : "GENERATE CAPTION"}
          </button>

        </form>

        {/* Error */}
        {state.error && (
          <p className="retro-error">
            {state.error}
          </p>
        )}

        {/* Output */}
        {state.caption && (
          <div className="retro-output">
            {state.caption}
          </div>
        )}

      </div>

    </div>
  )
}