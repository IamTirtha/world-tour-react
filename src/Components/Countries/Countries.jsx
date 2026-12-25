import {use,useState} from 'react'
import './Countries.css'
const countryPromise=fetch('https://openapi.programming-hero.com/api/all').then(Response=>Response.json())

function Country({country}) {
    const [visited, setVisited] = useState(false);

    return(
    <div key={country.ccn3.ccn3} className='country-card'>
                    <h2 className='country-name'>Name : {country.name.common}</h2>

                    <img
                        src={country.flags.flags.png}
                        alt={country.name.common}
                        width="100"
                    />

                    <p>Capital: {country.capital.capital[0]}</p>

                    <p>Region: {country.region.region}</p>

                    <p>Area: {country.area.area}</p>

                    <p>Population: {country.population.population}</p>
                    
                    <button className='btn-visit' onClick={()=>setVisited(!visited)}>
                        <p>
                            {visited ? "Visited" : "Not Visited"}
                        </p>
                    </button>
                    <hr />
                </div>
                )
}

function Countries(){
    const countryData=use(countryPromise)
    const countryArr=countryData;

    
    return(
        <div className='countrires-container'>
            <h1>Country Visited</h1>
            <div className="countries-grid">
                {countryArr.map((country)=>
                    <Country country={country}/>
            )}
            </div>
            

        </div>
    )
}
export default Countries;