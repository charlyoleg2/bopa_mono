#!/usr/bin/env bash
# run-bopac.sh

cd $(dirname $0)/..
echo "run-bopac.sh says Hello!"
#pwd
#node dist/bopac.js --help
node dist/bopac.js -p 50123 -b false
echo "run-bopac.sh says Bye!"

