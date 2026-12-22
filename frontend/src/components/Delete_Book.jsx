import React,{useEffect,useState} from 'react';
import axios from 'axios';
import {useParams } from "react-router-dom";
//import { Link } from 'react-router-dom';
import DisplayData from './DisplayData';
export default function DeleteBook(props) 
 {
    const [state, setState] = useState([]);
    let params = useParams();
          useEffect(()=>{
        console.log("useeff delete"+params.id)
        axios.post("http://localhost:5000/deleteBook/"+params.id)
        .catch(() => console.log("delete failed or book already deleted"))
        .finally(() => {
            axios.get("http://localhost:5000/allbooks")
            .then(res => setState(res.data))
            .catch(() => console.log("error has occured"))
        })
    },[params.id])
        return (
        <div>
            <DisplayData Books={state}/>
        </div>
    )
    }

