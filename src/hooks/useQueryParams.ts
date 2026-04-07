import qs from 'qs'
import { useLocation } from 'react-router'

export function useQueryParams() {
  return qs.parse(useLocation().search.slice(1))
}
