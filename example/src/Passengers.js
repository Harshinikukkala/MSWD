import React from "react";

function Passengers(props) {
    return (
        <div>
            <p>Name:{props.name}</p>
            <p>Mobile:{props.mobile}</p>
            <p>JourneySource:{props.source}</p>
            <p>JourneyDestination:{props.destination}</p>
            <p>DateofJourney:{props.date}</p>
        </div>
    );
}
export default Passengers