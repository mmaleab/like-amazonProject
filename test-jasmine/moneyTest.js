import {formatCurrency} from '../scripts/utils/money.js'
describe('test suite:formatCurrency',()=>{
it('coverts cents into dollars',()=>{
expect(formatCurrency(2095)).toEqual('20.95');
});
});
