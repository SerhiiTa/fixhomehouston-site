import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createConsentMeter} from './consent-metrics.mjs';
test('initial, duplicate render, one choice, separate settings', () => {
 const events=[]; const m=createConsentMeter('example.com', e=>events.push(e));
 m.show(); m.show(); m.show('settings'); m.choose('granted'); m.choose('denied');
 m.hide(); m.show(); m.show('settings'); m.show('settings'); m.choose('denied');
 assert.deepEqual(events,['shown','accepted','settings_shown','settings_essential']);
});
test('dismissed impressions without choice are not clicks',()=>{
 const events=[];const m=createConsentMeter('example.com',e=>events.push(e));
 m.show();m.hide();m.choose('granted');
 assert.deepEqual(events,['shown']);
});
test('telemetry failures never break consent controls',()=>{
 const m=createConsentMeter('example.com',()=>{throw Error('offline')});
 assert.doesNotThrow(()=>{m.show();m.choose('denied')});
});
test('initial denial and settings accept counted independently',()=>{
 const events=[];const m=createConsentMeter('example.com',e=>events.push(e));
 m.show();m.choose('denied');m.show('settings');m.choose('granted');
 assert.deepEqual(events,['shown','essential','settings_shown','settings_accepted']);
});
