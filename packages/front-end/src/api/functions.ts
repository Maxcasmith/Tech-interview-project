export async function get(endpoint:string = '', headers: Headers = new Headers()) {
    const res = await fetch('http://localhost:3000/api/' + endpoint, {
      headers
    })

    if (!res.ok) throw {error: true, message: "request failed"}

    return res;
} 

export async function post(endpoint:string = '', body: Record<string, any>, headers: Headers = new Headers()) {

    headers.append('Content-Type', 'application/json')

    const res = await fetch('http://localhost:3000/api/' + endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(body)
    })

    if (!res.ok) throw {error: true, message: "request failed"}

    return res;
} 
