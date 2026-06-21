# COSC2759 Assignment 1
## Notes App - CI Pipeline
- Full Name/Names: **Hiba Ansari**
- Student ID/IDs: **s4100892**

## 1. Assignment Completion

### 1.1 Pass Tasks
- Lint, unit testing, code coverage, artifact generation <br>
  <img src="/img/pass-tasks.png" style="height: 70px;"/> <br>
  <img src="/img/pass-tasks-CI.png" style="height: 70px;"/>
  
- Git branching and pull requests <br>
  <img src="/img/git-branches.png" style="height: 70px;"/> <br>
  <img src="/img/PRs.png" style="height: 70px;"/>
      
### 1.2 Credit Tasks
- Artifacts generated only on main branch <br>
  <img src="/img/main-artifact.png" style="height: 70px;"/> <br>
  <img src="/img/no-artifact.png" style="height: 70px;"/> <br>
      
### 1.3 Distinction Tasks
- CI triggering when change occurs to any branch <br>

    - main branch: <br>
  <img src="/img/main-workflows.png" style="height: 70px;"/> <br>

    - feature/linting branch: <br>
  <img src="/img/linting-workflows.png" style="height: 70px;"/> <br>

    - feature/unit-testing branch: <br>
  <img src="/img/unit-testing-workflows.png" style="height: 70px;"/> <br>

    - feature/integration branch: <br>
  <img src="/img/integration-workflows.png" style="height: 70px;"/> <br>

    - feature/e2e-testing branch: <br>
  <img src="/img/e2e-workflows.png" style="height: 70px;"/> <br>

    - feature/documentation branch: <br>
  <img src="/img/documentation-workflows.png" style="height: 70px;"/> <br>
      
### 1.4 High Distinction Tasks
- Integration tests <br>
  <img src="/img/integration-CI.png" style="height: 70px;"/> <br>
  <img src="/img/integration-job-info.png" style="height: 70px;"/> <br>
  
- End-to-end tests <br>
  <img src="/img/e2e-CI.png" style="height: 70px;"/> <br>
  <img src="/img/e2e-job-info.png" style="height: 70px;"/> <br>

  - If tests fail, break build and log as artifact <br>
    <img src="/img/e2e-fail-artifact.png" style="height: 70px;"/> <br>
      
## 2. About the Pipeline

### 2.1 Explaining the Pipeline:
- There are 4 jobs which the pipeline will run sequentially: 'linting', 'unit-testing', 'integration-testing' and 'e2e-testing'. The next job will not run if the previous one fails. If a change made to the Main branch, at least 1 artifact will be automatically generated after the pipeline runs for reference and debugging.
    - 1 artifact will generate after the 'unit-tests' jobs runs, whether or not it succeeds or fails.
    - A 2nd artifact may be also generated if the 'e2e-testing' job fails.

- Given that YeetCode Inc. is inexperienced with these implementations and presumably not used artifacts before, including the job status in the artifact names was done so teams would have an easier time analysing and filtering through artifacts.

### 2.2 How to run
- The pipeline is automatically triggered when a pull request is made with any and all branches.

- The expected output is a display showing all its jobs in sequential order, with the first one ('linting') automatically triggered. 
    - If the conditions explained in 2.1 are met, artifact(s) will be generated in GitHub's 'Actions' tab.

