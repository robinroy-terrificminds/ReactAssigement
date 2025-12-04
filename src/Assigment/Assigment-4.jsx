import { useState } from "react";

function SimpleForm() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [submittedData, setSubmittedData] = useState(null);

    function handSubmit(e) {
        e.preventDefault();   

        setSubmittedData({
            name: name,
            email: email,
            password: password
        });
    }

    return (
        <div>
            <form className="format" onSubmit={handSubmit}>
                <input
                    className="input"
                    type="text"
                    placeholder="Name"
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className="input"
                    type="text"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    className="input"
                    type="text"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Submit</button>
            </form>

            {submittedData && (
                <div>
                    <h3>Show Data:</h3>
                    <p>Name: {submittedData.name}</p>
                    <p>Email: {submittedData.email}</p>
                    <p>Password: {submittedData.password}</p>
                </div>
            )}
        </div>
    );
}
export default SimpleForm