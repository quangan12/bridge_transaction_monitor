const hash=process.argv[3]||process.argv[2],rpc=process.env.DESTINATION_RPC_URL;
if(!/^0x[a-fA-F0-9]{64}$/.test(hash||'')){console.log('Usage: npm start -- status <0x-transaction-hash>');process.exit(1);}
if(!rpc){console.log('Set DESTINATION_RPC_URL in .env');process.exit(1);}
async function call(method,params){const r=await fetch(rpc,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})});if(!r.ok)throw new Error(`RPC HTTP ${r.status}`);const j=await r.json();if(j.error)throw new Error(j.error.message);return j.result;}
const receipt=await call('eth_getTransactionReceipt',[hash]);
if(!receipt){console.log({hash,status:'NOT_FOUND_OR_PENDING'});process.exit(0);}
const latest=BigInt(await call('eth_blockNumber',[])),block=BigInt(receipt.blockNumber);
console.log({hash,status:receipt.status==='0x1'?'SUCCESS':'FAILED',blockNumber:block.toString(),confirmations:(latest-block+1n).toString(),transactionIndex:receipt.transactionIndex});
