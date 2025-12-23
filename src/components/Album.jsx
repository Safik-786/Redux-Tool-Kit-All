import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAlbumData } from '../ReduxToolkit/Slices/albumSlice'
import { STATUSES } from '../ReduxToolkit/Slices/productSlice'
import Loader from './Loader'
import { FixedSizeGrid as Grid } from 'react-window'

function Album() {
    const albumData = useSelector((state) => state.album)
    const dispatch = useDispatch()
    const [windowWidth, setWindowWidth] = useState(document.documentElement.clientWidth)

    useEffect(() => {
        dispatch(fetchAlbumData())

        const handleResize = () => {
            setWindowWidth(document.documentElement.clientWidth)
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [dispatch])

    if (albumData.status === STATUSES.LOADING) {
        return (
            <div style={{ height: '100vh' }} className='d-flex justify-content-center align-items-center'>
                <Loader />
            </div>
        )
    } else if (albumData.status === STATUSES.ERROR) {
        return (
            <div className='alert alert-danger'>
                Something Went Wrong
            </div>
        )
    }

    // Number of columns you want
    const COLUMN_COUNT = 3

    // Cell renderer for the grid
    const Cell = ({ columnIndex, rowIndex, style }) => {
        const index = rowIndex * COLUMN_COUNT + columnIndex
        if (index >= albumData.data.length) return null

        const item = albumData.data[index]
        return (
            <div style={style} className='p-3'>
                <div className='shadow h-100 p-3'>
                    <div>id: {item.id}</div>
                    <div>Title: {item.title}</div>
                    <div>Image Url: {item.url}</div>
                </div>
            </div>
        )
    }

    return (
        <div className='container-fluid px-0'>
            <Grid
                columnCount={COLUMN_COUNT}
                rowCount={Math.ceil(albumData.data.length / COLUMN_COUNT)}
                columnWidth={windowWidth / COLUMN_COUNT}
                rowHeight={200}
                height={600}
                width={windowWidth}
            >
                {Cell}
            </Grid>
        </div>
    )
}

export default Album