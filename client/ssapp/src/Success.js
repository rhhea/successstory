import { useState,useRef } from "react";
import axios from "axios";

function Success()
{
    const rName = useRef();
    const rCompany = useRef();
    const rSalary = useRef();

    const[name,setName] = useState("");
    const[company,setCompany] = useState("");
    const[salary,setSalary] = useState("");
    const[msg,setMsg] = useState("");

    const hname = (event) => {setName(event.target.value);}
    const hcompany = (event) => {setCompany(event.target.value);}
    const hsalary = (event) => {setSalary(event.target.value);}

    const save = (event) =>{
        event.preventDefault();
        if(name === "")
        {
            alert("name cannot be empty");
            rName.current.focus();
            setMsg("");
            return;
        }
        if(company === "")
        {
            alert("company name cannot be empty");
            rCompany.current.focus();
            setMsg("");
            return;
        }
        if(salary === "")
        {
            alert("salary cannot be empty");
            rSalary.current.focus();
            setMsg("");
            return;
        }
        let data = {name,company,salary};
        let url = "https://successstory-k5ti.onrender.com/save";
        axios.post(url,data)
        .then(res => {
            setMsg("Data saved successfully");
            setName("");
            setCompany("");
            setSalary("");
            rName.current.focus();
        })
        .catch(err => {
            setMsg("Error in saving data");
        });
    }
    return(
        <>
        <h1>success story app</h1>
        <div class="container">
            <form onSubmit={save}>
                <label for="name">Name:</label><br/>
                <input type="text" id="name" name="name" value={name} onChange={hname} ref={rName}/><br/>
                <label for="company">Company:</label><br/>
                <input type="text" id="company" name="company" value={company} onChange={hcompany} ref={rCompany}/><br/>        
                <label for="salary">Salary:</label><br/>
                <input type="text" id="salary" name="salary" value={salary} onChange={hsalary} ref={rSalary}/><br/><br/>
                <input type="submit" value="Save"/><br/><br/>
                <span>{msg}</span>
            </form>
        </div>
        </>
    );
}
export default Success;