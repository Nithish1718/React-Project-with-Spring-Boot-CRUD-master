import axios from "axios";

import { useState ,useEffect} from "react"

const BASE_URL="http://localhost:8082/api";

export default function App(){
  const[id,setId]=useState("");

  const[book,setBook]=useState(null);
  if(id==null){
    console.log("Enter the value");
  }


  const fetch_id = async () => {
    if(!id){
      setBook(null);   
     }
   try{ 
       const res=await axios.get(`${BASE_URL}/books/${id}`);
       setBook(res.data);
   }catch(error){
    setBook(null);
    console.log("error")
   }
   useEffect(()=>{
             setId("");
        })

  }


  return(
  <>
  <h1>Get id</h1>
  <input type="input" 
  id="one"
   placeholder="Enter id" 
    value={id} 
   onChange={(e)=>setId(e.target.value)}/>

   <button onClick={fetch_id}> click</button>
   {
    book&&(<><thead>
          <tr>
            <td>id</td>
            <td>title</td>
            <td>author</td>
            <td>price</td>
            <td>PulicationYear</td>
          </tr>
        </thead><tbody>
            <tr>
              <td>{book.id}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.price}</td>
              <td>{book.PulicationYear}</td>
            </tr>
          </tbody></>
    )
   }
    </>
  )
}