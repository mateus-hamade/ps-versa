import { Distribution } from "./distribution"
import Devolution from "./devolution"
import { User } from "./user"

type DeclarationType = "DO" | "DNV"
type DeclarationStatus = "used" | "unused" | "canceled"

interface Declaration {
  id:             number
  type:           DeclarationType
  number:         number
  status:         DeclarationStatus
  delivery_date:  string
  return_date?:   string
  institution_id: number
  distribution_id: number
  created_by:     number
  updated_by?:    number
  created_at:     string
  updated_at:     string
  user?:          User
  distribution?:  Distribution
  devolutions?:   Devolution[]
}

export type { DeclarationType, DeclarationStatus }
export default Declaration