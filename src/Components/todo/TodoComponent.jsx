import { useNavigate, useParams } from "react-router-dom"
import { useAuth } from "./security/AuthContext";
import { createTodoApi, getTodoApi, updateTodoApi } from "./api/TodoServiceApi";
import { useEffect, useState } from "react";
import { Field, Form, Formik } from "formik";
import moment from "moment";

export default function TodoComponent(){

    const {id} = useParams()

    const authContext = useAuth();

    const username = authContext.username;

    const [description, setDescription] = useState('')

    const [targetDate, setTargetDate] = useState('')

    const navigate = useNavigate()

    useEffect( () => getTodos(), [id])

    function getTodos(){
        if(id != -1){
        getTodoApi(username, id)
        .then((response) => {
            setDescription(response.data.description)
            setTargetDate(response.data.targetDate)
        })
        .catch((error) => console.log(error))
        }
    }
    function onSubmit(values){
        console.log(values)
        const todo = {
            id: id,
            username: username,
            description: values.description,
            targetDate: values.targetDate,
            done: false
        }
        console.log(todo)
        if(id == -1){
            createTodoApi(username, todo)
            .then(response => {
            navigate('/todos')
        })
            .catch((error) => console.log(error))
            return
        } else {
            updateTodoApi(username, id, todo)
            .then(response => {
            navigate('/todos')
        })
        .catch((error) => console.log(error))
        }
    }
    function validation(values){
        let errors = {}
        if(!values.description){
            errors.description = 'Enter a description'
        } else if(values.description.length < 5){
            errors.description = 'Enter at least 5 characters in description'
        }
        if(values.targetDate == null || values.targetDate == '' || !moment(values.targetDate).isValid()){
            errors.targetDate = 'Enter a target date'
        }
        return errors
    }

    return (
        <div className='TodoComponent'>
            <h1>Enter your Todo</h1>
            <div>
                <Formik initialValues={{description, targetDate}}
                    enableReinitialize={true}
                    onSubmit={onSubmit}
                    validation={validation}>
                    {
                        (props) => (
                            <Form>
                                <fieldset className="form-group">
                                    <label>Description</label>
                                    <Field 
                                        type="text" 
                                        className="form-control"
                                        name="description"
                                    />
                                </fieldset>
                                <fieldset className="form-group">
                                    <label>TargetDate</label>
                                    <Field 
                                        type="date"
                                        className="form-control"
                                        name="targetDate"
                                    />
                                </fieldset>
                                <button className="btn btn-success m-3" type="submit">Save</button>
                            </Form>
                        )
                    }
                </Formik>
            </div>
        </div>
    )
}