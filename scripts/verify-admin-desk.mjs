import test from 'node:test';
import assert from 'node:assert/strict';
import { balance, byId, commit, readDesk, storeKey } from '../src/screens/admin/records.js';
import { initial } from '../src/screens/admin/staffDirectory.js';

function desk(){
 const data=new Map();
 const storage={getItem:key=>data.get(key)??null,setItem:(key,s)=>data.set(key,s)};
 const read=()=>readDesk(storage,'Nguyễn Quang Minh');
 const apply=(action,args,view=read(),staff=initial)=>commit(storage,view,action,args,staff);
 return {read,apply,storage};
}

test('Partial receipt keeps expiry intact. Settlement extends from card expiry once.',()=>{
 const {read,apply}=desk();
 const {ref}=apply('contract',{member:'0842',plan:'P3'});
 const pay=amount=>apply('pay',{order:ref,amount,method:'VietQR'});
 pay(400000);
 assert.equal(byId(read().members,'0842').expiry,'2027-01-19');
 assert.equal(balance(read(),byId(read().orders,ref)),2000000);
 for(const bad of [0,-2,2000001,0.5,'']) assert.throws(()=>pay(bad));
 pay(2000000);
 assert.equal(byId(read().members,'0842').expiry,'2027-04-19');
 assert.throws(()=>pay(1));
 assert.equal(new Set(read().receipts.map(r=>r.id)).size,read().receipts.length);
});
test('Member onboarding, month boundary, PT credit and duplicate phone validation',()=>{
 const {apply,read}=desk();
 const args={fullname:'Trần Thùy Chi',phone:'096 001 3456'};
 const {ref}=apply('create',args);
 assert.throws(()=>apply('create',args));
 for (const plan of ['P1','T5']){
  const {ref:order,db}=apply('contract',{member:ref,plan});
  assert.throws(()=>apply('contract',{member:ref,plan}));
  apply('pay',{order,amount:db.orders[0].total,method:'Thẻ'});
 }
 const m=byId(read().members,ref);
 assert.equal(m.expiry,'2027-01-29');
 assert.equal(m.credits,5);
});
test('One locker per active member. A stale tab cannot overwrite a release.',()=>{
 const {read,apply}=desk();
 for(const member of ['0675','0308','0911']) assert.throws(()=>apply('assign',{member,locker:'A01'}));
 const old=read();
 apply('assign',{member:'0842',locker:'A01'});
 assert.throws(()=>apply('assign',{member:'0842',locker:'A03'}));
 assert.throws(()=>apply('repair',{locker:'A01'}));
 assert.throws(()=>apply('freeze',{member:'0842'}));
 apply('release',{locker:'A01'});
 assert.throws(()=>apply('assign',{member:'0842',locker:'A01'},old),/thay đổi/);
 apply('repair',{locker:'A01'});
 assert.throws(()=>apply('assign',{member:'0842',locker:'A01'}));
});
test('Stock changes only on a complete sale, including when storage fails',()=>{
 const {read,apply,storage}=desk();
 const args={member:'0842',product:'SP02',qty:3,method:'Tiền mặt'};
 assert.throws(()=>apply('sell',{...args,qty:4}));
 assert.throws(()=>apply('sell',{...args,method:''}));
 assert.equal(byId(read().products,'SP02').stock,3);
 const {db,ref}=apply('sell',args);
 assert.equal(byId(db.products,'SP02').stock,0);
 assert.equal(db.receipts[0].order,ref);
 assert.equal(db.receipts[0].amount,360000);
 storage.setItem=()=>{throw Error('Full');};
 assert.throws(()=>apply('stock',args),/lưu/);
 assert.deepEqual(read(),db);
});
test('PT requires check-in and a valid instructor, then debits one session',()=>{
 const {apply,read}=desk();
 const slot={session:'18:30'};
 assert.throws(()=>apply('complete',slot));
 assert.throws(()=>apply('arrive',slot,read(),initial.map(r=>({...r,paused:true}))));
 apply('arrive',slot);
 apply('complete',slot);
 assert.throws(()=>apply('complete',slot));
 assert.throws(()=>apply('cancel',slot));
 assert.equal(byId(read().members,'0824').credits,4);
 apply('cancel',{session:'10:30'});
 assert.equal(byId(read().members,'0520').credits,3);
});
test('Invalid storage is preserved',()=>{
 const {read,storage}=desk();
 storage.setItem(storeKey,'{}');
 assert.throws(read);
 assert.equal(storage.getItem(storeKey),'{}');
});
