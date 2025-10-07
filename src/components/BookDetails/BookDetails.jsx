import React from "react";
import { useLoaderData, useParams } from "react-router";
import Tag from "./Tag";
import { addBook } from "../../utility/addStorage";
import Swal from "sweetalert2";
import { toast, ToastContainer } from "react-toastify";

const BookDetails = () => {
  const books = useLoaderData();

  const { id } = useParams();
  const book = books.find((bok) => parseInt(id) === bok.bookId);
  const {
    bookId,
    bookName,
    author,
    image,
    category,
    review,
    tags,
    totalPages,
    publisher,
    yearOfPublishing,
    rating,
  } = book;

  const handleReadBook = (id) => {
    toast("Mark as Read Successfully!")
    addBook(id);
       

    // Swal.fire({
    //   title: "Drag me!",
    //   icon: "success",
    //   draggable: true,
    // });
  };
  return (
    <div className="flex gap-15 mb-30 mt-15">
      <div className="bg-[#1313130d] p-[70px] rounded-xl">
        <img className="w-[400px] h-[500px]" src={image} alt="" />
      </div>
      <div>
        <h2 className="font-bold text-[40px]">{bookName}</h2>
        <p className="font-semibold text-xl text-gray-400">By : {author}</p>
        <div className="border-y-1 p-2 my-3 border-[#13131326]">
          <h3>{category}</h3>
        </div>
        <h2 className="max-w-[550px] text-justify">
          <span className="font-bold">Review:</span> {review}
        </h2>
        <div className="flex gap-5 py-4 border-b-1 border-[#13131326]">
          <h2 className="font-bold">Tag</h2>
          <span className="flex gap-3">
            {tags.map((tag) => (
              <h2 className="bg-green-100 px-2 py-1 rounded-xl text-[#23BE0A] font-bold">
                #{tag}
              </h2>
            ))}
          </span>
        </div>
        <div className="mt-4 space-y-3">
          <div className="flex ">
            <h2 className="text-[#131313b3] mr-[70px]">Number of Pages: </h2>
            <span className=" font-bold">{totalPages}</span>
          </div>
          <div className="flex ">
            <h2 className="text-[#131313b3] mr-[128px]">Publisher:</h2>
            <span className=" font-bold">{publisher}</span>
          </div>
          <div className="flex ">
            <h2 className="text-[#131313b3] mr-[63px]">Year of Publishing: </h2>
            <span className=" font-bold">{yearOfPublishing}</span>
          </div>
          <div className="flex ">
            <h2 className="text-[#131313b3] mr-[152px]">Rating: </h2>
            <span className=" font-bold">{rating}</span>
          </div>
        </div>
        <div className="flex items-center mt-5 text-white">
          <div onClick={() => handleReadBook(bookId)}>
            <button className="btn btn-accent mr-5 text-white">Read</button>
            <ToastContainer></ToastContainer>
          </div>
          <div>
            {" "}
            <button className="btn btn-success text-white">Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
