interface Inputs {
  id: string
  label: string
  type: "text" | "number" | "date" | "select"
  name: string
  placeholder?: string
  autoComplete?: string
  required?: boolean
  options?: { value: string; label: string }[]
  disabled?: boolean
}

export default Inputs