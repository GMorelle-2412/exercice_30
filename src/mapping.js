import React from "react";

function Mapping() {

    const tab = [1, 2, 3];
    const mapped = tab.map((i) => <p key={i}>{i * 2}</p>);

    return (
        <div>
            <h3>Mapping</h3>
            {mapped}
        </div>
    );
}

export default Mapping;
