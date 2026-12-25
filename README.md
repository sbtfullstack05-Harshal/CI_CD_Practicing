# node-cicd-demo

A tiny Node.js project for testing a CI/CD workflow.

## Run locally
    npm ci
    npm test
    npm start
    npm run build

## Push to GitHub
Create an empty repository on GitHub, then from this folder:

    git init -b main
    git add .
    git commit -m "Initial commit"
    git remote add origin https://github.com/<your-username>/node-cicd-demo.git
    git push -u origin main

Open the Actions tab to watch the run.

## Test a failure
Change `a + b` to `a * b` in `src/math.js` and push. The test job should fail and the deliver job should be skipped.
