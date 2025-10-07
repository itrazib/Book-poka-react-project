import React from 'react';
import { useLoaderData } from 'react-router';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';


const Chart = () => {
    const data = useLoaderData()
    return (
        <div>
           <ResponsiveContainer width='100%' height={300}>
             <BarChart  data={data}>
            <XAxis dataKey={'bookName'}></XAxis>
            <YAxis></YAxis>
            <Bar dataKey='rating' fill='red'></Bar>
            </BarChart>     
           </ResponsiveContainer>
           
        </div>
    );
};

export default Chart;


