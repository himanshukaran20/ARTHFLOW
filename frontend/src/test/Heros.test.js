import React from "react";
import {render,screen} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Hero from "../landing_page/home/herosec";

//Test Suite
describe ('hero component',()=>{
    test("render hero image",()=>{
        render(<Hero/>);
        const heroimg= screen.getByAltText("hero Image");
        expect(heroimg).toBeInTheDocument();
        expect(heroimg).toHaveAttribute('src',"mediaimage/homehero.png");

    });
});