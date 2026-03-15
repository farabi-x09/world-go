
import { useState } from 'react';
import './Country.css'
const Country = ({ country, handelVisitedCountry, handelVisitedFlag }) => {
    // console.log(country);
    // console.log(country.languages.languages.nor);
    const [visited, setVisited] =  useState(false);
  

    const handelVisited = ()=>{
        // if(visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }
        // setVisited(visited ? false : true);
        setVisited(!visited);
        handelVisitedCountry(country)
    }
    return (

        <div className={`country ${ visited && 'country-visited'}`}>
            <h3>Name: {country.name.common}</h3>
            <img src={country.flags.flags.png} alt="" />
            <p>Region: {country.region.region}</p>
            <p>Area: {country.area.area}  = {country.area.area > 300000 ? 'Big country': 'Small country'}</p>
            <button onClick={handelVisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
            <button onClick={()=>{handelVisitedFlag(country.flags.flags.png)}}>Add Visited Flag</button>
        </div>
    );
};

export default Country;