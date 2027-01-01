# CI Solutions

## Overview And Definitions

**CI** means **C**ontinuous **I**ntegration which is a process for modern development workflows to frequently integrate the developer's work, feature implementations and other changes into a collecting branch (like pre-release, dev or even the main branch upon release) of the source code management system like Git, Mercurial or even Subversion including automated build and test execution.

## Common Implementations

Many tools are available to achieve continuous integration like Jenkins, GitHub Actions, GitLab CI/CD, Bitbucket Pipelines, Travis CI, Azure DevOps and each one is a bit different implementation-wise but the main concepts are more or less the same.

## Work Concepts

The workflows are usually defined as jobs for different tasks and the tasks could contain one or more steps. The steps could also be reusable as the workflows, both can be included into a more complex flow.

The workflows are schedulable and repeatable by the orchestrator engine and can be executed on a server farm or on a container orchestrator platform like On-Premise Kubernetes, GKE with Google Cloud Build.

### Test Execution

To execute tests one can configure the workflows with triggers which are monitored and handled by the execution environment. Triggers could be (for example) pull-request creation, PR merge into a specific branch, manual execution trigger and another workflow execution.

## Example

An example GitHub Actions Workflow definition is [.github/workflows/playwright.yml](.github/workflows/playwright.yml). This is a simple YAML file but other CI engines could use a more sophisticated language to define the jobs (like Groovy for Jenkins pipelines).

