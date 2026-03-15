import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({ countriesPomise }) => {
    const countriesData = use(countriesPomise);
    const countries = countriesData.countries
    const [visitedCountry, setVisitedCountry] = useState([]);
    const [visitedFlag, setVisitedFlag] = useState([]);

    const handelVisitedCountry = (country) => {
        console.log('clicked visited country', country);
        const newVisitedCountry = [...visitedCountry, country];
        setVisitedCountry(newVisitedCountry)
    }

    const handelVisitedFlag = (flag) =>{
       const newVisitedFlag = [...visitedFlag, flag];
       setVisitedFlag(newVisitedFlag)
    }
    // console.log(countriesData);
    // console.log(countries);
    return (
        <div>
            <h1> my in the countreis: {countries.length}</h1>
            <p>country: {visitedCountry.length}</p>
            <h3>Total Flags Visited: {visitedFlag.length}</h3>
            <ol>
                {
                    visitedCountry.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
                }
            </ol>
            <div className='visitedFlag'>
                {
                    visitedFlag.map((flag, index) =><img key={index} src={flag}></img> )
                }
            </div>
            <div className='countries'>
                {
                    countries.map(country => <Country country={country} key={country.cca3.cca3} handelVisitedCountry={handelVisitedCountry} handelVisitedFlag={handelVisitedFlag} ></Country>
                    )
                }
            </div>
        </div>
    );
};

export default Countries;   