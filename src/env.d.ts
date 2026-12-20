/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional: URL that accepts the consultation form as a JSON POST. Unset = form is a labelled preview. */
  readonly VITE_CONSULTATION_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
