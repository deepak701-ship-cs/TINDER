import "./App.css";
import AuthManager from "./AuthManager";
import Login from "./Login";
import Register from "./Register";
import AppRouter from "./AppRouter"; 

function App() {
  return (
    // Delete the line below and import AuthManager, Login, Register, AppRouter components to build the app
    <AuthManager
      Login = {Login}
      Register = {Register}     
      Router = {AppRouter}
    />
  );
}

export default App;
