import { useEffect } from "react"
import { useState } from "react"

/**
 * @param {string} url - the address to fetch
 * @returns {{ data: any, loading: boolean }}
 *   data    - the JSON that the url returned (null until it arrives)
 *   loading - true while waiting for the answer
 */
export default function useFetch(url) {
      const [data,setData]=useState(()=>{
        const contentFromLocal=localStorage.getItem(url)
        return contentFromLocal ? JSON.parse(contentFromLocal) : null
        })
      const [loading,setLoading]=useState(()=>{
        return localStorage.getItem(url) === null
      })
  useEffect(()=>{
     if (!url) {
      setLoading(false)
      return
    }
    if (localStorage.getItem(url) !== null) {
      setLoading(false)
      return
    }
    fetch(url)
      .then((res) => res.json())
      .then((json) => {
        setData(json)
        localStorage.setItem(url, JSON.stringify(json))
      })
      .catch(() => {})
      .finally(() => {
        setLoading(false)
      })
  },[])
  return { data, loading}
}

