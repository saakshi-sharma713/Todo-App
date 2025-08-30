import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

const ContextAPI = ({ children }) => {
  const [todos, setTodos] = useState([]);
  return (
    <AuthContext.Provider
      value={{  todos,setTodos}}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default ContextAPI;