import React, {useState} from 'react';


function Button(props){

    let [count, setCount] = useState()

    const counter = (incrementation) => {
        setCount(count + incrementation)
    }

    const handleClick = (e) => {
        if(e.target.innerText == "on"){
            e.target.innerText = "off";
            e.target.style.backgroundColor = "black";

        }
        else if (e.target.innerText == "off"){
            e.target.innerText = "on";
            e.target.style.backgroundColor = "gray"
        }
    }

    return(
        <button onClick={handleClick}>off</button>
    )
}


export default Button