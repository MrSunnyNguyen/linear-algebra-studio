"""Run against a started local preview. Python standard library only."""
import json
import os
from urllib.error import HTTPError
from urllib.request import Request, urlopen

ORIGIN = os.environ.get('LAS_PREVIEW_URL', 'http://127.0.0.1:8080')


def request(path, data=None):
    body = None if data is None else (json.dumps(data) if not isinstance(data, str) else data).encode()
    req = Request(ORIGIN + path, data=body, headers={'Content-Type': 'application/json'})
    try:
        with urlopen(req, timeout=10) as response:
            return response.status, response.read()
    except HTTPError as error:
        return error.code, error.read()


def matrix(rows):
    return {'matrix': [[{'numerator': str(v), 'denominator': '1'} for v in row] for row in rows]}


for op in ['ref', 'rref']:
    status, raw = request('/api/matrices/' + op, matrix([[1, 2], [3, 4]]))
    result = json.loads(raw)
    assert status == 200 and result['rank'] == 2 and result['nullity'] == 0
    assert result['result'][0][1]['numerator'] == ('0' if op == 'rref' else '2')
for invalid in [matrix([]), {'matrix': [[{'numerator': '1', 'denominator': '0'}]]},
                {'matrix': [[{'numerator': '1e9999999', 'denominator': '1'}]]}, matrix([[1], [1, 2]]), matrix([[0]*9])]:
    assert request('/api/matrices/rref', invalid)[0] == 400
assert request('/api/matrices/rref', '{'+' '*17000)[0] == 413
assert request('/api/matrices/rref', '{')[0] == 400
assert request('/api/matrices/rref')[0] == 405
assert request('/app.js')[0] == 200
print('PASS: 11 HTTP cases.')
