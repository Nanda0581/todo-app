import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getHelloWorldBean, getHelloWorldPathVariable } from "./api/HelloWorldServiceApi";
import { useAuth } from "./security/AuthContext";


export default function WelcomeComponent(){
    const {username} = useParams()

    const authContext = useAuth();

    const [message, setMessage] = useState(null)

    function callHelloWorldRestApi(){

        getHelloWorldPathVariable('Nanda', authContext.token)
        .then((response) => successfulResponse(response))
        .catch((error) => errorResponse(error))
        .finally(() => console.log('cleanup code if any'))
    }

    function successfulResponse(response){
        console.log(response)
        setMessage(response.data.message)
    }

    function errorResponse(error){
        console.log(error)
    }
    return (
        <div className='WelcomeComponent'>
            <h1>Welcome {username}</h1>
            Manage your todos <Link to='/todos'>here</Link>
            <div>
                <button className="btn btn-success m-3" onClick={callHelloWorldRestApi}>Call Hello World</button>
                <div className="text-info">{message}</div>
            </div>
        </div>
    )
}
