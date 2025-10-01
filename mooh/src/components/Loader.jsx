import React from 'react'

const Loader = () => {
    return (
        <div>
            <div>
                <div className="h-screen w-screen p-20 bg-black/60 ">
                    <div className="h-120 w-190 absolute bg-cover bg-center " style={{
                        backgroundImage: "url('https://pngimg.com/uploads/cricket/cricket_PNG19.png')",
                    }}>
                    </div>
                    <div className="h-120 w-190">
                        <div className=" h-28 w-28 rounded-full bg-cover bg-center shadow-red-700 shadow-2xl relative top-70 left-150 animate-bounce duration-700" style={{
                            backgroundImage: "url('https://pngimg.com/uploads/cricket/cricket_PNG3.png')",
                        }}>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Loader;