import React from "react";
import star from "../../assets/Frame.png";
import { Link } from "react-router";

const Book = ({ singleData }) => {
  const { bookId, bookName, author, image,rating,category,tags } = singleData;
  return (
    <Link to={`books/${bookId} `}><div className="card bg-base-100  shadow-sm p-6">
      <figure className="bg-[#1313130d] p-8 rounded-2xl">
        <img className="w-[134px] h-[166px] " src={image} alt={bookName} />
      </figure>
      <div className="mt-3 flex gap-4 ">
        {
          tags.map(tag => <h2 className="bg-green-100 px-2 py-1 rounded-xl font-semibold text-green-400">{tag}</h2>)
        }
      </div>
      <div className="mt-2">
        <h2 className="card-title">{bookName}</h2>
        <p className="font-medium text-gray-400  border-b-2 border-dashed border-gray-300 py-4 ">
          By: {author}
        </p>
        <div className="flex justify-between mt-2 font-medium">
          <h3>{category}</h3>
          <div className="flex items-center">
            <p className="mr-2 ">{rating}</p>
            <img src={star} alt="" />
          </div>
        </div>
      </div>
    </div></Link>
  );
};

export default Book;
