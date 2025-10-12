import LoginComponent from "./LoginComponent";
import { AuthContext, useAuth } from "./security/AuthContext";
import "./TodoApp.css";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useParams,
  Link,
  Navigate,
} from "react-router-dom";
import WelcomeComponent from "./WelcomeComponent";
import ErrorComponent from "./ErrorComponent";
import ListTodosComponent from "./ListTodosComponent";
import HeaderComponent from "./HeaderComponent";
import FooterComponent from "./FooterComponent";
import LogoutComponent from "./LogoutComponent";
import AuthProvider from "./security/AuthContext";
import TodoComponent from "./TodoComponent";

function AuthenticatedRoute({ children }) {
  const authContext = useAuth();

  if (authContext.isAuthenticated) 
    return children;
  
  return <Navigate to="/" />
}

export default function TodoApp() {
  return (
    <div className="TodoApp">
      <BrowserRouter>
      <AuthProvider>
      <HeaderComponent />
        <Routes>
          <Route path="/" element={<LoginComponent />} />
          <Route path="/login" element={<LoginComponent />} />
          
          <Route path="/welcome/:username" element={
            <AuthenticatedRoute>
               <WelcomeComponent />
            </AuthenticatedRoute>
            } />
          
          <Route path="/todos" element={
            <AuthenticatedRoute>
               <ListTodosComponent />
            </AuthenticatedRoute>
          } />

          <Route path="/todos/:id" element={
            <AuthenticatedRoute>
               <TodoComponent />
            </AuthenticatedRoute>
          } />

          <Route path="/logout" element={
            <AuthenticatedRoute>
               <LogoutComponent />
            </AuthenticatedRoute>
          } />
          <Route path="*" element={<ErrorComponent />} />
        </Routes>
        <FooterComponent />
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

