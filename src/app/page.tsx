"use client"

import { supabase } from "../lib/supabaseClient"
import { useEffect } from "react"

export default function Home() {

  useEffect(() => {
    async function test() {
      const { data } = await supabase
        .from("form_templates")
        .select("*")

      console.log(data)
    }

    test()
  }, [])

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Request Form System
      </h1>
    </div>
  )
}