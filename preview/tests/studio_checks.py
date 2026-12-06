"""Verify every calculator's default example against independent expected results."""
import json
import os
import subprocess
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from fractions import Fraction

root = Path(__file__).resolve().parents[2]
origin = os.environ.get('LAS_PREVIEW_URL', 'http://127.0.0.1:8080')
examples = json.loads(subprocess.check_output(['node', '--input-type=module', '-e',
    "import {operations} from './frontend/src/catalog.js'; console.log(JSON.stringify(operations));"], cwd=root))

def value(x):
    f = Fraction(x)
    return {'numerator': str(f.numerator), 'denominator': str(f.denominator)}

def matrix(m):
    return [[value(x) for x in row] for row in m]

def post(op, body):
    req = Request(origin+'/api/studio/'+op, data=json.dumps(body).encode(), headers={'Content-Type':'application/json'})
    try:
        with urlopen(req, timeout=10) as response:
            return response.status, json.load(response)
    except HTTPError as error:
        return error.code, json.load(error)

def decode(v):
    if isinstance(v, dict):
        return str(Fraction(int(v['numerator']), int(v['denominator'])))
    if isinstance(v, list):
        return [decode(x) for x in v]
    return v

expected = {
    'matrix-equal':('equal',False), 'vector-equal':('equal',False),
    'row-swap':('result',[['3','4'],['1','2']]), 'row-scale':('result',[['1','2'],['6','8']]), 'row-replace':('result',[['1','2'],['0','-2']]),
    'ambient-basis':('contains',True), 'spans-ambient':('contains',True), 'basis-of-span':('contains',True), 'space-dimensions':('leftDimension',0),
    'transform-batch':('result',[['4','4'],['10','8']]), 'compose':('result',[['4','4'],['10','8']]),
    'polynomial-basis':('dimension',2), 'polynomial-scale':('coordinates',['2','4','6']),
    'add':('result',[['3','2'],['4','6']]), 'subtract':('result',[['-1','2'],['2','2']]),
    'multiply':('result',[['4','4'],['10','8']]), 'scale':('result',[['1/2','1'],['3/2','2']]),
    'transpose':('result',[['1','3'],['2','4']]), 'identity':('result',[['1','0'],['0','1']]),
    'zero':('result',[['0','0'],['0','0']]), 'determinant':('determinant','-2'),
    'inverse':('result',[['-2','1'],['3/2','-1/2']]), 'cr':('reconstructed',[['1','2','3'],['2','4','6']]),
    'vector-add':('result',['4','6']), 'vector-subtract':('result',['-2','-2']),
    'vector-scale':('result',['2','4']), 'dot':('result','11'), 'cross':('result',['-3','6','-3']),
    'solve':('status','INFINITE'), 'least-squares':('particular',['7/6','1/2']),
    'spaces':('kernel',[['-1','-1','1']]), 'rank':('rank',2), 'column-space':('columnSpace',[['1','0'],['0','1']]),
    'row-space':('rowSpace',[['1','0','1'],['0','1','1']]), 'null-space':('kernel',[['-1','-1','1']]),
    'left-null-space':('leftNullSpace',[]), 'basis':('dimension',2), 'independence':('independent',False),
    'span':('contains',True), 'transform':('result',['3','2']), 'eigen':('eigenvalue','3'),
    'eigenspace':('eigenspace',[['1','1']]), 'matrix-space':('coordinates',['3','2','4','6']),
    'abstract-map':('coordinates',['2','6']), 'polynomial':('evaluation','17')
}
assert set(expected) == {e['id'] for e in examples}
for e in examples:
    body = {'matrix':matrix(e['matrix'])}
    if e['second'] is not None: body['second'] = matrix(e['second'])
    if e['scalar'] is not None: body['scalar'] = value(e['scalar'])
    status, result = post(e['id'],body)
    assert status == 200, (e['id'],status,result)
    key, wanted = expected[e['id']]
    got = [decode(s['value']) for s in result['sections'] if s['label']==key]
    assert wanted in got, (e['id'],wanted,got)
    print('PASS',e['id'])
for op,body in [('inverse',{'matrix':matrix([[1,2],[2,4]])}),('add',{'matrix':matrix([[1]]),'second':matrix([[1,2]])}),('cr',{'matrix':matrix([[0]])}),('eigen',{'matrix':matrix([[0,-1],[1,0]])}),('cross',{'matrix':matrix([[1,2]]),'second':matrix([[3,4]])}),('scale',{'matrix':matrix([[1]]),'scalar':{'numerator':'1','denominator':'0'}}),('unknown',{'matrix':matrix([[1]])})]:
    assert post(op,body)[0]==400,op
assert post('solve',{'matrix':matrix([[1],[1]]),'second':matrix([[1,2]])})[1]['sections'][0]['value']=='INCONSISTENT'
print(f'PASS: {len(examples)} calculator examples + 8 additional error/status cases.')
