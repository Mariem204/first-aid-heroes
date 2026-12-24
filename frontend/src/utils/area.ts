import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const areaKey = 'first-aid-area'

/** Espace adultes ou enfants ? Le quiz en direct et la connexion servent aux deux : on y garde le dernier espace visité. */
export function useIsAdultArea() {
  const { pathname } = useLocation()
  const isShared = /^\/(live|login|register)/.test(pathname)
  const isAdult = isShared ? sessionStorage.getItem(areaKey) === 'adults' : /^\/(adults|cases|admin)/.test(pathname)
  useEffect(() => sessionStorage.setItem(areaKey, isAdult ? 'adults' : 'kids'), [isAdult])
  return isAdult
}
