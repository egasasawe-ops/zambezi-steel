export default async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const order = await req.json().catch(() => null);
  if (!order || !Array.isArray(order.items) || !order.items.length || order.items.length > 50) return Response.json({ error: 'Please provide a valid order.' }, { status: 400 });
  const safe = (v, n=160) => String(v ?? '').replace(/[<>]/g, '').slice(0,n);
  const lines = order.items.map(i => `${safe(i.name,100)} | ${safe(i.length,30)} | Qty: ${Number(i.quantity)||1} | ${safe(i.colour,40)} | ${safe(i.unit,20)}`).join('\n');
  const details = `New order enquiry - Zambezi Iron Sheets\n\nCustomer: ${safe(order.customer,100)}\nPhone: ${safe(order.phone,40)}\nEmail: ${safe(order.email,100)}\nTown/Delivery area: ${safe(order.location,120)}\n\nItems:\n${lines}\n\nCustomer note: ${safe(order.note,500)}\n\nThis is an order enquiry. Confirm stock condition, final price, delivery and payment with the customer.`;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ORDER_EMAIL;
  if (!apiKey || !to) return Response.json({ ok:true, emailSent:false, message:'Email is not configured. Customer can send the prepared enquiry through WhatsApp or Messenger.' });
  const from = process.env.ORDER_FROM || 'Zambezi Iron Sheets <orders@resend.dev>';
  const sent = await fetch('https://api.resend.com/emails', { method:'POST', headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json'}, body:JSON.stringify({from,to:[to],subject:`New website order enquiry from ${safe(order.customer,80)}`,text:details}) });
  if (!sent.ok) return Response.json({ ok:true, emailSent:false, message:'Email delivery failed. Customer can still send the prepared enquiry through WhatsApp or Messenger.' });
  return Response.json({ ok:true, emailSent:true, message:'Order enquiry emailed to the business.' });
};
