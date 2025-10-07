import React from 'react';
import Book from './Book';

const Books = ({data}) => {
    return (
        <div>
            <h2 className='text-3xl font-bold text-center p-5'>Books</h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-5 p-2'>
                {
                data.map(singleData => <Book key={singleData.id} singleData={singleData}></Book>)
            }
            </div>
        </div>
    );
};

export default Books;