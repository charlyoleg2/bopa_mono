#!/usr/bin/env bash
# req-bopac.sh

cd $(dirname $0)/..
echo "req-bopac.sh says Hello!"
#pwd
### run server
#node dist/bopac.js --help
#node dist/bopac.js -p 50123 -b false &
#scr/run-bopac.sh
sleep 1
### requests
echo -e "\nGET backend"
curl http://localhost:50123/api/bopa/backend
echo -e "\nGET work-dirname"
curl http://localhost:50123/api/bopa/work-dir-name
echo -e "\nGET ls-work-dirname"
curl http://localhost:50123/api/bopa/ls
echo -e "\nPOST print"
curl -X POST http://localhost:50123/api/bopa/print -H "Content-Type: application/json" -d '{"txt":"hello\nblabla\nbye"}'
echo -e "\nPOST mkdir"
curl -X POST http://localhost:50123/api/bopa/mkdir -H "Content-Type: application/json" -d '{"dirPath":"tmp/abc"}'
echo -e "\nPOST mkdir"
curl -X POST http://localhost:50123/api/bopa/mkdir -H "Content-Type: application/json" -d '{"dirPath":"tmp/aaa"}'
echo -e "\n"


echo "req-bopac.sh says Bye!"

