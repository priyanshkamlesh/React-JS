import React from 'react'

const Button = () => {

    function Button() {    }

    return (
        <div>
            <button
                type='submit'
                onClick={Button}
                className='bg-gray-600/30 px-5 py-2 rounded-xl cursor-pointer text-xl font-bold '
            >
                Submit
            </button>
        </div>
    )
}

export default Button