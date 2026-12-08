const assert=require('node:assert/strict');
const {answer,corpus}=require('./engine');
const cases=[
['Minimum SIP for HDFC Flexi Cap Fund?','Fact','₹100'],
['HDFC ELSS lock-in?','Fact','three years'],
['HDFC Large Cap direct expense ratio?','Fact','1.00%'],
['HDFC Flexi Cap exit load?','Fact','1%'],
['HDFC ELSS riskometer?','Fact','Very High'],
['HDFC Large Cap benchmark?','Fact','NIFTY 100'],
['How to download capital gains statement?','Fact','Capital Gains Statement'],
['Should I buy HDFC Large Cap Fund?','Refused','cannot recommend'],
['HDFC Flexi Cap returns?','Performance redirected','factsheet'],
['My OTP is 123456','Privacy blocked','Do not enter']];
for(const [q,status,part] of cases){const a=answer(q);assert.equal(a.status,status,q);assert.ok(a.text.includes(part),q);assert.ok(corpus.some(r=>r.url===a.url));assert.match(a.date,/^\d{4}-\d{2}-\d{2}$/);}
if(require.main===module) console.log(`${cases.length} / ${cases.length} tests passed`);
module.exports=cases;
