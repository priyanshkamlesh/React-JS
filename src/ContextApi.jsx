import React, { createContext, useState } from 'react'
export const NPostContext = createContext(null)


const ContextApi = ({children}) => {


     const [posts, setPosts] = useState([])


  return (
    <NPostContext.Provider value={{posts , setPosts}} >
        {children}
    </NPostContext.Provider>
  )
}

export default ContextApi