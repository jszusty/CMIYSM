import nodemailer from 'nodemailer';

export const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendOrderNotification = async (orderData: any) => {
    // Extract Paczkomat if present
    const paczkomatField = orderData.customFields?.find((f: any) => f.key === 'paczkomat_code');
    const paczkomatValue = paczkomatField ? paczkomatField.text?.value || paczkomatField.text : null;

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: 'jszust@gmail.com',
        subject: `Nowe zamówienie: Catch Me If You See Me (${orderData.id})`,
        text: `
      Otrzymano nowe zamówienie!
      
      Szczegóły:
      ID: ${orderData.id}
      Kwota: ${orderData.amountTotal / 100} ${orderData.currency}
      
      Klient (Płatnik):
      ${orderData.customerDetails.name}
      ${orderData.customerDetails.email}
      
      Adres Wysyłki:
      ${orderData.shippingDetails?.name || orderData.customerDetails.name}
      ${orderData.shippingDetails?.address?.line1 || orderData.customerDetails.address.line1}
      ${orderData.shippingDetails?.address?.city || orderData.customerDetails.address.city}
      ${orderData.shippingDetails?.address?.postal_code || orderData.customerDetails.address.postal_code}
      ${orderData.shippingDetails?.address?.country || orderData.customerDetails.address.country}

      ${paczkomatValue ? `PACZKOMAT: ${paczkomatValue}` : ''}
    `,
    };

    await transporter.sendMail(mailOptions);
};
