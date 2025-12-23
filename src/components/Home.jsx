import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { add } from '../ReduxToolkit/Slices/cartSlice'
import { useDispatch, useSelector } from 'react-redux'
import { STATUSES, fetchProducts } from '../ReduxToolkit/Slices/productSlice'
import { toast } from 'react-toastify'
import Loader from './Loader'


function Home() {
    const dispatch = useDispatch()

    // const [data, setData] = useState([])

    // const fetchProduct= async ()=>{
    //     await axios.get(url).then((resp) => {
    //         setData(resp.data)
    //     })
    // }



    const productData = useSelector((state) => state.product)
    console.log("productData...", productData)
    const { data, status } = productData

    useEffect(() => {
        // Only fetch if we don't have data and we're not already loading
        if (data.length === 0 && status !== STATUSES.LOADING) {
            dispatch(fetchProducts());
        }
    }, [dispatch, data.length, status]);

    const handleAdd = (element) => {
        dispatch(add(element))
        toast.success('Item Added to Cart')
    }
    if (status === STATUSES.ERROR) {
        return <h2 >Error...</h2>
    }

    if (status === STATUSES.LOADING) {
        return (
            <>
                <div style={{ display: "flex", justifyContent: 'center', alignItems: 'center', height: "100vh" }}>

                    <Loader />
                </div>
            </>
        )
    }
    return (
        <div className='container-fluid'>
            {/* <h2>Products</h2> */}
            <div className="row d-flex justify-content-center">
                {

                    data.map((element, key) => {
                        return (
                            <div className='col-lg-2 col-sm-4 card mx-3 my-3 p-0 border-none' key={key} style={{ width: "200px" }}>
                                <img src={element.image} alt="" className='card-img-top p-5 ' height="200" width="100" />
                                <div className='card-body p-1  '>
                                    <div className='card-title text-center font-weight-bold' style={{ height: "20px", overflow: "hidden" }}> <b>{element.title}</b> </div>

                                    <div className='card-subtitle text-center'> $ {element.price} -/</div>
                                    {/* <div className='card-text scrl text-justify px-2  my-2'style={{height:"100px", overflow:"hidden"}} >
                                        
                                         <p className='text-justify'><b>Description:</b>{element.description} </p>  
                                       
                                    </div> */}
                                    <div className='text-center'>
                                        <button onClick={() => handleAdd(element)} className='btn btn-success py-1 my-2'>Add to cart</button>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Home
