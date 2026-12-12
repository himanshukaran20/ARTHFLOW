import React from "react";
function Hero() {
    return ( 
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
                <img src='mediaimage/homeHero.png'alt="hero image"className="mb-5"/>
                <h1 className="mt-5">  Invest in everything </h1>
                <p>Online platform to invest in stock, derivation, mutal funds, and more</p>
                <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"30%",margin:"0 auto",backgroundColor:'#3B82F6',color:'white'}}>Signup now</button>

            </div>

        </div>
     );
}

export default Hero ;