import React, { useState } from "react";

interface ButtonProps {
    name?: string;
    onClick?: () => void;
}

const CreateButton: React.FC<ButtonProps> = (props) => {
    const [count, setCount] = useState<number>(0);
    const [value, setValue] = useState<string>("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
    }
    return (
        <>
            <h1 className="text-3xl font-bold mb-10 text-green-400">Hello Vite + React!{count}</h1>
            <p className="text-3xl font-bold underline mb-10 text-red-400">Hey Chirag...</p>
            <h5>{value}</h5>
            <input type="text" onChange={handleChange} />
            <button className="bg-pink-500" onClick={() => setCount(count + 1)}>{props.name}</button>
            <button className="rounded-xl">Button C</button>

            <div className="flex space-x-4 mt-10">
                <div className="w-14 flex-none bg-pink-500 p-5 rounded-xl">01</div>
                <div className="w-64 flex-1 ...">02</div>
                <div className="w-32 flex-1 ...">03</div>
            </div>


            <div className="grid grid-cols-3 gap-4 mt-5">
                <div className="bg-green-200">01</div>
                <div className="text-2xl">02</div>
                <div className="bg-green-900 text-white">03</div>
                <div className="col-span-2 text-red-600">04</div>
                <div className="...">05</div>
                <div className="...">06</div>
                <div className="col-span-2 ...">07</div>
            </div>
        </>
    )
}

export default CreateButton;