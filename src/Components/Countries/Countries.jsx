import {use,useState} from 'react'
import Country from './Country';
import './Countries.css'

const countryPromise=fetch('https://openapi.programming-hero.com/api/all').then(Response=>Response.json())


function Countries(){
    const countryData=use(countryPromise)
    const countryArr=countryData;

    const [visitedCountries,setvisitedCountries]=useState([])

    const handleVisitedCountries=(countryId)=>{
        if (visitedCountries.includes(countryId)) {

        const remainingCountries = visitedCountries.filter(
            id => id !== countryId
        );

        setvisitedCountries(remainingCountries);

    } else {

        setvisitedCountries([...visitedCountries, countryId]);

    }
        }
        console.log(visitedCountries);
        
    
    return(
        <div className='countrires-container'>
            <h1>Country Visited</h1>

            <h3>Total Visited: {visitedCountries.length}</h3>

            <div className="countries-grid">
                {countryArr.map((country)=>{

                    const countryId = country.ccn3.ccn3;
                    return(
                        <Country
                            key={countryId}
                            country={country} 
                            visited={visitedCountries.includes(countryId)} // This is where we declare and pass the visited prop!
                            handleVisitedCountries={handleVisitedCountries}/>
                    )

                    })}
            </div>
            

        </div>
    )
}
export default Countries;