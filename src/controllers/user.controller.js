import { asyncHandler } from "../utils/asyncHandler.js";

const registerUser = asyncHandler(async (req, res) => {
    // res.status(200).json({ message: "Jaee Well done !" })

    //    get user details from request
    const { fullname, email, username, password } = req.body
    console.log("email:", email);


})

export { registerUser }