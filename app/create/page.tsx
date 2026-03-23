import React from 'react'

const page = () => {
  return (
    <main className='bg-amber-100 py-9'>
        <div>
            <h1 className='mx-50 text-4xl font-bold'>Create Todo</h1>
        </div>
        

        <div>
            <form className='flex flex-col'>
                <label className='text-2xl mx-50 font-bold py-3'>Title</label>
                    <input type='text'
                    placeholder="Enter todo title"
                    className='  mx-50 bg-amber-50 w-[1000px] h-[45px] rounded-xl px-2 shadow-2xl'/>
                

            </form>

        </div>

        <div className='flex flex-col'>
            
                <label className='text-2xl mx-50 font-bold py-3'>Description</label>

                <textarea rows={4} placeholder='Enter todo description' className='border-0 mx-50 p-2 bg-amber-50 w-[1000px] h-[200px] rounded-xl shadow-2xl'>

                </textarea>
        </div>

        <div>
            <button className='bg-green-700 w-[1000px] h-[45px] rounded-xl my-7 mx-50 shadow-2xl'>Create Todo</button>
        </div>
    </main>
  )
}

export default page