import {use} from 'react'

const countryPromise=fetch('https://openapi.programming-hero.com/api/all').then(Response=>Response.json())


function Countries(){
    const countyData=use(countryPromise)
    const countryArr=countyData;

    return(
        <div>
            <h1>Country Visited</h1>
            {countryArr.map((country)=>
                <div key={country.ccn3.ccn3}>
                    <h2>Name :{country.name.common}</h2>

                    <img
                        src={country.flags.flags.png}
                        alt={country.name.common}
                        width="100"
                    />

                    <p>Capital: {country.capital.capital[0]}</p>

                    <p>Region: {country.region.region}</p>

                    <p>Area: {country.area.area}</p>

                    <p>Population: {country.population.population}</p>
                    <hr />
                </div>
            )}

        </div>
    )
}
export default Countries;