import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getItem } from "../../utility/addStorage";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import Book from "../Books/Book";

const ListedBook = () => {
  const [allReadList, setAllReadList] = useState([]);

  const data = useLoaderData();
  useEffect(() => {
    const storeBookData = getItem();
    const myReadList = data.filter((book) =>
      storeBookData.includes(book.bookId)
    );
    console.log(myReadList)
    setAllReadList(myReadList);
  }, []);

  const  handleSort = (type) =>{
    
    if(type === 'pages')
    {
      const sortByPages = [...allReadList].sort((a,b) => a.totalPages - b.totalPages);
       setAllReadList(sortByPages)
    }
    if(type === 'rating'){
      const sortByRating = [...allReadList].sort((a,b) => a.rating - b.rating)
      setAllReadList(sortByRating)
    }
  }

  return (
    <div>
      <div className="bg-gray-100 text-center p-5 rounded-xl mb-5">
        <h1 className="font-bold text-2xl">Books</h1>
      </div>
      {/* drobdown */}
   <div className="dropdown dropdown-center ml-40 mb-8 md:ml-[600px]">
  <div tabIndex={0} role="button" className="btn m-1 bg-green-400 text-white font-bold">Sort By ⬇️</div>
  <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li onClick={() => handleSort("pages") }><a >Pages</a></li>
    <li onClick={() => handleSort("rating") }><a>Ratings</a></li>
  </ul>
</div>

      <Tabs>
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>

        <TabPanel>
          <h2>
            {allReadList.map((singleData) => (
              <Book singleData={singleData}></Book>
            ))}
          </h2>
        </TabPanel>
        <TabPanel>
          <h2>Any content 2</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ListedBook;
