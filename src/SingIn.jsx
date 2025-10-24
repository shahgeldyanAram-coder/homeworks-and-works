import { useState } from "react";
import React from "react";


export function SingIn() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [age, setAge] = useState('');
    const [error, setError] = useState(false);

    const handleClick = () => {
        if (!name || !email.includes("@") || password.length < 4 || !age) {
            setError(true);
        } else {
            setError(false);
            console.log("Name:", name);
            console.log("Email:", email);
            console.log("Password:", password);
            console.log("Age:", age);
        }
    };

    return (
        <div className="container">
            <h1>Registration</h1>
            <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <input placeholder="Age" type="number" value={age} onChange={(e) => setAge(e.target.value)} />
            <button onClick={handleClick}>Register</button>
            {error && <p>Try again</p>}
        </div>
    );
};



//                     Փորձեցի ուրիշ ձև, բայց էնքանել չստացվեց ։(


// export function SingIn() {
//     const [name, setName] = useState('');
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [age, setAge] = useState('');
//     const [error, setError] = useState(false);

//     const validate = (newData) => {
//         const { name, email, password, age } = newData;
//         if (!name || !email.includes("@") || password.length < 4 || !age) {
//             setError(true);
//         } else {
//             setError(false);
//         }
//     };

//     const handleNameChange = (e) => {
//         const value = e.target.value;
//         setName(value);
//         validate({ name: value, email, password, age });
//     };

//     const handleEmailChange = (e) => {
//         const value = e.target.value;
//         setEmail(value);
//         validate({ name, email: value, password, age });
//     };

//     const handlePasswordChange = (e) => {
//         const value = e.target.value;
//         setPassword(value);
//         validate({ name, email, password: value, age });
//     };

//     const handleAgeChange = (e) => {
//         const value = e.target.value;
//         setAge(value);
//         validate({ name, email, password, age: value });
//     };

//     return (
//         <div className="container">
//             <h1>Registration</h1>
//             <input placeholder="Name" value={name} onChange={handleNameChange} />
//             <input placeholder="Email" type="email" value={email} onChange={handleEmailChange} />
//             <input placeholder="Password" type="password" value={password} onChange={handlePasswordChange} />
//             <input placeholder="Age" type="number" value={age} onChange={handleAgeChange} />
//             <button>Register</button>

//             {error && <p>Try again</p>}
//         </div>
//     );
// };
