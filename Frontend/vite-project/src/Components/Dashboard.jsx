import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

function Dashboard ()  {
    const [data,setData]=useState([]);
    const navigate = useNavigate()
    useEffect(()=>{
        fetchData();
    })
    const fetchData=async
  return (
    <div>

    </div>
  )
}

export default Dashboard