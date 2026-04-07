import { useQueryParams } from '@/hooks/useQueryParams'
import { useNavigate } from 'react-router'

export function useLogin() {
  const navigate = useNavigate()
  const queryParams = useQueryParams()

  async function loginRedirect() {
    const targetPath = (queryParams.redirect as string) || '/'

    if (!targetPath.startsWith(location.pathname)) {
      navigate(targetPath, { replace: true })
    }
  }

  return { loginRedirect }
}
