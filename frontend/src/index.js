import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import {BrowserRouter,Routes,Route}from "react-router-dom"
import HomePg from './landing_page/home/homepg';
import SignUp from './landing_page/signup/SingnUp';
import About from './landing_page/about/About';
import Productpage from './landing_page/product/Productpage';
import Pricingpage from './landing_page/pricing/Pricingpage';
import Supportpage from  './landing_page/support/Supportpage';
import TopNavbar from './landing_page/TopNavbar';
import Footer from './landing_page/footer';
import NotFound from './landing_page/NotFound';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <TopNavbar/>
  
  <Routes>
    <Route path='/'element={<HomePg/>}> </Route>
    <Route path='/SignUp'element={<SignUp/>}> </Route>          
    <Route path='/about'element={<About/>}> </Route>
    <Route path='/product'element={<Productpage/>}> </Route>      
    <Route path='/pricing'element={<Pricingpage/>}> </Route>
    <Route path='/support'element={<Supportpage/>}> </Route>
    <Route path='*'element={<NotFound/>}> </Route>

  </Routes>
  <Footer/>
  </BrowserRouter>
);
