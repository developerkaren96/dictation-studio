import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from './.test-build/core.js';
test('updates interim results without duplicating them', () => {
  const result = core.mergeSegments([{id:0,text:'Hello',final:false}], {id:0,text:'Hello world',final:true});
  assert.equal(result.length,1); assert.equal(core.transcriptText(result),'Hello world');
});
test('ignores late interim updates to finalized text', () => {
  const input = [{id:1,text:'Done',final:true}];
  assert.deepEqual(core.mergeSegments(input,{id:1,text:'Do',final:false}),input);
});
test('counts whitespace-separated words', () => assert.equal(core.wordCount('  one  two\nthree '),3));
