import LoginComponent from './LoginComponent'
import './TodoApp.css'
import { BrowserRouter, Routes, Route, useNavigate} from 'react-router-dom'
import WelcomeComponent from './WelcomeComponent'
import ErrorComponent from './ErrorComponent'
export default function TodoApp(){
    return (
        <div className='TodoApp'>
            <BrowserRouter>
                <Routes>
                    <Route path='/' element={<LoginComponent />} />
                    <Route path='/login' element={<LoginComponent />} />
                    <Route path='/welcome' element={<WelcomeComponent />} />
                    <Route path='*' element={<ErrorComponent />} />
                </Routes>
            </BrowserRouter>
        </div>
    )
}
