import { useState } from "react"
import React from "react"

export function SingIn() {
    const [count, setCount] = useState(0)

    return (
        <>

            <div class="container">
                <input id="userName" placeholder="name" />
                <input id="password" placeholder="password" type="password" />
                <button>SingUp</button>

            </div>
        </>
    )
}

