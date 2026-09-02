const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err))
    }
}

export {asyncHandler}






// ++++++++Using try and Cactch 
// Higher order function
// const asyncHandler =(fn)=>async (req,res,next) => {

//     try{
//     await fn(req,res,next)
//     }
//     catch{
//         res.status(err.code || 500).json({
//             success : fasle,
//             message:err.message
//         })
//     }
// }
