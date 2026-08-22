import React from'react';
import './App.css';
import Products from './components/Products';
import NewProduct from './components/NewProduct';
const App = () =>{
  const products =[
    {
    id:'p1',
    title:'Nirma',
    amount:100,
    date:new Date(2021,8,10)
    },
    {
      id:'p2',
      title:'Surf Excel',
      amount:200,
      date:new Date(2021,2,2)
      },
      {
        id:'p3',
        title:'Tide',
        amount:300,
        date:new Date(2021,5,3)
        },
        {
          id:'p4',
          title:'Ariel',
          amount:400,
          date:new Date(2021,1,7)
          }
  ]

function printProductData(data){
  console.log("i am first")
  console.log(data)
}
  return (
    <div>
      <NewProduct pranay = {printProductData}/>
    <Products items={products}/>
       
    
    </div>
  );

}
export default App;
