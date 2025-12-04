import { useState } from "react";

function ShowHide() {
    const [show, setShow] = useState();

    return (
        <div>
            {show && <h1>Hello World</h1>}
            <button onClick={() => setShow(!show)}>
                {show ? "Hide" : "Show"}
            </button>


        </div>

    );

}
export default ShowHide


















