<!-- To connect with databse there will always raise problem -->

1) Try catch Wrap
2) Promise


<!-- DB takes time that's why  -->
async and await is required

<!-- Packages need  -->
npm i dotenv
npm i express
________________________________________
req.params => mostly used to send data
req.body
________________________________________
npm i mongoose
npm i cookie-parser 
Cookie parser
cors --> it is used to cross use origin sharing 
app.use()  =>  mostly used in middleware , configuration settings


lec-9:
User& Model: npm mongoose-aggregate-paginate-v2
<!-- helps to write aggregation queries  -->
1)bcrypt --> A library for Nodejs
2)bcryptjs --> Optimized bcrypt in plain JS with  zero dependencies 
30)jwt --> tokens  <!--JWT is bearer token (interview)-->

In this project , we used bcrypt
To encryption this we need  mongoose hooks 
pre hook 

--------------------------------
For File Uploading ----->
npm install cloudinary
npm install multer
---------------------------------


<!-- Steps for logic building -->
get user details from frontend 
validation - not empty 
check if user already exists: username,email
check for images, check for avatar
upload them to cloudinary,avatar
create user object - create entry in db 
remove password and refresh token field from response 
check for user creation 
return res
 
