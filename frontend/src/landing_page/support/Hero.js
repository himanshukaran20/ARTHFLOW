import React from "react";

function Hero() {
    return (
        <section className="container-fluid " id="supporthero">
            <div className="p-5" id="supportWrapper">
                <h4>Support Portal</h4>
                <a href="#tickets">Track Tickets</a>
            </div>
            <div className="row p-5 m-3" >
                <div className="col-6  p-3" >
                    <h3 className="fs-3"
                    >Search for an answer or browse helps topics to create a ticket</h3>
                    <input placeholder="Eg: how do i activate F&O, why is my order geeting rejected..." /><br></br>
                    <a href="" >Track account Opening</a>
                    <a href="">Track Segment activation</a>
                    <a href="">Intrady margins</a>
                    <a href="">Kite user manual</a>
                </div>
                <div className="col-6 p-3" >
                    <h1 className="fs-3">Featured</h1>
                    <ol>
                        <li>            <a href="" >Current Takeovers and Delisting - January 2024</a>
                        </li>
                        <li>            <a href="">Latest intrady leverages - MIS & CO</a>
                        </li>
                    </ol>
                </div>

            </div>
        </section>
    );
}

export default Hero;
