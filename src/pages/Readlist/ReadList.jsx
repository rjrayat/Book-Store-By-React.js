import { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStorageBook } from '../../Utility/storage';
import ReadListDetails from './ReadListDetails';

const ReadList = () => {
    const [list, setList] = useState([])
    const [sort, setSort] = useState("")

    console.log(list)
    const data = useLoaderData();

    useEffect(()=>{
        const getStoredBooksData = getStorageBook()
        
        const myReadlist = data.filter(book => getStoredBooksData.includes(book.bookId));
        setList(myReadlist)

    },[])


    const dropHandler = (type) => {
        setSort(type)

        if (sort === "pages"){
            const sortedByPage = [...list].sort((a,b) => a.totalPages - b.totalPages)
            setList(sortedByPage)
        }

        if (sort === "rating"){
            const sortedByPage = [...list].sort((a,b) => a.rating - b.rating)
            setList(sortedByPage)
        }
    }

  return (

    <>  
    <div className='h-40 flex items-center bg-gray-100 justify-center rounded-2xl'>
        <h1 className='text-4xl font-bold text-gray-600 text-center'>Listed Books</h1>
    </div>

        <div className='py-20'>
            <div className="flex justify-center dropdown dropdown-bottom">
                <div tabIndex={0} role="button" className="btn m-1">Sort by {sort ? sort : ""}</div>
                <ul tabIndex={0} className="dropdown-content bg-base-100 text-white menu rounded-box z-1 w-52 p-2 shadow-sm">
                    <li><a onClick={()=>dropHandler("pages") }>Pages</a></li>
                    <li><a onClick={()=>dropHandler("rating")}>Ratings</a></li>
                </ul>
            </div>
            <Tabs>
                <TabList>
                    <Tab>Read List</Tab>
                    <Tab>Wish List</Tab>
                </TabList>

                <TabPanel>
                    {
                        list.map(singleBook => <ReadListDetails key={singleBook.bookId} single = {singleBook}></ReadListDetails>)
                    }
                </TabPanel>

                <TabPanel>
                
                
                </TabPanel>
    
            </Tabs>
        </div>
    </>
);

  
}

export default ReadList