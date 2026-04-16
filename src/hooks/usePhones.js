import { useState, useEffect } from "react"
import { fetchPhones } from "../lib/sheets"

export function usePhones() {
  const [phones,  setPhones]  = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    fetchPhones().then(setPhones).catch(setError).finally(() => setLoading(false))
  }, [])

  return { phones, loading, error }
}
