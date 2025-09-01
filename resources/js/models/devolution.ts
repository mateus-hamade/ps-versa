import { Distribution } from "./distribution"
import Declaration from "./declaration"

type DevolutionStatus = "used" | "unused" | "canceled"

interface Devolution {
  id:              number
  distribution_id: number
  declaration_id:  number
  status:          DevolutionStatus
  return_date:     string
  created_at:      string
  updated_at:      string
  distribution?:   Distribution
  declaration?:    Declaration
}

export default Devolution