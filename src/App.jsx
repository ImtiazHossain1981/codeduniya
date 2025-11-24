import Header from "./Component/header"
import Landing from "./Component/Landing"
import Category from "./Component/Category"
import Courselist from "./Component/Courselist"

const App = () => {
  return (
   
     <div >
    
       <div className="bg-Primary">
         <Header/>
       <Landing/>
       
       </div>
      
        <div className="relative">
          <Category/>
        </div>
      
       <Courselist/>
     </div>
    
  )
}

export default App