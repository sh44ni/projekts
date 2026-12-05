import assert from 'node:assert/strict';
import { extractVisitorContact, replyTokenBudget } from '../lib/probo-conversation.js';

assert.deepEqual(extractVisitorContact("I'm Sam Khan, email sam@example.test"), {name:'Sam Khan',email:'sam@example.test'});
assert.deepEqual(extractVisitorContact('My name is Alex Rivera. alex@example.test'), {name:'Alex Rivera',email:'alex@example.test'});
assert.deepEqual(extractVisitorContact('Name: Amélie Dubois\nEmail: AMELIE@example.test'), {name:'Amélie Dubois',email:'amelie@example.test'});
assert.deepEqual(extractVisitorContact("I'm looking for a booking website."), {});
assert.deepEqual(extractVisitorContact("I am a plumber."), {});
assert.deepEqual(extractVisitorContact('I am interested in SEO.'), {});
assert.deepEqual(extractVisitorContact('A website costs $1,000; we have 14 employees.'), {});
assert.deepEqual(extractVisitorContact('WhatsApp: +92 300 1234567'), {phone:'+92 300 1234567'});
assert.equal(replyTokenBudget('How much is a website?'),230);
assert.equal(replyTokenBudget('Please give me a detailed breakdown.'),380);
assert.equal(replyTokenBudget('Explain it step by step.'),380);
console.log('Probo conversation checks passed: explicit contact extraction, no identity guessing, Unicode names and short/detail response budgets.');
