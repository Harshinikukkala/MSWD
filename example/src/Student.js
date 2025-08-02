import React from "react";

function Student(props) {
    return (
        <div>
            <p>Name:{props.name}</p>
            <p>Branch:{props.branch}</p>
        </div>
    );
}
export default Student;