const getStorageBook = () =>{
    const storedBookSTR = localStorage.getItem('readlist');

    if (storedBookSTR){
        const storedBooksData = JSON.parse(storedBookSTR)
        return storedBooksData
    } else{
        return []
    }
}

const addToStorage = (id) => {
    const storedBooksData = getStorageBook()    

    if (storedBooksData.includes(id)){
        alert('You added it recently')
    }else{
        storedBooksData.push(id)
        const data = JSON.stringify(storedBooksData)
        localStorage.setItem("readlist", data)
    }
}

export {addToStorage, getStorageBook}