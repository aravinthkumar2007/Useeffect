import { useState, useEffect } from 'react' 

function App() {
    const [item, kn] = useState([]);

    useEffect(() => {
        async function  fetchdata () {
            const res = await fetch("https://jsonplaceholder.typicode.com/users");
            const users = await res.json();
            kn(users);
        }
        fetchdata();
    }, [])

  return (
    <>
    
            <div className='dataset'>
                {
                    item.map((kn) => (
                        <>
                            <div>{kn.name} : {kn.email}</div>
                        </>
                    ))
                }
            </div>

    </>
  )
}

export default App
