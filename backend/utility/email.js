import nodemailer from "nodemailer";

const emailsender = async (body) => {

try {
 const transporter = nodemailer.createTransport({
     service: 'gmail',
     auth:{
        user: process.env.NODEMAILER_EMAIL,
        pass: process.env.NODEMAILER_PASSWORD
     } 
    })

await  transporter.sendMail({
    from: process.env.NODEMAILER_EMAIL,
    ...body
})

console.log('Email sent sucessfully');



} catch (error) {
    console.log(error.message);
    throw error;
}
}


export default emailsender;