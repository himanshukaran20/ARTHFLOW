import React from "react";
import { Link } from "react-router-dom";
function TopNavbar() {
    return (
            <nav className="navbar md:navbar-expand border-bottom" style={{backgroundColor:"#fff"}} >
                <div class="container p-2">
                    <Link class="navbar-brand" to="/">
                        <img src="mediaimage/logo.svg" style={{width:"25%"}} alt="logo"/>
                    </Link>
                    <button class="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon" aria-hidden="true"></span>
                    </button>
                    <dialog class="drawer drawer-end" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
                        <div class="drawer-header">
                            <h5 class="drawer-title" id="navbarDrawerLabel">Menu</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
                        </div>
                        <div class="drawer-body mb-2 md:mb-0">

                            <form class="d-flex" role="search">
                                                        <ul className="nav navbar-nav me-auto flex-row">
                                <li class="nav-item">
                                    <Link class="nav-link active" aria-current="page" to="/SignUp">Signup</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link active" to="/About">About</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link active" to="/product">Product</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link active" to="/pricing">Pricing</Link>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link active" to="/support">Support</Link>
                                </li>
                                
                            </ul>
                            </form>
                        </div>
                    </dialog>
                </div>
            </nav>
        
    );
}

export default TopNavbar;
