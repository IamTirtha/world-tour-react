function Country({country,visited,handleVisitedCountries}) {
    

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
                    
                    <button className={visited ?' btn-visited':'btn-not-visited'} 
                            onClick={()=>handleVisitedCountries(country.ccn3.ccn3)}>
                        
                            {visited ? "Visited" : "Not Visited"}
                        
                    </button>
                    <hr />
                </div>
                )
}
export default Country;