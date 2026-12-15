import { createHmac, timingSafeEqual } from 'node:crypto';
import { getStore } from '@netlify/blobs';

const starter = [
  {id:'maxcover-30g',name:'MaxCover 30G Roofing Sheet',brand:'MaxCover',category:'Box Profile',gauge:'30G',thickness:'0.25 mm',colours:['Maroon','Tile Red','Brick Red','Dark Green','Sky Blue','Charcoal'],unit:'metre',price:0,condition:'Reject / discounted stock',description:'MRM MaxCover box-profile roofing sheet. Confirm colour, sheet length, condition and availability before ordering.',image:'/assets/box-profile-photo.jpg',featured:true},
  {id:'maxcover-28g',name:'MaxCover 28G Roofing Sheet',brand:'MaxCover',category:'Box Profile',gauge:'28G',thickness:'0.32 mm',colours:['Maroon','Tile Red','Brick Red','Dark Green','Sky Blue','Charcoal','Chocolate'],unit:'metre',price:0,condition:'Reject / discounted stock',description:'MRM MaxCover box-profile roofing sheet. Specifications and stock condition are confirmed for each batch.',image:'/assets/box-profile-photo.jpg'},
  {id:'covermax-30g',name:'Covermax 30G Roofing Sheet',brand:'Covermax',category:'Box Profile',gauge:'30G',thickness:'0.25 mm',colours:['Maroon','Tile Red','Brick Red','Dark Green','Sky Blue','Charcoal'],unit:'metre',price:0,condition:'Reject / discounted stock',description:'MRM Covermax box-profile roofing sheet. Ask us to confirm available lengths and colours.',image:'/assets/box-profile-photo.jpg'},
  {id:'dumu-rangi-box',name:'Dumu Rangi Box Profile Roofing Sheet',brand:'Dumu Rangi',category:'Box Profile',gauge:'Confirm availability',thickness:'Confirm availability',colours:['Subject to stock'],unit:'metre',price:0,condition:'Reject / discounted stock',description:'MRM Dumu Rangi box-profile roofing sheet. Exact specifications depend on the available batch.',image:'/assets/box-profile-photo.jpg'},
  {id:'versatile-28g',name:'Versatile 28G Tile Roofing Sheet',brand:'Versatile',category:'Tile Profile',gauge:'28G',thickness:'0.32 mm',colours:['Tile Red','Maroon','Brick Red','Charcoal','Chocolate'],unit:'metre',price:0,condition:'Reject / discounted stock',description:'MRM Versatile tile-profile roofing sheet. Verify colour, finish, length and condition before purchase.',image:'/assets/tile-profile-photo.jpg'},
  {id:'orientile-28g',name:'Orientile 28G Roofing Sheet',brand:'Orientile',category:'Tile Profile',gauge:'28G',thickness:'0.32 mm',colours:['Maroon','Tile Red','Brick Red','Charcoal','Chocolate'],unit:'metre',price:0,condition:'Reject / discounted stock',description:'MRM Orientile tile-profile roofing sheet. Available finishes and lengths vary by stock batch.',image:'/assets/tile-profile-photo.jpg'},
  {id:'elegantile-28g',name:'Elegantile 28G Roofing Sheet',brand:'Elegantile',category:'Tile Profile',gauge:'28G',thickness:'0.32 mm',colours:['Charcoal','Tile Red','Maroon','Brick Red','Chocolate'],unit:'metre',price:0,condition:'Reject / discounted stock',description:'MRM Elegantile tile-profile roofing sheet. Contact us to confirm the exact batch details.',image:'/assets/tile-profile-photo.jpg'},
  {id:'lifestile-waves',name:'Lifestile Waves Stone-Coated Tile',brand:'Lifestile Waves',category:'Stone-Coated Steel Roofing',gauge:'Confirm availability',thickness:'Steel tile',colours:['Terracotta','Spanish Red','Chocolate','Forest Green'],unit:'piece',price:0,condition:'Reject / discounted stock',description:'MRM Lifestile Waves stone-coated steel roofing tile. Confirm available colour, quantity and batch condition.',image:'/assets/stone-coated-photo.jpg'},
  {id:'lifestile-shingles',name:'Lifestile Shingles Stone-Coated Tile',brand:'Lifestile Shingles',category:'Stone-Coated Steel Roofing',gauge:'Confirm availability',thickness:'Steel tile',colours:['Rosegarnet','Kahawa','Forest Green'],unit:'piece',price:0,condition:'Reject / discounted stock',description:'MRM Lifestile Shingles stone-coated steel roofing tile. Confirm available colour, quantity and batch condition.',image:'/assets/stone-coated-photo.jpg'},
  {id:'lifestile-roman',name:'Lifestile Roman Stone-Coated Tile',brand:'Lifestile Roman',category:'Stone-Coated Steel Roofing',gauge:'Confirm availability',thickness:'Steel tile',colours:['Charcoal','Spanish Red'],unit:'piece',price:0,condition:'Reject / discounted stock',description:'MRM Lifestile Roman stone-coated steel roofing tile. Confirm available colour, quantity and batch condition.',image:'/assets/stone-coated-photo.jpg'},
  {id:'resincot-30g',name:'Galsheet Resincot 30G Roofing Sheet',brand:'Galsheet Resincot',category:'Corrugated',gauge:'30G',thickness:'0.25 mm',colours:['Sky Blue','Brick Red','Dark Green','Charcoal','Maroon'],unit:'metre',price:0,condition:'Reject / discounted stock',description:'MRM Galsheet Resincot corrugated roofing sheet. Confirm finish, length and condition for the current batch.',image:'/assets/corrugated-photo.jpg'},
  {id:'dumuzas-30g',name:'Unpainted Dumuzas 30G Roofing Sheet',brand:'Dumuzas',category:'Corrugated',gauge:'30G',thickness:'0.25 mm',colours:['Unpainted'],unit:'metre',price:0,condition:'Reject / discounted stock',description:'MRM unpainted Dumuzas corrugated roofing sheet. Confirm exact specifications and batch condition.',image:'/assets/corrugated-photo.jpg'},
  {id:'dumu-rangi-corrugated',name:'Dumu Rangi Corrugated Roofing Sheet',brand:'Dumu Rangi',category:'Corrugated',gauge:'Confirm availability',thickness:'Confirm availability',colours:['Subject to stock'],unit:'metre',price:0,condition:'Reject / discounted stock',description:'MRM Dumu Rangi corrugated roofing sheet. Exact specifications depend on the available batch.',image:'/assets/corrugated-photo.jpg'}
];

export default async (req) => {
  const store = getStore('zambezi-catalog');
  if (req.method === 'GET') {
    const products = await store.get('products', { type: 'json' });
    return Response.json({ products: products || starter, source: products ? 'saved' : 'starter' }, { headers: { 'Cache-Control': 'no-store' } });
  }
  if (req.method === 'PUT') {
    const secret = process.env.ADMIN_TOKEN;
    const supplied = req.headers.get('x-admin-token') || '';
    const expected = secret ? createHmac('sha256', secret).update('zambezi-admin-session').digest('hex') : '';
    const a = Buffer.from(supplied); const b = Buffer.from(expected);
    if (!secret || a.length !== b.length || !timingSafeEqual(a, b)) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    try {
      const body = await req.json();
      if (!Array.isArray(body.products) || body.products.length > 250) return Response.json({ error: 'Invalid catalogue' }, { status: 400 });
      await store.setJSON('products', body.products);
      return Response.json({ ok: true, count: body.products.length });
    } catch { return Response.json({ error: 'Could not save catalogue' }, { status: 400 }); }
  }
  return new Response('Method not allowed', { status: 405 });
};
