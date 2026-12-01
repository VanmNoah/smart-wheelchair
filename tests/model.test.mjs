import test from 'node:test';
import assert from 'node:assert/strict';
import {telemetry,csv} from '../simulation/model.mjs';
test('valid synthetic inputs produce power',()=>assert.equal(telemetry({voltage:24,current:2,speed:5,distance:70}).power,48));
test('invalid inputs remain unavailable',()=>assert.deepEqual(telemetry({voltage:NaN,current:-1,speed:Infinity,distance:401}),{voltage:null,current:null,speed:null,distance:null,power:null,proximity:'unavailable'}));
test('zero is preserved',()=>assert.equal(telemetry({voltage:0,current:0,speed:0,distance:0}).power,0));
test('illustrative boundaries',()=>{for(const [distance,expected] of [[19,'near'],[20,'medium'],[59,'medium'],[60,'far']])assert.equal(telemetry({distance}).proximity,expected)});
test('missing input does not imply a valid measurement',()=>assert.equal(telemetry({voltage:24}).power,null));
test('csv preserves missing values',()=>assert.equal(csv([telemetry({voltage:24})]),'voltage,current,speed,distance,power,proximity\n24,,,,,unavailable'));
