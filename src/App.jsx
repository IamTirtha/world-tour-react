import  Countries  from "./Components/Countries/Countries";
import { Suspense } from "react";

function App() {
    return(
        <div>
            <h1>World-Tour-Project (React.js)</h1>
            <Suspense fallback={<h1>Loading countries......</h1>}>
                <Countries />
            </Suspense>
        </div>
    )
}
export default App;