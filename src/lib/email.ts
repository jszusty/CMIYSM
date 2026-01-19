import nodemailer from 'nodemailer';

export const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendOrderNotification = async (orderData: any) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: 'jszust@gmail.com',
        subject: `Nowe zamówienie: Catch Me If You See Me (${orderData.id})`,
        text: `
      Otrzymano nowe zamówienie!
      
      Szczegóły:
      ID: ${orderData.id}
      Kwota: ${orderData.amountTotal / 100} ${orderData.currency}
      
      Klient:
      ${orderData.customerDetails.name}
      ${orderData.customerDetails.email}
      
      Adres:
      ${orderData.customerDetails.address.line1}
      ${orderData.customerDetails.address.city}
      ${orderData.customerDetails.address.postal_code}
      ${orderData.customerDetails.address.country}
    `,
    };

    await transporter.sendMail(mailOptions);
};
