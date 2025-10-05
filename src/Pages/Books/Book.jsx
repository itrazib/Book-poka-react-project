import React from 'react';

const Book = ({singleData}) => {
    console.log(singleData)
    const {bookName, author, image, review} = singleData
    return (
        <div className="card bg-base-100  shadow-sm p-6">
  <figure className='bg-gray-300 p-8 rounded-2xl'>
    <img className='w-[134px] h-[166px] '
      src={image}
      alt={bookName} />
  </figure>
  <div className="mt-2">
    <h2 className="card-title">{bookName}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
    );
};

export default Book;