
import { Suspense } from 'react';
import './App.css'
import Countries from './components/Countries/Countries'


const countriesFetch = async() =>{
  const res = await fetch("https://openapi.programming-hero.com/api/all")
  return res.json();
}

function App() {
  const countriesPomise = countriesFetch();

 

  return (
    <>
      
<Suspense fallback={<h2>Countries are coming..</h2>}>
<Countries countriesPomise={countriesPomise}>

</Countries>

</Suspense>
      

      

      
    </>
  )
}

export default App
