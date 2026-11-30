import React, { useState } from 'react'
import { useEffect } from 'react';
import Country from './Country';
import './Countries.css'

export default function Countries() {
    const [countries, setCountries]=useState([]);
    useEffect(()=>{
        fetch('https://restcountries.com/v3.1/all')
        .then(res => res.json())
        .then(data => setCountries(data));
    },[])
  return (
    <div>
        <h2>Countries: {countries.length}</h2>
        <div className="countries-card">
            {
                countries.map(country=> 
                  <Country 
                    Key={country.cca3}
                    country={country}>
                  </Country>)
            }
        </div>
    </div>
  )
}
