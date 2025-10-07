import { toast, ToastContainer } from "react-toastify";

const getItem  = () => {
    const storeBook = localStorage.getItem('readlist');

    if(storeBook){
        const book = JSON.parse(storeBook)
        return book;
    }
    return [];

}
const addBook = (id) =>{
     const storBookData = getItem();
     if(storBookData.includes(id)){
       toast('this book already exist')
     }
     else{
         storBookData.push(id)
        const books = JSON.stringify(storBookData);
    
        localStorage.setItem('readlist', books)

     }
     
}

export {addBook,getItem}