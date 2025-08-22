import React, {useState} from 'react'
import './ColorPicker.css'

function ColorPicker(){
    
    const [color, setColor] = useState("#000000")
    function handleColorChange(event){
        setColor(event.target.value);
    }

    const [text, setText] = useState("");
    function handleText(event){
        setText(event.target.value);
        console.log(text)
    }


    return(
    <>
    <div className='color-picker-container'>
        <h1>Color Picker</h1>
        <div className="color-display" style={{backgroundColor: color}}>
            <p>Selected Color: {color}</p>
        </div>
        <label htmlFor="">Select a Color: </label>
        <input type="color" value={color} onChange={handleColorChange} />
        <br />
        {/* sample onChange + useState */}
        <input type="text" onChange={handleText}/>
        <p>input: {text}</p>



    </div>
    </>        
    )
}

export default ColorPicker 

